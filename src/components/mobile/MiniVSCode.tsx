"use client";

import MiniCodeEditor from "./MiniCodeEditor";

import {
  Files,
  Search,
  GitBranch,
  MoreHorizontal,
} from "lucide-react";

export default function MiniVSCode() {
  return (
    <div
      className="
        flex
        h-[380px]
        w-full
        overflow-hidden

        bg-white
        dark:bg-[#1e1e1e]
      "
    >


      {/* ================= Right Side ================= */}

      <div className="flex min-w-0 flex-1 flex-col">

        {/* ================= Tabs ================= */}

        <div
          className="
            flex
            h-10
            items-center
            justify-between

            border-b
            border-slate-200
            bg-[#f3f3f3]

            px-3

            dark:border-[#2d2d2d]
            dark:bg-[#252526]
          "
        >
          <div
            className="
              rounded-t-md

              border-t-2
              border-blue-600
              bg-white
              text-slate-900

              px-3
              py-2

              text-[11px]
              font-medium

              dark:border-blue-500
              dark:bg-[#1e1e1e]
              dark:text-white
            "
          >
            Hero.tsx
          </div>

          <MoreHorizontal
            size={15}
            className="text-slate-500 dark:text-zinc-500"
          />
        </div>

        {/* ================= Breadcrumb ================= */}

        <div
          className="
            flex
            h-7
            items-center

            border-b
            border-slate-200
            bg-[#fafafa]
            text-slate-500

            px-3

            text-[10px]

            dark:border-[#2d2d2d]
            dark:bg-[#202020]
            dark:text-zinc-500
          "
        >
          src / app / portfolio.tsx
        </div>

        {/* ================= Code ================= */}

        <div className="flex-1 overflow-hidden">
          <MiniCodeEditor />
        </div>

      
      </div>
    </div>
  );
}