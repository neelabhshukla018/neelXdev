import { NextRequest, NextResponse } from "next/server";

import {
  buildLeetCodeCalendar,
  calculateCurrentStreak,
  LEETCODE_CURRENT_PERIOD_VALUE,
  LEETCODE_PROFILE_URL,
  LEETCODE_USERNAME,
  parseSubmissionCalendar,
  type DifficultyProgress,
  type LeetCodeDifficulty,
  type LeetCodeStatsErrorResponse,
  type LeetCodeStatsResponse,
} from "@/lib/leetcode";

const LEETCODE_GRAPHQL_ENDPOINT = "https://leetcode.com/graphql";
const LEETCODE_MIN_YEAR = 2015;
const REVALIDATE_SECONDS = 1800; // ~30 minutes

const LEETCODE_PROFILE_QUERY = `
  query getUserLeetCodeStats($username: String!, $year: Int) {
    allQuestionsCount {
      difficulty
      count
    }
    matchedUser(username: $username) {
      username
      profile {
        ranking
        realName
      }
      submitStats: submitStatsGlobal {
        acSubmissionNum {
          difficulty
          count
          submissions
        }
      }
      userCalendar(year: $year) {
        activeYears
        streak
        totalActiveDays
        submissionCalendar
      }
    }
    userContestRanking(username: $username) {
      attendedContestsCount
      rating
      globalRanking
      totalParticipants
      topPercentage
    }
  }
`;

interface LeetCodeDifficultyEntry {
  difficulty: string;
  count: number;
  submissions?: number;
}

interface LeetCodeGraphQLResponse {
  data?: {
    allQuestionsCount?: LeetCodeDifficultyEntry[];
    matchedUser?: {
      username: string;
      profile?: {
        ranking?: number | null;
        realName?: string | null;
      } | null;
      submitStats?: {
        acSubmissionNum?: LeetCodeDifficultyEntry[];
      } | null;
      userCalendar?: {
        activeYears?: number[];
        streak?: number | null;
        totalActiveDays?: number | null;
        submissionCalendar?: string | null;
      } | null;
    } | null;
    userContestRanking?: {
      attendedContestsCount?: number | null;
      rating?: number | null;
      globalRanking?: number | null;
      totalParticipants?: number | null;
      topPercentage?: number | null;
    } | null;
  };
  errors?: Array<{
    message: string;
  }>;
}

function errorResponse(
  body: LeetCodeStatsErrorResponse,
  status: number,
  extraHeaders?: HeadersInit
) {
  return NextResponse.json(body, {
    status,
    headers: {
      "Cache-Control": "no-store",
      ...extraHeaders,
    },
  });
}

const TARGET_DIFFICULTIES: LeetCodeDifficulty[] = ["Easy", "Medium", "Hard"];

export async function GET(request: NextRequest) {
  const rawYear = request.nextUrl.searchParams.get("year")?.trim() ?? "";
  const currentYear = new Date().getUTCFullYear();

  let selectedPeriod = LEETCODE_CURRENT_PERIOD_VALUE;
  let parsedYear: number | null = null;

  if (rawYear !== "" && rawYear !== LEETCODE_CURRENT_PERIOD_VALUE) {
    if (!/^\d{4}$/.test(rawYear)) {
      return errorResponse(
        {
          error: `Invalid year "${rawYear}". Provide a 4-digit year or "${LEETCODE_CURRENT_PERIOD_VALUE}".`,
          code: "INVALID_YEAR",
        },
        400
      );
    }

    parsedYear = Number(rawYear);
    if (
      !Number.isInteger(parsedYear) ||
      parsedYear < LEETCODE_MIN_YEAR ||
      parsedYear > currentYear
    ) {
      return errorResponse(
        {
          error: `Year must be between ${LEETCODE_MIN_YEAR} and ${currentYear}.`,
          code: "INVALID_YEAR",
        },
        400
      );
    }

    selectedPeriod = String(parsedYear);
  }

  try {
    const response = await fetch(LEETCODE_GRAPHQL_ENDPOINT, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        Accept: "application/json",
        Referer: "https://leetcode.com",
        Origin: "https://leetcode.com",
        "User-Agent": "neelabh-portfolio",
      },
      body: JSON.stringify({
        query: LEETCODE_PROFILE_QUERY,
        variables: {
          username: LEETCODE_USERNAME,
          ...(parsedYear !== null ? { year: parsedYear } : {}),
        },
      }),
      signal: AbortSignal.timeout(10_000),
      next: {
        revalidate: REVALIDATE_SECONDS,
        tags: ["leetcode-stats"],
      },
    });

    const retryAfterHeader = response.headers.get("retry-after");

    if (response.status === 429 || response.status === 403) {
      const parsedRetry = retryAfterHeader ? Number(retryAfterHeader) : 60;
      const retryAfterSeconds =
        Number.isFinite(parsedRetry) && parsedRetry > 0 ? parsedRetry : 60;

      return errorResponse(
        {
          error:
            "LeetCode API rate limit reached. Live statistics will resume shortly.",
          code: "RATE_LIMITED",
          retryAfterSeconds,
        },
        429,
        {
          "Retry-After": String(retryAfterSeconds),
        }
      );
    }

    if (!response.ok) {
      return errorResponse(
        {
          error: `LeetCode API returned an unexpected status (${response.status}).`,
          code: "LEETCODE_API_ERROR",
        },
        502
      );
    }

    let payload: LeetCodeGraphQLResponse;
    try {
      payload = (await response.json()) as LeetCodeGraphQLResponse;
    } catch {
      return errorResponse(
        {
          error: "Received an invalid response from LeetCode.",
          code: "LEETCODE_API_ERROR",
        },
        502
      );
    }

    if (payload.errors?.length && !payload.data?.matchedUser) {
      return errorResponse(
        {
          error:
            payload.errors[0]?.message ||
            "LeetCode GraphQL API returned an error.",
          code: "LEETCODE_API_ERROR",
        },
        502
      );
    }

    const matchedUser = payload.data?.matchedUser;
    if (!matchedUser) {
      return errorResponse(
        {
          error: `LeetCode user "${LEETCODE_USERNAME}" could not be found.`,
          code: "USER_NOT_FOUND",
        },
        404
      );
    }

    const allQuestionsMap = new Map<string, number>();
    for (const entry of payload.data?.allQuestionsCount ?? []) {
      if (entry.difficulty && typeof entry.count === "number") {
        allQuestionsMap.set(entry.difficulty, entry.count);
      }
    }

    const solvedMap = new Map<
      string,
      { count: number; submissions: number }
    >();
    for (const entry of matchedUser.submitStats?.acSubmissionNum ?? []) {
      if (entry.difficulty && typeof entry.count === "number") {
        solvedMap.set(entry.difficulty, {
          count: entry.count,
          submissions: entry.submissions ?? 0,
        });
      }
    }

    const allEntry = solvedMap.get("All");
    const difficulties: DifficultyProgress[] = TARGET_DIFFICULTIES.map(
      (difficulty) => {
        const solvedEntry = solvedMap.get(difficulty);
        const solved = solvedEntry?.count ?? 0;
        const total = allQuestionsMap.get(difficulty) ?? 0;
        const percentage =
          total > 0 ? Math.min(100, Math.round((solved / total) * 1000) / 10) : 0;

        return {
          difficulty,
          solved,
          total,
          submissions: solvedEntry?.submissions ?? 0,
          percentage,
        };
      }
    );

    const totalSolved =
      allEntry?.count ??
      difficulties.reduce((sum, item) => sum + item.solved, 0);
    const totalQuestions =
      allQuestionsMap.get("All") ??
      difficulties.reduce((sum, item) => sum + item.total, 0);
    const totalSubmissions =
      allEntry?.submissions ??
      difficulties.reduce((sum, item) => sum + item.submissions, 0);

    const rawRanking = matchedUser.profile?.ranking;
    const globalRanking =
      typeof rawRanking === "number" && rawRanking > 0 ? rawRanking : null;

    const rawContest = payload.data?.userContestRanking;
    const contest =
      rawContest && typeof rawContest.rating === "number"
        ? {
            rating: Math.round(rawContest.rating),
            globalRanking:
              typeof rawContest.globalRanking === "number" &&
              rawContest.globalRanking > 0
                ? rawContest.globalRanking
                : null,
            attendedContestsCount: rawContest.attendedContestsCount ?? 0,
            totalParticipants:
              typeof rawContest.totalParticipants === "number" &&
              rawContest.totalParticipants > 0
                ? rawContest.totalParticipants
                : null,
            topPercentage:
              typeof rawContest.topPercentage === "number"
                ? Math.round(rawContest.topPercentage * 10) / 10
                : null,
          }
        : null;

    const userCalendar = matchedUser.userCalendar;
    const availableYears = Array.from(
      new Set([currentYear, ...(userCalendar?.activeYears ?? [])])
    )
      .filter((y) => y >= LEETCODE_MIN_YEAR && y <= currentYear)
      .sort((a, b) => b - a);

    const { map: submissionMap, valid: calendarValid } =
      parseSubmissionCalendar(userCalendar?.submissionCalendar);

    const todayIso = new Date().toISOString().slice(0, 10);
    const builtCalendar = calendarValid
      ? buildLeetCodeCalendar(submissionMap, {
          year: parsedYear,
          todayIso,
        })
      : {
          totalSubmissions: 0,
          activeDays: 0,
          weeks: [],
          startDate: null,
          endDate: null,
        };

    const includeCurrentStreak =
      selectedPeriod === LEETCODE_CURRENT_PERIOD_VALUE ||
      parsedYear === currentYear;

    const currentStreak =
      includeCurrentStreak && calendarValid
        ? calculateCurrentStreak(submissionMap, todayIso)
        : null;

    const maxStreak =
      typeof userCalendar?.streak === "number" ? userCalendar.streak : null;
    const totalActiveDays =
      typeof userCalendar?.totalActiveDays === "number"
        ? userCalendar.totalActiveDays
        : calendarValid
          ? builtCalendar.activeDays
          : null;

    const data: LeetCodeStatsResponse = {
      username: matchedUser.username || LEETCODE_USERNAME,
      realName: matchedUser.profile?.realName?.trim() || null,
      profileUrl: LEETCODE_PROFILE_URL,
      selectedPeriod,
      availableYears,
      totalSolved,
      totalQuestions,
      totalSubmissions,
      difficulties,
      globalRanking,
      contest,
      streak: {
        current: currentStreak,
        max: maxStreak,
        totalActiveDays,
      },
      calendar: {
        available: calendarValid,
        ...builtCalendar,
      },
      fetchedAt: new Date().toISOString(),
    };

    return NextResponse.json(data, {
      status: 200,
      headers: {
        "Cache-Control": `public, s-maxage=${REVALIDATE_SECONDS}, stale-while-revalidate=${REVALIDATE_SECONDS * 2}`,
      },
    });
  } catch (error) {
    const isTimeout =
      error instanceof Error &&
      (error.name === "TimeoutError" || error.name === "AbortError");

    return errorResponse(
      {
        error: isTimeout
          ? "Request to LeetCode timed out. Please try again."
          : "Unable to reach LeetCode right now. Please try again shortly.",
        code: "LEETCODE_NETWORK_ERROR",
      },
      502
    );
  }
}
