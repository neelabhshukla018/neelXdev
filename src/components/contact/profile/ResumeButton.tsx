"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

import { RESUME } from "../constants/contact";

export function ResumeButton() {
  const Icon = RESUME.icon;

  return (
    <Link
      href={RESUME.url}
      target="_blank"
      rel="noopener noreferrer"
      download
      className="block"
    >
      <motion.div
        whileHover={{ y: -2 }}
        whileTap={{ scale: 0.98 }}
        transition={{ duration: 0.2 }}
        className="
          group
          flex
          items-center
          justify-between

          rounded-2xl
          border
          border-[#E5E0D8]
          bg-[#FAF9F6]

          px-6
          py-5

          transition-all
          duration-200
          hover:border-[#D97757]/55
          hover:bg-[#F0EAE0]
          dark:border-[#FAF9F6]/12
          dark:bg-[#262624]
          dark:hover:border-[#D97757]/55
          dark:hover:bg-[#3D3A36]
        "
      >
        {/* Left */}

        <div className="flex items-center gap-4">
          <div
            className="
              flex
              h-11
              w-11
              items-center
              justify-center

              rounded-xl

              bg-[#F0EAE0]
              text-[#D97757]
              dark:bg-[#33312E]
            "
          >
            <Icon className="h-5 w-5" />
          </div>

          <div>
            <h3 className="text-base font-semibold text-[#262624] dark:text-[#FAF9F6]">
              {RESUME.title}
            </h3>

            <p className="text-sm text-[#68635C] dark:text-[#A39D94]">
              {RESUME.description}
            </p>
          </div>
        </div>

        {/* Right */}

        <ArrowUpRight
          className="
            h-5
            w-5
            text-[#827D75]

            transition-all
            duration-200

            group-hover:translate-x-1
            group-hover:-translate-y-1
            group-hover:text-[#D97757]
            dark:text-[#A39D94]
          "
        />
      </motion.div>
    </Link>
  );
}
