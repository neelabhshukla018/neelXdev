// src/components/skills/SkillSection.tsx

"use client";

/**
 * ==========================================================
 * SKILL SECTION
 * ==========================================================
 * Main entry component for Developer Skills VS Code UI.
 */

import { motion } from "framer-motion";

import {
  SkillsProvider,
} from "./context/SkillsContext";

import VSCodeWindow from "./layout/VSCodeWindow";

import {
  fadeUp,
} from "./animations/fade";

export default function SkillSection() {
  return (
    <section
      id="skills"
      className="
        relative
        min-h-screen
        w-full
        overflow-hidden
        py-12
        sm:py-16
        lg:py-20
      "
    >
      {/* ==================================================
          BACKGROUND GRID
      =================================================== */}

      <div
        className="
          pointer-events-none
          absolute
          inset-0
          opacity-45
          dark:opacity-25
          [background-image:linear-gradient(rgba(38,38,36,0.035)_1px,transparent_1px),linear-gradient(90deg,rgba(38,38,36,0.035)_1px,transparent_1px)]
          dark:[background-image:linear-gradient(rgba(250,249,246,0.03)_1px,transparent_1px),linear-gradient(90deg,rgba(250,249,246,0.03)_1px,transparent_1px)]
          [background-size:40px_40px]
          [mask-image:radial-gradient(ellipse_at_center,black_40%,transparent_90%)]
        "
      />

      {/* ==================================================
          CONTENT
      =================================================== */}

      <motion.div
        variants={fadeUp}
        initial="hidden"
        whileInView="visible"
        viewport={{
          once: true,
          amount: 0.2,
        }}
        className="
          relative
          mx-auto
          flex
          w-full
          max-w-[1600px]
          flex-col
          gap-5
          sm:gap-6
          lg:gap-8
          px-3
          sm:px-5
          lg:px-8
        "
      >
        {/* ================================================
            SECTION HEADER
        ================================================= */}

        <div
          className="
            flex
            flex-col
            items-center
            justify-center
            gap-3
            text-center
          "
        >
          <p
            className="
              font-mono
              text-xs
              uppercase
              tracking-[0.28em]
              text-[#D97757]
            "
          >
            ~/portfolio/skills
          </p>

          <h2
            className="
              font-serif
              text-3xl
              font-semibold
              tracking-tight
              text-[#262624]
              dark:text-[#FAF9F6]
              sm:text-4xl
              md:text-5xl
            "
          >
            Developer Skills
          </h2>

          <p
            className="
              max-w-full
              text-sm
              leading-6
              text-[#68635C]
              dark:text-[#A39D94]
              sm:max-w-2xl
              md:text-base
            "
          >
            Interactive VS Code inspired workspace
            showing technologies, experience,
            projects and technical expertise.
          </p>
        </div>

        {/* =================================================
            MAIN IDE WINDOW
        ================================================== */}

        <SkillsProvider>
          <VSCodeWindow />
        </SkillsProvider>
      </motion.div>

      {/* ==================================================
          SUBTLE WARM DEPTH
      =================================================== */}

      <div
        className="
          pointer-events-none
          absolute
          left-1/2
          top-1/2
          h-[300px]
          w-[300px]
          sm:h-[400px]
          sm:w-[400px]
          lg:h-[500px]
          lg:w-[500px]
          -translate-x-1/2
          -translate-y-1/2
          rounded-full
          bg-[#D97757]/[0.045]
          blur-[140px]
        "
      />
    </section>
  );
}
