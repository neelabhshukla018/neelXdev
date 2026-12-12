"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { AlertCircle, Calendar, ChevronDown, RefreshCw } from "lucide-react";
import { SiLeetcode } from "react-icons/si";

import {
  LEETCODE_CURRENT_PERIOD_VALUE,
  LEETCODE_PROFILE_URL,
  LEETCODE_USERNAME,
  type LeetCodeCalendarDay,
  type LeetCodeStatsErrorResponse,
  type LeetCodeStatsResponse,
} from "@/lib/leetcode";
import { cn } from "@/lib/utils";

import {
  formatLeetCodeFullDate,
  formatLeetCodeShortDate,
  LeetCodeHeatmap,
} from "./LeetCodeHeatmap";
import { LeetCodeStatsGrid } from "./LeetCodeStatsGrid";

interface LeetCodeDashboardProps {
  username?: string;
  profileUrl?: string;
  initialPeriod?: string;
  className?: string;
}

interface HoveredTooltipState {
  day: LeetCodeCalendarDay;
  left: number;
  top: number;
}

function DashboardSkeleton() {
  const skeletonWeeks = 53;
  const skeletonRows = 7;

  return (
    <div
      aria-busy="true"
      aria-label="Loading LeetCode statistics"
      className="space-y-6 animate-pulse"
    >
      {/* Top Bar Skeleton */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
        <div className="space-y-2">
          <div className="h-5 w-56 rounded-lg bg-[#F0EAE0] dark:bg-[#3D3A36]" />
          <div className="h-3.5 w-44 rounded-md bg-[#F0EAE0]/80 dark:bg-[#3D3A36]/80" />
        </div>
        <div className="h-10 w-40 rounded-xl bg-[#F0EAE0] dark:bg-[#3D3A36]" />
      </div>

      {/* Highlight + Difficulty Skeleton */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-[1.05fr_1.95fr]">
        <div className="rounded-2xl border border-[#E5E0D8] bg-[#FAF9F6] p-5 dark:border-[#FAF9F6]/10 dark:bg-[#262624]/60">
          <div className="h-3.5 w-28 rounded bg-[#F0EAE0] dark:bg-[#3D3A36]" />
          <div className="mt-4 h-10 w-24 rounded-lg bg-[#F0EAE0] dark:bg-[#3D3A36]" />
          <div className="mt-6 h-2 w-full rounded-full bg-[#F0EAE0] dark:bg-[#3D3A36]" />
          <div className="mt-3 h-3 w-40 rounded bg-[#F0EAE0]/70 dark:bg-[#3D3A36]/70" />
        </div>

        <div className="grid grid-cols-1 gap-3 sm:grid-cols-3 sm:gap-4">
          {Array.from({ length: 3 }).map((_, idx) => (
            <div
              key={idx}
              className="rounded-2xl border border-[#E5E0D8] bg-[#FAF9F6] p-4 dark:border-[#FAF9F6]/10 dark:bg-[#262624]/60"
            >
              <div className="flex items-center justify-between">
                <div className="h-5 w-16 rounded-full bg-[#F0EAE0] dark:bg-[#3D3A36]" />
                <div className="h-3.5 w-10 rounded bg-[#F0EAE0] dark:bg-[#3D3A36]" />
              </div>
              <div className="mt-4 h-8 w-16 rounded-md bg-[#F0EAE0] dark:bg-[#3D3A36]" />
              <div className="mt-5 h-1.5 w-full rounded-full bg-[#F0EAE0] dark:bg-[#3D3A36]" />
              <div className="mt-2.5 h-3 w-24 rounded bg-[#F0EAE0]/70 dark:bg-[#3D3A36]/70" />
            </div>
          ))}
        </div>
      </div>

      {/* Secondary Stats Skeleton */}
      <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
        {Array.from({ length: 4 }).map((_, idx) => (
          <div
            key={idx}
            className="rounded-2xl border border-[#E5E0D8] bg-[#FAF9F6] p-4 dark:border-[#FAF9F6]/10 dark:bg-[#262624]/60"
          >
            <div className="h-3.5 w-24 rounded bg-[#F0EAE0] dark:bg-[#3D3A36]" />
            <div className="mt-3 h-7 w-20 rounded-md bg-[#F0EAE0] dark:bg-[#3D3A36]" />
            <div className="mt-2 h-3 w-28 rounded bg-[#F0EAE0]/70 dark:bg-[#3D3A36]/70" />
          </div>
        ))}
      </div>

      {/* Heatmap Skeleton */}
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
    </div>
  );
}

export function LeetCodeDashboard({
  username = LEETCODE_USERNAME,
  profileUrl = LEETCODE_PROFILE_URL,
  initialPeriod = LEETCODE_CURRENT_PERIOD_VALUE,
  className,
}: LeetCodeDashboardProps) {
  const [selectedPeriod, setSelectedPeriod] = useState<string>(initialPeriod);
  const [data, setData] = useState<LeetCodeStatsResponse | null>(null);
  const [knownYears, setKnownYears] = useState<number[]>(() => {
    const currentYear = new Date().getUTCFullYear();
    return [currentYear, currentYear - 1, currentYear - 2];
  });
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<LeetCodeStatsErrorResponse | null>(null);
  const [tooltip, setTooltip] = useState<HoveredTooltipState | null>(null);
  const [reloadNonce, setReloadNonce] = useState<number>(0);

  const cardRef = useRef<HTMLDivElement | null>(null);

  const triggerReload = useCallback(
    (nextPeriod: string) => {
      setLoading(true);
      setError(null);
      setTooltip(null);
      if (nextPeriod === selectedPeriod) {
        setReloadNonce((n) => n + 1);
      } else {
        setSelectedPeriod(nextPeriod);
      }
    },
    [selectedPeriod]
  );

  useEffect(() => {
    const controller = new AbortController();

    async function loadStats() {
      try {
        const params = new URLSearchParams();
        if (
          selectedPeriod &&
          selectedPeriod !== LEETCODE_CURRENT_PERIOD_VALUE
        ) {
          params.set("year", selectedPeriod);
        }

        const queryString = params.toString();
        const url = queryString
          ? `/api/leetcode/stats?${queryString}`
          : "/api/leetcode/stats";

        const response = await fetch(url, {
          signal: controller.signal,
        });

        const payload = await response.json();

        if (controller.signal.aborted) return;

        if (!response.ok) {
          setError(payload as LeetCodeStatsErrorResponse);
          setLoading(false);
          return;
        }

        const typed = payload as LeetCodeStatsResponse;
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
            "Unable to load LeetCode statistics right now. Please try again.",
          code: "LEETCODE_NETWORK_ERROR",
        });
        setLoading(false);
      }
    }

    void loadStats();

    return () => {
      controller.abort();
    };
  }, [selectedPeriod, reloadNonce]);

  const showTooltipForElement = useCallback(
    (day: LeetCodeCalendarDay, target: HTMLElement) => {
      const container = cardRef.current;
      if (!container) return;

      const containerRect = container.getBoundingClientRect();
      const cellRect = target.getBoundingClientRect();

      const rawLeft = cellRect.left - containerRect.left + cellRect.width / 2;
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

  const periodLabel =
    selectedPeriod === LEETCODE_CURRENT_PERIOD_VALUE
      ? "the last 12 months"
      : selectedPeriod;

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
            {tooltip.day.submissionCount === 0
              ? "No submissions"
              : `${tooltip.day.submissionCount} ${
                  tooltip.day.submissionCount === 1
                    ? "submission"
                    : "submissions"
                }`}
          </span>{" "}
          <span className="opacity-85">
            on {formatLeetCodeFullDate(tooltip.day.date)}
          </span>
        </div>
      )}

      {isInitialLoading ? (
        <DashboardSkeleton />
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
            Unable to Load LeetCode Activity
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
              <SiLeetcode className="h-4 w-4" />
              <span>View LeetCode Profile →</span>
            </a>
          </div>
        </div>
      ) : data ? (
        <div className="space-y-6">
          {/* Header Bar: Handle + Date Range + Year Selector */}
          <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <div className="flex flex-wrap items-baseline gap-x-2 gap-y-1">
                <span className="font-serif text-xl font-semibold text-[#262624] sm:text-2xl dark:text-[#FAF9F6]">
                  {data.totalSolved.toLocaleString()} problems solved
                </span>
                {data.contest && (
                  <span className="text-sm text-[#827D75] dark:text-[#A39D94]">
                    · {data.contest.rating.toLocaleString()} contest rating
                  </span>
                )}
              </div>

              <div className="mt-1 flex flex-wrap items-center gap-2 text-xs text-[#827D75] dark:text-[#A39D94]">
                <span className="inline-flex items-center gap-1.5 font-mono">
                  <SiLeetcode className="h-3.5 w-3.5 text-[#D97757]" />@
                  {data.username || username}
                </span>
                {data.calendar.startDate && data.calendar.endDate && (
                  <>
                    <span aria-hidden="true">•</span>
                    <span>
                      {formatLeetCodeShortDate(data.calendar.startDate)} –{" "}
                      {formatLeetCodeFullDate(data.calendar.endDate)}
                    </span>
                  </>
                )}
              </div>
            </div>

            {/* Calendar Period Selector */}
            <div className="flex items-center gap-3 self-start sm:self-auto">
              <label htmlFor="leetcode-year-select" className="sr-only">
                Select LeetCode activity period
              </label>

              <div className="relative">
                <Calendar
                  aria-hidden="true"
                  className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-[#D97757]"
                />
                <select
                  id="leetcode-year-select"
                  value={selectedPeriod}
                  onChange={(e) => triggerReload(e.target.value)}
                  disabled={loading}
                  aria-label="Select LeetCode activity period"
                  className="h-10 appearance-none rounded-xl border border-[#E5E0D8] bg-[#FAF9F6] pl-10 pr-9 text-sm font-medium text-[#262624] transition-colors focus:border-[#D97757] focus:outline-none focus:ring-2 focus:ring-[#D97757]/25 disabled:opacity-60 dark:border-[#FAF9F6]/15 dark:bg-[#262624] dark:text-[#FAF9F6] dark:focus:border-[#D97757]"
                >
                  <option value={LEETCODE_CURRENT_PERIOD_VALUE}>
                    Last 12 months
                  </option>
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
          {error && (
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
                className="inline-flex items-center gap-1.5 rounded-lg border border-[#E5E0D8] bg-[#FFFFFF] px-3 py-1 text-xs font-medium text-[#262624] hover:border-[#D97757] dark:border-[#FAF9F6]/15 dark:bg-[#33312E] dark:text-[#FAF9F6]"
              >
                <RefreshCw className="h-3.5 w-3.5 text-[#D97757]" />
                <span>Retry</span>
              </button>
            </div>
          )}

          {/* Highlight, Easy/Medium/Hard & Secondary Stats */}
          <LeetCodeStatsGrid data={data} periodLabel={periodLabel} />

          {/* GitHub-Style Submission Calendar Heatmap */}
          <LeetCodeHeatmap
            calendar={data.calendar}
            periodLabel={periodLabel}
            isRefetching={isRefetching}
            onShowTooltip={showTooltipForElement}
            onHideTooltip={hideTooltip}
          />

          {/* Profile Link Footer */}
          <div className="flex flex-col items-center justify-between gap-3 pt-1 sm:flex-row">
            <p className="text-xs text-[#827D75] dark:text-[#A39D94]">
              Synced live via LeetCode&apos;s public GraphQL endpoint
            </p>

            <a
              href={data.profileUrl || profileUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="group inline-flex items-center gap-2 rounded-xl border border-[#E5E0D8] bg-[#262624] px-5 py-2.5 text-sm font-medium text-[#FAF9F6] shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-[#D97757] hover:bg-[#D97757] dark:border-[#FAF9F6]/15 dark:bg-[#FAF9F6] dark:text-[#262624] dark:hover:border-[#D97757] dark:hover:bg-[#D97757] dark:hover:text-[#FAF9F6]"
            >
              <SiLeetcode className="h-4 w-4" />
              <span>View LeetCode Profile →</span>
            </a>
          </div>
        </div>
      ) : null}
    </div>
  );
}

export default LeetCodeDashboard;
