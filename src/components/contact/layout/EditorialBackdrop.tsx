"use client";

import { motion, useReducedMotion } from "framer-motion";

/**
 * Refined editorial backdrop with subtle oversized background typography,
 * fine architectural hairlines, and warm ambient light.
 */
export function EditorialBackdrop() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <div
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden select-none"
    >
      {/* Top architectural hairline rule */}
      <div className="absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#E5E0D8] to-transparent dark:via-[#FAF9F6]/12" />

      {/* Warm editorial radial depth */}
      <div
        className="
          absolute inset-0
          bg-[radial-gradient(ellipse_65%_50%_at_15%_25%,rgba(240,234,224,0.75),transparent_70%),radial-gradient(ellipse_55%_45%_at_88%_80%,rgba(217,119,87,0.06),transparent_65%)]
          dark:bg-[radial-gradient(ellipse_65%_50%_at_15%_25%,rgba(250,249,246,0.03),transparent_70%),radial-gradient(ellipse_55%_45%_at_88%_80%,rgba(217,119,87,0.07),transparent_65%)]
        "
      />

      {/* Oversized subtle watermark typography */}
      <motion.div
        animate={
          prefersReducedMotion
            ? undefined
            : { y: [0, -8, 0] }
        }
        transition={
          prefersReducedMotion
            ? undefined
            : { duration: 16, repeat: Infinity, ease: "easeInOut" }
        }
        className="
          absolute -bottom-8 left-4 sm:left-8 lg:left-14
          font-serif text-[7.5rem] font-semibold leading-none tracking-[-0.04em]
          text-[#262624]/[0.025] dark:text-[#FAF9F6]/[0.025]
          sm:text-[11rem] lg:text-[15rem]
        "
      >
        Dialogue
      </motion.div>

      {/* Subtle floating terracotta accent line */}
      <motion.div
        animate={
          prefersReducedMotion
            ? undefined
            : { opacity: [0.35, 0.7, 0.35] }
        }
        transition={
          prefersReducedMotion
            ? undefined
            : { duration: 8, repeat: Infinity, ease: "easeInOut" }
        }
        className="hidden md:block absolute right-10 top-12 h-24 w-px bg-gradient-to-b from-[#D97757]/50 to-transparent"
      />
    </div>
  );
}
