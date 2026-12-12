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
      className="mx-auto mb-16 max-w-3xl text-center"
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
          border-blue-600/20
          bg-blue-500/10
          px-4
          py-1.5
          text-xs
          font-semibold
          uppercase
          tracking-[0.22em]
          text-blue-700
          backdrop-blur-md
          dark:border-blue-500/25
          dark:text-blue-400
        "
      >
        <Briefcase className="h-3.5 w-3.5" />
        <span>Where I&apos;ve Worked</span>
      </motion.div>

      {/* Main Heading */}
      <h2
        className="
          mt-6
          text-4xl
          font-bold
          tracking-tight
          text-slate-900
          dark:text-white
          sm:text-5xl
          lg:text-6xl
        "
      >
        Professional{" "}
        <span className="gradient-text">Experience</span>
      </h2>

      {/* Subtitle */}
      <p
        className="
          mx-auto
          mt-5
          max-w-2xl
          text-base
          leading-8
          text-slate-600
          dark:text-zinc-400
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
