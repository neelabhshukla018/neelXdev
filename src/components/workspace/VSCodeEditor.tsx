import FileExplorer from "./FileExplorer";
import CodeEditor from "./CodeEditor";
import StatusBar from "./StatusBar";

import {
  Files,
  Search,
  GitBranch,
  Bug,
  Blocks,
  Play,
  Settings,
  MoreHorizontal,
} from "lucide-react";

export default function VSCodeEditor() {
  return (
    <div
      className="
        absolute
        left-2
        right-2
        top-8
        bottom-2
        z-20
        flex
        overflow-hidden
        rounded-xl
        border
        border-[#E5E0D8]
        bg-[#FFFFFF]
        shadow-[0_20px_50px_rgba(38,38,36,0.12)]
        dark:border-[#FAF9F6]/12
        dark:bg-[#1F1E1C]
        dark:shadow-[0_25px_70px_rgba(0,0,0,0.45)]
      "
    >
      {/* ================= Activity Bar ================= */}

      <aside
        className="
          flex
          w-12
          shrink-0
          flex-col
          justify-between
          border-r
          border-[#E5E0D8]
          bg-[#F0EAE0]
          py-4
          dark:border-[#FAF9F6]/10
          dark:bg-[#262624]
        "
      >
        <div className="flex flex-col items-center gap-6">
          <Files size={21} className="text-[#D97757]" />

          <Search
            size={18}
            className="cursor-pointer text-[#827D75] hover:text-[#262624] dark:text-[#A39D94] dark:hover:text-[#FAF9F6]"
          />

          <GitBranch
            size={18}
            className="cursor-pointer text-[#827D75] hover:text-[#262624] dark:text-[#A39D94] dark:hover:text-[#FAF9F6]"
          />

          <Play
            size={18}
            className="cursor-pointer text-[#827D75] hover:text-[#262624] dark:text-[#A39D94] dark:hover:text-[#FAF9F6]"
          />

          <Bug
            size={18}
            className="cursor-pointer text-[#827D75] hover:text-[#262624] dark:text-[#A39D94] dark:hover:text-[#FAF9F6]"
          />

          <Blocks
            size={18}
            className="cursor-pointer text-[#827D75] hover:text-[#262624] dark:text-[#A39D94] dark:hover:text-[#FAF9F6]"
          />
        </div>

        <div className="flex justify-center pb-2">
          <Settings
            size={18}
            className="cursor-pointer text-[#827D75] hover:text-[#262624] dark:text-[#A39D94] dark:hover:text-[#FAF9F6]"
          />
        </div>
      </aside>

      {/* ================= Explorer ================= */}

      <div
        className="
          hidden
          md:block

          w-[220px]
          shrink-0
          border-r
          border-[#E5E0D8]
          bg-[#FAF9F6]
          dark:border-[#FAF9F6]/10
          dark:bg-[#2A2825]
        "
      >
        <FileExplorer />
      </div>

      {/* ================= Editor ================= */}

      <div className="flex min-w-0 flex-1 flex-col">
        {/* Tabs */}

        <div
          className="
            flex
            h-9
            items-center
            justify-between
            border-b
            border-[#E5E0D8]
            bg-[#F0EAE0]
            pl-2
            pr-2
            dark:border-[#FAF9F6]/10
            dark:bg-[#2A2825]
          "
        >
          <div className="flex h-full overflow-hidden">
            <div
              className="
                flex
                h-full
                items-center
                border-t-2
                border-[#D97757]
                bg-[#FFFFFF]
                px-5
                text-xs
                font-medium
                text-[#262624]
                whitespace-nowrap
                dark:border-[#D97757]
                dark:bg-[#1F1E1C]
                dark:text-[#FAF9F6]
              "
            >
              portfolio.tsx
            </div>

            <div className="hidden sm:flex h-full items-center px-5 text-xs text-[#827D75] dark:text-[#A39D94] whitespace-nowrap">
              globals.css
            </div>

            <div className="hidden lg:flex h-full items-center px-5 text-xs text-[#827D75] dark:text-[#A39D94] whitespace-nowrap">
              package.json
            </div>
          </div>

          <MoreHorizontal
            size={16}
            className="shrink-0 text-[#827D75] dark:text-[#A39D94]"
          />
        </div>

        {/* Breadcrumb */}

        <div
          className="
            hidden
            sm:flex

            h-7
            items-center
            gap-2
            border-b
            border-[#E5E0D8]
            bg-[#FAF9F6]
            px-4
            text-[11px]
            text-[#827D75]
            dark:border-[#FAF9F6]/10
            dark:bg-[#262624]
            dark:text-[#A39D94]
          "
        >
          <span>src</span>

          <span>/</span>

          <span>components</span>

          <span>/</span>

          <span>workspace</span>

          <span>/</span>

          <span className="font-medium text-[#262624] dark:text-[#FAF9F6]">
            portfolio.tsx
          </span>
        </div>

        {/* Editor */}

        <div className="flex-1 overflow-hidden">
          <CodeEditor />
        </div>

        {/* Status */}

        <StatusBar />
      </div>
    </div>
  );
}
