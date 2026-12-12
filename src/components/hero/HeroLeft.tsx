import Link from "next/link";

import HeroButtons from "./HeroButtons";
import TypingName from "./TypingName";
import TypingRoles from "./TypingRoles";

import {
  MapPin,
  Sparkles,
  Briefcase,
  GraduationCap,
} from "lucide-react";

export default function HeroLeft() {
  return (
    <div
      className="
        flex
        w-full
        max-w-[580px]
        flex-col
        justify-center

        px-5
        sm:px-6
        md:px-8

        pt-2
        pb-10

        lg:px-0
        lg:py-0
      "
    >
      {/* ================= Name ================= */}

      <TypingName />

      {/* ================= Roles ================= */}

      <TypingRoles />

      {/* ================= Editorial Metadata Grid ================= */}

      <div
        className="
          mt-7
          border-t
          border-[#E5E0D8]
          pt-6
          dark:border-[#FAF9F6]/12

          grid
          grid-cols-1
          gap-x-6
          gap-y-3.5

          sm:grid-cols-2
        "
      >
        {/* Location */}

        <div className="flex items-center gap-2.5 text-sm text-[#68635C] dark:text-[#A39D94]">
          <MapPin size={16} className="shrink-0 text-[#827D75] dark:text-[#A39D94]" />
          <span>Lucknow, India</span>
        </div>

        {/* Education */}

        <div className="flex items-center gap-2.5 text-sm text-[#68635C] dark:text-[#A39D94]">
          <GraduationCap size={16} className="shrink-0 text-[#827D75] dark:text-[#A39D94]" />
          <span>B.Tech CSE • SRMU</span>
        </div>

        {/* Internship */}

        <div className="flex items-center gap-2.5 text-sm text-[#68635C] dark:text-[#A39D94]">
          <Briefcase size={16} className="shrink-0 text-[#827D75] dark:text-[#A39D94]" />

          <span className="truncate">
            Full Stack Intern @{" "}
            <Link
              href="https://iitiancraft.com/"
              target="_blank"
              rel="noopener noreferrer"
              className="
                font-medium
                text-[#262624]
                underline
                decoration-[#D97757]
                underline-offset-4
                transition-colors
                duration-300
                hover:text-[#D97757]
                dark:text-[#FAF9F6]
                dark:hover:text-[#D97757]
              "
            >
              IITianCraft
            </Link>
          </span>
        </div>

        {/* Current Work */}

        <div className="flex items-center gap-2.5 text-sm text-[#262624] dark:text-[#FAF9F6]">
          <Sparkles size={16} className="shrink-0 text-[#D97757]" />

          <span className="truncate">
            Building{" "}
            <span className="font-semibold">
              naXity
            </span>{" "}
            &{" "}
            <span className="font-semibold">
              Smile12
            </span>
          </span>
        </div>
      </div>

      {/* ================= Buttons ================= */}

      <HeroButtons />
    </div>
  );
}
