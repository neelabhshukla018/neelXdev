"use client";

import { TerminalSquare } from "lucide-react";

const TerminalHeader = () => {
  return (
    <div className="flex h-14 items-center justify-between rounded-t-2xl border-b border-slate-200 bg-slate-100/90 px-5 dark:border-[#30363d] dark:bg-[#161b22]">
      {/* Left */}
      <div className="flex items-center gap-4">
        {/* macOS Buttons */}
        <div className="flex items-center gap-2">
          <span className="h-3 w-3 rounded-full bg-[#ff5f57]" />
          <span className="h-3 w-3 rounded-full bg-[#febc2e]" />
          <span className="h-3 w-3 rounded-full bg-[#28c840]" />
        </div>

        {/* Terminal Icon */}
        <div className="flex items-center gap-2 rounded-md border border-slate-200 bg-white px-2.5 py-1 shadow-xs dark:border-[#30363d] dark:bg-[#0d1117] dark:shadow-none">
          <TerminalSquare
            size={16}
            className="text-emerald-600 dark:text-[#3FB950]"
          />

          <span className="font-mono text-sm text-slate-800 dark:text-gray-300">
            About.tsx
          </span>
        </div>
      </div>

      {/* Right */}
      <div className="hidden items-center gap-3 text-xs font-mono text-slate-500 dark:text-gray-500 md:flex">
        <span>bash</span>

        <span className="h-1 w-1 rounded-full bg-slate-400 dark:bg-gray-500" />

        <span>UTF-8</span>

        <span className="h-1 w-1 rounded-full bg-slate-400 dark:bg-gray-500" />

        <span className="text-emerald-700 dark:text-[#3FB950]">Running</span>
      </div>
    </div>
  );
};

export default TerminalHeader;
