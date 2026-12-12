export type ContributionLevel =
  | "NONE"
  | "FIRST_QUARTILE"
  | "SECOND_QUARTILE"
  | "THIRD_QUARTILE"
  | "FOURTH_QUARTILE";

export interface ContributionDay {
  date: string; // YYYY-MM-DD
  weekday: number; // 0 (Sunday) .. 6 (Saturday)
  contributionCount: number;
  contributionLevel: ContributionLevel;
}

export interface ContributionWeek {
  firstDay: string;
  contributionDays: ContributionDay[];
}

export interface ContributionStats {
  totalContributions: number;
  activeDays: number;
  longestStreak: number;
  currentStreak: number | null;
  bestDay: {
    date: string;
    count: number;
  } | null;
}

export interface GitHubContributionsResponse {
  username: string;
  profileUrl: string;
  selectedPeriod: string; // "last-12-months" or YYYY
  availableYears: number[];
  totalContributions: number;
  weeks: ContributionWeek[];
  stats: ContributionStats;
  range: {
    startDate: string | null;
    endDate: string | null;
  };
  fetchedAt: string;
}

export interface GitHubContributionsErrorResponse {
  error: string;
  code:
    | "MISSING_GITHUB_TOKEN"
    | "INVALID_YEAR"
    | "RATE_LIMITED"
    | "INVALID_GITHUB_TOKEN"
    | "USER_NOT_FOUND"
    | "GITHUB_API_ERROR"
    | "GITHUB_NETWORK_ERROR";
  retryAfterSeconds?: number;
}

export const GITHUB_USERNAME = "neelabhshukla018";
export const GITHUB_PROFILE_URL = `https://github.com/${GITHUB_USERNAME}`;
export const LAST_12_MONTHS_VALUE = "last-12-months";

const MS_PER_DAY = 86_400_000;

function parseUtcDateMs(dateStr: string): number {
  return Date.parse(`${dateStr}T00:00:00Z`);
}

/**
 * Computes accurate contribution statistics from GitHub contribution weeks.
 * Future dates (after `todayIso`) are excluded from streak calculations so
 * upcoming empty days in the current calendar year do not reset streaks.
 */
export function calculateContributionStats(
  weeks: ContributionWeek[],
  totalContributions: number,
  options: {
    includeCurrentStreak: boolean;
    todayIso?: string;
  }
): ContributionStats {
  const todayIso = options.todayIso ?? new Date().toISOString().slice(0, 10);

  const days = weeks
    .flatMap((week) => week.contributionDays)
    .filter((day) => day.date <= todayIso)
    .sort((a, b) => a.date.localeCompare(b.date));

  let activeDays = 0;
  let longestStreak = 0;
  let runningStreak = 0;
  let previousDayMs: number | null = null;
  let bestDay: ContributionStats["bestDay"] = null;

  for (const day of days) {
    const dayMs = parseUtcDateMs(day.date);

    if (day.contributionCount > 0) {
      activeDays += 1;

      if (
        previousDayMs !== null &&
        dayMs - previousDayMs === MS_PER_DAY &&
        runningStreak > 0
      ) {
        runningStreak += 1;
      } else {
        runningStreak = 1;
      }

      if (runningStreak > longestStreak) {
        longestStreak = runningStreak;
      }

      if (!bestDay || day.contributionCount > bestDay.count) {
        bestDay = {
          date: day.date,
          count: day.contributionCount,
        };
      }
    } else {
      runningStreak = 0;
    }

    previousDayMs = dayMs;
  }

  let currentStreak: number | null = null;

  if (options.includeCurrentStreak) {
    currentStreak = 0;

    if (days.length > 0) {
      let anchorIndex = days.length - 1;

      // If today has 0 contributions so far, check if yesterday ended an active streak.
      if (
        days[anchorIndex].contributionCount === 0 &&
        anchorIndex > 0 &&
        days[anchorIndex - 1].contributionCount > 0 &&
        parseUtcDateMs(days[anchorIndex].date) -
          parseUtcDateMs(days[anchorIndex - 1].date) ===
          MS_PER_DAY
      ) {
        anchorIndex -= 1;
      }

      if (days[anchorIndex].contributionCount > 0) {
        currentStreak = 1;
        for (let i = anchorIndex - 1; i >= 0; i--) {
          const nextMs = parseUtcDateMs(days[i + 1].date);
          const curMs = parseUtcDateMs(days[i].date);
          if (
            days[i].contributionCount > 0 &&
            nextMs - curMs === MS_PER_DAY
          ) {
            currentStreak += 1;
          } else {
            break;
          }
        }
      }
    }
  }

  return {
    totalContributions,
    activeDays,
    longestStreak,
    currentStreak,
    bestDay,
  };
}
