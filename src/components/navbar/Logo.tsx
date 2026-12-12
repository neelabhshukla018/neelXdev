import Link from "next/link";
import { CodeXml } from "lucide-react";

export default function Logo() {
  return (
    <Link
      href="/"
      className="group flex items-center gap-3 sm:gap-4"
    >
      {/* Logo */}

      <div className="relative">
        {/* Glow */}

        <div
          className="
            absolute
            -inset-1
            rounded-2xl
            opacity-30
            blur-xl
            transition-all
            duration-500
            group-hover:opacity-60
            group-hover:blur-2xl
          "
        />

        {/* Glass */}

        <div
          className="
            relative
            flex
            h-12
            w-12
            sm:h-14
            sm:w-14
            items-center
            justify-center
            overflow-hidden
            rounded-2xl
            border
            border-slate-200/90
            bg-white/80
            shadow-sm
            backdrop-blur-xl
            transition-all
            duration-300
            group-hover:scale-105
            group-hover:-rotate-3
            group-hover:border-blue-500/40
            dark:border-white/20
            dark:bg-white/5
            dark:shadow-none
          "
        >
          <div
            className="
              absolute
              inset-0
              rounded-2xl
              bg-gradient-to-br
              from-blue-500/10
              to-violet-500/10
              opacity-0
              transition-opacity
              duration-300
              group-hover:opacity-100
            "
          />

          <CodeXml
            size={22}
            strokeWidth={2.5}
            className="relative z-10 text-blue-600 sm:h-[26px] sm:w-[26px] dark:text-blue-400"
          />
        </div>
      </div>

      {/* Text */}

      <div className="block">
        <h1
          className="
            text-xl
            sm:text-2xl
            font-black
            tracking-tight
            leading-none
          "
        >
          <span className="text-slate-900 dark:text-white">
            neel
          </span>

          <span
            className="
              bg-gradient-to-r
              from-blue-600
              via-indigo-500
              to-violet-600
              dark:from-blue-400
              dark:via-cyan-400
              dark:to-violet-500
              bg-clip-text
              text-transparent
            "
          >
            𝕏
          </span>

          <span className="text-slate-900 dark:text-white">
            dev
          </span>
        </h1>
      </div>
    </Link>
  );
}
