// src/components/skills/layout/Explorer.tsx

"use client";

/**
 * ==========================================================
 * EXPLORER
 * ==========================================================
 * VS Code Explorer Panel
 */

import {
  ChevronDown,
  ChevronRight,
  Folder,
  FolderOpen,
} from "lucide-react";

import { useExplorer } from "../hooks/useExplorer";
import { getAdaptiveIconProps } from "../utils/iconColor";

const CATEGORY_TITLES: Record<string, string> = {
  frontend: "Frontend",
  backend: "Backend",
  database: "Database",
  deployment: "Deployment",
  api: "API",
  ui: "UI / UX",
  ai: "Artificial Intelligence",
};

export default function Explorer() {
  const {
    groupedSkills,
    expandedFolders,
    toggleFolder,
    openTab,
    isExpanded,
    isSelected,
  } = useExplorer();

  const folders = Object.entries(groupedSkills);

  return (
    <aside
      className="
        flex
        h-full
        w-[220px]
        lg:w-[240px]
        xl:w-[270px]
        flex-col
        border-r
        border-[#E5E0D8]
        bg-[#FAF9F6]
        dark:border-[#FAF9F6]/10
        dark:bg-[#2A2825]
      "
    >
      {/* HEADER */}

      <div
        className="
          flex
          h-10
          items-center
          border-b
          border-[#E5E0D8]
          px-3
          lg:px-4
          dark:border-[#FAF9F6]/10
        "
      >
        <h2
          className="
            text-xs
            font-semibold
            uppercase
            tracking-widest
            text-[#827D75]
            dark:text-[#A39D94]
          "
        >
          Explorer
        </h2>
      </div>

      {/* FILE TREE */}

      <div
        className="
          flex-1
          overflow-y-auto
          py-2
        "
      >
        <div className="mb-2">
          {/* ROOT FOLDER */}

          <button
            onClick={() => toggleFolder("skills")}
            className="
              flex
              w-full
              min-w-0
              items-center
              gap-1
              px-2
              py-1
              text-left
              text-sm
              text-[#262624]
              hover:bg-[#F0EAE0]
              dark:text-[#FAF9F6]
              dark:hover:bg-[#33312E]
            "
          >
            {isExpanded("skills") ? (
              <ChevronDown size={16} />
            ) : (
              <ChevronRight size={16} />
            )}

            {isExpanded("skills") ? (
              <FolderOpen
                size={17}
                className="text-[#D97757]"
              />
            ) : (
              <Folder
                size={17}
                className="text-[#D97757]"
              />
            )}

            <span className="truncate font-medium">
              skills
            </span>
          </button>

          {/* CATEGORIES */}

          {isExpanded("skills") && (
            <div className="ml-4">
              {folders.map(([folder, skills]) => (
                <div key={folder}>
                  {/* CATEGORY FOLDER */}

                  <button
                    onClick={() => toggleFolder(folder)}
                    className="
                      flex
                      w-full
                      items-center
                      gap-1
                      px-2
                      py-1
                      text-left
                      text-sm
                      text-[#262624]
                      hover:bg-[#F0EAE0]
                      dark:text-[#FAF9F6]
                      dark:hover:bg-[#33312E]
                    "
                  >
                    {expandedFolders.includes(folder) ? (
                      <ChevronDown size={15} />
                    ) : (
                      <ChevronRight size={15} />
                    )}

                    {expandedFolders.includes(folder) ? (
                      <FolderOpen
                        size={16}
                        className="text-[#827D75] dark:text-[#A39D94]"
                      />
                    ) : (
                      <Folder
                        size={16}
                        className="text-[#827D75] dark:text-[#A39D94]"
                      />
                    )}

                    <span className="truncate">
                      {CATEGORY_TITLES[folder] ?? folder}
                    </span>
                  </button>

                  {/* FILES */}

                  {expandedFolders.includes(folder) && (
                    <div className="ml-5">
                      {skills.map((skill) => (
                        <button
                          key={skill.id}
                          onClick={() => openTab(skill.id)}
                          className={`
                            flex
                            w-full
                            min-w-0
                            items-center
                            gap-2
                            rounded-md
                            px-2
                            py-1
                            text-left
                            text-sm
                            transition

                            ${
                              isSelected(skill.id)
                                ? "bg-[#F0EAE0] font-medium text-[#262624] dark:bg-[#33312E] dark:text-[#FAF9F6]"
                                : "text-[#68635C] hover:bg-[#F0EAE0]/65 hover:text-[#262624] dark:text-[#A39D94] dark:hover:bg-[#33312E]/70 dark:hover:text-[#FAF9F6]"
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
                                size={15}
                                color={iconProps.color}
                                className={
                                  isSelected(skill.id)
                                    ? "text-[#D97757]"
                                    : iconProps.className
                                }
                              />
                            );
                          })()}

                          <span className="truncate">
                            {skill.name}.ts
                          </span>
                        </button>
                      ))}
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      {/* FOOTER */}

      <div
        className="
          border-t
          border-[#E5E0D8]
          p-2
          lg:p-3
          text-[11px]
          text-[#827D75]
          dark:border-[#FAF9F6]/10
          dark:text-[#A39D94]
        "
      >
        {folders.reduce((sum, [, skills]) => sum + skills.length, 0)}{" "}
        Skills Loaded
      </div>
    </aside>
  );
}
