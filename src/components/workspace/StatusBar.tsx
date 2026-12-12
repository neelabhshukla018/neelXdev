"use client";

import {
  Bell,
  Check,
  GitBranch,
  RefreshCcw,
  Smile,
  Wifi,
} from "lucide-react";

export default function StatusBar() {
  return (
    <footer
      className="
        flex
        h-6
        shrink-0
        items-center
        justify-between

        border-t
        border-[#E5E0D8]
        bg-[#262624]

        px-2

        text-[10px]
        font-medium
        text-[#FAF9F6]

        dark:border-[#FAF9F6]/10
        dark:bg-[#1C1B19]

        overflow-hidden
      "
    >
      {/* ================= Left ================= */}

      <div className="flex items-center overflow-hidden whitespace-nowrap">
        <div className="flex h-6 items-center gap-1 px-2 text-[#D97757] transition hover:bg-[#33312E]">
          <GitBranch size={11} />
          <span>main</span>
        </div>

        <div className="hidden sm:flex h-6 items-center gap-1 px-2 transition hover:bg-[#33312E]">
          <RefreshCcw size={10} />
          <span>0↓ 0↑</span>
        </div>

        <div className="hidden md:flex h-6 items-center gap-1 px-2 transition hover:bg-[#33312E]">
          <Check size={11} />
          <span>0 Problems</span>
        </div>
      </div>

      {/* ================= Right ================= */}

      <div className="flex items-center overflow-hidden whitespace-nowrap text-[#FAF9F6]/80">
        <div className="hidden lg:block px-2 hover:bg-[#33312E]">
          Ln 34, Col 18
        </div>

        <div className="hidden xl:block px-2 hover:bg-[#33312E]">
          Spaces: 2
        </div>

        <div className="hidden md:block px-2 hover:bg-[#33312E]">
          UTF-8
        </div>

        <div className="hidden lg:block px-2 hover:bg-[#33312E]">
          LF
        </div>

        <div className="hidden xl:block px-2 hover:bg-[#33312E]">
          TypeScript React
        </div>

        <div className="flex h-6 items-center gap-1 px-2 transition hover:bg-[#33312E]">
          <Wifi size={11} />
        </div>

        <div className="flex h-6 items-center gap-1 px-2 transition hover:bg-[#33312E]">
          <Bell size={11} />
        </div>

        <div className="flex h-6 items-center gap-1 px-2 transition hover:bg-[#33312E]">
          <Smile size={11} />
        </div>
      </div>
    </footer>
  );
}
