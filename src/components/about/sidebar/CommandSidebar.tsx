"use client";

import CommandItem from "./CommandItem";
import SidebarHeader from "./SidebarHeader";

import { COMMANDS } from "../constants/aboutCommands";
import { Command } from "../types";

interface CommandSidebarProps {
  activeCommand: Command;
  onSelect: (command: Command) => void;
}

const CommandSidebar = ({
  activeCommand,
  onSelect,
}: CommandSidebarProps) => {
  return (
    <aside
      className="
        flex
        w-full
        flex-col
        border-b
        border-[#E5E0D8]
        bg-[#F0EAE0]/65
        lg:w-[280px]
        lg:border-b-0
        lg:border-r
        xl:w-[300px]
        dark:border-[#FAF9F6]/10
        dark:bg-[#2A2825]
      "
    >
      {/* Header */}
      <SidebarHeader />

      {/* Command List */}
      <div className="flex-1 space-y-2 overflow-y-auto px-3 py-4">
        {COMMANDS.map((item) => (
          <CommandItem
            key={item.id}
            command={item.id}
            label={item.label}
            icon={item.icon}
            active={activeCommand === item.id}
            onClick={onSelect}
          />
        ))}
      </div>

      {/* Footer */}
      <div className="border-t border-[#E5E0D8] px-5 py-4 dark:border-[#FAF9F6]/10">
        <div className="font-mono text-xs text-[#827D75] dark:text-[#A39D94]">
          <p>Portfolio v2.0.0</p>

          <div className="mt-2 flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-[#D97757]" />
            <span className="text-[#262624] dark:text-[#FAF9F6]">
              Terminal Ready
            </span>
          </div>
        </div>
      </div>
    </aside>
  );
};

export default CommandSidebar;
