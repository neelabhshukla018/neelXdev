"use client";

import { motion } from "framer-motion";

export default function TypingName() {
  return (
    <div className="space-y-2.5">
      {/* Intro */}

      <motion.h2
        initial={{ opacity: 0, x: -20 }}
        animate={{ opacity: 1, x: 0 }}
        transition={{ delay: 0.2, duration: 0.55 }}
        className="
          font-serif
          text-xl
          font-normal
          italic
          text-[#827D75]
          dark:text-[#A39D94]

          sm:text-2xl
          md:text-[28px]
        "
      >
        I&apos;m
      </motion.h2>

      {/* Name */}

      <motion.h1
        initial={{ opacity: 0, y: 24 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.35, duration: 0.6 }}
        className="
          font-serif
          font-medium
          leading-[0.98]
          tracking-[-0.03em]

          text-[52px]
          xs:text-[58px]
          sm:text-6xl
          lg:text-[68px]
          xl:text-[76px]
        "
      >
        <span className="text-[#262624] dark:text-[#FAF9F6]">
          Neelabh
        </span>

        <br />

        <span className="inline-flex items-baseline text-[#262624] dark:text-[#FAF9F6]">
          <span>Shukla</span>
          <span
            aria-hidden="true"
            className="ml-2.5 inline-block h-[0.72em] w-[3px] translate-y-[0.04em] rounded-full bg-[#D97757] animate-blink"
          />
        </span>
      </motion.h1>
    </div>
  );
}
