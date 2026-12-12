"use client";

import { useRef } from "react";
import { motion, useScroll, useSpring } from "framer-motion";

import { workHistory } from "@/data/workHistory";
import { SpotlightExperienceCard } from "./SpotlightExperienceCard";

export function WorkHistoryTimeline() {
  const containerRef = useRef<HTMLDivElement>(null);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start 75%", "end 70%"],
  });

  const scaleY = useSpring(scrollYProgress, {
    stiffness: 220,
    damping: 30,
    restDelta: 0.001,
  });

  return (
    <div ref={containerRef} className="relative mx-auto max-w-4xl pl-3 sm:pl-4">
      {/* Static Vertical Track */}
      <div
        aria-hidden="true"
        className="
          absolute
          bottom-8
          left-3
          top-8
          w-[2px]
          -translate-x-1/2
          rounded-full
          bg-slate-200/90
          dark:bg-white/10
          sm:left-4
        "
      />

      {/* Scroll-Driven Tracing Beam */}
      <motion.div
        aria-hidden="true"
        style={{ scaleY }}
        className="
          absolute
          bottom-8
          left-3
          top-8
          w-[2px]
          -translate-x-1/2
          origin-top
          rounded-full
          bg-gradient-to-b
          from-blue-500
          via-indigo-500
          to-violet-500
          shadow-[0_0_12px_rgba(59,130,246,0.45)]
          sm:left-4
        "
      />

      {/* Timeline Items */}
      <div className="space-y-8 sm:space-y-10">
        {workHistory.map((experience, index) => (
          <SpotlightExperienceCard
            key={experience.id}
            experience={experience}
            index={index}
          />
        ))}
      </div>
    </div>
  );
}

export default WorkHistoryTimeline;
