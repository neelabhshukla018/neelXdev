import { cn } from "@/lib/utils";
import { ReactNode } from "react";

interface GlowProps {
  children: ReactNode;
  className?: string;
}

export default function Glow({
  children,
  className,
}: GlowProps) {
  return (
    <div
      className={cn(
        "group relative",
        className
      )}
    >
      <div
        className="
        absolute
        -inset-1

        rounded-[inherit]

        bg-[#D97757]/12

        opacity-0

        blur-2xl

        transition-opacity
        duration-500

        group-hover:opacity-100
      "
      />

      <div className="relative">
        {children}
      </div>
    </div>
  );
}
