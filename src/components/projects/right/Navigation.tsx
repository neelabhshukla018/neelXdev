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
        border-[#E5E0D8]
        bg-[#FAF9F6]
        px-5
        py-4
        dark:border-[#FAF9F6]/12
        dark:bg-[#262624]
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
          text-[#68635C]
          transition-colors
          hover:text-[#D97757]
          dark:text-[#A39D94]
          dark:hover:text-[#D97757]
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
          border-[#E5E0D8]
          bg-[#FFFFFF]
          px-4
          py-1.5
          text-xs
          font-medium
          tracking-wider
          text-[#262624]
          dark:border-[#FAF9F6]/12
          dark:bg-[#33312E]
          dark:text-[#FAF9F6]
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
          text-[#68635C]
          transition-colors
          hover:text-[#D97757]
          dark:text-[#A39D94]
          dark:hover:text-[#D97757]
        "
      >
        Next

        <ChevronRight size={18} />
      </motion.button>
    </motion.div>
  );
}

export default Navigation;
