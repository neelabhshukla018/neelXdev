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
    spotlight: "rgba(59, 130, 246, 0.14)",
    borderGlow: "rgba(59, 130, 246, 0.35)",
    iconWrap:
      "border-blue-500/25 bg-blue-500/10 text-blue-600 dark:border-blue-400/25 dark:bg-blue-500/15 dark:text-blue-400",
    linkText:
      "text-blue-600 hover:text-indigo-600 dark:text-blue-400 dark:hover:text-cyan-300",
    pillAccent:
      "border-blue-600/20 bg-blue-500/10 text-blue-700 dark:border-blue-400/25 dark:bg-blue-500/10 dark:text-blue-300",
    bulletIcon: "text-blue-600 dark:text-blue-400",
    dotRing: "border-blue-500/40 bg-blue-500/15",
    dotCore: "bg-blue-600 dark:bg-blue-400",
    topLine: "from-blue-500/70 via-cyan-400/50 to-transparent",
  },
  violet: {
    spotlight: "rgba(139, 92, 246, 0.14)",
    borderGlow: "rgba(139, 92, 246, 0.35)",
    iconWrap:
      "border-violet-500/25 bg-violet-500/10 text-violet-600 dark:border-violet-400/25 dark:bg-violet-500/15 dark:text-violet-400",
    linkText:
      "text-violet-600 hover:text-indigo-600 dark:text-violet-400 dark:hover:text-indigo-300",
    pillAccent:
      "border-violet-600/20 bg-violet-500/10 text-violet-700 dark:border-violet-400/25 dark:bg-violet-500/10 dark:text-violet-300",
    bulletIcon: "text-violet-600 dark:text-violet-400",
    dotRing: "border-violet-500/40 bg-violet-500/15",
    dotCore: "bg-violet-600 dark:bg-violet-400",
    topLine: "from-violet-500/70 via-indigo-400/50 to-transparent",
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
          "absolute left-0 top-7 flex h-7 w-7 -translate-x-1/2 items-center justify-center rounded-full border backdrop-blur-md",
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
            "relative h-2.5 w-2.5 rounded-full shadow-sm",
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
          border-slate-200/90
          bg-white/85
          p-6
          shadow-[0_20px_60px_rgba(15,23,42,0.08)]
          backdrop-blur-xl
          transition-all
          duration-300
          hover:-translate-y-1
          hover:border-slate-300/90
          hover:shadow-[0_25px_70px_rgba(15,23,42,0.12)]
          dark:border-white/10
          dark:bg-[#0D1117]/80
          dark:shadow-[0_25px_70px_rgba(0,0,0,0.45)]
          dark:hover:border-white/20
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
                <h3 className="text-xl font-bold tracking-tight text-slate-900 dark:text-white sm:text-2xl">
                  {experience.position}
                </h3>

                {/* Company & Brand Links */}
                <div className="mt-1.5 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-sm sm:text-base">
                  <Link
                    href={experience.companyUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className={cn(
                      "inline-flex items-center gap-1 font-semibold transition-colors duration-200 hover:underline",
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
                        className="text-slate-400 dark:text-zinc-600"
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
                        <ArrowUpRight className="h-3 w-3" />
                      </Link>
                    </>
                  )}
                </div>
              </div>
            </div>

            {/* Duration Pill */}
            <div className="inline-flex w-fit items-center gap-2 rounded-full border border-slate-200/90 bg-slate-100/80 px-3.5 py-1.5 font-mono text-xs font-medium text-slate-700 dark:border-white/10 dark:bg-white/5 dark:text-zinc-300">
              <Calendar className="h-3.5 w-3.5 text-slate-500 dark:text-zinc-400" />
              <span>{experience.duration}</span>
            </div>
          </div>

          {/* Metadata Pills */}
          <div className="mt-4 flex flex-wrap items-center gap-2.5">
            {experience.workMode && (
              <span className="inline-flex items-center gap-1.5 rounded-full border border-slate-200/90 bg-slate-50/90 px-3 py-1 text-xs font-medium text-slate-700 dark:border-white/10 dark:bg-white/[0.04] dark:text-zinc-300">
                <Globe className="h-3.5 w-3.5 text-emerald-600 dark:text-emerald-400" />
                <span>Work Mode: {experience.workMode}</span>
              </span>
            )}

            {experience.employmentType && (
              <span className="inline-flex items-center gap-1.5 rounded-full border border-emerald-600/20 bg-emerald-500/10 px-3 py-1 text-xs font-medium text-emerald-700 dark:border-emerald-500/20 dark:text-emerald-400">
                <BadgeCheck className="h-3.5 w-3.5" />
                <span>{experience.employmentType}</span>
              </span>
            )}

            {experience.workFocus && (
              <span className="inline-flex items-center gap-1.5 rounded-full border border-violet-600/20 bg-violet-500/10 px-3 py-1 text-xs font-medium text-violet-700 dark:border-violet-400/25 dark:text-violet-300">
                <Layers className="h-3.5 w-3.5" />
                <span>{experience.workFocus}</span>
              </span>
            )}
          </div>

          {/* Description */}
          <p className="mt-5 text-sm leading-7 text-slate-600 dark:text-zinc-300 sm:text-base">
            {experience.description}
          </p>

          {/* Responsibilities */}
          <div className="mt-6 border-t border-slate-200/80 pt-5 dark:border-white/10">
            <p className="font-mono text-xs font-semibold uppercase tracking-[0.2em] text-slate-500 dark:text-zinc-400">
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
                  className="flex items-start gap-2.5 text-sm leading-6 text-slate-700 dark:text-zinc-300"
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
                "inline-flex items-center gap-1.5 rounded-xl border border-slate-200/90 bg-slate-50/80 px-3.5 py-2 text-xs font-semibold transition-all duration-200 hover:-translate-y-0.5 hover:shadow-sm dark:border-white/10 dark:bg-white/[0.04]",
                styles.linkText
              )}
            >
              <span>
                {experience.brand
                  ? `Visit ${experience.brand} (${experience.company})`
                  : `Visit ${experience.company}`}
              </span>
              <ArrowUpRight className="h-3.5 w-3.5" />
            </Link>
          </div>
        </div>
      </motion.article>
    </div>
  );
}

export default SpotlightExperienceCard;
