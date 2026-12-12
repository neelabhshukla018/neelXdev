"use client";

import { Typewriter } from "react-simple-typewriter";
import { motion } from "framer-motion";

export default function TypingRoles() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        delay: 0.55,
        duration: 0.55,
      }}
      className="
        mt-5
        flex
        items-center
        gap-2.5

        sm:mt-6
      "
    >
      {/* Prompt */}

      <span
        className="
          font-mono
          text-base
          font-semibold
          text-[#D97757]
          sm:text-lg
        "
      >
        &gt;
      </span>

      {/* Typewriter */}

      <h3
        className="
          min-h-[32px]

          text-lg
          font-medium
          leading-snug
          tracking-tight
          text-[#68635C]
          dark:text-[#A39D94]

          sm:text-xl
          xl:text-2xl
        "
      >
        <Typewriter
          words={[
            "Full Stack Developer",
            "Frontend Intern @ IITianCrafts",
            "AI-Powered Web Developer",
            "Next.js • React • TypeScript",
            "Node.js • Express • Prisma",
            "PostgreSQL • MongoDB",
            "Open Source Contributor",
            "Building naXity & Smile12",
            "DSA Enthusiast • Java",
          ]}
          loop={0}
          cursor
          cursorStyle="_"
          typeSpeed={80}
          deleteSpeed={40}
          delaySpeed={1800}
        />
      </h3>
    </motion.div>
  );
}
