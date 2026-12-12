"use client";

import { TerminalSquare } from "lucide-react";

const TerminalHeader = () => {
  return (
    <div className="flex h-14 items-center justify-between rounded-t-2xl border-b border-[#E5E0D8] bg-[#F0EAE0] px-5 dark:border-[#FAF9F6]/10 dark:bg-[#262624]">
      {/* Left */}
      <div className="flex items-center gap-4">
        {/* Window Dots */}
        <div className="flex items-center gap-2">
          <span className="h-3 w-3 rounded-full bg-[#D97757]" />
          <span className="h-3 w-3 rounded-full bg-[#827D75]/60" />
          <span className="h-3 w-3 rounded-full bg-[#262624]/30 dark:bg-[#FAF9F6]/30" />
        </div>

        {/* Terminal Icon */}
        <div className="flex items-center gap-2 rounded-lg border border-[#E5E0D8] bg-[#FFFFFF] px-2.5 py-1 shadow-xs dark:border-[#FAF9F6]/12 dark:bg-[#33312E] dark:shadow-none">
          <TerminalSquare
            size={16}
            className="text-[#D97757]"
          />

          <span className="font-mono text-sm text-[#262624] dark:text-[#FAF9F6]">
            About.tsx
          </span>
        </div>
      </div>

      {/* Right */}
      <div className="hidden items-center gap-3 text-xs font-mono text-[#827D75] dark:text-[#A39D94] md:flex">
        <span>bash</span>

        <span className="h-1 w-1 rounded-full bg-[#827D75]" />

        <span>UTF-8</span>

        <span className="h-1 w-1 rounded-full bg-[#827D75]" />

        <span className="font-medium text-[#D97757]">Running</span>
      </div>
    </div>
  );
};

export default TerminalHeader;
