"use client";

import { WorkHistoryHeader } from "@/components/work-history/WorkHistoryHeader";
import { WorkHistoryTimeline } from "@/components/work-history/WorkHistoryTimeline";

export function ExperienceSection() {
  return (
    <section
      id="experience"
      className="
        relative
        w-full
        scroll-mt-20
        overflow-hidden
        py-20
        sm:py-24
        lg:py-28
      "
    >
      {/* Subtle Warm Background Depth */}
      <div
        aria-hidden="true"
        className="
          pointer-events-none
          absolute
          left-1/2
          top-1/2
          h-[560px]
          w-[560px]
          -translate-x-1/2
          -translate-y-1/2
          rounded-full
          bg-[#F0EAE0]/70
          blur-[160px]
          dark:bg-[#33312E]/45
        "
      />

      <div
        className="
          relative
          z-10
          mx-auto
          w-full
          max-w-7xl
          px-5
          sm:px-6
          lg:px-8
        "
      >
        <WorkHistoryHeader />
        <WorkHistoryTimeline />
      </div>
    </section>
  );
}

export default ExperienceSection;
