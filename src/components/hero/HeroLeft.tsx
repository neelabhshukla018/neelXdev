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
        max-w-[620px]
        flex-col
        justify-center

        px-5
        sm:px-6
        md:px-8

        pt-2
        pb-10

        lg:max-w-none
        lg:px-0
        lg:py-0
      "
    >
      {/* ================= Availability Badge ================= */}

      <div
        className="
          mb-6
          lg:mb-8

          inline-flex
          w-fit
          items-center
          gap-3

          rounded-full
          border
          border-[#E5E0D8]
          bg-[#F0EAE0]

          px-4
          py-2

          dark:border-[#FAF9F6]/15
          dark:bg-[#33312E]

          sm:px-5
        "
      >
        <span className="h-2 w-2 animate-pulse rounded-full bg-[#D97757]" />

        <span className="text-xs font-medium tracking-wide text-[#262624] dark:text-[#FAF9F6] sm:text-sm">
          Open to Internships • Freelance • Full-Time
        </span>
      </div>

      {/* ================= Name ================= */}

      <TypingName />

      {/* ================= Roles ================= */}

      <TypingRoles />

      {/* ================= Info ================= */}

      <div
        className="
          mt-6
          lg:mt-8

          flex
          flex-col
          gap-4

          sm:flex-row
          sm:flex-wrap
          sm:gap-6
        "
      >
        {/* Location */}

        <div className="flex items-center gap-2 text-sm text-[#68635C] dark:text-[#A39D94] sm:text-base">
          <MapPin size={18} className="text-[#827D75] dark:text-[#A39D94]" />
          <span>Lucknow, India</span>
        </div>

        {/* Education */}

        <div className="flex items-center gap-2 text-sm text-[#68635C] dark:text-[#A39D94] sm:text-base">
          <GraduationCap size={18} className="text-[#827D75] dark:text-[#A39D94]" />
          <span>B.Tech CSE • SRMU</span>
        </div>

        {/* Internship */}

        <div className="flex items-center gap-2 text-sm text-[#68635C] dark:text-[#A39D94] sm:text-base">
          <Briefcase size={18} className="text-[#827D75] dark:text-[#A39D94]" />

          <span>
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

        <div className="flex items-center gap-2 text-sm text-[#262624] dark:text-[#FAF9F6] sm:text-base">
          <Sparkles size={18} className="text-[#D97757]" />

          <span>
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

      <div className="mt-5 lg:mt-3">
        <HeroButtons />
      </div>
    </div>
  );
}
