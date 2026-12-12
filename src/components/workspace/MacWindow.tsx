import Image from "next/image";

import Wallpaper from "./Wallpaper";
import MenuBar from "./MenuBar";
import TrafficLights from "./TrafficLights";
import VSCodeEditor from "./VSCodeEditor";
import MonitorStand from "./MonitorStand";

export default function MacWindow() {
  return (
    <div className="relative flex w-full flex-col items-center">
      {/* Subtle Ambient Shadow */}

      <div
        className="
          absolute
          -z-10
          h-[650px]
          w-[950px]
          rounded-full
          bg-[#D97757]/[0.05]
          blur-[180px]
        "
      />

      {/* ================= Monitor ================= */}

      <div
        className="
          relative
          h-[610px]
          w-[900px]
          shrink-0
        "
      >
        {/* Outer Frame */}

        <div
          className="
            absolute
            inset-0
            rounded-[30px]
            bg-gradient-to-b
            from-[#403E3B]
            via-[#2A2826]
            to-[#1E1D1B]
            p-[10px]
            shadow-[0_40px_110px_rgba(38,38,36,0.28)]
            dark:shadow-[0_50px_120px_rgba(0,0,0,0.55)]
          "
        >
          {/* Camera */}

          <div
            className="
              absolute
              left-1/2
              top-[6px]
              z-50
              -translate-x-1/2
            "
          >
            <div className="relative h-[10px] w-[10px] rounded-full bg-[#161514]">
              <div className="absolute left-1/2 top-1/2 h-[3px] w-[3px] -translate-x-1/2 -translate-y-1/2 rounded-full bg-[#524E48]" />
            </div>
          </div>

          {/* ================= Display ================= */}

          <div
            className="
              relative
              h-[545px]
              overflow-hidden
              rounded-[22px]
              border
              border-[#262624]/15
              bg-[#FAF9F6]
              dark:border-[#FAF9F6]/10
              dark:bg-[#1E1D1B]
            "
          >
            <Wallpaper />

            <div
              className="
                pointer-events-none
                absolute
                inset-0
                bg-gradient-to-br
                from-white/10
                via-transparent
                to-transparent
              "
            />

            <div className="absolute left-5 top-3 z-50">
              <TrafficLights />
            </div>

            <MenuBar />

            <VSCodeEditor />
          </div>

          {/* ================= Chin ================= */}

          <div
            className="
              absolute
              bottom-0
              left-0
              flex
              h-[45px]
              w-full
              items-center
              justify-center
              rounded-b-[30px]
              bg-gradient-to-b
              from-[#EFECE6]
              via-[#E2DCD2]
              to-[#CFC8BC]
            "
          >
            <Image
              src="/apple.svg"
              alt="Apple"
              width={20}
              height={20}
              className="opacity-55"
            />
          </div>
        </div>
      </div>

      {/* ================= Stand ================= */}

      <div className="-mt-1">
        <MonitorStand />
      </div>
    </div>
  );
}
