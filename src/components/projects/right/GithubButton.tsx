"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { FaGithub } from "react-icons/fa";

import { useProjects } from "../hooks/useProjects";

export function GithubButton() {
  const { activeProject } = useProjects();

  return (
    <motion.div
      whileHover={{ y: -2 }}
      whileTap={{ scale: 0.98 }}
      className="w-full"
    >
      <Link
        href={activeProject.links.github}
        target="_blank"
        rel="noopener noreferrer"
        className="
          group
          flex
          h-14
          w-full
          items-center
          justify-center
          gap-3
          rounded-xl
          border
          border-[#E5E0D8]
          bg-[#FAF9F6]
          text-[#262624]
          transition-all
          duration-300
          hover:border-[#D97757]/60
          hover:bg-[#F0EAE0]
          dark:border-[#FAF9F6]/15
          dark:bg-[#262624]
          dark:text-[#FAF9F6]
          dark:hover:border-[#D97757]/60
          dark:hover:bg-[#3D3A36]
        "
      >
        <FaGithub
          className="
            text-xl
            transition-transform
            duration-300
            group-hover:rotate-12
            group-hover:text-[#D97757]
          "
        />

        <span className="font-medium">
          GitHub Code
        </span>
      </Link>
    </motion.div>
  );
}

export default GithubButton;
