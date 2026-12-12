"use client";

import { motion } from "framer-motion";
import { Code2 } from "lucide-react";

import { LeetCodeDashboard } from "./LeetCodeDashboard";

export function LeetCodeActivitySection() {
  return (
    <section
      id="leetcode-activity"
      className="relative w-full scroll-mt-20 overflow-hidden py-20 sm:py-24 lg:py-28"
    >
      {/* Subtle Warm Background Depth */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-1/2 h-[620px] w-[620px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#F0EAE0]/70 blur-[160px] dark:bg-[#33312E]/45"
      />

      <div className="relative z-10 mx-auto w-full max-w-6xl px-5 sm:px-6 lg:px-8">
        {/* Section Header */}
        <motion.div
          initial={{ opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.55, ease: "easeOut" }}
          className="mx-auto mb-12 max-w-3xl text-center sm:mb-14"
        >
          <div className="inline-flex items-center gap-2 rounded-full border border-[#E5E0D8] bg-[#F0EAE0] px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.22em] text-[#D97757] dark:border-[#FAF9F6]/12 dark:bg-[#33312E] dark:text-[#D97757]">
            <Code2 className="h-3.5 w-3.5" />
            <span>Problem Solving &amp; DSA</span>
          </div>

          <h2 className="mt-6 font-serif text-4xl font-semibold tracking-tight text-[#262624] sm:text-5xl lg:text-6xl dark:text-[#FAF9F6]">
            LeetCode <span className="italic text-[#D97757]">Activity</span>
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-base leading-8 text-[#827D75] sm:text-lg dark:text-[#A39D94]">
            Consistent algorithmic practice across data structures, dynamic
            programming, and competitive contests.
          </p>
        </motion.div>

        {/* LeetCode Stats & Heatmap Card */}
        <motion.div
          initial={{ opacity: 0, y: 28 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.15 }}
          transition={{ duration: 0.6, delay: 0.08, ease: "easeOut" }}
        >
          <LeetCodeDashboard />
        </motion.div>
      </div>
    </section>
  );
}

export default LeetCodeActivitySection;
