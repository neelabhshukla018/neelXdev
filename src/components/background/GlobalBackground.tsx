"use client";

import { MotionGrid } from "@/components/ui/motion-grid";

const GlobalBackground = () => {
  return (
    <div
      aria-hidden="true"
      className="pointer-events-none fixed inset-0 z-0 overflow-hidden"
    >
      {/* Base Warm Cream / Deep Charcoal Background */}
      <div className="absolute inset-0 bg-[#FAF9F6] transition-colors duration-500 dark:bg-[#262624]" />

      {/* Animated Diagonal Motion Grid + Subtle Editorial Radial Glow */}
      <MotionGrid
        speed="4s"
        opacity={0.095}
        direction="right"
        lineColor="var(--motion-grid-line)"
        lineWidth="1px"
        gridSpacing="20px"
        backgroundColor="transparent"
        enableGlow={true}
        glowClassName="bg-[radial-gradient(125%_125%_at_50%_10%,rgba(250,249,246,0.35)_40%,rgba(217,119,87,0.12)_100%)] dark:bg-[radial-gradient(125%_125%_at_50%_10%,rgba(38,38,36,0.35)_40%,rgba(217,119,87,0.14)_100%)] transition-colors duration-500"
        className="absolute inset-0 h-full w-full"
      />

      {/* Subtle Warm Top Editorial Vignette */}
      <div className="absolute inset-0 bg-[radial-gradient(ellipse_at_top,rgba(240,234,224,0.55),transparent_65%)] dark:bg-[radial-gradient(ellipse_at_top,rgba(250,249,246,0.03),transparent_60%)]" />

      {/* Subtle Warm Ambient Surfaces */}
      <div className="absolute -left-48 top-10 h-[600px] w-[600px] rounded-full bg-[#F0EAE0]/70 blur-[180px] transition-all duration-500 dark:bg-[#33312E]/45" />

      <div className="absolute -right-48 bottom-0 h-[560px] w-[560px] rounded-full bg-[#D97757]/[0.05] blur-[180px] transition-all duration-500 dark:bg-[#D97757]/[0.06]" />
    </div>
  );
};

export default GlobalBackground;
