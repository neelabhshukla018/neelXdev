"use client";

import { FolderGit2 } from "lucide-react";

const SidebarHeader = () => {
  return (
    <div className="border-b border-[#E5E0D8] px-6 py-5 dark:border-[#FAF9F6]/10">
      <div className="flex items-center gap-3">
        {/* Folder Icon */}
        <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#E5E0D8] bg-[#FFFFFF] shadow-xs dark:border-[#FAF9F6]/12 dark:bg-[#33312E] dark:shadow-none">
          <FolderGit2
            size={20}
            className="text-[#D97757]"
          />
        </div>

        {/* Text */}
        <div>
          <h2 className="font-mono text-lg font-semibold text-[#262624] dark:text-[#FAF9F6]">
            ~/about
          </h2>

          <p className="font-mono text-xs text-[#827D75] dark:text-[#A39D94]">
            Interactive Developer Profile
          </p>
        </div>
      </div>
    </div>
  );
};

export default SidebarHeader;
