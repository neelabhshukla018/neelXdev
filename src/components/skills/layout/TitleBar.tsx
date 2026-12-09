// src/components/skills/layout/TitleBar.tsx

"use client";

/**
 * ==========================================================
 * TITLE BAR
 * ==========================================================
 * macOS + VS Code style title bar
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
    border-slate-200
    bg-[#f3f3f3]
    px-2
    sm:px-3
    select-none
    dark:border-[#313131]
    dark:bg-[#181818]
  "
>
      {/* =====================================================
          LEFT
      ====================================================== */}

      <div
  className="
    flex
    items-center
    gap-2
    sm:gap-4
  "
>
        {/* macOS Buttons */}

        <div
  className="
    flex
    items-center
    gap-1.5
    sm:gap-2
  "
>
          <span className="h-2.5 w-2.5 sm:h-3 sm:w-3 rounded-full bg-[#FF5F57]" />

          <span className="h-2.5 w-2.5 sm:h-3 sm:w-3 rounded-full bg-[#FEBC2E]" />

          <span className="h-2.5 w-2.5 sm:h-3 sm:w-3 rounded-full bg-[#28C840]" />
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
          <button className="rounded p-1.5 text-slate-500 transition hover:bg-slate-200/80 hover:text-slate-900 dark:text-[#858585] dark:hover:bg-[#2A2D2E] dark:hover:text-white">
            <ChevronLeft size={16} />
          </button>

          <button className="rounded p-1.5 text-slate-500 transition hover:bg-slate-200/80 hover:text-slate-900 dark:text-[#858585] dark:hover:bg-[#2A2D2E] dark:hover:text-white">
            <ChevronRight size={16} />
          </button>
        </div>
      </div>

      {/* =====================================================
          CENTER
      ====================================================== */}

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
rounded-md
border
border-slate-300/90
bg-white
px-2
sm:px-3
dark:border-[#2F2F2F]
dark:bg-[#252526]
"
>
          <Search
            size={15}
            className="text-slate-500 dark:text-[#8B8B8B]"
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
text-slate-700
outline-none
dark:text-[#C8C8C8]
"
          />
        </div>
      </div>

      {/* =====================================================
          RIGHT
      ====================================================== */}

      <div
className="
hidden
sm:flex
items-center
gap-1
"
>
        <button className="rounded p-2 text-slate-500 transition hover:bg-slate-200/80 hover:text-slate-900 dark:text-[#8A8A8A] dark:hover:bg-[#2A2D2E] dark:hover:text-white">
          <SplitSquareHorizontal size={17} />
        </button>

        <button className="rounded p-2 text-slate-500 transition hover:bg-slate-200/80 hover:text-slate-900 dark:text-[#8A8A8A] dark:hover:bg-[#2A2D2E] dark:hover:text-white">
          <MoreHorizontal size={17} />
        </button>
      </div>
    </header>
  );
}