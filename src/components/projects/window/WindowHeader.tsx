"use client";

import { motion } from "framer-motion";

import { useProjects } from "../hooks/useProjects";

export function WindowHeader() {
  const { activeProject } = useProjects();

  return (
    <header
      className="
        flex
        items-center
        justify-between
        border-b
        border-[#E5E0D8]
        bg-[#F0EAE0]
        px-5
        py-3
        dark:border-[#FAF9F6]/10
        dark:bg-[#2A2825]
      "
    >
      {/* Window Controls */}
      <div className="flex items-center gap-2">
        <motion.span
          whileHover={{ scale: 1.15 }}
          className="h-3 w-3 rounded-full bg-[#D97757]"
        />

        <motion.span
          whileHover={{ scale: 1.15 }}
          className="h-3 w-3 rounded-full bg-[#827D75]/60"
        />

        <motion.span
          whileHover={{ scale: 1.15 }}
          className="h-3 w-3 rounded-full bg-[#262624]/30 dark:bg-[#FAF9F6]/30"
        />
      </div>

      {/* Window Title */}
      <motion.div
        key={activeProject.id}
        initial={{
          opacity: 0,
          y: -8,
        }}
        animate={{
          opacity: 1,
          y: 0,
        }}
        transition={{
          duration: 0.25,
        }}
        className="
          absolute
          left-1/2
          -translate-x-1/2
          select-none
          text-sm
          font-medium
          tracking-wide
          text-[#262624]
          dark:text-[#FAF9F6]
        "
      >
        {activeProject.title}.app
      </motion.div>

      {/* Right Spacer */}
      <div className="w-14" />
    </header>
  );
}

export default WindowHeader;
