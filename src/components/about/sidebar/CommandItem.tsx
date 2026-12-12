"use client";

import { motion } from "framer-motion";

import { Command } from "../types";

interface CommandItemProps {
  command: Command;
  label: string;
  icon?: string;
  active: boolean;
  onClick: (command: Command) => void;
}

const CommandItem = ({
  command,
  label,
  icon,
  active,
  onClick,
}: CommandItemProps) => {
  return (
    <motion.button
      whileHover={{ x: 6 }}
      whileTap={{ scale: 0.98 }}
      transition={{ duration: 0.2 }}
      onClick={() => onClick(command)}
      className={`
        group
        relative
        flex
        w-full
        items-center
        gap-3
        rounded-xl
        px-4
        py-2.5
        text-left
        transition-all
        duration-300

        ${
          active
            ? "bg-[#FFFFFF] font-medium text-[#262624] shadow-[0_2px_10px_rgba(38,38,36,0.04)] dark:bg-[#33312E] dark:text-[#FAF9F6]"
            : "text-[#68635C] hover:bg-[#FAF9F6] hover:text-[#262624] dark:text-[#A39D94] dark:hover:bg-[#33312E]/60 dark:hover:text-[#FAF9F6]"
        }
      `}
    >
      {/* Left Active Bar */}
      <span
        className={`
          absolute
          left-0
          top-1/2
          h-6
          w-[3px]
          -translate-y-1/2
          rounded-r-full
          transition-all

          ${
            active
              ? "bg-[#D97757] opacity-100"
              : "opacity-0 group-hover:opacity-40 bg-[#827D75] dark:bg-[#A39D94]"
          }
        `}
      />

      {/* Chevron */}
      <span
        className={`transition-transform duration-200 ${
          active ? "translate-x-1 text-[#D97757]" : "text-[#827D75]"
        }`}
      >
        ❯
      </span>

      {/* Icon */}
      {icon && (
        <span className="text-lg">
          {icon}
        </span>
      )}

      {/* Label */}
      <span className="font-mono text-[15px]">
        {label}
      </span>
    </motion.button>
  );
};

export default CommandItem;
