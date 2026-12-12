// src/components/skills/layout/BottomPanel.tsx

"use client";

/**
 * ==========================================================
 * BOTTOM PANEL
 * ==========================================================
 * VS Code Integrated Terminal
 */

import {
  ChevronDown,
  ChevronUp,
  Terminal,
  AlertCircle,
  FileText,
  Trash2,
} from "lucide-react";

import { useTerminal } from "../hooks/useTerminal";

export default function BottomPanel() {
  const {
    terminalOpen,
    toggleTerminal,
    prompt,
    history,
    currentCommand,
    setCurrentCommand,
    executeCommand,
    clearHistory,
  } = useTerminal();

  return (
    <div
      className={`border-t border-[#E5E0D8] bg-[#F0EAE0] transition-all duration-300 dark:border-[#FAF9F6]/10 dark:bg-[#262624] ${
        terminalOpen
          ? "h-[220px] sm:h-[250px] lg:h-[280px]"
          : "h-10"
      }`}
    >
      {/* HEADER */}

      <div
        className="
          flex
          h-10
          items-center
          justify-between
          border-b
          border-[#E5E0D8]
          px-2
          sm:px-4
          dark:border-[#FAF9F6]/10
        "
      >
        {/* Tabs */}

        <div className="flex items-center gap-3 sm:gap-5">
          <button className="flex items-center gap-2 border-b-2 border-[#D97757] pb-1 text-xs font-semibold uppercase tracking-wide text-[#262624] dark:text-[#FAF9F6]">
            <Terminal size={14} className="text-[#D97757]" />
            Terminal
          </button>

          <div className="hidden sm:block">
            <button
              className="
                flex
                items-center
                gap-2
                text-xs
                uppercase
                tracking-wide
                text-[#827D75]
                hover:text-[#262624]
                dark:text-[#A39D94]
                dark:hover:text-[#FAF9F6]
              "
            >
              <AlertCircle size={14} />
              Problems
            </button>
          </div>

          <div className="hidden md:block">
            <button
              className="
                flex
                items-center
                gap-2
                text-xs
                uppercase
                tracking-wide
                text-[#827D75]
                hover:text-[#262624]
                dark:text-[#A39D94]
                dark:hover:text-[#FAF9F6]
              "
            >
              <FileText size={14} />
              Output
            </button>
          </div>
        </div>

        {/* Actions */}

        <div className="flex items-center gap-2">
          <button
            onClick={clearHistory}
            className="rounded p-1.5 text-[#827D75] transition hover:bg-[#FAF9F6] hover:text-[#262624] dark:text-[#A39D94] dark:hover:bg-[#33312E] dark:hover:text-[#FAF9F6]"
          >
            <Trash2 size={15} />
          </button>

          <button
            onClick={toggleTerminal}
            className="rounded p-1.5 text-[#827D75] transition hover:bg-[#FAF9F6] hover:text-[#262624] dark:text-[#A39D94] dark:hover:bg-[#33312E] dark:hover:text-[#FAF9F6]"
          >
            {terminalOpen ? (
              <ChevronDown size={16} />
            ) : (
              <ChevronUp size={16} />
            )}
          </button>
        </div>
      </div>

      {/* TERMINAL BODY */}

      {terminalOpen && (
        <div className="flex h-[calc(100%-40px)] flex-col bg-[#FFFFFF] dark:bg-[#1F1E1C]">
          {/* History */}

          <div className="flex-1 overflow-y-auto px-5 py-4 font-mono text-[14px]">
            {history.map((entry) => (
              <div key={entry.id} className="mb-5">
                {/* Command */}

                <div className="flex items-center gap-2">
                  <span className="font-semibold text-[#D97757]">
                    {prompt}
                  </span>

                  <span className="text-[#262624] dark:text-[#FAF9F6]">
                    {entry.command}
                  </span>
                </div>

                {/* Output */}

                <div className="ml-3 mt-2 space-y-1">
                  {entry.output.map((line, index) => (
                    <div
                      key={index}
                      className="text-[#68635C] dark:text-[#A39D94]"
                    >
                      {line}
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* INPUT */}

          <form
            onSubmit={(e) => {
              e.preventDefault();
              executeCommand(currentCommand);
            }}
            className="border-t border-[#E5E0D8] px-5 py-3 dark:border-[#FAF9F6]/10"
          >
            <div className="flex items-center gap-3 font-mono text-[14px]">
              <span className="whitespace-nowrap font-semibold text-[#D97757]">
                {prompt}
              </span>

              <input
                autoComplete="off"
                spellCheck={false}
                value={currentCommand}
                onChange={(e) => setCurrentCommand(e.target.value)}
                placeholder="Type a command..."
                className="flex-1 bg-transparent text-[#262624] outline-none placeholder:text-[#827D75] dark:text-[#FAF9F6] dark:placeholder:text-[#A39D94]"
              />
            </div>
          </form>
        </div>
      )}
    </div>
  );
}
