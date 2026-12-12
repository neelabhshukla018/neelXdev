"use client";

import { useMemo } from "react";
import { RefreshCw } from "lucide-react";

import type {
  LeetCodeCalendarData,
  LeetCodeCalendarDay,
  LeetCodeCalendarLevel,
  LeetCodeCalendarWeek,
} from "@/lib/leetcode";
import { cn } from "@/lib/utils";

interface LeetCodeHeatmapProps {
  calendar: LeetCodeCalendarData;
  periodLabel: string;
  isRefetching: boolean;
  onShowTooltip: (day: LeetCodeCalendarDay, target: HTMLElement) => void;
  onHideTooltip: () => void;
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

const LEVEL_ORDER: LeetCodeCalendarLevel[] = [
  "NONE",
  "FIRST_QUARTILE",
  "SECOND_QUARTILE",
  "THIRD_QUARTILE",
  "FOURTH_QUARTILE",
];

const LEVEL_STYLES: Record<LeetCodeCalendarLevel, string> = {
  NONE: "bg-[#F0EAE0] border-[#E5E0D8] dark:bg-[#2A2825] dark:border-[#FAF9F6]/10",
  FIRST_QUARTILE:
    "bg-[#9be9a8] border-[#84d892] dark:bg-[#0e4429] dark:border-[#185d39]",
  SECOND_QUARTILE:
    "bg-[#40c463] border-[#30b052] dark:bg-[#006d32] dark:border-[#098440]",
  THIRD_QUARTILE:
    "bg-[#30a14e] border-[#268b40] dark:bg-[#26a641] dark:border-[#34bd51]",
  FOURTH_QUARTILE:
    "bg-[#216e39] border-[#19582c] dark:bg-[#39d353] dark:border-[#52e26b]",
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

export function formatLeetCodeFullDate(dateStr: string): string {
  const date = new Date(`${dateStr}T00:00:00Z`);
  return new Intl.DateTimeFormat("en-US", {
    weekday: "short",
    month: "short",
    day: "numeric",
    year: "numeric",
    timeZone: "UTC",
  }).format(date);
}

export function formatLeetCodeShortDate(dateStr: string): string {
  const date = new Date(`${dateStr}T00:00:00Z`);
  return new Intl.DateTimeFormat("en-US", {
    month: "short",
    day: "numeric",
    timeZone: "UTC",
  }).format(date);
}

function formatSubmissionLabel(count: number, dateStr: string): string {
  const countText =
    count === 0
      ? "No submissions"
      : `${count} ${count === 1 ? "submission" : "submissions"}`;
  return `${countText} on ${formatLeetCodeFullDate(dateStr)}`;
}

interface MonthLabel {
  weekIndex: number;
  label: string;
}

function getMonthLabels(weeks: LeetCodeCalendarWeek[]): MonthLabel[] {
  const labels: MonthLabel[] = [];
  let lastMonthKey = "";

  weeks.forEach((week, weekIndex) => {
    const firstDateStr = week.days[0]?.date ?? week.firstDay;
    if (!firstDateStr) return;

    const monthKey = firstDateStr.slice(0, 7);
    if (monthKey === lastMonthKey) return;

    const monthIdx = Number(firstDateStr.slice(5, 7)) - 1;
    const label = MONTH_NAMES[monthIdx];
    if (!label) return;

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
  weeks: LeetCodeCalendarWeek[]
): Array<Array<LeetCodeCalendarDay | null>> {
  return weeks.map((week) => {
    const column: Array<LeetCodeCalendarDay | null> = Array(7).fill(null);

    for (const day of week.days) {
      if (day.weekday >= 0 && day.weekday <= 6) {
        column[day.weekday] = day;
      }
    }

    return column;
  });
}

export function LeetCodeHeatmap({
  calendar,
  periodLabel,
  isRefetching,
  onShowTooltip,
  onHideTooltip,
}: LeetCodeHeatmapProps) {
  const alignedColumns = useMemo(
    () => buildAlignedWeekColumns(calendar.weeks),
    [calendar.weeks]
  );

  const monthLabelByWeekIndex = useMemo(() => {
    const map = new Map<number, string>();
    for (const item of getMonthLabels(calendar.weeks)) {
      map.set(item.weekIndex, item.label);
    }
    return map;
  }, [calendar.weeks]);

  return (
    <div className="relative rounded-2xl border border-[#E5E0D8] bg-[#FAF9F6] p-4 sm:p-5 dark:border-[#FAF9F6]/10 dark:bg-[#262624]/75">
      {isRefetching && (
        <div
          aria-label="Updating LeetCode submission calendar"
          className="absolute inset-0 z-20 flex items-center justify-center rounded-2xl bg-[#FAF9F6]/65 backdrop-blur-[1px] dark:bg-[#262624]/65"
        >
          <div className="inline-flex items-center gap-2 rounded-full border border-[#E5E0D8] bg-[#FFFFFF] px-3.5 py-1.5 text-xs font-medium text-[#262624] shadow-sm dark:border-[#FAF9F6]/15 dark:bg-[#33312E] dark:text-[#FAF9F6]">
            <RefreshCw className="h-3.5 w-3.5 animate-spin text-[#D97757]" />
            <span>Loading {periodLabel}...</span>
          </div>
        </div>
      )}

      {!calendar.available || alignedColumns.length === 0 ? (
        <div className="py-10 text-center text-sm text-[#827D75] dark:text-[#A39D94]">
          Submission calendar data is currently unavailable for {periodLabel}.
        </div>
      ) : (
        <>
          <div className="mb-3 flex flex-wrap items-center justify-between gap-2">
            <div className="text-xs font-medium text-[#827D75] dark:text-[#A39D94]">
              <span className="font-semibold text-[#262624] dark:text-[#FAF9F6]">
                {calendar.totalSubmissions.toLocaleString()}
              </span>{" "}
              {calendar.totalSubmissions === 1 ? "submission" : "submissions"}{" "}
              across{" "}
              <span className="font-semibold text-[#262624] dark:text-[#FAF9F6]">
                {calendar.activeDays.toLocaleString()}
              </span>{" "}
              active {calendar.activeDays === 1 ? "day" : "days"} in{" "}
              {periodLabel}
            </div>
          </div>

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
                        className="relative h-4 w-[12px] text-[11px] font-medium text-[#827D75] sm:w-[13px] dark:text-[#A39D94]"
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
                aria-label={`LeetCode submission calendar for ${periodLabel}`}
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
                      key={calendar.weeks[weekIdx]?.firstDay ?? weekIdx}
                      role="row"
                      className="flex flex-col gap-[3px] sm:gap-[3.5px]"
                    >
                      {column.map((day, dayIdx) =>
                        day ? (
                          <button
                            key={day.date}
                            type="button"
                            role="gridcell"
                            aria-label={formatSubmissionLabel(
                              day.submissionCount,
                              day.date
                            )}
                            onMouseEnter={(e) =>
                              onShowTooltip(day, e.currentTarget)
                            }
                            onMouseLeave={onHideTooltip}
                            onFocus={(e) => onShowTooltip(day, e.currentTarget)}
                            onBlur={onHideTooltip}
                            onClick={(e) => onShowTooltip(day, e.currentTarget)}
                            className={cn(
                              "h-[12px] w-[12px] rounded-[3px] border transition-transform duration-150 hover:z-10 hover:scale-125 hover:ring-2 hover:ring-[#262624]/35 focus:z-10 focus:scale-125 focus:outline-none focus:ring-2 focus:ring-[#D97757] sm:h-[13px] sm:w-[13px] dark:hover:ring-[#FAF9F6]/45",
                              LEVEL_STYLES[day.level]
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

          {calendar.totalSubmissions === 0 && (
            <p className="mt-2 text-center text-xs text-[#827D75] dark:text-[#A39D94]">
              No submissions recorded for {periodLabel}.
            </p>
          )}

          {/* Legend & Hint Footer */}
          <div className="mt-3 flex flex-wrap items-center justify-between gap-3 border-t border-[#E5E0D8]/80 pt-3 text-xs text-[#827D75] dark:border-[#FAF9F6]/10 dark:text-[#A39D94]">
            <span>Hover or focus any day to inspect submissions</span>

            <div
              aria-label="Submission intensity legend from Less to More"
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
  );
}

export default LeetCodeHeatmap;
