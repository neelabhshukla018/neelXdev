// src/components/skills/layout/TitleBar.tsx

"use client";

/**
 * ==========================================================
 * TITLE BAR
 * ==========================================================
 * Editorial IDE title bar
 */

import {
  Search,
  ChevronLeft,
  ChevronRight,
  MoreHorizontal,
  SplitSquareHorizontal,
} from "lucide-react";

import { useEditor } from "../hooks/useEditor";

export default function TitleBar() {
  const { fileName } = useEditor();

  return (
    <header
      className="
        flex
        h-12
        w-full
        items-center
        justify-between
        border-b
        border-[#E5E0D8]
        bg-[#F0EAE0]
        px-2
        sm:px-3
        select-none
        dark:border-[#FAF9F6]/10
        dark:bg-[#2A2825]
      "
    >
      {/* LEFT */}

      <div
        className="
          flex
          items-center
          gap-2
          sm:gap-4
        "
      >
        {/* Window Dots */}

        <div
          className="
            flex
            items-center
            gap-1.5
            sm:gap-2
          "
        >
          <span className="h-2.5 w-2.5 sm:h-3 sm:w-3 rounded-full bg-[#D97757]" />

          <span className="h-2.5 w-2.5 sm:h-3 sm:w-3 rounded-full bg-[#827D75]/60" />

          <span className="h-2.5 w-2.5 sm:h-3 sm:w-3 rounded-full bg-[#262624]/30 dark:bg-[#FAF9F6]/30" />
        </div>

        {/* Navigation */}

        <div
          className="
            hidden
            sm:flex
            items-center
            gap-1
          "
        >
          <button className="rounded p-1.5 text-[#827D75] transition hover:bg-[#FAF9F6] hover:text-[#262624] dark:text-[#A39D94] dark:hover:bg-[#33312E] dark:hover:text-[#FAF9F6]">
            <ChevronLeft size={16} />
          </button>

          <button className="rounded p-1.5 text-[#827D75] transition hover:bg-[#FAF9F6] hover:text-[#262624] dark:text-[#A39D94] dark:hover:bg-[#33312E] dark:hover:text-[#FAF9F6]">
            <ChevronRight size={16} />
          </button>
        </div>
      </div>

      {/* CENTER */}

      <div
        className="
          flex
          flex-1
          items-center
          justify-center
          px-2
          sm:px-6
        "
      >
        <div
          className="
            flex
            h-8
            w-full
            max-w-xl
            items-center
            gap-2
            rounded-lg
            border
            border-[#E5E0D8]
            bg-[#FFFFFF]
            px-2
            sm:px-3
            dark:border-[#FAF9F6]/12
            dark:bg-[#33312E]
          "
        >
          <Search
            size={15}
            className="text-[#827D75] dark:text-[#A39D94]"
          />

          <input
            readOnly
            value={fileName || "Search"}
            className="
              w-full
              truncate
              bg-transparent
              text-xs
              sm:text-sm
              text-[#262624]
              outline-none
              dark:text-[#FAF9F6]
            "
          />
        </div>
      </div>

      {/* RIGHT */}

      <div
        className="
          hidden
          sm:flex
          items-center
          gap-1
        "
      >
        <button className="rounded p-2 text-[#827D75] transition hover:bg-[#FAF9F6] hover:text-[#262624] dark:text-[#A39D94] dark:hover:bg-[#33312E] dark:hover:text-[#FAF9F6]">
          <SplitSquareHorizontal size={17} />
        </button>

        <button className="rounded p-2 text-[#827D75] transition hover:bg-[#FAF9F6] hover:text-[#262624] dark:text-[#A39D94] dark:hover:bg-[#33312E] dark:hover:text-[#FAF9F6]">
          <MoreHorizontal size={17} />
        </button>
      </div>
    </header>
  );
}
