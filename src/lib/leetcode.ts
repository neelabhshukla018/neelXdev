export type LeetCodeDifficulty = "Easy" | "Medium" | "Hard";

export type LeetCodeCalendarLevel =
  | "NONE"
  | "FIRST_QUARTILE"
  | "SECOND_QUARTILE"
  | "THIRD_QUARTILE"
  | "FOURTH_QUARTILE";

export interface DifficultyProgress {
  difficulty: LeetCodeDifficulty;
  solved: number;
  total: number;
  submissions: number;
  percentage: number;
}

export interface LeetCodeCalendarDay {
  date: string; // YYYY-MM-DD
  weekday: number; // 0 (Sunday) .. 6 (Saturday)
  submissionCount: number;
  level: LeetCodeCalendarLevel;
}

export interface LeetCodeCalendarWeek {
  firstDay: string;
  days: LeetCodeCalendarDay[];
}

export interface LeetCodeContestStats {
  rating: number;
  globalRanking: number | null;
  attendedContestsCount: number;
  totalParticipants: number | null;
  topPercentage: number | null;
}

export interface LeetCodeStreakStats {
  current: number | null;
  max: number | null;
  totalActiveDays: number | null;
}

export interface LeetCodeCalendarData {
  available: boolean;
  totalSubmissions: number;
  activeDays: number;
  weeks: LeetCodeCalendarWeek[];
  startDate: string | null;
  endDate: string | null;
}

export interface LeetCodeStatsResponse {
  username: string;
  realName: string | null;
  profileUrl: string;
  selectedPeriod: string; // "current" or YYYY
  availableYears: number[];
  totalSolved: number;
  totalQuestions: number;
  totalSubmissions: number;
  difficulties: DifficultyProgress[];
  globalRanking: number | null;
  contest: LeetCodeContestStats | null;
  streak: LeetCodeStreakStats;
  calendar: LeetCodeCalendarData;
  fetchedAt: string;
}

export interface LeetCodeStatsErrorResponse {
  error: string;
  code:
    | "INVALID_YEAR"
    | "RATE_LIMITED"
    | "USER_NOT_FOUND"
    | "LEETCODE_API_ERROR"
    | "LEETCODE_NETWORK_ERROR";
  retryAfterSeconds?: number;
}

export const LEETCODE_USERNAME = "neelabhshukla018";
export const LEETCODE_PROFILE_URL = `https://leetcode.com/u/${LEETCODE_USERNAME}/`;
export const LEETCODE_CURRENT_PERIOD_VALUE = "current";

const MS_PER_DAY = 86_400_000;

function formatUtcDate(ms: number): string {
  return new Date(ms).toISOString().slice(0, 10);
}

function parseUtcDateMs(dateStr: string): number {
  return Date.parse(`${dateStr}T00:00:00Z`);
}

export function getSubmissionLevel(count: number): LeetCodeCalendarLevel {
  if (count <= 0) return "NONE";
  if (count === 1) return "FIRST_QUARTILE";
  if (count <= 3) return "SECOND_QUARTILE";
  if (count <= 5) return "THIRD_QUARTILE";
  return "FOURTH_QUARTILE";
}

/**
 * Parses LeetCode's JSON-encoded submissionCalendar (`{ [unixSeconds]: count }`)
 * into a date-keyed (`YYYY-MM-DD`) map of submission counts.
 */
export function parseSubmissionCalendar(
  rawCalendar: string | null | undefined
): { map: Map<string, number>; valid: boolean } {
  if (!rawCalendar || typeof rawCalendar !== "string") {
    return { map: new Map(), valid: false };
  }

  try {
    const parsed = JSON.parse(rawCalendar) as unknown;
    if (!parsed || typeof parsed !== "object" || Array.isArray(parsed)) {
      return { map: new Map(), valid: false };
    }

    const map = new Map<string, number>();

    for (const [rawTimestamp, rawCount] of Object.entries(parsed)) {
      const timestampSec = Number(rawTimestamp);
      const count = Number(rawCount);

      if (
        !Number.isFinite(timestampSec) ||
        timestampSec <= 0 ||
        !Number.isFinite(count) ||
        count < 0
      ) {
        continue;
      }

      const dateStr = formatUtcDate(timestampSec * 1000);
      map.set(dateStr, (map.get(dateStr) ?? 0) + Math.floor(count));
    }

    return { map, valid: true };
  } catch {
    return { map: new Map(), valid: false };
  }
}

/**
 * Builds Sunday-to-Saturday calendar weeks for either a full calendar year
 * or the rolling last 52 weeks ending on `todayIso`.
 */
export function buildLeetCodeCalendar(
  submissionMap: Map<string, number>,
  options: {
    year?: number | null;
    todayIso?: string;
  } = {}
): Omit<LeetCodeCalendarData, "available"> {
  const todayIso = options.todayIso ?? new Date().toISOString().slice(0, 10);

  let rangeStartMs: number;
  let rangeEndMs: number;

  if (options.year) {
    rangeStartMs = parseUtcDateMs(`${options.year}-01-01`);
    rangeEndMs = parseUtcDateMs(`${options.year}-12-31`);
  } else {
    rangeEndMs = parseUtcDateMs(todayIso);
    rangeStartMs = rangeEndMs - 364 * MS_PER_DAY;
  }

  const startWeekday = new Date(rangeStartMs).getUTCDay();
  const gridStartMs = rangeStartMs - startWeekday * MS_PER_DAY;

  const endWeekday = new Date(rangeEndMs).getUTCDay();
  const gridEndMs = rangeEndMs + (6 - endWeekday) * MS_PER_DAY;

  const weeks: LeetCodeCalendarWeek[] = [];
  let currentWeekDays: LeetCodeCalendarDay[] = [];
  let currentWeekFirstDay = formatUtcDate(gridStartMs);
  let totalSubmissions = 0;
  let activeDays = 0;

  for (let ms = gridStartMs; ms <= gridEndMs; ms += MS_PER_DAY) {
    const dateStr = formatUtcDate(ms);
    const weekday = new Date(ms).getUTCDay();
    const inRange = ms >= rangeStartMs && ms <= rangeEndMs;

    if (weekday === 0 && currentWeekDays.length > 0) {
      weeks.push({
        firstDay: currentWeekFirstDay,
        days: currentWeekDays,
      });
      currentWeekDays = [];
      currentWeekFirstDay = dateStr;
    }

    if (inRange) {
      const submissionCount = submissionMap.get(dateStr) ?? 0;
      if (submissionCount > 0) {
        activeDays += 1;
        totalSubmissions += submissionCount;
      }
      currentWeekDays.push({
        date: dateStr,
        weekday,
        submissionCount,
        level: getSubmissionLevel(submissionCount),
      });
    }
  }

  if (currentWeekDays.length > 0) {
    weeks.push({
      firstDay: currentWeekFirstDay,
      days: currentWeekDays,
    });
  }

  return {
    totalSubmissions,
    activeDays,
    weeks,
    startDate: formatUtcDate(rangeStartMs),
    endDate: formatUtcDate(rangeEndMs),
  };
}

/**
 * Computes the active daily submission streak ending today (or yesterday if
 * no submission has been recorded yet today).
 */
export function calculateCurrentStreak(
  submissionMap: Map<string, number>,
  todayIso: string = new Date().toISOString().slice(0, 10)
): number {
  let cursorMs = parseUtcDateMs(todayIso);
  const todayCount = submissionMap.get(formatUtcDate(cursorMs)) ?? 0;

  if (todayCount === 0) {
    const yesterdayMs = cursorMs - MS_PER_DAY;
    const yesterdayCount = submissionMap.get(formatUtcDate(yesterdayMs)) ?? 0;
    if (yesterdayCount === 0) {
      return 0;
    }
    cursorMs = yesterdayMs;
  }

  let streak = 0;
  while ((submissionMap.get(formatUtcDate(cursorMs)) ?? 0) > 0) {
    streak += 1;
    cursorMs -= MS_PER_DAY;
  }

  return streak;
}
