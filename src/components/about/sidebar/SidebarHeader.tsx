"use client";

import { FolderGit2 } from "lucide-react";

const SidebarHeader = () => {
  return (
    <div className="border-b border-slate-200 px-6 py-5 dark:border-[#30363d]">
      <div className="flex items-center gap-3">
        {/* Folder Icon */}
        <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 bg-white shadow-sm dark:border-[#30363d] dark:bg-[#161b22] dark:shadow-none">
          <FolderGit2
            size={20}
            className="text-emerald-600 dark:text-[#3FB950]"
          />
        </div>

        {/* Text */}
        <div>
          <h2 className="font-mono text-lg font-semibold text-slate-900 dark:text-white">
            ~/about
          </h2>

          <p className="font-mono text-xs text-slate-500 dark:text-gray-500">
            Interactive Developer Profile
          </p>
        </div>
      </div>
    </div>
  );
};

export default SidebarHeader;
