"use client";

import { motion } from "framer-motion";

import { ActionButtons } from "./ActionButtons";
import { Navigation } from "./Navigation";
import { ProjectPreview } from "./ProjectPreview";

export function PreviewScreen() {
  return (
    <div
      className="
        flex
        w-full
        max-w-2xl
        flex-col
        gap-6
      "
    >
      {/* Preview */}
      <motion.div
        layout
        className="
          overflow-hidden
          rounded-2xl
          border
          border-[#E5E0D8]
          bg-[#F0EAE0]
          shadow-[0_16px_42px_rgba(38,38,36,0.08)]
          dark:border-[#FAF9F6]/12
          dark:bg-[#262624]
          dark:shadow-[0_24px_60px_rgba(0,0,0,0.4)]
        "
      >
        <ProjectPreview />
      </motion.div>

      {/* Buttons */}
      <ActionButtons />

      {/* Navigation */}
      <Navigation />
    </div>
  );
}

export default PreviewScreen;
