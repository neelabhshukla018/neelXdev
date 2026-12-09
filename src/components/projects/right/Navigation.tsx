"use client";

import { motion } from "framer-motion";
import { ChevronLeft, ChevronRight } from "lucide-react";

import { useProjectNavigation } from "../hooks/useProjectNavigation";
import { useProjects } from "../hooks/useProjects";

export function Navigation() {
  const { activeIndex, totalProjects } = useProjects();

  const { previousProject, nextProject } = useProjectNavigation();

  return (
    <motion.div
      initial={{
        opacity: 0,
        y: 15,
      }}
      animate={{
        opacity: 1,
        y: 0,
      }}
      transition={{
        duration: 0.35,
        delay: 0.2,
      }}
      className="
        flex
        items-center
        justify-between
        rounded-2xl
        border
        border-slate-200/90
        bg-slate-50/90
        px-5
        py-4
        backdrop-blur-md
        dark:border-white/10
        dark:bg-white/[0.03]
      "
    >
      {/* Previous */}
      <motion.button
        whileHover={{
          x: -4,
        }}
        whileTap={{
          scale: 0.95,
        }}
        onClick={previousProject}
        className="
          flex
          items-center
          gap-2
          text-sm
          font-medium
          text-slate-700
          transition-colors
          hover:text-slate-950
          dark:text-zinc-300
          dark:hover:text-white
        "
      >
        <ChevronLeft size={18} />

        Previous
      </motion.button>

      {/* Counter */}
      <div
        className="
          rounded-full
          border
          border-slate-200
          bg-white
          px-4
          py-1.5
          text-xs
          font-medium
          tracking-wider
          text-slate-600
          dark:border-white/10
          dark:bg-white/5
          dark:text-zinc-400
        "
      >
        {String(activeIndex + 1).padStart(2, "0")}
        {" / "}
        {String(totalProjects).padStart(2, "0")}
      </div>

      {/* Next */}
      <motion.button
        whileHover={{
          x: 4,
        }}
        whileTap={{
          scale: 0.95,
        }}
        onClick={nextProject}
        className="
          flex
          items-center
          gap-2
          text-sm
          font-medium
          text-slate-700
          transition-colors
          hover:text-slate-950
          dark:text-zinc-300
          dark:hover:text-white
        "
      >
        Next

        <ChevronRight size={18} />
      </motion.button>
    </motion.div>
  );
}

export default Navigation;