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
      <span className="font-semibold text-[#262624] dark:text-[#FAF9F6]">
        neelabh@portfolio
      </span>

      {/* Current Directory */}
      <span className="font-medium text-[#D97757]">
        ~/about
      </span>

      {/* Prompt */}
      <span className="text-[#827D75] dark:text-[#A39D94]">
        %
      </span>

      {/* Command */}
      <span className="text-[#262624] dark:text-[#FAF9F6]">
        {command}
      </span>

      {/* Cursor */}
      <BlinkingCursor />
    </div>
  );
};

export default TerminalPrompt;
