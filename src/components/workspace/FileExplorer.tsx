"use client";

import {
  ChevronDown,
  ChevronRight,
  Folder,
  FolderOpen,
  FilePlus2,
  FolderPlus,
  RefreshCw,
  ChevronUp,
} from "lucide-react";

import {
  VscFileCode,
  VscJson,
  VscFolderOpened,
} from "react-icons/vsc";

const workspaceFiles = [
  "hero.section.tsx",
  "about.me.tsx",
  "journey.timeline.tsx",
  "skills.stack.tsx",
  "projects.showcase.tsx",
  "experience.timeline.tsx",
  "achievements.tsx",
  "contact.form.tsx",
  "naxity.ai.tsx",
  "smile12.app.tsx",
  "despire.blog.tsx",
  "iitiancrafts.internship.ts",
  "portfolio.config.ts",
  "resume.pdf",
];

export default function FileExplorer() {
  return (
    <aside className="flex h-full flex-col bg-[#FAF9F6] text-[#262624] dark:bg-[#2A2825] dark:text-[#FAF9F6]">

      {/* Header */}

      <div className="sticky top-0 z-20 flex h-9 items-center justify-between border-b border-[#E5E0D8] bg-[#FAF9F6] px-3 dark:border-[#FAF9F6]/10 dark:bg-[#2A2825]">
        <span className="text-[11px] font-semibold tracking-[2px] text-[#827D75] dark:text-[#A39D94]">
          EXPLORER
        </span>

        <div className="flex items-center gap-2 text-[#827D75] dark:text-[#A39D94]">
          <FilePlus2 size={13} />
          <FolderPlus size={13} />
          <RefreshCw size={13} />
          <ChevronUp size={13} />
        </div>
      </div>

      <div className="flex-1 overflow-y-auto py-2 text-[13px]">

        {/* Workspace */}

        <div className="mb-2 flex items-center gap-2 px-3 font-semibold text-[#262624] dark:text-[#FAF9F6]">
          <ChevronDown size={13} />
          <VscFolderOpened className="text-[#D97757]" />
          <span>Neelabh's-Portfolio</span>
        </div>

        {/* src */}

        <div className="px-1">

          <div className="flex items-center gap-2 rounded px-2 py-[3px] text-[#262624] transition hover:bg-[#F0EAE0] dark:text-[#FAF9F6] dark:hover:bg-[#33312E]">
            <ChevronDown size={13} />
            <FolderOpen
              size={14}
              className="text-[#827D75] dark:text-[#A39D94]"
            />
            <span>src</span>
          </div>

          <div className="ml-4 mt-1 space-y-0.5">

            {/* app */}

            <div className="flex items-center gap-2 rounded px-2 py-[3px] text-[#68635C] transition hover:bg-[#F0EAE0] hover:text-[#262624] dark:text-[#A39D94] dark:hover:bg-[#33312E] dark:hover:text-[#FAF9F6]">
              <Folder
                size={14}
                className="text-[#827D75] dark:text-[#A39D94]"
              />
              app
            </div>

            {/* components */}

            <div className="flex items-center gap-2 rounded px-2 py-[3px] text-[#68635C] transition hover:bg-[#F0EAE0] hover:text-[#262624] dark:text-[#A39D94] dark:hover:bg-[#33312E] dark:hover:text-[#FAF9F6]">
              <ChevronDown size={12} />

              <FolderOpen
                size={14}
                className="text-[#827D75] dark:text-[#A39D94]"
              />

              components
            </div>

            {/* sections */}

            <div className="ml-4">

              <div className="flex items-center gap-2 rounded px-2 py-[3px] text-[#262624] dark:text-[#FAF9F6]">
                <ChevronDown size={12} />

                <FolderOpen
                  size={14}
                  className="text-[#D97757]"
                />

                sections
              </div>

              <div className="ml-4 mt-0.5 space-y-0.5">

                {workspaceFiles.map((file) => (

                  <div
                    key={file}
                    className={`relative flex items-center gap-2 rounded px-2 py-[3px] transition-all duration-200 ${
                      file === "hero.section.tsx"
                        ? "bg-[#F0EAE0] font-medium text-[#262624] dark:bg-[#33312E] dark:text-[#FAF9F6]"
                        : "text-[#68635C] hover:bg-[#F0EAE0]/70 hover:text-[#262624] dark:text-[#A39D94] dark:hover:bg-[#33312E] dark:hover:text-[#FAF9F6]"
                    }`}
                  >

                    {file === "hero.section.tsx" && (
                      <div className="absolute left-0 top-0 h-full w-[3px] rounded-r bg-[#D97757]" />
                    )}

                    <VscFileCode
                      size={15}
                      className={`shrink-0 ${
                        file === "hero.section.tsx"
                          ? "text-[#D97757]"
                          : "text-[#827D75] dark:text-[#A39D94]"
                      }`}
                    />

                    <span className="truncate">
                      {file}
                    </span>

                    {file === "hero.section.tsx" && (
                      <span className="ml-auto text-[11px] text-[#D97757]">
                        ●
                      </span>
                    )}

                  </div>

                ))}

              </div>

            </div>

            {/* data */}

            <div className="mt-1 flex items-center gap-2 rounded px-2 py-[3px] text-[#68635C] transition hover:bg-[#F0EAE0] hover:text-[#262624] dark:text-[#A39D94] dark:hover:bg-[#33312E] dark:hover:text-[#FAF9F6]">
              <ChevronRight size={12} />

              <Folder
                size={14}
                className="text-[#827D75] dark:text-[#A39D94]"
              />

              data
            </div>

            {/* lib */}

            <div className="flex items-center gap-2 rounded px-2 py-[3px] text-[#68635C] transition hover:bg-[#F0EAE0] hover:text-[#262624] dark:text-[#A39D94] dark:hover:bg-[#33312E] dark:hover:text-[#FAF9F6]">
              <ChevronRight size={12} />

              <Folder
                size={14}
                className="text-[#827D75] dark:text-[#A39D94]"
              />

              lib
            </div>

            {/* hooks */}

            <div className="flex items-center gap-2 rounded px-2 py-[3px] text-[#68635C] transition hover:bg-[#F0EAE0] hover:text-[#262624] dark:text-[#A39D94] dark:hover:bg-[#33312E] dark:hover:text-[#FAF9F6]">
              <ChevronRight size={12} />

              <Folder
                size={14}
                className="text-[#827D75] dark:text-[#A39D94]"
              />

              hooks
            </div>

            {/* utils */}

            <div className="flex items-center gap-2 rounded px-2 py-[3px] text-[#68635C] transition hover:bg-[#F0EAE0] hover:text-[#262624] dark:text-[#A39D94] dark:hover:bg-[#33312E] dark:hover:text-[#FAF9F6]">
              <ChevronRight size={12} />

              <Folder
                size={14}
                className="text-[#827D75] dark:text-[#A39D94]"
              />

              utils
            </div>

            {/* assets */}

            <div className="flex items-center gap-2 rounded px-2 py-[3px] text-[#68635C] transition hover:bg-[#F0EAE0] hover:text-[#262624] dark:text-[#A39D94] dark:hover:bg-[#33312E] dark:hover:text-[#FAF9F6]">
              <ChevronRight size={12} />

              <Folder
                size={14}
                className="text-[#827D75] dark:text-[#A39D94]"
              />

              assets
            </div>

          </div>
        </div>

        {/* public */}

        <div className="mt-3 px-1">

          <div className="flex items-center gap-2 rounded px-2 py-[3px] text-[#262624] transition hover:bg-[#F0EAE0] dark:text-[#FAF9F6] dark:hover:bg-[#33312E]">

            <ChevronRight size={13} />

            <Folder
              size={14}
              className="text-[#827D75] dark:text-[#A39D94]"
            />

            public

          </div>

        </div>

        {/* ================= Root Files ================= */}

        <div className="mt-4 border-t border-[#E5E0D8] pt-3 dark:border-[#FAF9F6]/10">

          <div className="mb-2 px-3 text-[11px] font-semibold tracking-[2px] text-[#827D75] dark:text-[#A39D94]">
            ROOT
          </div>

          {[
            "globals.css",
            "package.json",
            "next.config.ts",
            "tailwind.config.ts",
            "tsconfig.json",
            ".env.local",
            "README.md",
            "vercel.json",
          ].map((rootFile) => (
            <div
              key={rootFile}
              className="mx-1 flex items-center gap-2 rounded px-2 py-[3px] text-[#68635C] transition hover:bg-[#F0EAE0] hover:text-[#262624] dark:text-[#A39D94] dark:hover:bg-[#33312E] dark:hover:text-[#FAF9F6]"
            >
              <VscJson className="text-[#827D75] dark:text-[#A39D94]" />
              {rootFile}
            </div>
          ))}

        </div>

      </div>

    </aside>
  );
}
