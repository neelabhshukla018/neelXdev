"use client";

import React from "react";
import { motion } from "framer-motion";
import { cn } from "@/lib/utils";

export interface MotionGridProps {
  speed?: string;
  opacity?: number;
  direction?: "left" | "right";
  lineColor?: string;
  lineWidth?: string;
  gridSpacing?: string;
  backgroundColor?: string;
  glowGradient?: string;
  enableGlow?: boolean;
  className?: string;
  glowClassName?: string;
  gridClassName?: string;
  children?: React.ReactNode;
}

/**
 * Animated diagonal grid background with an optional radial gradient glow.
 * Adapted from ScrollX UI's MotionGrid component.
 */
export function MotionGrid({
  speed = "30s",
  opacity = 0.1,
  direction = "right",
  lineColor = "0, 255, 128",
  lineWidth = "1px",
  gridSpacing = "20px",
  backgroundColor = "#0f0f0f",
  glowGradient,
  enableGlow = true,
  className,
  glowClassName,
  gridClassName,
  children,
}: MotionGridProps) {
  const animationName =
    direction === "right"
      ? "diagonal-grid-move-right"
      : "diagonal-grid-move-left";

  return (
    <div
      className={cn("relative overflow-hidden", className)}
      style={{ backgroundColor }}
    >
      {enableGlow && (
        <div
          className={cn(
            "pointer-events-none absolute inset-0 z-0",
            !glowGradient &&
              "bg-[radial-gradient(125%_125%_at_50%_10%,#ffffff_40%,#14b8a6_100%)] dark:bg-[radial-gradient(125%_125%_at_50%_10%,#000000_40%,#14b8a6_100%)]",
            glowClassName
          )}
          style={glowGradient ? { background: glowGradient } : undefined}
        />
      )}

      <motion.div
        style={
          {
            "--speed": speed,
            "--line-color": lineColor,
            "--opacity": opacity,
            "--line-width": lineWidth,
            "--grid-spacing": gridSpacing,
            backgroundImage: `
              repeating-linear-gradient(45deg, rgba(var(--line-color), var(--opacity)) 0, rgba(var(--line-color), var(--opacity)) var(--line-width), transparent var(--line-width), transparent var(--grid-spacing)),
              repeating-linear-gradient(-45deg, rgba(var(--line-color), var(--opacity)) 0, rgba(var(--line-color), var(--opacity)) var(--line-width), transparent var(--line-width), transparent var(--grid-spacing))
            `,
            backgroundSize: "40px 40px",
            animation: `${animationName} var(--speed) linear infinite`,
          } as React.CSSProperties
        }
        className={cn(
          "motion-grid-animated pointer-events-none absolute inset-0 z-10",
          gridClassName
        )}
      />

      {children && <div className="relative z-20">{children}</div>}
    </div>
  );
}
