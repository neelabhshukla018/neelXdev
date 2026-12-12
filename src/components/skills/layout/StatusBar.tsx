// src/components/skills/layout/StatusBar.tsx

"use client";

/**
 * ==========================================================
 * STATUS BAR
 * ==========================================================
 * VS Code Bottom Status Bar
 */

import {
  GitBranch,
  CheckCircle2,
  RefreshCw,
  AlertTriangle,
  Bell,
  Wifi,
  Cloud,
  Code2,
  Cpu,
} from "lucide-react";

import { useEditor } from "../hooks/useEditor";

export default function StatusBar() {
  const {
    selectedSkill,
    fileName,
    language,
  } = useEditor();

  return (
    <footer className="flex h-4 items-center justify-between bg-[#262624] px-2 text-[11px] text-[#FAF9F6] select-none dark:bg-[#1C1B19]">
      {/* LEFT */}

      <div className="flex items-center gap-4 overflow-hidden">
        <StatusItem
          icon={GitBranch}
          label="main"
          accent
        />

        <StatusItem
          icon={RefreshCw}
          label="Sync"
        />

        <StatusItem
          icon={CheckCircle2}
          label="0 Errors"
        />

        <StatusItem
          icon={AlertTriangle}
          label="0 Warnings"
        />
      </div>

      {/* CENTER */}

      <div className="hidden items-center gap-2 text-[#FAF9F6]/85 md:flex">
        <Code2 size={13} className="text-[#D97757]" />

        <span className="truncate">
          {selectedSkill
            ? `${selectedSkill.category} / ${fileName}`
            : "No File Open"}
        </span>
      </div>

      {/* RIGHT */}

      <div className="flex items-center gap-4 overflow-hidden text-[#FAF9F6]/85">
        <StatusItem
          icon={Cpu}
          label={language}
        />

        <StatusItem
          icon={Cloud}
          label="UTF-8"
        />

        <StatusItem
          icon={Wifi}
          label="LF"
        />

        <StatusItem
          icon={Bell}
          label="Spaces: 2"
        />
      </div>
    </footer>
  );
}

/* ==========================================================
   STATUS ITEM
========================================================== */

interface StatusItemProps {
  icon: React.ElementType;
  label: string;
  accent?: boolean;
}

function StatusItem({
  icon: Icon,
  label,
  accent,
}: StatusItemProps) {
  return (
    <div
      className={`flex items-center gap-1 rounded px-1.5 py-0.5 transition hover:bg-[#33312E] ${
        accent ? "text-[#D97757]" : ""
      }`}
    >
      <Icon size={13} />

      <span>{label}</span>
    </div>
  );
}
