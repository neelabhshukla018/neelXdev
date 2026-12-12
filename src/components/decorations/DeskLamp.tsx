"use client";

import { motion } from "framer-motion";

export default function DeskLamp() {
  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{
        opacity: 1,
        y: [0, -3, 0],
      }}
      transition={{
        opacity: { duration: 0.8 },
        y: {
          repeat: Infinity,
          duration: 4,
          ease: "easeInOut",
        },
      }}
      className="relative h-[240px] w-[170px]"
    >
      {/* Warm Glow */}
      <div
        className="
          absolute
          right-2
          top-[72px]
          h-40
          w-40
          rounded-full
          bg-[#D97757]/15
          blur-[70px]
        "
      />

      {/* Lamp Base */}
      <div
        className="
          absolute
          bottom-0
          left-1/2
          h-4
          w-28
          -translate-x-1/2
          rounded-full
          bg-gradient-to-b
          from-[#827D75]
          to-[#262624]
          shadow-lg
        "
      />

      {/* Pole */}
      <div
        className="
          absolute
          bottom-4
          left-1/2
          h-28
          w-[6px]
          -translate-x-1/2
          rounded-full
          bg-gradient-to-b
          from-[#E5E0D8]
          to-[#827D75]
        "
      />

      {/* Arm */}
      <div
        className="
          absolute
          left-[86px]
          top-[95px]
          h-[6px]
          w-16
          origin-left
          -rotate-35
          rounded-full
          bg-gradient-to-r
          from-[#E5E0D8]
          to-[#827D75]
        "
      />

      {/* Lamp Head */}
      <div
        className="
          absolute
          right-0
          top-[40px]
          h-20
          w-14
          rotate-12
          rounded-t-full
          rounded-b-xl
          bg-gradient-to-b
          from-[#E5E0D8]
          via-[#827D75]
          to-[#262624]
          shadow-xl
        "
      />

      {/* Bulb */}
      <div
        className="
          absolute
          right-[14px]
          top-[94px]
          h-5
          w-5
          rounded-full
          bg-[#F0EAE0]
          shadow-[0_0_24px_rgba(217,119,87,0.5)]
        "
      />

      {/* Light Beam */}
      <div
        className="
          absolute
          right-[-10px]
          top-[110px]
          h-40
          w-44
          origin-top-right
          rotate-[18deg]
          bg-gradient-to-b
          from-[#F0EAE0]/35
          via-[#D97757]/10
          to-transparent
          [clip-path:polygon(0_0,100%_0,70%_100%,30%_100%)]
        "
      />
    </motion.div>
  );
}
