"use client";

import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

type AvailabilityStatus = "available" | "busy" | "offline";

interface AvailabilityBadgeProps {
  status: AvailabilityStatus;
  label: string;
  description?: string;
}

const statusStyles: Record<
  AvailabilityStatus,
  {
    dot: string;
    badge: string;
    text: string;
  }
> = {
  available: {
    dot: "bg-[#D97757]",
    badge: "border-[#D97757]/30 bg-[#D97757]/10 dark:border-[#D97757]/35 dark:bg-[#D97757]/15",
    text: "text-[#262624] dark:text-[#FAF9F6]",
  },

  busy: {
    dot: "bg-[#827D75]",
    badge: "border-[#E5E0D8] bg-[#F0EAE0] dark:border-[#FAF9F6]/15 dark:bg-[#262624]",
    text: "text-[#262624] dark:text-[#FAF9F6]",
  },

  offline: {
    dot: "bg-[#827D75]/60",
    badge: "border-[#E5E0D8] bg-[#FAF9F6] dark:border-[#FAF9F6]/12 dark:bg-[#262624]",
    text: "text-[#827D75] dark:text-[#A39D94]",
  },
};

export function AvailabilityBadge({
  status,
  label,
  description,
}: AvailabilityBadgeProps) {
  const style = statusStyles[status];

  return (
    <div className="flex flex-col gap-2">
      <motion.div
        initial={{ opacity: 0, y: 8 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{
          duration: 0.4,
        }}
        className={cn(
          "inline-flex w-fit items-center gap-3 rounded-full border px-4 py-2",
          style.badge
        )}
      >
        {/* Animated Dot */}

        <span className="relative flex h-3 w-3">
          <motion.span
            animate={{
              scale: [1, 2.2, 1],
              opacity: [0.7, 0, 0.7],
            }}
            transition={{
              repeat: Infinity,
              duration: 2,
            }}
            className={cn(
              "absolute inset-0 rounded-full",
              style.dot
            )}
          />

          <span
            className={cn(
              "relative h-3 w-3 rounded-full",
              style.dot
            )}
          />
        </span>

        <span
          className={cn(
            "text-sm font-semibold",
            style.text
          )}
        >
          {label}
        </span>
      </motion.div>

      {description && (
        <p className="text-sm leading-6 text-[#68635C] dark:text-[#A39D94]">
          {description}
        </p>
      )}
    </div>
  );
}
