"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight, Rocket } from "lucide-react";

import { useProjects } from "../hooks/useProjects";

export function LiveDemoButton() {
  const { activeProject } = useProjects();

  return (
    <motion.div
      whileHover={{
        y: -2,
      }}
      whileTap={{
        scale: 0.98,
      }}
      className="w-full"
    >
      <Link
        href={activeProject.links.demo}
        target="_blank"
        rel="noopener noreferrer"
        className="
          group
          relative
          flex
          h-14
          w-full
          items-center
          justify-center
          gap-3
          overflow-hidden
          rounded-xl
          bg-[#D97757]
          font-medium
          text-[#FFFFFF]
          shadow-[0_10px_24px_rgba(217,119,87,0.22)]
          transition-all
          duration-300
          hover:bg-[#C66647]
          hover:shadow-[0_14px_30px_rgba(217,119,87,0.3)]
          dark:bg-[#D97757]
          dark:text-[#FFFFFF]
          dark:hover:bg-[#E18364]
        "
      >
        <Rocket
          size={20}
          className="
            relative
            z-10
            transition-transform
            duration-300
            group-hover:-translate-y-0.5
            group-hover:rotate-12
          "
        />

        <span className="relative z-10">
          Live Demo
        </span>

        <ArrowUpRight
          size={18}
          className="
            relative
            z-10
            transition-transform
            duration-300
            group-hover:translate-x-1
            group-hover:-translate-y-1
          "
        />
      </Link>
    </motion.div>
  );
}

export default LiveDemoButton;
