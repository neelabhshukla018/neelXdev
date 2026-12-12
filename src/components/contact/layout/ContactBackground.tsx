"use client";

import { motion } from "framer-motion";

export function ContactBackground() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden">
      {/* Subtle Warm Editorial Vignette */}

      <div
        className="
          absolute
          inset-0
          bg-[radial-gradient(circle_at_top_left,rgba(240,234,224,0.6),transparent_40%),radial-gradient(circle_at_bottom_right,rgba(217,119,87,0.06),transparent_40%)]
          dark:bg-[radial-gradient(circle_at_top_left,rgba(250,249,246,0.03),transparent_38%),radial-gradient(circle_at_bottom_right,rgba(217,119,87,0.07),transparent_38%)]
        "
      />

      {/* Top Left Warm Beige Orb */}

      <motion.div
        animate={{
          x: [0, 30, 0],
          y: [0, -20, 0],
        }}
        transition={{
          duration: 12,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="
          absolute
          -left-32
          -top-32
          h-72
          w-72
          rounded-full
          bg-[#F0EAE0]/80
          blur-[120px]
          dark:bg-[#33312E]/50
        "
      />

      {/* Bottom Right Subtle Terracotta Orb */}

      <motion.div
        animate={{
          x: [0, -25, 0],
          y: [0, 20, 0],
        }}
        transition={{
          duration: 14,
          repeat: Infinity,
          ease: "easeInOut",
        }}
        className="
          absolute
          -bottom-40
          -right-40
          h-96
          w-96
          rounded-full
          bg-[#D97757]/[0.07]
          blur-[140px]
        "
      />

      {/* Grid */}

      <div
        className="
          absolute
          inset-0
          opacity-[0.035]
          dark:opacity-[0.05]
          [background-image:linear-gradient(to_right,currentColor_1px,transparent_1px),linear-gradient(to_bottom,currentColor_1px,transparent_1px)]
          [background-size:42px_42px]
        "
      />

      {/* Paper Grain Overlay */}

      <div
        className="
          absolute
          inset-0
          opacity-[0.025]
          mix-blend-overlay
        "
        style={{
          backgroundImage:
            "radial-gradient(circle, currentColor 1px, transparent 1px)",
          backgroundSize: "24px 24px",
        }}
      />
    </div>
  );
}
