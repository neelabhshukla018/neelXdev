import { cn } from "@/lib/utils";
import { ReactNode } from "react";

interface WindowProps {
  title: string;
  children: ReactNode;
  className?: string;

  showTrafficLights?: boolean;
  rightSlot?: ReactNode;
}

export default function Window({
  title,
  children,
  className,
  showTrafficLights = true,
  rightSlot,
}: WindowProps) {
  return (
    <div
      className={cn(
        "overflow-hidden rounded-2xl border border-[#E5E0D8] bg-[#FFFFFF] shadow-[0_14px_40px_rgba(38,38,36,0.06)] transition-all duration-300",
        "hover:border-[#D97757]/45 dark:border-[#FAF9F6]/12 dark:bg-[#33312E] dark:shadow-[0_20px_50px_rgba(0,0,0,0.35)]",
        className
      )}
    >
      {/* Header */}

      <div className="flex items-center justify-between border-b border-[#E5E0D8] bg-[#F0EAE0] px-5 py-3 dark:border-[#FAF9F6]/10 dark:bg-[#2A2825]">

        <div className="flex items-center gap-4">

          {showTrafficLights && (
            <div className="flex items-center gap-2">

              <span className="h-3 w-3 rounded-full bg-[#D97757]" />

              <span className="h-3 w-3 rounded-full bg-[#827D75]/60" />

              <span className="h-3 w-3 rounded-full bg-[#262624]/30 dark:bg-[#FAF9F6]/30" />

            </div>
          )}

          <p className="font-mono text-sm text-[#827D75] dark:text-[#A39D94]">
            {title}
          </p>
        </div>

        {rightSlot}
      </div>

      {/* Body */}

      <div className="p-6 md:p-8">
        {children}
      </div>
    </div>
  );
}
