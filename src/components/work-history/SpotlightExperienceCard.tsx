"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import { motion, useInView } from "framer-motion";
import { animate } from "animejs";
import {
  ArrowUpRight,
  BadgeCheck,
  Calendar,
  CheckCircle2,
  Database,
  Globe,
  Layers,
  ShoppingBag,
} from "lucide-react";

import type { WorkExperienceItem } from "@/data/workHistory";
import { cn } from "@/lib/utils";

interface SpotlightExperienceCardProps {
  experience: WorkExperienceItem;
  index: number;
}

const accentStyles = {
  blue: {
    spotlight: "rgba(217, 119, 87, 0.08)",
    borderGlow: "rgba(217, 119, 87, 0.35)",
    iconWrap:
      "border-[#E5E0D8] bg-[#F0EAE0] text-[#D97757] dark:border-[#FAF9F6]/12 dark:bg-[#3D3A36] dark:text-[#D97757]",
    linkText:
      "text-[#262624] hover:text-[#D97757] dark:text-[#FAF9F6] dark:hover:text-[#D97757]",
    pillAccent:
      "border-[#D97757]/30 bg-[#D97757]/10 text-[#262624] dark:border-[#D97757]/35 dark:bg-[#D97757]/15 dark:text-[#FAF9F6]",
    bulletIcon: "text-[#D97757]",
    dotRing: "border-[#D97757]/40 bg-[#F0EAE0] dark:bg-[#33312E]",
    dotCore: "bg-[#D97757]",
    topLine: "from-[#D97757]/70 via-[#E5E0D8] to-transparent dark:via-[#FAF9F6]/15",
  },
  violet: {
    spotlight: "rgba(217, 119, 87, 0.08)",
    borderGlow: "rgba(217, 119, 87, 0.35)",
    iconWrap:
      "border-[#E5E0D8] bg-[#F0EAE0] text-[#262624] dark:border-[#FAF9F6]/12 dark:bg-[#3D3A36] dark:text-[#FAF9F6]",
    linkText:
      "text-[#262624] hover:text-[#D97757] dark:text-[#FAF9F6] dark:hover:text-[#D97757]",
    pillAccent:
      "border-[#D97757]/30 bg-[#D97757]/10 text-[#262624] dark:border-[#D97757]/35 dark:bg-[#D97757]/15 dark:text-[#FAF9F6]",
    bulletIcon: "text-[#D97757]",
    dotRing: "border-[#D97757]/40 bg-[#F0EAE0] dark:bg-[#33312E]",
    dotCore: "bg-[#D97757]",
    topLine: "from-[#D97757]/70 via-[#E5E0D8] to-transparent dark:via-[#FAF9F6]/15",
  },
} as const;

export function SpotlightExperienceCard({
  experience,
  index,
}: SpotlightExperienceCardProps) {
  const cardRef = useRef<HTMLDivElement>(null);
  const nodeHaloRef = useRef<HTMLSpanElement>(null);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const [isHovered, setIsHovered] = useState(false);

  const isInView = useInView(cardRef, { once: true, amount: 0.25 });
  const styles = accentStyles[experience.accent];
  const RoleIcon = experience.icon === "shopify" ? ShoppingBag : Database;

  useEffect(() => {
    if (!isInView || !nodeHaloRef.current) return;

    const prefersReducedMotion =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    if (prefersReducedMotion) return;

    const anim = animate(nodeHaloRef.current, {
      scale: [1, 1.45, 1],
      opacity: [0.55, 0.12, 0.55],
      duration: 2600,
      loop: true,
      ease: "inOutSine",
    });

    return () => {
      anim.revert();
    };
  }, [isInView]);

  const handleMouseMove = (event: React.MouseEvent<HTMLDivElement>) => {
    if (!cardRef.current) return;
    const rect = cardRef.current.getBoundingClientRect();
    setMousePos({
      x: event.clientX - rect.left,
      y: event.clientY - rect.top,
    });
  };

  return (
    <div className="relative pl-8 sm:pl-12">
      {/* Timeline Node */}
      <motion.div
        initial={{ scale: 0.5, opacity: 0 }}
        whileInView={{ scale: 1, opacity: 1 }}
        viewport={{ once: true, amount: 0.5 }}
        transition={{ duration: 0.4, delay: index * 0.1 }}
        aria-hidden="true"
        className={cn(
          "absolute left-0 top-7 flex h-7 w-7 -translate-x-1/2 items-center justify-center rounded-full border",
          styles.dotRing
        )}
      >
        <span
          ref={nodeHaloRef}
          className={cn(
            "absolute inset-0 rounded-full opacity-50",
            styles.dotRing
          )}
        />
        <span
          className={cn(
            "relative h-2.5 w-2.5 rounded-full shadow-xs",
            styles.dotCore
          )}
        />
      </motion.div>

      {/* Experience Card */}
      <motion.article
        ref={cardRef}
        onMouseMove={handleMouseMove}
        onMouseEnter={() => setIsHovered(true)}
        onMouseLeave={() => setIsHovered(false)}
        initial={{ opacity: 0, y: 32 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true, amount: 0.2 }}
        transition={{
          duration: 0.55,
          delay: index * 0.12,
          ease: "easeOut",
        }}
        className="
          group
          relative
          overflow-hidden
          rounded-3xl
          border
          border-[#E5E0D8]
          bg-[#FFFFFF]
          p-6
          shadow-[0_14px_40px_rgba(38,38,36,0.05)]
          transition-all
          duration-300
          hover:-translate-y-1
          hover:border-[#D97757]/45
          hover:shadow-[0_20px_54px_rgba(38,38,36,0.08)]
          dark:border-[#FAF9F6]/12
          dark:bg-[#33312E]
          dark:shadow-[0_20px_50px_rgba(0,0,0,0.35)]
          dark:hover:border-[#D97757]/50
          sm:p-8
        "
      >
        {/* Top Accent Beam */}
        <div
          className={cn(
            "pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r opacity-80",
            styles.topLine
          )}
        />

        {/* Cursor-Tracking Spotlight Overlay */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 transition-opacity duration-300"
          style={{
            opacity: isHovered ? 1 : 0,
            background: `radial-gradient(520px circle at ${mousePos.x}px ${mousePos.y}px, ${styles.spotlight}, transparent 60%)`,
          }}
        />

        {/* Subtle Cursor Border Glow */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 rounded-3xl transition-opacity duration-300"
          style={{
            opacity: isHovered ? 1 : 0,
            boxShadow: `inset 0 0 0 1px ${styles.borderGlow}`,
            maskImage: `radial-gradient(280px circle at ${mousePos.x}px ${mousePos.y}px, black, transparent 70%)`,
            WebkitMaskImage: `radial-gradient(280px circle at ${mousePos.x}px ${mousePos.y}px, black, transparent 70%)`,
          }}
        />

        <div className="relative z-10">
          {/* Card Header */}
          <div className="flex flex-col gap-4 sm:flex-row sm:items-start sm:justify-between">
            <div className="flex items-start gap-4">
              {/* Role Icon */}
              <div
                className={cn(
                  "flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl border transition-transform duration-300 group-hover:scale-105 group-hover:-rotate-3",
                  styles.iconWrap
                )}
              >
                <RoleIcon className="h-5 w-5" />
              </div>

              <div>
                <h3 className="font-serif text-xl font-semibold tracking-tight text-[#262624] dark:text-[#FAF9F6] sm:text-2xl">
                  {experience.position}
                </h3>

                {/* Company & Brand Links */}
                <div className="mt-1.5 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-sm sm:text-base">
                  <Link
                    href={experience.companyUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={cn(
                      "inline-flex items-center gap-1 font-semibold underline decoration-[#D97757]/60 underline-offset-4 transition-colors duration-200",
                      styles.linkText
                    )}
                  >
                    <span>{experience.company}</span>
                    <ArrowUpRight className="h-4 w-4 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
                  </Link>

                  {experience.brand && experience.brandUrl && (
                    <>
                      <span
                        aria-hidden="true"
                        className="text-[#827D75] dark:text-[#A39D94]"
                      >
                        •
                      </span>
                      <Link
                        href={experience.brandUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={cn(
                          "inline-flex items-center gap-1 rounded-full border px-2.5 py-0.5 text-xs font-semibold transition-all duration-200 hover:scale-[1.03]",
                          styles.pillAccent
                        )}
                      >
                        <span>Brand: {experience.brand}</span>
                        <ArrowUpRight className="h-3 w-3 text-[#D97757]" />
                      </Link>
                    </>
                  )}
                </div>
              </div>
            </div>

            {/* Duration Pill */}
            <div className="inline-flex w-fit items-center gap-2 rounded-full border border-[#E5E0D8] bg-[#F0EAE0] px-3.5 py-1.5 font-mono text-xs font-medium text-[#262624] dark:border-[#FAF9F6]/12 dark:bg-[#262624] dark:text-[#FAF9F6]">
              <Calendar className="h-3.5 w-3.5 text-[#D97757]" />
              <span>{experience.duration}</span>
            </div>
          </div>

          {/* Metadata Pills */}
          <div className="mt-4 flex flex-wrap items-center gap-2.5">
            {experience.workMode && (
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[#E5E0D8] bg-[#FAF9F6] px-3 py-1 text-xs font-medium text-[#262624] dark:border-[#FAF9F6]/12 dark:bg-[#262624] dark:text-[#FAF9F6]">
                <Globe className="h-3.5 w-3.5 text-[#D97757]" />
                <span>Work Mode: {experience.workMode}</span>
              </span>
            )}

            {experience.employmentType && (
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[#D97757]/30 bg-[#D97757]/10 px-3 py-1 text-xs font-medium text-[#262624] dark:border-[#D97757]/35 dark:bg-[#D97757]/15 dark:text-[#FAF9F6]">
                <BadgeCheck className="h-3.5 w-3.5 text-[#D97757]" />
                <span>{experience.employmentType}</span>
              </span>
            )}

            {experience.workFocus && (
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[#E5E0D8] bg-[#F0EAE0] px-3 py-1 text-xs font-medium text-[#262624] dark:border-[#FAF9F6]/12 dark:bg-[#3D3A36] dark:text-[#FAF9F6]">
                <Layers className="h-3.5 w-3.5 text-[#D97757]" />
                <span>{experience.workFocus}</span>
              </span>
            )}
          </div>

          {/* Description */}
          <p className="mt-5 text-sm leading-7 text-[#68635C] dark:text-[#A39D94] sm:text-base">
            {experience.description}
          </p>

          {/* Responsibilities */}
          <div className="mt-6 border-t border-[#E5E0D8] pt-5 dark:border-[#FAF9F6]/12">
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-[#827D75] dark:text-[#A39D94]">
              Key Responsibilities
            </p>

            <ul className="mt-3.5 grid gap-2.5 sm:grid-cols-2 sm:gap-x-6 sm:gap-y-3">
              {experience.responsibilities.map((item, itemIdx) => (
                <motion.li
                  key={item}
                  initial={{ opacity: 0, x: -10 }}
                  whileInView={{ opacity: 1, x: 0 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{
                    duration: 0.35,
                    delay: 0.12 + itemIdx * 0.06,
                    ease: "easeOut",
                  }}
                  className="flex items-start gap-2.5 text-sm leading-6 text-[#262624] dark:text-[#FAF9F6]"
                >
                  <CheckCircle2
                    className={cn(
                      "mt-1 h-4 w-4 shrink-0",
                      styles.bulletIcon
                    )}
                  />
                  <span>{item}</span>
                </motion.li>
              ))}
            </ul>
          </div>

          {/* Interactive Website Link Footer */}
          <div className="mt-6 flex items-center justify-end">
            <Link
              href={experience.brandUrl ?? experience.companyUrl}
              target="_blank"
              rel="noopener noreferrer"
              className={cn(
                "inline-flex items-center gap-1.5 rounded-xl border border-[#E5E0D8] bg-[#FAF9F6] px-3.5 py-2 text-xs font-semibold transition-all duration-200 hover:-translate-y-0.5 hover:border-[#D97757]/55 hover:bg-[#F0EAE0] dark:border-[#FAF9F6]/12 dark:bg-[#262624] dark:hover:border-[#D97757]/60 dark:hover:bg-[#3D3A36]",
                styles.linkText
              )}
            >
              <span>
                {experience.brand
                  ? `Visit ${experience.brand} (${experience.company})`
                  : `Visit ${experience.company}`}
              </span>
              <ArrowUpRight className="h-3.5 w-3.5 text-[#D97757]" />
            </Link>
          </div>
        </div>
      </motion.article>
    </div>
  );
}

export default SpotlightExperienceCard;
