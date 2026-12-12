import { cn } from "@/lib/utils";
import { ReactNode } from "react";

interface GlassCardProps {
  children: ReactNode;
  className?: string;
}

export default function GlassCard({
  children,
  className,
}: GlassCardProps) {
  return (
    <div
      className={cn(
        `
        relative
        overflow-hidden

        rounded-2xl

        border
        border-[#E5E0D8]

        bg-[#FFFFFF]

        shadow-[0_8px_28px_rgba(38,38,36,0.05)]

        transition-all
        duration-300

        hover:-translate-y-1
        hover:border-[#D97757]/50
        hover:shadow-[0_14px_36px_rgba(38,38,36,0.08)]

        dark:border-[#FAF9F6]/12
        dark:bg-[#33312E]
        dark:shadow-[0_14px_36px_rgba(0,0,0,0.3)]
        `,
        className
      )}
    >
      {children}
    </div>
  );
}
