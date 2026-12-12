"use client";

import { motion } from "framer-motion";
import {
  Award,
  CheckCircle2,
  Flame,
  Globe,
  Sparkles,
  Trophy,
} from "lucide-react";

import type {
  LeetCodeDifficulty,
  LeetCodeStatsResponse,
} from "@/lib/leetcode";
import { cn } from "@/lib/utils";

interface LeetCodeStatsGridProps {
  data: LeetCodeStatsResponse;
  periodLabel: string;
}

const DIFFICULTY_ACCENTS: Record<
  LeetCodeDifficulty,
  {
    dot: string;
    badge: string;
    bar: string;
    borderHover: string;
  }
> = {
  Easy: {
    dot: "bg-[#5E6B52] dark:bg-[#8B9B7B]",
    badge:
      "border-[#5E6B52]/25 bg-[#5E6B52]/10 text-[#5E6B52] dark:border-[#8B9B7B]/30 dark:bg-[#8B9B7B]/15 dark:text-[#8B9B7B]",
    bar: "bg-[#5E6B52] dark:bg-[#8B9B7B]",
    borderHover: "hover:border-[#5E6B52]/50 dark:hover:border-[#8B9B7B]/50",
  },
  Medium: {
    dot: "bg-[#B87A4B] dark:bg-[#D4A373]",
    badge:
      "border-[#B87A4B]/25 bg-[#B87A4B]/10 text-[#B87A4B] dark:border-[#D4A373]/30 dark:bg-[#D4A373]/15 dark:text-[#D4A373]",
    bar: "bg-[#B87A4B] dark:bg-[#D4A373]",
    borderHover: "hover:border-[#B87A4B]/50 dark:hover:border-[#D4A373]/50",
  },
  Hard: {
    dot: "bg-[#B44B3E] dark:bg-[#D97757]",
    badge:
      "border-[#B44B3E]/25 bg-[#B44B3E]/10 text-[#B44B3E] dark:border-[#D97757]/30 dark:bg-[#D97757]/15 dark:text-[#D97757]",
    bar: "bg-[#B44B3E] dark:bg-[#D97757]",
    borderHover: "hover:border-[#B44B3E]/50 dark:hover:border-[#D97757]/50",
  },
};

export function LeetCodeStatsGrid({
  data,
  periodLabel,
}: LeetCodeStatsGridProps) {
  const overallPercentage =
    data.totalQuestions > 0
      ? Math.min(
          100,
          Math.round((data.totalSolved / data.totalQuestions) * 1000) / 10
        )
      : 0;

  return (
    <div className="space-y-4">
      {/* Main Highlight + Difficulty Breakdown */}
      <div className="grid grid-cols-1 gap-4 lg:grid-cols-[1.05fr_1.95fr]">
        {/* Total Problems Solved Highlight Card */}
        <div className="group flex flex-col justify-between rounded-2xl border border-[#E5E0D8] bg-[#FAF9F6] p-5 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#D97757]/55 dark:border-[#FAF9F6]/10 dark:bg-[#262624]/75 dark:hover:border-[#D97757]/55">
          <div>
            <div className="flex items-center justify-between text-xs font-medium text-[#827D75] dark:text-[#A39D94]">
              <span className="uppercase tracking-[0.14em]">
                Problems Solved
              </span>
              <span className="inline-flex h-8 w-8 items-center justify-center rounded-xl border border-[#D97757]/25 bg-[#D97757]/10 text-[#D97757]">
                <CheckCircle2 className="h-4 w-4" />
              </span>
            </div>

            <div className="mt-3 flex items-baseline gap-2.5">
              <span className="font-serif text-4xl font-semibold tracking-tight text-[#262624] sm:text-5xl dark:text-[#FAF9F6]">
                {data.totalSolved.toLocaleString()}
              </span>
              {data.totalQuestions > 0 && (
                <span className="text-sm font-medium text-[#827D75] dark:text-[#A39D94]">
                  / {data.totalQuestions.toLocaleString()}
                </span>
              )}
            </div>
          </div>

          <div className="mt-5 space-y-2.5">
            <div className="h-2 w-full overflow-hidden rounded-full bg-[#F0EAE0] dark:bg-[#3D3A36]">
              <motion.div
                initial={{ width: 0 }}
                whileInView={{ width: `${overallPercentage}%` }}
                viewport={{ once: true, amount: 0.4 }}
                transition={{ duration: 0.7, ease: "easeOut" }}
                className="h-full rounded-full bg-[#D97757]"
              />
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2 text-xs text-[#827D75] dark:text-[#A39D94]">
              <span>
                {overallPercentage}% of problem bank
              </span>
              <span>
                {data.totalSubmissions.toLocaleString()} accepted submissions
              </span>
            </div>
          </div>
        </div>

        {/* Easy / Medium / Hard Progress Cards */}
        <div className="grid grid-cols-1 gap-3 sm:grid-cols-3 sm:gap-4">
          {data.difficulties.map((item, idx) => {
            const accent = DIFFICULTY_ACCENTS[item.difficulty];

            return (
              <div
                key={item.difficulty}
                className={cn(
                  "flex flex-col justify-between rounded-2xl border border-[#E5E0D8] bg-[#FAF9F6] p-4 transition-all duration-200 hover:-translate-y-0.5 dark:border-[#FAF9F6]/10 dark:bg-[#262624]/75",
                  accent.borderHover
                )}
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <span
                      className={cn(
                        "inline-flex items-center gap-1.5 rounded-full border px-2.5 py-0.5 text-xs font-semibold",
                        accent.badge
                      )}
                    >
                      <span
                        aria-hidden="true"
                        className={cn("h-1.5 w-1.5 rounded-full", accent.dot)}
                      />
                      {item.difficulty}
                    </span>

                    <span className="font-mono text-xs text-[#827D75] dark:text-[#A39D94]">
                      {item.percentage}%
                    </span>
                  </div>

                  <div className="mt-4 flex items-baseline gap-1.5">
                    <span className="font-serif text-3xl font-semibold text-[#262624] dark:text-[#FAF9F6]">
                      {item.solved.toLocaleString()}
                    </span>
                    {item.total > 0 && (
                      <span className="text-xs font-medium text-[#827D75] dark:text-[#A39D94]">
                        / {item.total.toLocaleString()}
                      </span>
                    )}
                  </div>
                </div>

                <div className="mt-4 space-y-2">
                  <div className="h-1.5 w-full overflow-hidden rounded-full bg-[#F0EAE0] dark:bg-[#3D3A36]">
                    <motion.div
                      initial={{ width: 0 }}
                      whileInView={{ width: `${item.percentage}%` }}
                      viewport={{ once: true, amount: 0.4 }}
                      transition={{
                        duration: 0.65,
                        delay: 0.08 * idx,
                        ease: "easeOut",
                      }}
                      className={cn("h-full rounded-full", accent.bar)}
                    />
                  </div>

                  <p className="text-xs text-[#827D75] dark:text-[#A39D94]">
                    {item.submissions.toLocaleString()} accepted{" "}
                    {item.submissions === 1 ? "sub" : "subs"}
                  </p>
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {/* Secondary Metrics: Contest Rating, Global Ranking, Streak, Active Days */}
      <div className="grid grid-cols-2 gap-3 sm:gap-4 lg:grid-cols-4">
        <div className="rounded-2xl border border-[#E5E0D8] bg-[#FAF9F6] p-4 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#D97757]/45 dark:border-[#FAF9F6]/10 dark:bg-[#262624]/70 dark:hover:border-[#D97757]/45">
          <div className="flex items-center justify-between text-xs font-medium text-[#827D75] dark:text-[#A39D94]">
            <span>Contest Rating</span>
            <Trophy className="h-4 w-4 text-[#D97757]" />
          </div>
          <p className="mt-2 font-serif text-2xl font-semibold text-[#262624] sm:text-3xl dark:text-[#FAF9F6]">
            {data.contest ? data.contest.rating.toLocaleString() : "—"}
          </p>
          <p className="mt-1 text-xs text-[#827D75] dark:text-[#A39D94]">
            {data.contest
              ? `${data.contest.attendedContestsCount} ${
                  data.contest.attendedContestsCount === 1
                    ? "contest"
                    : "contests"
                }${
                  data.contest.topPercentage !== null
                    ? ` · Top ${data.contest.topPercentage}%`
                    : ""
                }`
              : "No rated contests yet"}
          </p>
        </div>

        <div className="rounded-2xl border border-[#E5E0D8] bg-[#FAF9F6] p-4 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#D97757]/45 dark:border-[#FAF9F6]/10 dark:bg-[#262624]/70 dark:hover:border-[#D97757]/45">
          <div className="flex items-center justify-between text-xs font-medium text-[#827D75] dark:text-[#A39D94]">
            <span>Global Ranking</span>
            <Globe className="h-4 w-4 text-[#D97757]" />
          </div>
          <p className="mt-2 font-serif text-2xl font-semibold text-[#262624] sm:text-3xl dark:text-[#FAF9F6]">
            {data.globalRanking !== null
              ? `#${data.globalRanking.toLocaleString()}`
              : "—"}
          </p>
          <p className="mt-1 text-xs text-[#827D75] dark:text-[#A39D94]">
            {data.contest?.globalRanking
              ? `Contest rank #${data.contest.globalRanking.toLocaleString()}`
              : "Worldwide problem rank"}
          </p>
        </div>

        <div className="rounded-2xl border border-[#E5E0D8] bg-[#FAF9F6] p-4 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#D97757]/45 dark:border-[#FAF9F6]/10 dark:bg-[#262624]/70 dark:hover:border-[#D97757]/45">
          <div className="flex items-center justify-between text-xs font-medium text-[#827D75] dark:text-[#A39D94]">
            <span>Current Streak</span>
            <Flame className="h-4 w-4 text-[#D97757]" />
          </div>
          <p className="mt-2 font-serif text-2xl font-semibold text-[#262624] sm:text-3xl dark:text-[#FAF9F6]">
            {data.streak.current !== null ? (
              <>
                {data.streak.current}{" "}
                <span className="text-base font-normal text-[#827D75] dark:text-[#A39D94]">
                  {data.streak.current === 1 ? "day" : "days"}
                </span>
              </>
            ) : (
              "—"
            )}
          </p>
          <p className="mt-1 text-xs text-[#827D75] dark:text-[#A39D94]">
            {data.streak.max !== null
              ? `Max streak: ${data.streak.max} ${
                  data.streak.max === 1 ? "day" : "days"
                }`
              : "Tracked on current period"}
          </p>
        </div>

        <div className="rounded-2xl border border-[#E5E0D8] bg-[#FAF9F6] p-4 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#D97757]/45 dark:border-[#FAF9F6]/10 dark:bg-[#262624]/70 dark:hover:border-[#D97757]/45">
          <div className="flex items-center justify-between text-xs font-medium text-[#827D75] dark:text-[#A39D94]">
            <span>Active Days</span>
            {data.contest ? (
              <Award className="h-4 w-4 text-[#D97757]" />
            ) : (
              <Sparkles className="h-4 w-4 text-[#D97757]" />
            )}
          </div>
          <p className="mt-2 font-serif text-2xl font-semibold text-[#262624] sm:text-3xl dark:text-[#FAF9F6]">
            {data.streak.totalActiveDays !== null
              ? data.streak.totalActiveDays.toLocaleString()
              : "—"}
          </p>
          <p className="mt-1 text-xs text-[#827D75] dark:text-[#A39D94]">
            Days active in {periodLabel}
          </p>
        </div>
      </div>
    </div>
  );
}

export default LeetCodeStatsGrid;
