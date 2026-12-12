"use client";

import MiniVSCode from "./MiniVSCode";

export default function MiniMac() {
  return (
    <div
      className="
        relative
        mx-auto
        w-full
        max-w-[360px]
      "
    >
      {/* Subtle Warm Ambient Depth */}

      <div
        className="
          absolute
          inset-0
          -z-10

          rounded-full

          bg-[#D97757]/[0.08]
          blur-[80px]
        "
      />

      {/* Floating Shadow */}

      <div
        className="
          absolute
          left-1/2
          top-full

          h-10
          w-[75%]

          -translate-x-1/2

          rounded-full
          bg-[#262624]/25
          dark:bg-black/45

          blur-2xl
        "
      />

      {/* ================= Mac Window ================= */}

      <div
        className="
          relative

          overflow-hidden

          rounded-[26px]

          border
          border-[#E5E0D8]
          bg-[#FFFFFF]
          shadow-[0_24px_60px_rgba(38,38,36,0.1)]

          dark:border-[#FAF9F6]/12
          dark:bg-[#1F1E1C]
          dark:shadow-[0_25px_70px_rgba(0,0,0,0.45)]
        "
      >
        {/* Subtle Surface Reflection */}

        <div
          className="
            pointer-events-none

            absolute
            inset-0

            bg-gradient-to-br
            from-white/25
            via-transparent
            to-transparent
            dark:from-white/5
          "
        />

        {/* ================= Title Bar ================= */}

        <div
          className="
            flex
            items-center
            justify-between

            border-b
            border-[#E5E0D8]
            bg-[#F0EAE0]

            px-4
            py-3

            dark:border-[#FAF9F6]/10
            dark:bg-[#2A2825]
          "
        >
          {/* Traffic Lights */}

          <div className="flex items-center gap-2">
            <span className="h-3 w-3 rounded-full bg-[#D97757]" />

            <span className="h-3 w-3 rounded-full bg-[#827D75]/60" />

            <span className="h-3 w-3 rounded-full bg-[#262624]/30 dark:bg-[#FAF9F6]/30" />
          </div>

          {/* File */}

          <div
            className="
              rounded-full

              bg-[#FFFFFF]
              border
              border-[#E5E0D8]
              text-[#262624]

              px-4
              py-1

              text-[11px]
              font-medium

              dark:border-[#FAF9F6]/10
              dark:bg-[#33312E]
              dark:text-[#FAF9F6]
            "
          >
            neelabh's_portfolio.tsx
          </div>

          {/* Spacer */}

          <div className="w-8" />
        </div>

        {/* ================= VS Code ================= */}

        <MiniVSCode />
      </div>
    </div>
  );
}
