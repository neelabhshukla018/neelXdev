"use client";

import { motion } from "framer-motion";
import { Briefcase } from "lucide-react";

export function WorkHistoryHeader() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.3 }}
      transition={{ duration: 0.55, ease: "easeOut" }}
      className="mx-auto mb-8 max-w-3xl text-center sm:mb-10"
    >
      {/* Eyebrow Pill */}
      <motion.div
        initial={{ opacity: 0, scale: 0.92 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ delay: 0.08, duration: 0.4 }}
        className="
          inline-flex
          items-center
          gap-2
          rounded-full
          border
          border-[#E5E0D8]
          bg-[#F0EAE0]
          px-4
          py-1.5
          text-xs
          font-semibold
          uppercase
          tracking-[0.22em]
          text-[#D97757]
          dark:border-[#FAF9F6]/12
          dark:bg-[#33312E]
          dark:text-[#D97757]
        "
      >
        <Briefcase className="h-3.5 w-3.5" />
        <span>Where I&apos;ve Worked</span>
      </motion.div>

      {/* Main Heading */}
      <h2
        className="
          mt-4
          font-serif
          text-4xl
          font-semibold
          tracking-tight
          text-[#262624]
          dark:text-[#FAF9F6]
          sm:text-5xl
          lg:text-6xl
        "
      >
        Professional{" "}
        <span className="italic text-[#D97757]">Experience</span>
      </h2>

      {/* Subtitle */}
      <p
        className="
          mx-auto
          mt-3
          max-w-2xl
          text-base
          leading-7
          text-[#68635C]
          dark:text-[#A39D94]
          sm:text-lg
        "
      >
        Real-world industry internships focused on e-commerce storefront
        development, backend engineering, and database management.
      </p>
    </motion.div>
  );
}

export default WorkHistoryHeader;
