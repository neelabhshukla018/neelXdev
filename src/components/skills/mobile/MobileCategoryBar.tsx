// src/components/skills/mobile/MobileCategoryBar.tsx

"use client";

import {
  useRef,
  useState,
} from "react";

import {
  Folder,
  ChevronRight,
} from "lucide-react";

import { useExplorer } from "../hooks/useExplorer";
import { getAdaptiveIconProps } from "../utils/iconColor";

const CATEGORIES = [
  {
    id: "frontend",
    label: "Frontend",
  },
  {
    id: "backend",
    label: "Backend",
  },
  {
    id: "database",
    label: "Database",
  },
  {
    id: "deployment",
    label: "Deploy",
  },
  {
    id: "api",
    label: "API",
  },
  {
    id: "ui",
    label: "UI",
  },
  {
    id: "ai",
    label: "AI",
  },
];

export default function MobileCategoryBar() {
  const {
    groupedSkills,
    openTab,
    isSelected,
  } = useExplorer();

  const [
    activeCategory,
    setActiveCategory,
  ] = useState("frontend");

  const categoryRef =
    useRef<HTMLDivElement>(null);

  const skillRef =
    useRef<HTMLDivElement>(null);

  const skills =
    groupedSkills[
      activeCategory as keyof typeof groupedSkills
    ];

  return (
    <div
      className="
        border-b
        border-[#E5E0D8]
        bg-[#FAF9F6]
        dark:border-[#FAF9F6]/10
        dark:bg-[#262624]
      "
    >
      {/* ==========================================
          CATEGORY ROW
      =========================================== */}

      <div className="relative">
        <div
          ref={categoryRef}
          className="
            flex
            gap-2
            overflow-x-auto
            px-3
            py-2
            pr-12
          "
        >
          {CATEGORIES.map((category) => (
            <button
              key={category.id}
              onClick={() =>
                setActiveCategory(category.id)
              }
              className={`
                shrink-0
                whitespace-nowrap
                rounded-lg
                px-3
                py-1.5
                text-xs
                font-medium
                transition

                ${
                  activeCategory === category.id
                    ? "bg-[#262624] text-[#FAF9F6] dark:bg-[#FAF9F6] dark:text-[#262624]"
                    : "border border-[#E5E0D8] bg-[#FFFFFF] text-[#68635C] hover:bg-[#F0EAE0] dark:border-[#FAF9F6]/12 dark:bg-[#33312E] dark:text-[#A39D94] dark:hover:bg-[#3D3A36]"
                }
              `}
            >
              {category.label}
            </button>
          ))}
        </div>

        {/* CATEGORY NEXT BUTTON */}

        <button
          onClick={() =>
            categoryRef.current?.scrollBy({
              left: 150,
              behavior: "smooth",
            })
          }
          className="
            absolute
            right-1
            top-1/2
            flex
            h-7
            w-7
            -translate-y-1/2
            items-center
            justify-center
            rounded-full
            border
            border-[#E5E0D8]
            bg-[#FFFFFF]/90
            text-[#68635C]
            backdrop-blur
            hover:text-[#262624]
            dark:border-[#FAF9F6]/15
            dark:bg-[#33312E]/90
            dark:text-[#A39D94]
            dark:hover:text-[#FAF9F6]
          "
        >
          <ChevronRight size={16} />
        </button>
      </div>

      {/* ==========================================
          SKILL FILE ROW
      =========================================== */}

      <div
        className="
          relative
          border-t
          border-[#E5E0D8]
          dark:border-[#FAF9F6]/10
        "
      >
        <div
          ref={skillRef}
          className="
            flex
            gap-2
            overflow-x-auto
            px-3
            py-2
            pr-12
          "
        >
          {skills?.map((skill) => (
            <button
              key={skill.id}
              onClick={() =>
                openTab(skill.id)
              }
              className={`
                flex
                shrink-0
                items-center
                gap-2
                rounded-lg
                border
                px-3
                py-2
                text-xs
                transition

                ${
                  isSelected(skill.id)
                    ? "border-[#D97757] bg-[#F0EAE0] font-medium text-[#262624] dark:border-[#D97757] dark:bg-[#33312E] dark:text-[#FAF9F6]"
                    : "border-[#E5E0D8] bg-[#FFFFFF] text-[#68635C] hover:bg-[#F0EAE0]/70 dark:border-[#FAF9F6]/12 dark:bg-[#2A2825] dark:text-[#A39D94] dark:hover:bg-[#33312E]"
                }
              `}
            >
              {/* MONOCHROMATIC TECH ICON */}

              {(() => {
                const Icon = skill.icon;
                const iconProps =
                  getAdaptiveIconProps(skill.color);

                return (
                  <Icon
                    size={14}
                    color={iconProps.color}
                    className={iconProps.className}
                  />
                );
              })()}

              {skill.name}
            </button>
          ))}

          {!skills?.length && (
            <div
              className="
                flex
                items-center
                gap-2
                text-xs
                text-[#827D75]
                dark:text-[#A39D94]
              "
            >
              <Folder size={14} />
              No skills
            </div>
          )}
        </div>

        {/* SKILL NEXT BUTTON */}

        <button
          onClick={() =>
            skillRef.current?.scrollBy({
              left: 150,
              behavior: "smooth",
            })
          }
          className="
            absolute
            right-1
            top-1/2
            flex
            h-7
            w-7
            -translate-y-1/2
            items-center
            justify-center
            rounded-full
            border
            border-[#E5E0D8]
            bg-[#FFFFFF]/90
            text-[#68635C]
            backdrop-blur
            hover:text-[#262624]
            dark:border-[#FAF9F6]/15
            dark:bg-[#33312E]/90
            dark:text-[#A39D94]
            dark:hover:text-[#FAF9F6]
          "
        >
          <ChevronRight size={16} />
        </button>
      </div>
    </div>
  );
}
