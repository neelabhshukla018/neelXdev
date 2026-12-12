"use client";

import { TerminalData } from "../types";

import TerminalBody from "./TerminalBody";
import TerminalHeader from "./TerminalHeader";

import TerminalTransition from "../animations/TerminalTransition";

interface TerminalProps {
  data: TerminalData;
}

const Terminal = ({ data }: TerminalProps) => {
  return (
    <div
      className="
        flex
        h-full
        min-h-[650px]
        w-full
        flex-col
        overflow-hidden
        rounded-2xl
        border
        border-[#E5E0D8]
        bg-[#FAF9F6]
        shadow-[0_12px_36px_rgba(38,38,36,0.05)]
        dark:border-[#FAF9F6]/10
        dark:bg-[#1E1D1B]
        dark:shadow-[0_20px_50px_rgba(0,0,0,0.4)]
      "
    >
      <TerminalHeader />

      <div className="flex-1 overflow-hidden">
        <TerminalTransition transitionKey={data.command}>
          <TerminalBody data={data} />
        </TerminalTransition>
      </div>
    </div>
  );
};

export default Terminal;
