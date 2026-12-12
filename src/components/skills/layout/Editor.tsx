// src/components/skills/layout/Editor.tsx

"use client";

/**
 * ==========================================================
 * EDITOR
 * ==========================================================
 * Main VS Code Editor Area
 */

import {
  FileCode2,
  GitBranch,
  CheckCircle2,
} from "lucide-react";

import { useEditor } from "../hooks/useEditor";
import { getAdaptiveIconProps } from "../utils/iconColor";

import Tabs from "./Tabs";

export default function Editor() {
  const {
    selectedSkill,
    fileName,
    filePath,
    language,
    breadcrumbs,
  } = useEditor();

  if (!selectedSkill) {
    return (
      <div className="flex h-full items-center justify-center bg-[#FFFFFF] text-[#827D75] dark:bg-[#1F1E1C] dark:text-[#A39D94]">
        Select a skill from Explorer.
      </div>
    );
  }

  const iconProps = getAdaptiveIconProps(selectedSkill.color);

  return (
    <div className="flex h-full flex-col bg-[#FFFFFF] dark:bg-[#1F1E1C]">
      {/* TABS */}

      <Tabs />

      {/* BREADCRUMB */}

      <div
        className="
          flex
          h-8
          items-center
          gap-1
          overflow-x-auto
          whitespace-nowrap
          border-b
          border-[#E5E0D8]
          px-3
          md:px-4
          text-xs
          text-[#827D75]
          dark:border-[#FAF9F6]/10
          dark:text-[#A39D94]
        "
      >
        {breadcrumbs.map((crumb, index) => (
          <div
            key={crumb.id}
            className="flex items-center gap-1"
          >
            <span>{crumb.label}</span>

            {index !== breadcrumbs.length - 1 && (
              <span className="text-[#827D75]/60 dark:text-[#A39D94]/60">
                /
              </span>
            )}
          </div>
        ))}
      </div>

      {/* HEADER */}

      <div
        className="
          flex
          h-12
          items-center
          justify-between
          gap-3
          border-b
          border-[#E5E0D8]
          px-3
          md:px-5
          dark:border-[#FAF9F6]/10
        "
      >
        <div className="flex min-w-0 items-center gap-3">
          <FileCode2
            size={18}
            color={iconProps.color}
            className="text-[#D97757]"
          />

          <div>
            <h2 className="truncate text-sm font-semibold text-[#262624] md:text-base dark:text-[#FAF9F6]">
              {selectedSkill.name}
            </h2>

            <p className="max-w-[180px] truncate text-xs text-[#827D75] md:max-w-none dark:text-[#A39D94]">
              {filePath}
            </p>
          </div>
        </div>

        <div
          className="
            hidden
            rounded-md
            border
            border-[#E5E0D8]
            bg-[#F0EAE0]
            px-3
            py-1
            text-xs
            font-medium
            text-[#262624]
            sm:block
            dark:border-[#FAF9F6]/12
            dark:bg-[#33312E]
            dark:text-[#FAF9F6]
          "
        >
          {language}
        </div>
      </div>

      {/* CODE VIEW */}

      <div className="flex-1 overflow-auto">
        <div className="flex">
          {/* LINE NUMBERS */}

          <div
            className="
              select-none
              border-r
              border-[#E5E0D8]
              bg-[#FAF9F6]
              px-2
              py-5
              text-right
              text-xs
              text-[#827D75]
              md:px-4
              md:text-sm
              dark:border-[#FAF9F6]/10
              dark:bg-[#1F1E1C]
              dark:text-[#827D75]
            "
          >
            {Array.from({ length: 20 }).map((_, index) => (
              <div key={index} className="h-7 leading-7">
                {index + 1}
              </div>
            ))}
          </div>

          {/* CODE */}

          <div
            className="
              flex-1
              px-6
              py-5
              font-mono
              text-[12px]
              leading-6
              text-[#262624]
              sm:text-[13px]
              md:text-[15px]
              md:leading-7
              dark:text-[#FAF9F6]
            "
          >
            <div>
              <span className="font-semibold text-[#D97757]">
                export
              </span>{" "}
              <span className="font-semibold text-[#D97757]">
                const
              </span>{" "}
              <span className="font-medium text-[#262624] dark:text-[#FAF9F6]">
                {selectedSkill.id}
              </span>{" "}
              <span className="text-[#827D75] dark:text-[#A39D94]">=</span>{" "}
              <span className="text-[#827D75] dark:text-[#A39D94]">
                {"{"}
              </span>
            </div>

            <div className="ml-8">
              <span className="text-[#68635C] dark:text-[#D5CEC2]">
                name
              </span>
              <span className="text-[#827D75] dark:text-[#A39D94]">:</span>{" "}
              <span className="text-[#8B5A42] dark:text-[#DEC3B0]">
                &quot;{selectedSkill.name}&quot;
              </span>
              ,
            </div>

            <div className="ml-8">
              <span className="text-[#68635C] dark:text-[#D5CEC2]">
                category
              </span>
              <span className="text-[#827D75] dark:text-[#A39D94]">:</span>{" "}
              <span className="text-[#8B5A42] dark:text-[#DEC3B0]">
                &quot;{selectedSkill.category}&quot;
              </span>
              ,
            </div>

            <div className="ml-8">
              <span className="text-[#68635C] dark:text-[#D5CEC2]">
                level
              </span>
              <span className="text-[#827D75] dark:text-[#A39D94]">:</span>{" "}
              <span className="text-[#D97757]">
                &quot;{selectedSkill.level}&quot;
              </span>
              ,
            </div>

            <div className="ml-8">
              <span className="text-[#68635C] dark:text-[#D5CEC2]">
                status
              </span>
              <span className="text-[#827D75] dark:text-[#A39D94]">:</span>{" "}
              <span className="text-[#D97757]">
                &quot;{selectedSkill.status}&quot;
              </span>
              ,
            </div>

            <div className="ml-8">
              <span className="text-[#68635C] dark:text-[#D5CEC2]">
                description
              </span>
              <span className="text-[#827D75] dark:text-[#A39D94]">:</span>{" "}
              <span className="text-[#8B5A42] dark:text-[#DEC3B0]">
                &quot;{selectedSkill.description}&quot;
              </span>
              ,
            </div>

            <div className="ml-8">
              <span className="text-[#68635C] dark:text-[#D5CEC2]">
                experience
              </span>
              <span className="text-[#827D75] dark:text-[#A39D94]">:</span>{" "}
              <span className="text-[#827D75] dark:text-[#A39D94]">
                {"{"}
              </span>
            </div>

            <div className="ml-16">
              <span className="text-[#68635C] dark:text-[#D5CEC2]">
                years
              </span>
              <span className="text-[#827D75] dark:text-[#A39D94]">:</span>{" "}
              <span className="font-medium text-[#A85B40] dark:text-[#E28C6F]">
                {selectedSkill.experience.years}
              </span>
              ,
            </div>

            <div className="ml-16">
              <span className="text-[#68635C] dark:text-[#D5CEC2]">
                months
              </span>
              <span className="text-[#827D75] dark:text-[#A39D94]">:</span>{" "}
              <span className="font-medium text-[#A85B40] dark:text-[#E28C6F]">
                {selectedSkill.experience.months}
              </span>
            </div>

            <div className="ml-8 text-[#827D75] dark:text-[#A39D94]">
              {"}"},
            </div>

            <div className="ml-8">
              <span className="text-[#68635C] dark:text-[#D5CEC2]">
                proficiency
              </span>
              <span className="text-[#827D75] dark:text-[#A39D94]">:</span>{" "}
              <span className="font-medium text-[#A85B40] dark:text-[#E28C6F]">
                {selectedSkill.metrics.proficiency}
              </span>
              ,
            </div>

            <div className="ml-8">
              <span className="text-[#68635C] dark:text-[#D5CEC2]">
                projects
              </span>
              <span className="text-[#827D75] dark:text-[#A39D94]">:</span>{" "}
              <span className="font-medium text-[#A85B40] dark:text-[#E28C6F]">
                {selectedSkill.projects.length}
              </span>
              ,
            </div>

            <div className="text-[#827D75] dark:text-[#A39D94]">
              {"};"}
            </div>
          </div>
        </div>
      </div>

      {/* FOOTER */}

      <div
        className="
          flex
          h-9
          items-center
          justify-between
          overflow-hidden
          border-t
          border-[#E5E0D8]
          bg-[#F0EAE0]
          px-3
          text-xs
          text-[#68635C]
          md:px-4
          dark:border-[#FAF9F6]/10
          dark:bg-[#262624]
          dark:text-[#A39D94]
        "
      >
        <div className="flex items-center gap-3 md:gap-5">
          <div className="flex items-center gap-2 text-[#262624] dark:text-[#FAF9F6]">
            <GitBranch size={14} className="text-[#D97757]" />
            main
          </div>

          <div className="flex items-center gap-2">
            <CheckCircle2 size={14} className="text-[#D97757]" />
            No Problems
          </div>
        </div>

        <div className="hidden items-center gap-5 md:flex">
          <span>{language}</span>

          <span>UTF-8</span>

          <span>LF</span>

          <span>{fileName}</span>
        </div>
      </div>
    </div>
  );
}
