"use client";

import { motion, useReducedMotion } from "framer-motion";
import { Check, RotateCcw } from "lucide-react";

import { CONTACT_CONTENT, DIRECT_EMAIL } from "../constants/contact";

interface FormSuccessViewProps {
  senderName?: string | null;
  onReset: () => void;
}

/**
 * Refined editorial confirmation state displayed inside the form panel
 * strictly after the /api/contact endpoint confirms delivery.
 */
export function FormSuccessView({
  senderName,
  onReset,
}: FormSuccessViewProps) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <motion.div
      key="success-view"
      role="status"
      aria-live="polite"
      initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 12 }}
      animate={{ opacity: 1, y: 0 }}
      exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -8 }}
      transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
      className="flex min-h-[420px] flex-col items-start justify-center py-6 sm:px-2"
    >
      {/* Animated terracotta seal */}
      <motion.div
        initial={
          prefersReducedMotion ? { opacity: 0 } : { scale: 0.6, opacity: 0 }
        }
        animate={{ scale: 1, opacity: 1 }}
        transition={
          prefersReducedMotion
            ? { duration: 0.2 }
            : { type: "spring", stiffness: 220, damping: 18, delay: 0.08 }
        }
        className="
          flex h-14 w-14 items-center justify-center rounded-full
          border border-[#D97757]/35 bg-[#D97757]/12 text-[#D97757]
        "
      >
        <Check className="h-6 w-6 stroke-[2.2]" />
      </motion.div>

      <p className="mt-6 font-mono text-xs uppercase tracking-[0.2em] text-[#D97757]">
        Delivery Confirmed
      </p>

      <h3 className="mt-2 font-serif text-3xl font-semibold tracking-tight text-[#262624] sm:text-4xl dark:text-[#FAF9F6]">
        {senderName
          ? `Thank you, ${senderName}.`
          : CONTACT_CONTENT.successTitle}
      </h3>

      <p className="mt-4 max-w-md text-[15px] leading-7 text-[#68635C] dark:text-[#A39D94]">
        {CONTACT_CONTENT.successDescription}
      </p>

      {/* Hairline summary */}
      <div className="mt-8 w-full border-t border-[#E5E0D8] pt-5 dark:border-[#FAF9F6]/12">
        <div className="flex flex-wrap items-center justify-between gap-4">
          <div className="text-xs text-[#827D75] dark:text-[#A39D94]">
            Routed to{" "}
            <span className="font-medium text-[#262624] dark:text-[#FAF9F6]">
              {DIRECT_EMAIL}
            </span>
          </div>

          <button
            type="button"
            onClick={onReset}
            className="
              inline-flex min-h-[40px] items-center gap-2 rounded-full
              border border-[#E5E0D8] bg-[#FAF9F6] px-4 py-2
              text-xs font-medium text-[#262624]
              transition-colors duration-200
              hover:border-[#D97757]/55 hover:bg-[#F0EAE0] hover:text-[#D97757]
              focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D97757]/40
              dark:border-[#FAF9F6]/12 dark:bg-[#262624] dark:text-[#FAF9F6]
              dark:hover:border-[#D97757]/55 dark:hover:bg-[#33312E] dark:hover:text-[#D97757]
            "
          >
            <RotateCcw className="h-3.5 w-3.5" />
            <span>Send another note</span>
          </button>
        </div>
      </div>
    </motion.div>
  );
}
