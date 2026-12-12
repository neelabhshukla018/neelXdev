"use client";

import MiniCodeEditor from "./MiniCodeEditor";

import { MoreHorizontal } from "lucide-react";

export default function MiniVSCode() {
  return (
    <div
      className="
        flex
        h-[380px]
        w-full
        overflow-hidden

        bg-[#FFFFFF]
        dark:bg-[#1F1E1C]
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
            border-[#E5E0D8]
            bg-[#F0EAE0]

            px-3

            dark:border-[#FAF9F6]/10
            dark:bg-[#2A2825]
          "
        >
          <div
            className="
              rounded-t-md

              border-t-2
              border-[#D97757]
              bg-[#FFFFFF]
              text-[#262624]

              px-3
              py-2

              text-[11px]
              font-medium

              dark:border-[#D97757]
              dark:bg-[#1F1E1C]
              dark:text-[#FAF9F6]
            "
          >
            Hero.tsx
          </div>

          <MoreHorizontal
            size={15}
            className="text-[#827D75] dark:text-[#A39D94]"
          />
        </div>

        {/* ================= Breadcrumb ================= */}

        <div
          className="
            flex
            h-7
            items-center

            border-b
            border-[#E5E0D8]
            bg-[#FAF9F6]
            text-[#827D75]

            px-3

            text-[10px]

            dark:border-[#FAF9F6]/10
            dark:bg-[#262624]
            dark:text-[#A39D94]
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
