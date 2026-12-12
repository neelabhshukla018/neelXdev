"use client";

import BlinkingCursor from "./BlinkingCursor";

interface TerminalPromptProps {
  command: string;
}

const TerminalPrompt = ({
  command,
}: TerminalPromptProps) => {
  return (
    <div className="mb-6 flex flex-wrap items-center gap-2 font-mono text-[15px] leading-7">
      {/* Username */}
      <span className="font-semibold text-emerald-700 dark:font-normal dark:text-[#3FB950]">
        neelabh@portfolio
      </span>

      {/* Current Directory */}
      <span className="text-blue-600 dark:text-[#58A6FF]">
        ~/about
      </span>

      {/* Prompt */}
      <span className="text-slate-900 dark:text-white">
        %
      </span>

      {/* Command */}
      <span className="text-slate-800 dark:text-[#C9D1D9]">
        {command}
      </span>

      {/* Cursor */}
      <BlinkingCursor />
    </div>
  );
};

export default TerminalPrompt;
