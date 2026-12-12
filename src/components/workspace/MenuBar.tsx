"use client";

import { useEffect, useState } from "react";

import TrafficLights from "./TrafficLights";

import {
  Apple,
  BatteryFull,
  Search,
  Wifi,
  Command,
  ChevronDown,
} from "lucide-react";

export default function MenuBar() {
  const [time, setTime] = useState("");
  const [date, setDate] = useState("");

  useEffect(() => {
    const updateTime = () => {
      const now = new Date();

      setTime(
        now.toLocaleTimeString("en-IN", {
          hour: "2-digit",
          minute: "2-digit",
          hour12: true,
        })
      );

      setDate(
        now.toLocaleDateString("en-IN", {
          weekday: "short",
          day: "2-digit",
          month: "short",
        })
      );
    };

    updateTime();

    const interval = setInterval(updateTime, 1000);

    return () => clearInterval(interval);
  }, []);

  return (
    <div
      className="
        absolute
        left-0
        right-0
        top-0
        z-50
        flex
        h-8
        items-center
        justify-between
        border-b
        border-[#E5E0D8]
        bg-[#FAF9F6]/85
        px-4
        text-[12px]
        text-[#262624]
        backdrop-blur-md
        dark:border-[#FAF9F6]/10
        dark:bg-[#262624]/80
        dark:text-[#FAF9F6]
      "
    >
      {/* ================= Left ================= */}

      <div className="flex items-center gap-3">
        <TrafficLights />

        <Apple
          size={14}
          className="opacity-85"
        />

        <div className="hidden items-center gap-4 md:flex">
          <span className="font-semibold">
            Finder
          </span>

          <span>File</span>

          <span>Edit</span>

          <span>View</span>

          <span>Go</span>

          <span>Window</span>

          <span>Help</span>
        </div>
      </div>

      {/* ================= Right ================= */}

      <div className="flex items-center gap-3">
        <Command
          size={14}
          className="opacity-75"
        />

        <Wifi
          size={15}
          className="opacity-75"
        />

        <BatteryFull
          size={16}
          className="opacity-75"
        />

        <Search
          size={15}
          className="opacity-75"
        />

        <ChevronDown
          size={14}
          className="opacity-75"
        />

        <span className="hidden md:block font-medium">
          {date}
        </span>

        <span className="font-semibold">
          {time}
        </span>
      </div>
    </div>
  );
}
