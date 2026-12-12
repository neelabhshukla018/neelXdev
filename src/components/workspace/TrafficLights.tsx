"use client";

import { Minus, Square, X } from "lucide-react";

export default function TrafficLights() {
  return (
    <div
      className="
        flex
        items-center

        gap-1.5
        sm:gap-2

        lg:gap-[7px]
      "
    >
      {/* ================= Close ================= */}

      <button
        aria-label="Close"
        className="
          group
          relative

          flex
          items-center
          justify-center

          h-2.5
          w-2.5

          sm:h-3
          sm:w-3

          rounded-full
          bg-[#D97757]

          shadow-[inset_0_1px_1px_rgba(255,255,255,.25)]

          transition-all
          duration-300
          ease-out

          hover:scale-110
          hover:brightness-105
        "
      >
        <X
          size={7}
          strokeWidth={3}
          className="
            absolute
            text-[#262624]

            opacity-0
            scale-75

            transition-all
            duration-200

            group-hover:opacity-100
            group-hover:scale-100
          "
        />
      </button>

      {/* ================= Minimize ================= */}

      <button
        aria-label="Minimize"
        className="
          group
          relative

          flex
          items-center
          justify-center

          h-2.5
          w-2.5

          sm:h-3
          sm:w-3

          rounded-full
          bg-[#827D75]/60

          shadow-[inset_0_1px_1px_rgba(255,255,255,.2)]

          transition-all
          duration-300
          ease-out

          hover:scale-110
          hover:bg-[#827D75]
        "
      >
        <Minus
          size={7}
          strokeWidth={3}
          className="
            absolute
            text-[#FAF9F6]

            opacity-0
            scale-75

            transition-all
            duration-200

            group-hover:opacity-100
            group-hover:scale-100
          "
        />
      </button>

      {/* ================= Maximize ================= */}

      <button
        aria-label="Maximize"
        className="
          group
          relative

          flex
          items-center
          justify-center

          h-2.5
          w-2.5

          sm:h-3
          sm:w-3

          rounded-full
          bg-[#262624]/30
          dark:bg-[#FAF9F6]/30

          shadow-[inset_0_1px_1px_rgba(255,255,255,.2)]

          transition-all
          duration-300
          ease-out

          hover:scale-110
          hover:bg-[#262624]/55
          dark:hover:bg-[#FAF9F6]/55
        "
      >
        <Square
          size={5.5}
          strokeWidth={3}
          className="
            absolute
            text-[#FAF9F6]
            dark:text-[#262624]

            opacity-0
            scale-75

            transition-all
            duration-200

            group-hover:opacity-100
            group-hover:scale-100
          "
        />
      </button>
    </div>
  );
}
