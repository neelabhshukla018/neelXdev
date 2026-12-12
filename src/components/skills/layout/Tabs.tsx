// src/components/skills/layout/Tabs.tsx

"use client";

/**
 * ==========================================================
 * TABS
 * ==========================================================
 * VS Code Editor Tabs
 */
import { motion, AnimatePresence } from "framer-motion";
import { ElementType } from "react";
import {
  X,
  Pin,
  FileCode2,
} from "lucide-react";

import { useTabs } from "../hooks/useTabs";

export default function Tabs() {
  const {
    tabs,
    activeTabId,
    setActiveTab,
    closeTab,
    isPinned,
    canClose,
    isDirty,
  } = useTabs();

  return (
    <div
      className="
        flex
        h-10
        items-center
        overflow-x-auto
        border-b
        border-[#E5E0D8]
        bg-[#F0EAE0]
        dark:border-[#FAF9F6]/10
        dark:bg-[#2A2825]
      "
    >
      <AnimatePresence initial={false}>
        {tabs.map((tab) => {
          const Icon: ElementType = tab.icon ?? FileCode2;
          const active = tab.id === activeTabId;

          return (
            <motion.div
              layout
              initial={{
                opacity: 0,
                x: 20,
              }}
              animate={{
                opacity: 1,
                x: 0,
              }}
              exit={{
                opacity: 0,
                x: -20,
              }}
              transition={{
                duration: 0.2,
              }}
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`group relative flex h-full min-w-[130px] sm:min-w-[150px] md:min-w-[180px] cursor-pointer items-center gap-2 border-r border-[#E5E0D8] px-4 transition-all dark:border-[#FAF9F6]/10 ${
                active
                  ? "bg-[#FFFFFF] font-medium text-[#262624] dark:bg-[#1F1E1C] dark:text-[#FAF9F6]"
                  : "bg-[#F0EAE0] text-[#68635C] hover:bg-[#FAF9F6] dark:bg-[#2A2825] dark:text-[#A39D94] dark:hover:bg-[#33312E]"
              }`}
            >
              {/* ACTIVE TOP BORDER */}

              {active && (
                <motion.div
                  layoutId="tab-active-line"
                  className="absolute left-0 top-0 h-[2px] w-full bg-[#D97757]"
                />
              )}

              {/* FILE ICON */}

              <Icon
                size={14}
                className={
                  active
                    ? "text-[#D97757]"
                    : "text-[#827D75] dark:text-[#A39D94]"
                }
              />

              {/* FILE NAME */}

              <span className="flex-1 truncate text-xs sm:text-sm">
                {tab.fileName}
              </span>

              {/* DIRTY INDICATOR */}

              {isDirty(tab.id) && (
                <div className="h-2 w-2 rounded-full bg-[#D97757]" />
              )}

              {/* PIN */}

              {isPinned(tab.id) && (
                <Pin
                  size={13}
                  className="text-[#827D75] dark:text-[#A39D94]"
                />
              )}

              {/* CLOSE BUTTON */}

              {canClose(tab.id) && (
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    closeTab(tab.id);
                  }}
                  className="
                    rounded
                    p-0.5
                    opacity-100
                    sm:opacity-0
                    transition
                    sm:group-hover:opacity-100
                    hover:bg-[#F0EAE0]
                    dark:hover:bg-[#33312E]
                  "
                >
                  <X size={14} />
                </button>
              )}
            </motion.div>
          );
        })}
      </AnimatePresence>
    </div>
  );
}
