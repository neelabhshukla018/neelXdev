"use client";

import { AnimatePresence, motion } from "framer-motion";
import { ArrowRight, Check, Loader2 } from "lucide-react";

import { cn } from "@/lib/utils";

import type { EmailStatus } from "../types/contact";

interface SubmitButtonProps {
  status: EmailStatus;
  disabled?: boolean;
}

export function SubmitButton({
  status,
  disabled,
}: SubmitButtonProps) {
  const isSending = status === "sending";
  const isSuccess = status === "success";
  const isDisabled = Boolean(disabled || isSending || isSuccess);

  return (
    <motion.button
      type="submit"
      disabled={isDisabled}
      aria-busy={isSending}
      whileHover={!isDisabled ? { y: -2 } : undefined}
      whileTap={!isDisabled ? { scale: 0.98 } : undefined}
      transition={{ duration: 0.2 }}
      className={cn(
        `
        group
        relative
        flex
        h-14
        w-full
        items-center
        justify-center
        overflow-hidden

        rounded-xl

        bg-[#D97757]
        text-[#FFFFFF]

        shadow-[0_10px_24px_rgba(217,119,87,0.22)]

        transition-all
        duration-200

        hover:bg-[#C66647]
        hover:shadow-[0_14px_30px_rgba(217,119,87,0.3)]

        dark:hover:bg-[#E18364]

        disabled:pointer-events-none
        disabled:opacity-60
        `
      )}
    >
      {/* Hover Overlay */}

      <span
        className="
          absolute
          inset-0
          bg-white/10
          opacity-0
          transition-opacity
          duration-200
          group-hover:opacity-100
        "
      />

      <AnimatePresence mode="wait">
        {isSending ? (
          <motion.div
            key="sending"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -8 }}
            className="relative z-10 flex items-center gap-2"
          >
            <Loader2 className="h-5 w-5 animate-spin" />
            <span className="font-medium">Sending Message...</span>
          </motion.div>
        ) : isSuccess ? (
          <motion.div
            key="success"
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            exit={{ opacity: 0 }}
            className="relative z-10 flex items-center gap-2"
          >
            <Check className="h-5 w-5" />
            <span className="font-medium">Message Sent</span>
          </motion.div>
        ) : (
          <motion.div
            key="idle"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="relative z-10 flex items-center gap-2"
          >
            <span className="font-medium">
              Send Message
            </span>

            <ArrowRight
              className="
                h-5
                w-5
                transition-transform
                duration-200
                group-hover:translate-x-1
              "
            />
          </motion.div>
        )}
      </AnimatePresence>
    </motion.button>
  );
}
