"use client";

import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowRight, Download } from "lucide-react";

export default function HeroButtons() {
  return (
    <motion.div
      initial={{ opacity: 0, y: 25 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{
        delay: 0.9,
        duration: 0.6,
      }}
      className="
        mt-10
        flex
        w-full
        flex-col
        gap-4

        sm:w-auto
        sm:flex-row
        sm:flex-wrap
        sm:items-center
        sm:gap-5
      "
    >
      {/* ================= Projects Button ================= */}

      <Link
        href="#projects"
        className="w-full sm:w-auto"
      >
        <motion.button
          whileHover={{
            scale: 1.05,
            y: -2,
          }}
          whileTap={{
            scale: 0.96,
          }}
          className="
            group
            flex
            w-full
            items-center
            justify-center
            gap-3
            rounded-2xl

            bg-gradient-to-r
            from-slate-900
            to-slate-800
            text-white

            px-7
            py-4

            font-semibold

            shadow-lg
            shadow-slate-900/20

            transition-all
            duration-300

            hover:from-blue-600
            hover:to-indigo-600
            hover:shadow-blue-600/30

            dark:from-white
            dark:to-zinc-100
            dark:text-zinc-950
            dark:shadow-blue-500/20
            dark:hover:from-blue-400
            dark:hover:to-cyan-300
            dark:hover:shadow-cyan-400/30

            sm:w-auto
          "
        >
          View Projects

          <ArrowRight
            size={18}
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
            scale: 1.05,
            y: -2,
          }}
          whileTap={{
            scale: 0.96,
          }}
          className="
            group
            flex
            w-full
            items-center
            justify-center
            gap-3

            rounded-2xl

            border
            border-slate-200/90
            bg-white/80
            text-slate-900
            shadow-sm

            px-7
            py-4

            font-semibold

            backdrop-blur-xl

            transition-all
            duration-300

            hover:border-blue-500/40
            hover:bg-blue-50
            hover:text-blue-700
            hover:shadow-lg
            hover:shadow-blue-500/15

            dark:border-white/10
            dark:bg-white/5
            dark:text-white
            dark:shadow-none
            dark:hover:border-blue-500/40
            dark:hover:bg-blue-500/10
            dark:hover:text-white
            dark:hover:shadow-blue-500/20

            sm:w-auto
          "
        >
          Download Resume

          <Download
            size={18}
            className="transition-transform duration-300 group-hover:-translate-y-1"
          />
        </motion.button>
      </Link>
    </motion.div>
  );
}
