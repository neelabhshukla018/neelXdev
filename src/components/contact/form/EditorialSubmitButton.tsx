"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowRight, Loader2 } from "lucide-react";

import { CONTACT_CONTENT } from "../constants/contact";
import type { EmailStatus } from "../types/contact";

interface EditorialSubmitButtonProps {
  status: EmailStatus;
  disabled?: boolean;
}

/**
 * Tactile submit CTA with smooth hover lift, press feedback, and loading state.
 */
export function EditorialSubmitButton({
  status,
  disabled,
}: EditorialSubmitButtonProps) {
  const prefersReducedMotion = useReducedMotion();
  const isSending = status === "sending";
  const isDisabled = Boolean(disabled || isSending || status === "success");

  return (
    <motion.button
      type="submit"
      disabled={isDisabled}
      aria-busy={isSending}
      whileHover={
        !isDisabled && !prefersReducedMotion ? { y: -1.5 } : undefined
      }
      whileTap={
        !isDisabled && !prefersReducedMotion ? { scale: 0.985 } : undefined
      }
      transition={{ duration: 0.18, ease: "easeOut" }}
      className="
        group relative flex h-13 w-full items-center justify-center overflow-hidden
        rounded-xl bg-[#D97757] px-6 text-sm font-semibold tracking-wide text-[#FFFFFF]
        shadow-[0_10px_28px_-6px_rgba(217,119,87,0.45)]
        transition-all duration-200
        hover:bg-[#C66647] hover:shadow-[0_14px_32px_-6px_rgba(217,119,87,0.52)]
        focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D97757] focus-visible:ring-offset-2 focus-visible:ring-offset-[#FFFFFF]
        disabled:pointer-events-none disabled:opacity-65
        dark:focus-visible:ring-offset-[#2C2A27] dark:hover:bg-[#E18364]
      "
    >
      {/* Subtle warm sheen on hover */}
      <span
        aria-hidden="true"
        className="
          pointer-events-none absolute inset-0
          bg-gradient-to-r from-transparent via-white/15 to-transparent
          -translate-x-full transition-transform duration-700 ease-out
          group-hover:translate-x-full
        "
      />

      <AnimatePresence mode="wait" initial={false}>
        {isSending ? (
          <motion.span
            key="sending"
            initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -6 }}
            transition={{ duration: 0.18 }}
            className="relative z-10 inline-flex items-center gap-2.5"
          >
            <Loader2 className="h-4 w-4 animate-spin" />
            <span>{CONTACT_CONTENT.sendingText}</span>
          </motion.span>
        ) : (
          <motion.span
            key="idle"
            initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 6 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -6 }}
            transition={{ duration: 0.18 }}
            className="relative z-10 inline-flex items-center gap-2.5"
          >
            <span>{CONTACT_CONTENT.submitText}</span>
            <ArrowRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-1" />
          </motion.span>
        )}
      </AnimatePresence>
    </motion.button>
  );
}
