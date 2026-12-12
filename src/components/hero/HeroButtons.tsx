"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Download } from "lucide-react";

export default function HeroButtons() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        delay: 0.75,
        duration: 0.55,
      }}
      className="
        mt-8
        flex
        w-full
        flex-col
        gap-3.5

        sm:w-auto
        sm:flex-row
        sm:flex-nowrap
        sm:items-center
        sm:gap-4
      "
    >
      {/* ================= Projects Button ================= */}

      <Link
        href="#projects"
        className="w-full sm:w-auto"
      >
        <motion.button
          whileHover={{
            scale: 1.02,
            y: -2,
          }}
          whileTap={{
            scale: 0.98,
          }}
          className="
            group
            flex
            w-full
            items-center
            justify-center
            gap-2.5
            whitespace-nowrap
            rounded-xl

            bg-[#262624]
            text-[#FAF9F6]

            px-6
            py-3.5

            text-sm
            font-semibold
            sm:text-[15px]

            shadow-[0_10px_24px_rgba(38,38,36,0.14)]

            transition-all
            duration-300

            hover:bg-[#D97757]
            hover:text-[#FFFFFF]
            hover:shadow-[0_12px_28px_rgba(217,119,87,0.22)]

            dark:bg-[#FAF9F6]
            dark:text-[#262624]
            dark:shadow-[0_10px_24px_rgba(0,0,0,0.28)]
            dark:hover:bg-[#D97757]
            dark:hover:text-[#FFFFFF]

            sm:w-auto
          "
        >
          View Projects

          <ArrowRight
            size={17}
            className="transition-transform duration-300 group-hover:translate-x-1"
          />
        </motion.button>
      </Link>

      {/* ================= Resume Button ================= */}

      <Link
        href="/resume/Neelabh's_Resume.pdf"
        target="_blank"
        className="w-full sm:w-auto"
      >
        <motion.button
          whileHover={{
            scale: 1.02,
            y: -2,
          }}
          whileTap={{
            scale: 0.98,
          }}
          className="
            group
            flex
            w-full
            items-center
            justify-center
            gap-2.5
            whitespace-nowrap

            rounded-xl

            border
            border-[#E5E0D8]
            bg-[#FFFFFF]
            text-[#262624]
            shadow-[0_4px_14px_rgba(38,38,36,0.04)]

            px-6
            py-3.5

            text-sm
            font-semibold
            sm:text-[15px]

            transition-all
            duration-300

            hover:border-[#D97757]/60
            hover:bg-[#F0EAE0]
            hover:text-[#262624]

            dark:border-[#FAF9F6]/15
            dark:bg-[#33312E]
            dark:text-[#FAF9F6]
            dark:shadow-none
            dark:hover:border-[#D97757]/60
            dark:hover:bg-[#3D3A36]

            sm:w-auto
          "
        >
          Download Resume

          <Download
            size={17}
            className="transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:text-[#D97757]"
          />
        </motion.button>
      </Link>
    </motion.div>
  );
}
