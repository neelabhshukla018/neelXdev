import { NextRequest, NextResponse } from "next/server";

import {
  calculateContributionStats,
  GITHUB_PROFILE_URL,
  GITHUB_USERNAME,
  LAST_12_MONTHS_VALUE,
  type ContributionWeek,
  type GitHubContributionsErrorResponse,
  type GitHubContributionsResponse,
} from "@/lib/github";

const GITHUB_GRAPHQL_ENDPOINT = "https://api.github.com/graphql";
const GITHUB_MIN_YEAR = 2008;
const REVALIDATE_SECONDS = 300; // 5 minutes

const CONTRIBUTIONS_QUERY = `
  query GitHubContributions($login: String!, $from: DateTime, $to: DateTime) {
    user(login: $login) {
      login
      url
      contributionsCollection(from: $from, to: $to) {
        contributionYears
        contributionCalendar {
          totalContributions
          weeks {
            firstDay
            contributionDays {
              date
              weekday
              contributionCount
              contributionLevel
            }
          }
        }
      }
    }
  }
`;

interface GitHubGraphQLResponse {
  data?: {
    user: {
      login: string;
      url: string;
      contributionsCollection: {
        contributionYears: number[];
        contributionCalendar: {
          totalContributions: number;
          weeks: ContributionWeek[];
        };
      };
    } | null;
  };
  errors?: Array<{
    type?: string;
    message: string;
  }>;
  message?: string;
}

function errorResponse(
  body: GitHubContributionsErrorResponse,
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

export async function GET(request: NextRequest) {
  const token = process.env.GITHUB_TOKEN?.trim();

  if (!token) {
    return errorResponse(
      {
        error:
          "GitHub integration is not configured yet. Add GITHUB_TOKEN to your server environment variables to display live contributions.",
        code: "MISSING_GITHUB_TOKEN",
      },
      503
    );
  }

  const rawYear = request.nextUrl.searchParams.get("year")?.trim() ?? "";
  const currentYear = new Date().getUTCFullYear();

  let selectedPeriod = LAST_12_MONTHS_VALUE;
  let from: string | undefined;
  let to: string | undefined;
  let parsedYear: number | null = null;

  if (
    rawYear !== "" &&
    rawYear !== LAST_12_MONTHS_VALUE &&
    rawYear !== "last"
  ) {
    if (!/^\d{4}$/.test(rawYear)) {
      return errorResponse(
        {
          error: `Invalid year "${rawYear}". Provide a 4-digit year or "${LAST_12_MONTHS_VALUE}".`,
          code: "INVALID_YEAR",
        },
        400
      );
    }

    parsedYear = Number(rawYear);
    if (
      !Number.isInteger(parsedYear) ||
      parsedYear < GITHUB_MIN_YEAR ||
      parsedYear > currentYear
    ) {
      return errorResponse(
        {
          error: `Year must be between ${GITHUB_MIN_YEAR} and ${currentYear}.`,
          code: "INVALID_YEAR",
        },
        400
      );
    }

    selectedPeriod = String(parsedYear);
    from = `${parsedYear}-01-01T00:00:00Z`;
    to = `${parsedYear}-12-31T23:59:59Z`;
  }

  try {
    const response = await fetch(GITHUB_GRAPHQL_ENDPOINT, {
      method: "POST",
      headers: {
        Authorization: `Bearer ${token}`,
        "Content-Type": "application/json",
        Accept: "application/vnd.github+json",
        "User-Agent": "neelabh-portfolio",
      },
      body: JSON.stringify({
        query: CONTRIBUTIONS_QUERY,
        variables: {
          login: GITHUB_USERNAME,
          ...(from ? { from } : {}),
          ...(to ? { to } : {}),
        },
      }),
      signal: AbortSignal.timeout(10_000),
      next: {
        revalidate: REVALIDATE_SECONDS,
        tags: ["github-contributions"],
      },
    });

    const rateLimitRemaining = response.headers.get("x-ratelimit-remaining");
    const rateLimitReset = response.headers.get("x-ratelimit-reset");
    const retryAfterHeader = response.headers.get("retry-after");

    if (response.status === 401) {
      return errorResponse(
        {
          error:
            "GitHub API rejected the configured token. Please verify that GITHUB_TOKEN is valid and has not expired.",
          code: "INVALID_GITHUB_TOKEN",
        },
        503
      );
    }

    if (
      response.status === 429 ||
      (response.status === 403 && rateLimitRemaining === "0")
    ) {
      const retryAfterSeconds = retryAfterHeader
        ? Number(retryAfterHeader)
        : rateLimitReset
          ? Math.max(1, Number(rateLimitReset) - Math.floor(Date.now() / 1000))
          : 60;

      return errorResponse(
        {
          error:
            "GitHub API rate limit reached. Live contribution data will resume shortly.",
          code: "RATE_LIMITED",
          retryAfterSeconds: Number.isFinite(retryAfterSeconds)
            ? retryAfterSeconds
            : 60,
        },
        429,
        {
          "Retry-After": String(
            Number.isFinite(retryAfterSeconds) ? retryAfterSeconds : 60
          ),
        }
      );
    }

    if (!response.ok) {
      return errorResponse(
        {
          error: `GitHub API returned an unexpected status (${response.status}).`,
          code: "GITHUB_API_ERROR",
        },
        502
      );
    }

    const payload = (await response.json()) as GitHubGraphQLResponse;

    if (payload.errors?.length) {
      const isRateLimited = payload.errors.some(
        (err) => err.type === "RATE_LIMITED"
      );

      if (isRateLimited) {
        return errorResponse(
          {
            error:
              "GitHub GraphQL rate limit reached. Please try again in a few minutes.",
            code: "RATE_LIMITED",
            retryAfterSeconds: 60,
          },
          429
        );
      }

      return errorResponse(
        {
          error:
            payload.errors[0]?.message ||
            "GitHub GraphQL API returned an error.",
          code: "GITHUB_API_ERROR",
        },
        502
      );
    }

    const user = payload.data?.user;

    if (!user) {
      return errorResponse(
        {
          error: `GitHub user "${GITHUB_USERNAME}" could not be found.`,
          code: "USER_NOT_FOUND",
        },
        404
      );
    }

    const { contributionYears, contributionCalendar } =
      user.contributionsCollection;

    const weeks = contributionCalendar.weeks ?? [];
    const flattenedDays = weeks.flatMap((w) => w.contributionDays);
    const startDate = flattenedDays[0]?.date ?? null;
    const endDate = flattenedDays[flattenedDays.length - 1]?.date ?? null;

    const availableYears = Array.from(
      new Set([currentYear, ...(contributionYears ?? [])])
    )
      .filter((y) => y >= GITHUB_MIN_YEAR && y <= currentYear)
      .sort((a, b) => b - a);

    const includeCurrentStreak =
      selectedPeriod === LAST_12_MONTHS_VALUE || parsedYear === currentYear;

    const todayIso =
      selectedPeriod === LAST_12_MONTHS_VALUE && endDate
        ? endDate
        : new Date().toISOString().slice(0, 10);

    const stats = calculateContributionStats(
      weeks,
      contributionCalendar.totalContributions,
      {
        includeCurrentStreak,
        todayIso,
      }
    );

    const data: GitHubContributionsResponse = {
      username: user.login || GITHUB_USERNAME,
      profileUrl: user.url || GITHUB_PROFILE_URL,
      selectedPeriod,
      availableYears,
      totalContributions: contributionCalendar.totalContributions,
      weeks,
      stats,
      range: {
        startDate,
        endDate,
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
          ? "Request to GitHub timed out. Please try again."
          : "Unable to reach GitHub right now. Please check your connection and try again.",
        code: "GITHUB_NETWORK_ERROR",
      },
      502
    );
  }
}
