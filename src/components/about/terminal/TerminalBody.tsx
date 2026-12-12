"use client";

import { TerminalData } from "../types";

import TerminalPrompt from "./TerminalPrompt";
import Typewriter from "./Typewriter";

interface TerminalBodyProps {
  data: TerminalData;
}

const TerminalBody = ({ data }: TerminalBodyProps) => {
  return (
    <div className="flex h-full flex-col overflow-y-auto bg-[#FAF9F6] p-6 dark:bg-[#1E1D1B]">
      {/* Last Login */}
      <p className="mb-6 font-mono text-sm text-[#827D75] dark:text-[#A39D94]">
        Last login: Today on ttys000
      </p>

      {/* Prompt */}
      <TerminalPrompt command={data.command} />

      {/* File Information */}
      <div className="mb-6 font-mono text-sm">
        <span className="text-[#827D75] dark:text-[#A39D94]">Opening </span>

        <span className="font-medium text-[#D97757]">
          {data.filename}
        </span>
      </div>

      {/* Terminal Output */}
      <div className="flex-1">
        <Typewriter
          text={data.content}
          speed={15}
        />
      </div>
    </div>
  );
};

export default TerminalBody;
