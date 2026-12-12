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
        border-slate-200
        bg-white
        shadow-[0_15px_40px_rgba(15,23,42,0.08)]
        dark:border-[#30363d]
        dark:bg-[#0d1117]
        dark:shadow-[0_25px_60px_rgba(0,0,0,0.45)]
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
