"use client";

import { motion } from "framer-motion";

import { useProjects } from "../hooks/useProjects";

export function ProjectTitle() {
  const { activeProject } = useProjects();

  return (
    <div className="space-y-4">
      {/* Project Badge */}
      <motion.span
        initial={{ opacity: 0, y: 10 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.3 }}
        className="
          inline-flex
          items-center
          rounded-full
          border
          border-[#E5E0D8]
          bg-[#F0EAE0]
          px-3.5
          py-1
          text-xs
          font-medium
          uppercase
          tracking-[0.25em]
          text-[#D97757]
          dark:border-[#FAF9F6]/12
          dark:bg-[#262624]
          dark:text-[#D97757]
        "
      >
        Featured Project
      </motion.span>

      {/* Project Name */}
      <motion.h2
        key={activeProject.title}
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.35 }}
        className="
          font-serif
          text-3xl
          font-semibold
          leading-tight
          text-[#262624]
          dark:text-[#FAF9F6]
          sm:text-4xl
          lg:text-5xl
        "
      >
        {activeProject.title}
      </motion.h2>

      {/* Subtitle */}
      <motion.p
        key={activeProject.subtitle}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ delay: 0.1 }}
        className="
          max-w-xl
          text-base
          font-medium
          text-[#68635C]
          dark:text-[#A39D94]
          sm:text-lg
        "
      >
        {activeProject.subtitle}
      </motion.p>
    </div>
  );
}

export default ProjectTitle;
