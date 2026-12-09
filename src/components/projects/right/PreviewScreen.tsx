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
          border-slate-200/90
          bg-slate-100
          shadow-xl
          shadow-slate-900/10
          dark:border-white/10
          dark:bg-zinc-950
          dark:shadow-2xl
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