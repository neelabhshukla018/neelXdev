"use client";

import { useCallback, useEffect, useMemo, useRef, useState } from "react";
import {
  AlertCircle,
  Calendar,
  ChevronDown,
  Flame,
  GitCommitHorizontal,
  RefreshCw,
  Sparkles,
  Trophy,
} from "lucide-react";
import { FaGithub } from "react-icons/fa";

import {
  GITHUB_PROFILE_URL,
  GITHUB_USERNAME,
  LAST_12_MONTHS_VALUE,
  type ContributionDay,
  type ContributionLevel,
  type ContributionWeek,
  type GitHubContributionsErrorResponse,
  type GitHubContributionsResponse,
} from "@/lib/github";
import { cn } from "@/lib/utils";

interface GitHubContributionGraphProps {
  username?: string;
  profileUrl?: string;
  initialPeriod?: string;
  className?: string;
}

const WEEKDAY_LABELS = [
  { row: 0, label: "Sun", visible: false },
  { row: 1, label: "Mon", visible: true },
  { row: 2, label: "Tue", visible: false },
  { row: 3, label: "Wed", visible: true },
  { row: 4, label: "Thu", visible: false },
  { row: 5, label: "Fri", visible: true },
  { row: 6, label: "Sat", visible: false },
] as const;

const LEVEL_ORDER: ContributionLevel[] = [
  "NONE",
  "FIRST_QUARTILE",
  "SECOND_QUARTILE",
  "THIRD_QUARTILE",
  "FOURTH_QUARTILE",
];

const LEVEL_STYLES: Record<ContributionLevel, string> = {
  NONE: "bg-[#F0EAE0] border-[#E5E0D8] dark:bg-[#2A2825] dark:border-[#FAF9F6]/10",
  FIRST_QUARTILE:
    "bg-[#F3D5C8] border-[#E8C0AE] dark:bg-[#5C382C] dark:border-[#78493A]",
  SECOND_QUARTILE:
    "bg-[#E8A88F] border-[#DC9478] dark:bg-[#8F4F39] dark:border-[#AD6147]",
  THIRD_QUARTILE:
    "bg-[#D97757] border-[#C56343] dark:bg-[#C46849] dark:border-[#D97757]",
  FOURTH_QUARTILE:
    "bg-[#A84E32] border-[#8E3F26] dark:bg-[#E58A6B] dark:border-[#F2A388]",
};

const MONTH_NAMES = [
  "Jan",
  "Feb",
  "Mar",
  "Apr",
  "May",
  "Jun",
  "Jul",
  "Aug",
  "Sep",
  "Oct",
  "Nov",
  "Dec",
];

function formatFullDate(dateStr: string): string {
  const date = new Date(`${dateStr}T00:00:00Z`);
  return new Intl.DateTimeFormat("en-US", {
    weekday: "short",
    month: "short",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  }).format(date);
}

function formatShortDate(dateStr: string): string {
  const date = new Date(`${dateStr}T00:00:00Z`);
  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    timeZone: "UTC",
  }).format(date);
}

function formatContributionLabel(count: number, dateStr: string): string {
  const countText =
    count === 0
      ? "No contributions"
      : `${count} ${count === 1 ? "contribution" : "contributions"}`;
  return `${countText} on ${formatFullDate(dateStr)}`;
}

interface MonthLabel {
  weekIndex: number;
  label: string;
}

function getMonthLabels(weeks: ContributionWeek[]): MonthLabel[] {
  const labels: MonthLabel[] = [];
  let lastMonthKey = "";

  weeks.forEach((week, weekIndex) => {
    const firstDateStr = week.contributionDays[0]?.date ?? week.firstDay;
    if (!firstDateStr) return;

    const monthKey = firstDateStr.slice(0, 7); // YYYY-MM
    if (monthKey === lastMonthKey) return;

    const monthIdx = Number(firstDateStr.slice(5, 7)) - 1;
    const label = MONTH_NAMES[monthIdx];
    if (!label) return;

    // Avoid crowding if the very first partial column is < 2 weeks before the next month.
    if (labels.length > 0 && weekIndex - labels[labels.length - 1].weekIndex < 2) {
      labels[labels.length - 1] = { weekIndex, label };
    } else {
      labels.push({ weekIndex, label });
    }

    lastMonthKey = monthKey;
  });

  return labels;
}

function buildAlignedWeekColumns(
  weeks: ContributionWeek[]
): Array<Array<ContributionDay | null>> {
  return weeks.map((week) => {
    const column: Array<ContributionDay | null> = Array(7).fill(null);

    for (const day of week.contributionDays) {
      const weekday =
        typeof day.weekday === "number" && day.weekday >= 0 && day.weekday <= 6
          ? day.weekday
          : new Date(`${day.date}T00:00:00Z`).getUTCDay();
      column[weekday] = day;
    }

    return column;
  });
}

function GraphSkeleton() {
  const skeletonWeeks = 53;
  const skeletonRows = 7;

  return (
    <div
      aria-busy="true"
      aria-label="Loading GitHub contribution calendar"
      className="space-y-6 animate-pulse"
    >
      {/* Top Toolbar Skeleton */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="space-y-2">
          <div className="h-5 w-64 rounded-lg bg-[#F0EAE0] dark:bg-[#3D3A36]" />
          <div className="h-3.5 w-44 rounded-md bg-[#F0EAE0]/80 dark:bg-[#3D3A36]/80" />
        </div>
        <div className="h-10 w-40 rounded-xl bg-[#F0EAE0] dark:bg-[#3D3A36]" />
      </div>

      {/* Calendar Skeleton */}
      <div className="rounded-2xl border border-[#E5E0D8] bg-[#FAF9F6] p-4 sm:p-5 dark:border-[#FAF9F6]/10 dark:bg-[#262624]/60">
        <div className="mb-3 flex gap-8 pl-9">
          {Array.from({ length: 12 }).map((_, idx) => (
            <div
              key={idx}
              className="h-3 w-7 rounded bg-[#F0EAE0] dark:bg-[#3D3A36]"
            />
          ))}
        </div>
        <div className="overflow-x-auto pb-2">
          <div className="inline-flex gap-[3.5px]">
            <div className="mr-2 flex flex-col justify-between py-1">
              {["Mon", "Wed", "Fri"].map((d) => (
                <div
                  key={d}
                  className="h-3 w-6 rounded bg-[#F0EAE0] dark:bg-[#3D3A36]"
                />
              ))}
            </div>
            {Array.from({ length: skeletonWeeks }).map((_, weekIdx) => (
              <div key={weekIdx} className="flex flex-col gap-[3.5px]">
                {Array.from({ length: skeletonRows }).map((_, dayIdx) => (
                  <div
                    key={dayIdx}
                    className="h-[13px] w-[13px] rounded-[3px] bg-[#F0EAE0] dark:bg-[#3D3A36]"
                  />
                ))}
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Stats Skeleton */}
      <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
        {Array.from({ length: 4 }).map((_, idx) => (
          <div
            key={idx}
            className="rounded-2xl border border-[#E5E0D8] bg-[#FAF9F6] p-4 dark:border-[#FAF9F6]/10 dark:bg-[#262624]/60"
          >
            <div className="h-3.5 w-24 rounded bg-[#F0EAE0] dark:bg-[#3D3A36]" />
            <div className="mt-3 h-7 w-16 rounded-md bg-[#F0EAE0] dark:bg-[#3D3A36]" />
            <div className="mt-2 h-3 w-28 rounded bg-[#F0EAE0]/70 dark:bg-[#3D3A36]/70" />
          </div>
        ))}
      </div>
    </div>
  );
}

interface HoveredTooltipState {
  day: ContributionDay;
  left: number;
  top: number;
}

export function GitHubContributionGraph({
  username = GITHUB_USERNAME,
  profileUrl = GITHUB_PROFILE_URL,
  initialPeriod = LAST_12_MONTHS_VALUE,
  className,
}: GitHubContributionGraphProps) {
  const [selectedPeriod, setSelectedPeriod] = useState<string>(initialPeriod);
  const [data, setData] = useState<GitHubContributionsResponse | null>(null);
  const [knownYears, setKnownYears] = useState<number[]>(() => {
    const currentYear = new Date().getUTCFullYear();
    return [currentYear, currentYear - 1, currentYear - 2];
  });
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<GitHubContributionsErrorResponse | null>(
    null
  );
  const [tooltip, setTooltip] = useState<HoveredTooltipState | null>(null);
  const [reloadNonce, setReloadNonce] = useState<number>(0);

  const cardRef = useRef<HTMLDivElement | null>(null);

  const triggerReload = useCallback((nextPeriod: string) => {
    setLoading(true);
    setError(null);
    setTooltip(null);
    if (nextPeriod === selectedPeriod) {
      setReloadNonce((n) => n + 1);
    } else {
      setSelectedPeriod(nextPeriod);
    }
  }, [selectedPeriod]);

  useEffect(() => {
    const controller = new AbortController();

    async function loadContributions() {
      try {
        const params = new URLSearchParams();
        if (selectedPeriod && selectedPeriod !== LAST_12_MONTHS_VALUE) {
          params.set("year", selectedPeriod);
        }

        const queryString = params.toString();
        const url = queryString
          ? `/api/github/contributions?${queryString}`
          : "/api/github/contributions";

        const response = await fetch(url, {
          signal: controller.signal,
        });

        const payload = await response.json();

        if (controller.signal.aborted) return;

        if (!response.ok) {
          setError(payload as GitHubContributionsErrorResponse);
          setLoading(false);
          return;
        }

        const typed = payload as GitHubContributionsResponse;
        setData(typed);
        setError(null);
        if (typed.availableYears?.length) {
          setKnownYears(typed.availableYears);
        }
        setLoading(false);
      } catch (err) {
        if (err instanceof DOMException && err.name === "AbortError") {
          return;
        }
        if (controller.signal.aborted) return;
        setError({
          error:
            "Unable to load GitHub contribution data right now. Please try again.",
          code: "GITHUB_NETWORK_ERROR",
        });
        setLoading(false);
      }
    }

    void loadContributions();

    return () => {
      controller.abort();
    };
  }, [selectedPeriod, reloadNonce]);

  const weeks = useMemo(() => data?.weeks ?? [], [data]);
  const alignedColumns = useMemo(() => buildAlignedWeekColumns(weeks), [weeks]);
  const monthLabels = useMemo(() => getMonthLabels(weeks), [weeks]);

  const monthLabelByWeekIndex = useMemo(() => {
    const map = new Map<number, string>();
    for (const item of monthLabels) {
      map.set(item.weekIndex, item.label);
    }
    return map;
  }, [monthLabels]);

  const periodLabel =
    selectedPeriod === LAST_12_MONTHS_VALUE
      ? "the last 12 months"
      : selectedPeriod;

  const showTooltipForElement = useCallback(
    (day: ContributionDay, target: HTMLElement) => {
      const container = cardRef.current;
      if (!container) return;

      const containerRect = container.getBoundingClientRect();
      const cellRect = target.getBoundingClientRect();

      const rawLeft =
        cellRect.left - containerRect.left + cellRect.width / 2;
      const clampedLeft = Math.max(
        110,
        Math.min(containerRect.width - 110, rawLeft)
      );
      const top = cellRect.top - containerRect.top - 10;

      setTooltip({
        day,
        left: clampedLeft,
        top,
      });
    },
    []
  );

  const hideTooltip = useCallback(() => {
    setTooltip(null);
  }, []);

  const isInitialLoading = loading && !data && !error;
  const isRefetching = loading && Boolean(data);

  return (
    <div
      ref={cardRef}
      className={cn(
        "relative rounded-3xl border border-[#E5E0D8] bg-[#FFFFFF] p-5 shadow-[0_12px_40px_rgba(38,38,36,0.05)] transition-colors duration-300 sm:p-7 lg:p-8 dark:border-[#FAF9F6]/12 dark:bg-[#33312E] dark:shadow-[0_16px_44px_rgba(0,0,0,0.28)]",
        className
      )}
    >
      {/* Floating Tooltip */}
      {tooltip && (
        <div
          role="tooltip"
          style={{
            left: `${tooltip.left}px`,
            top: `${tooltip.top}px`,
          }}
          className="pointer-events-none absolute z-30 -translate-x-1/2 -translate-y-full whitespace-nowrap rounded-lg border border-[#E5E0D8] bg-[#262624] px-3 py-1.5 text-xs font-medium text-[#FAF9F6] shadow-lg dark:border-[#FAF9F6]/15 dark:bg-[#FAF9F6] dark:text-[#262624]"
        >
          <span className="font-semibold text-[#D97757]">
            {tooltip.day.contributionCount === 0
              ? "No contributions"
              : `${tooltip.day.contributionCount} ${
                  tooltip.day.contributionCount === 1
                    ? "contribution"
                    : "contributions"
                }`}
          </span>{" "}
          <span className="opacity-85">
            on {formatFullDate(tooltip.day.date)}
          </span>
        </div>
      )}

      {isInitialLoading ? (
        <GraphSkeleton />
      ) : error && !data ? (
        /* Error State */
        <div
          role="alert"
          className="flex flex-col items-center justify-center rounded-2xl border border-[#E5E0D8] bg-[#FAF9F6] px-6 py-12 text-center dark:border-[#FAF9F6]/10 dark:bg-[#262624]/70"
        >
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-[#D97757]/30 bg-[#D97757]/10 text-[#D97757]">
            <AlertCircle className="h-6 w-6" />
          </div>

          <h3 className="mt-4 font-serif text-xl font-semibold text-[#262624] dark:text-[#FAF9F6]">
            {error.code === "MISSING_GITHUB_TOKEN"
              ? "GitHub Token Configuration Required"
              : "Unable to Load GitHub Activity"}
          </h3>

          <p className="mt-2 max-w-lg text-sm leading-6 text-[#827D75] dark:text-[#A39D94]">
            {error.error}
          </p>

          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
            <button
              type="button"
              onClick={() => triggerReload(selectedPeriod)}
              className="inline-flex items-center gap-2 rounded-xl border border-[#E5E0D8] bg-[#FFFFFF] px-4 py-2.5 text-sm font-medium text-[#262624] transition-all hover:border-[#D97757]/60 hover:bg-[#F0EAE0] dark:border-[#FAF9F6]/12 dark:bg-[#33312E] dark:text-[#FAF9F6] dark:hover:border-[#D97757]/60 dark:hover:bg-[#3D3A36]"
            >
              <RefreshCw className="h-4 w-4 text-[#D97757]" />
              <span>Retry</span>
            </button>

            <a
              href={profileUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-xl bg-[#262624] px-4 py-2.5 text-sm font-medium text-[#FAF9F6] transition-all hover:bg-[#D97757] dark:bg-[#FAF9F6] dark:text-[#262624] dark:hover:bg-[#D97757] dark:hover:text-[#FAF9F6]"
            >
              <FaGithub className="h-4 w-4" />
              <span>View GitHub Profile →</span>
            </a>
          </div>
        </div>
      ) : (
        <div className="space-y-6">
          {/* Header Bar: Summary + Year Selector */}
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <div className="flex flex-wrap items-baseline gap-x-2 gap-y-1">
                <span className="font-serif text-xl font-semibold text-[#262624] sm:text-2xl dark:text-[#FAF9F6]">
                  {(data?.totalContributions ?? 0).toLocaleString()}{" "}
                  {(data?.totalContributions ?? 0) === 1
                    ? "contribution"
                    : "contributions"}
                </span>
                <span className="text-sm text-[#827D75] dark:text-[#A39D94]">
                  in {periodLabel}
                </span>
              </div>

              <div className="mt-1 flex flex-wrap items-center gap-2 text-xs text-[#827D75] dark:text-[#A39D94]">
                <span className="inline-flex items-center gap-1.5 font-mono">
                  <FaGithub className="h-3.5 w-3.5 text-[#D97757]" />@{username}
                </span>
                {data?.range.startDate && data?.range.endDate && (
                  <>
                    <span aria-hidden="true">•</span>
                    <span>
                      {formatShortDate(data.range.startDate)} –{" "}
                      {formatFullDate(data.range.endDate)}
                    </span>
                  </>
                )}
              </div>
            </div>

            {/* Year Selector Dropdown */}
            <div className="flex items-center gap-3 self-start sm:self-auto">
              <label
                htmlFor="github-year-select"
                className="sr-only"
              >
                Select contribution time period
              </label>

              <div className="relative">
                <Calendar
                  aria-hidden="true"
                  className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#D97757]"
                />
                <select
                  id="github-year-select"
                  value={selectedPeriod}
                  onChange={(e) => triggerReload(e.target.value)}
                  disabled={loading}
                  aria-label="Select GitHub contribution year"
                  className="h-10 appearance-none rounded-xl border border-[#E5E0D8] bg-[#FAF9F6] pl-10 pr-9 text-sm font-medium text-[#262624] transition-colors focus:border-[#D97757] focus:outline-none focus:ring-2 focus:ring-[#D97757]/25 disabled:opacity-60 dark:border-[#FAF9F6]/15 dark:bg-[#262624] dark:text-[#FAF9F6] dark:focus:border-[#D97757]"
                >
                  <option value={LAST_12_MONTHS_VALUE}>Last 12 months</option>
                  {knownYears.map((year) => (
                    <option key={year} value={String(year)}>
                      {year}
                    </option>
                  ))}
                </select>
                <ChevronDown
                  aria-hidden="true"
                  className="pointer-events-none absolute right-3 top-1/2 h-4 w-4 -translate-y-1/2 text-[#827D75] dark:text-[#A39D94]"
                />
              </div>
            </div>
          </div>

          {/* Inline Error Banner when switching periods while previous data is visible */}
          {error && data && (
            <div
              role="alert"
              className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[#D97757]/40 bg-[#D97757]/10 px-4 py-3 text-sm text-[#262624] dark:text-[#FAF9F6]"
            >
              <div className="flex items-center gap-2">
                <AlertCircle className="h-4 w-4 shrink-0 text-[#D97757]" />
                <span>{error.error}</span>
              </div>
              <button
                type="button"
                onClick={() => triggerReload(selectedPeriod)}
                className="inline-flex items-center gap-1.5 rounded-lg bg-[#FFFFFF] px-3 py-1 text-xs font-medium text-[#262624] border border-[#E5E0D8] hover:border-[#D97757] dark:bg-[#33312E] dark:text-[#FAF9F6] dark:border-[#FAF9F6]/15"
              >
                <RefreshCw className="h-3.5 w-3.5 text-[#D97757]" />
                <span>Retry</span>
              </button>
            </div>
          )}

          {/* Heatmap Container */}
          <div className="relative rounded-2xl border border-[#E5E0D8] bg-[#FAF9F6] p-4 sm:p-5 dark:border-[#FAF9F6]/10 dark:bg-[#262624]/75">
            {isRefetching && (
              <div
                aria-label="Updating contribution data"
                className="absolute inset-0 z-20 flex items-center justify-center rounded-2xl bg-[#FAF9F6]/65 backdrop-blur-[1px] dark:bg-[#262624]/65"
              >
                <div className="inline-flex items-center gap-2 rounded-full border border-[#E5E0D8] bg-[#FFFFFF] px-3.5 py-1.5 text-xs font-medium text-[#262624] shadow-sm dark:border-[#FAF9F6]/15 dark:bg-[#33312E] dark:text-[#FAF9F6]">
                  <RefreshCw className="h-3.5 w-3.5 animate-spin text-[#D97757]" />
                  <span>Loading {periodLabel}...</span>
                </div>
              </div>
            )}

            {alignedColumns.length === 0 ? (
              <div className="py-10 text-center text-sm text-[#827D75] dark:text-[#A39D94]">
                No calendar data available for {periodLabel}.
              </div>
            ) : (
              <>
                <div className="overflow-x-auto pb-2">
                  <div className="mx-auto w-max">
                    {/* Month Labels Row */}
                    <div className="mb-2 flex items-center pl-8 sm:pl-9">
                      <div className="flex gap-[3px] sm:gap-[3.5px]">
                        {alignedColumns.map((_, weekIdx) => {
                          const monthLabel = monthLabelByWeekIndex.get(weekIdx);
                          return (
                            <div
                              key={weekIdx}
                              className="relative h-4 w-[12px] sm:w-[13px] text-[11px] font-medium text-[#827D75] dark:text-[#A39D94]"
                            >
                              {monthLabel && (
                                <span className="absolute left-0 top-0 whitespace-nowrap leading-none">
                                  {monthLabel}
                                </span>
                              )}
                            </div>
                          );
                        })}
                      </div>
                    </div>

                    {/* Grid: Weekday Labels + Week Columns */}
                    <div
                      role="grid"
                      aria-label={`GitHub contribution calendar for ${periodLabel}`}
                      className="flex items-start"
                    >
                      {/* Weekday Labels */}
                      <div
                        aria-hidden="true"
                        className="mr-2 flex w-6 flex-col gap-[3px] text-right text-[11px] font-medium text-[#827D75] sm:mr-2.5 sm:w-7 sm:gap-[3.5px] dark:text-[#A39D94]"
                      >
                        {WEEKDAY_LABELS.map((item) => (
                          <div
                            key={item.row}
                            className="flex h-[12px] items-center justify-end sm:h-[13px]"
                          >
                            {item.visible ? item.label : ""}
                          </div>
                        ))}
                      </div>

                      {/* Week Columns */}
                      <div className="flex gap-[3px] sm:gap-[3.5px]">
                        {alignedColumns.map((column, weekIdx) => (
                          <div
                            key={weeks[weekIdx]?.firstDay ?? weekIdx}
                            role="row"
                            className="flex flex-col gap-[3px] sm:gap-[3.5px]"
                          >
                            {column.map((day, dayIdx) =>
                              day ? (
                                <button
                                  key={day.date}
                                  type="button"
                                  role="gridcell"
                                  aria-label={formatContributionLabel(
                                    day.contributionCount,
                                    day.date
                                  )}
                                  onMouseEnter={(e) =>
                                    showTooltipForElement(day, e.currentTarget)
                                  }
                                  onMouseLeave={hideTooltip}
                                  onFocus={(e) =>
                                    showTooltipForElement(day, e.currentTarget)
                                  }
                                  onBlur={hideTooltip}
                                  onClick={(e) =>
                                    showTooltipForElement(day, e.currentTarget)
                                  }
                                  className={cn(
                                    "h-[12px] w-[12px] rounded-[3px] border transition-transform duration-150 hover:z-10 hover:scale-125 hover:ring-2 hover:ring-[#262624]/35 focus:z-10 focus:scale-125 focus:outline-none focus:ring-2 focus:ring-[#D97757] sm:h-[13px] sm:w-[13px] dark:hover:ring-[#FAF9F6]/45",
                                    LEVEL_STYLES[day.contributionLevel]
                                  )}
                                />
                              ) : (
                                <div
                                  key={`empty-${weekIdx}-${dayIdx}`}
                                  aria-hidden="true"
                                  className="h-[12px] w-[12px] sm:h-[13px] sm:w-[13px]"
                                />
                              )
                            )}
                          </div>
                        ))}
                      </div>
                    </div>
                  </div>
                </div>

                {/* Empty Year Notice (when valid calendar has 0 contributions) */}
                {data && data.totalContributions === 0 && (
                  <p className="mt-2 text-center text-xs text-[#827D75] dark:text-[#A39D94]">
                    No public or private contributions recorded for {periodLabel}.
                  </p>
                )}

                {/* Legend & Hint Footer */}
                <div className="mt-3 flex flex-wrap items-center justify-between gap-3 border-t border-[#E5E0D8]/80 pt-3 text-xs text-[#827D75] dark:border-[#FAF9F6]/10 dark:text-[#A39D94]">
                  <span>Hover or focus any day to inspect contributions</span>

                  <div
                    aria-label="Contribution intensity legend from Less to More"
                    className="flex items-center gap-1.5"
                  >
                    <span>Less</span>
                    <div className="flex items-center gap-1">
                      {LEVEL_ORDER.map((level) => (
                        <span
                          key={level}
                          aria-hidden="true"
                          className={cn(
                            "h-[11px] w-[11px] rounded-[2.5px] border",
                            LEVEL_STYLES[level]
                          )}
                        />
                      ))}
                    </div>
                    <span>More</span>
                  </div>
                </div>
              </>
            )}
          </div>

          {/* Statistics Grid */}
          {data && (
            <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
              <div className="rounded-2xl border border-[#E5E0D8] bg-[#FAF9F6] p-4 transition-colors hover:border-[#D97757]/45 dark:border-[#FAF9F6]/10 dark:bg-[#262624]/70 dark:hover:border-[#D97757]/45">
                <div className="flex items-center justify-between text-xs font-medium text-[#827D75] dark:text-[#A39D94]">
                  <span>Total Contributions</span>
                  <GitCommitHorizontal className="h-4 w-4 text-[#D97757]" />
                </div>
                <p className="mt-2 font-serif text-2xl font-semibold text-[#262624] sm:text-3xl dark:text-[#FAF9F6]">
                  {data.stats.totalContributions.toLocaleString()}
                </p>
                <p className="mt-1 text-xs text-[#827D75] dark:text-[#A39D94]">
                  In {periodLabel}
                </p>
              </div>

              <div className="rounded-2xl border border-[#E5E0D8] bg-[#FAF9F6] p-4 transition-colors hover:border-[#D97757]/45 dark:border-[#FAF9F6]/10 dark:bg-[#262624]/70 dark:hover:border-[#D97757]/45">
                <div className="flex items-center justify-between text-xs font-medium text-[#827D75] dark:text-[#A39D94]">
                  <span>Active Days</span>
                  <Sparkles className="h-4 w-4 text-[#D97757]" />
                </div>
                <p className="mt-2 font-serif text-2xl font-semibold text-[#262624] sm:text-3xl dark:text-[#FAF9F6]">
                  {data.stats.activeDays.toLocaleString()}
                </p>
                <p className="mt-1 text-xs text-[#827D75] dark:text-[#A39D94]">
                  Days with commits or PRs
                </p>
              </div>

              <div className="rounded-2xl border border-[#E5E0D8] bg-[#FAF9F6] p-4 transition-colors hover:border-[#D97757]/45 dark:border-[#FAF9F6]/10 dark:bg-[#262624]/70 dark:hover:border-[#D97757]/45">
                <div className="flex items-center justify-between text-xs font-medium text-[#827D75] dark:text-[#A39D94]">
                  <span>Longest Streak</span>
                  <Trophy className="h-4 w-4 text-[#D97757]" />
                </div>
                <p className="mt-2 font-serif text-2xl font-semibold text-[#262624] sm:text-3xl dark:text-[#FAF9F6]">
                  {data.stats.longestStreak}{" "}
                  <span className="text-base font-normal text-[#827D75] dark:text-[#A39D94]">
                    {data.stats.longestStreak === 1 ? "day" : "days"}
                  </span>
                </p>
                <p className="mt-1 text-xs text-[#827D75] dark:text-[#A39D94]">
                  {data.stats.bestDay
                    ? `Peak: ${data.stats.bestDay.count} on ${formatShortDate(
                        data.stats.bestDay.date
                      )}`
                    : "Consecutive active days"}
                </p>
              </div>

              <div className="rounded-2xl border border-[#E5E0D8] bg-[#FAF9F6] p-4 transition-colors hover:border-[#D97757]/45 dark:border-[#FAF9F6]/10 dark:bg-[#262624]/70 dark:hover:border-[#D97757]/45">
                <div className="flex items-center justify-between text-xs font-medium text-[#827D75] dark:text-[#A39D94]">
                  <span>Current Streak</span>
                  <Flame className="h-4 w-4 text-[#D97757]" />
                </div>
                <p className="mt-2 font-serif text-2xl font-semibold text-[#262624] sm:text-3xl dark:text-[#FAF9F6]">
                  {data.stats.currentStreak !== null ? (
                    <>
                      {data.stats.currentStreak}{" "}
                      <span className="text-base font-normal text-[#827D75] dark:text-[#A39D94]">
                        {data.stats.currentStreak === 1 ? "day" : "days"}
                      </span>
                    </>
                  ) : (
                    "—"
                  )}
                </p>
                <p className="mt-1 text-xs text-[#827D75] dark:text-[#A39D94]">
                  {data.stats.currentStreak === null
                    ? "Tracked on current period"
                    : data.stats.currentStreak > 0
                      ? "Ongoing daily momentum"
                      : "Ready to start today"}
                </p>
              </div>
            </div>
          )}

          {/* Profile Link Footer */}
          <div className="flex flex-col items-center justify-between gap-3 pt-1 sm:flex-row">
            <p className="text-xs text-[#827D75] dark:text-[#A39D94]">
              Synced live via the official GitHub GraphQL API
            </p>

            <a
              href={profileUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-2 rounded-xl border border-[#E5E0D8] bg-[#262624] px-5 py-2.5 text-sm font-medium text-[#FAF9F6] shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-[#D97757] hover:bg-[#D97757] dark:border-[#FAF9F6]/15 dark:bg-[#FAF9F6] dark:text-[#262624] dark:hover:border-[#D97757] dark:hover:bg-[#D97757] dark:hover:text-[#FAF9F6]"
            >
              <FaGithub className="h-4 w-4" />
              <span>View GitHub Profile →</span>
            </a>
          </div>
        </div>
      )}
    </div>
  );
}

export default GitHubContributionGraph;
