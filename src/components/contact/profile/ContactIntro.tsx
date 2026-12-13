"use client";

import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowUpRight, Check, Copy } from "lucide-react";

import {
  CONTACT_CONTENT,
  CONTACT_DETAILS,
  RESUME,
  SOCIAL_LINKS,
} from "../constants/contact";

const ITEM_TRANSITION = {
  duration: 0.55,
  ease: [0.22, 1, 0.36, 1] as const,
};

/**
 * Left editorial column: expressive serif heading, availability indicator,
 * direct contact conduits (email, GitHub, location), and minimal social links.
 */
export function ContactIntro() {
  const prefersReducedMotion = useReducedMotion();
  const [copiedId, setCopiedId] = useState<string | null>(null);

  const handleCopy = async (id: string, value: string) => {
    try {
      await navigator.clipboard.writeText(value);
      setCopiedId(id);
      setTimeout(() => setCopiedId((prev) => (prev === id ? null : prev)), 2200);
    } catch {
      // Clipboard API may be unavailable in restricted contexts
    }
  };

  const revealProps = (delay: number) =>
    prefersReducedMotion
      ? {
          initial: { opacity: 0 },
          whileInView: { opacity: 1 },
          viewport: { once: true, amount: 0.15 },
          transition: { duration: 0.25 },
        }
      : {
          initial: { opacity: 0, y: 18 },
          whileInView: { opacity: 1, y: 0 },
          viewport: { once: true, amount: 0.15 },
          transition: { ...ITEM_TRANSITION, delay },
        };

  const ResumeIcon = RESUME.icon;

  return (
    <div className="relative flex flex-col justify-between">
      <div>
        {/* Eyebrow + Subtle Geometric Motif */}
        <motion.div
          {...revealProps(0)}
          className="flex items-center justify-between gap-4"
        >
          <div className="inline-flex items-center gap-3">
            <span
              aria-hidden="true"
              className="h-px w-8 bg-[#D97757]"
            />
            <span className="font-mono text-xs font-medium uppercase tracking-[0.2em] text-[#D97757]">
              {CONTACT_CONTENT.eyebrow}
            </span>
          </div>

          {/* Minimal decorative compass mark */}
          <motion.svg
            aria-hidden="true"
            viewBox="0 0 36 36"
            className="h-8 w-8 shrink-0 text-[#827D75]/45 dark:text-[#A39D94]/40"
            animate={
              prefersReducedMotion
                ? undefined
                : { rotate: [0, 360] }
            }
            transition={
              prefersReducedMotion
                ? undefined
                : { duration: 48, repeat: Infinity, ease: "linear" }
            }
          >
            <circle
              cx="18"
              cy="18"
              r="15"
              fill="none"
              stroke="currentColor"
              strokeWidth="0.75"
              strokeDasharray="2 3"
            />
            <path
              d="M18 5v4M18 27v4M5 18h4M27 18h4"
              stroke="currentColor"
              strokeWidth="0.85"
              strokeLinecap="round"
            />
            <circle cx="18" cy="18" r="2" fill="#D97757" />
          </motion.svg>
        </motion.div>

        {/* Expressive Editorial Heading */}
        <motion.h2
          id="contact-heading"
          {...revealProps(0.06)}
          className="
            mt-6 font-serif text-4xl font-semibold leading-[1.06] tracking-[-0.025em]
            text-[#262624] dark:text-[#FAF9F6]
            sm:text-5xl lg:text-[3.35rem] xl:text-[3.75rem]
          "
        >
          {CONTACT_CONTENT.headingStart}{" "}
          <span className="block italic font-normal text-[#D97757]">
            {CONTACT_CONTENT.headingEmphasis}
          </span>
        </motion.h2>

        {/* Short Engaging Introduction */}
        <motion.p
          {...revealProps(0.12)}
          className="mt-6 max-w-lg text-[15px] leading-[1.75] text-[#68635C] sm:text-base dark:text-[#A39D94]"
        >
          {CONTACT_CONTENT.intro}
        </motion.p>

        {/* Fine Editorial Hairline Divider */}
        <motion.div
          {...revealProps(0.18)}
          aria-hidden="true"
          className="my-8 h-px w-full bg-[#E5E0D8] dark:bg-[#FAF9F6]/12"
        />

        {/* Direct Contact Conduits */}
        <motion.div {...revealProps(0.26)} className="space-y-1">
          {CONTACT_DETAILS.map((item) => {
            const Icon = item.icon;
            const isCopied = copiedId === item.id;

            return (
              <div
                key={item.id}
                className="
                  group relative flex items-center justify-between gap-3
                  border-b border-[#E5E0D8]/75 py-3.5
                  transition-colors duration-200
                  hover:border-[#D97757]/45
                  dark:border-[#FAF9F6]/10 dark:hover:border-[#D97757]/45
                "
              >
                <div className="flex min-w-0 items-center gap-3.5">
                  <span
                    className="
                      flex h-9 w-9 shrink-0 items-center justify-center rounded-full
                      border border-[#E5E0D8] bg-[#FAF9F6] text-[#827D75]
                      transition-colors duration-200
                      group-hover:border-[#D97757]/40 group-hover:text-[#D97757]
                      dark:border-[#FAF9F6]/12 dark:bg-[#2D2B28] dark:text-[#A39D94]
                      dark:group-hover:border-[#D97757]/45 dark:group-hover:text-[#D97757]
                    "
                  >
                    <Icon className="h-4 w-4" />
                  </span>

                  <div className="min-w-0">
                    <p className="font-mono text-[11px] uppercase tracking-[0.14em] text-[#827D75] dark:text-[#A39D94]">
                      {item.label}
                    </p>
                    {item.href ? (
                      <Link
                        href={item.href}
                        target={item.href.startsWith("http") ? "_blank" : undefined}
                        rel={
                          item.href.startsWith("http")
                            ? "noopener noreferrer"
                            : undefined
                        }
                        className="
                          mt-0.5 block truncate text-sm font-medium text-[#262624]
                          transition-colors duration-200 hover:text-[#D97757]
                          sm:text-[15px] dark:text-[#FAF9F6] dark:hover:text-[#D97757]
                        "
                      >
                        {item.value}
                      </Link>
                    ) : (
                      <p className="mt-0.5 truncate text-sm font-medium text-[#262624] sm:text-[15px] dark:text-[#FAF9F6]">
                        {item.value}
                      </p>
                    )}
                  </div>
                </div>

                {/* Right Action / Meta */}
                <div className="flex shrink-0 items-center gap-2">
                  {item.meta && (
                    <span className="hidden font-mono text-[11px] text-[#827D75] sm:inline dark:text-[#A39D94]">
                      {item.meta}
                    </span>
                  )}

                  {item.copyable && (
                    <button
                      type="button"
                      onClick={() => handleCopy(item.id, item.value)}
                      aria-label={isCopied ? "Email copied" : "Copy email address"}
                      className="
                        inline-flex h-9 items-center gap-1.5 rounded-full
                        border border-[#E5E0D8] bg-[#FAF9F6] px-3
                        text-xs font-medium text-[#68635C]
                        transition-all duration-200
                        hover:border-[#D97757]/50 hover:bg-[#F0EAE0] hover:text-[#262624]
                        focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D97757]/40
                        dark:border-[#FAF9F6]/12 dark:bg-[#2D2B28] dark:text-[#A39D94]
                        dark:hover:border-[#D97757]/50 dark:hover:bg-[#383531] dark:hover:text-[#FAF9F6]
                      "
                    >
                      <AnimatePresence mode="wait" initial={false}>
                        {isCopied ? (
                          <motion.span
                            key="copied"
                            initial={{ opacity: 0, scale: 0.85 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.85 }}
                            transition={{ duration: 0.15 }}
                            className="inline-flex items-center gap-1 text-[#D97757]"
                          >
                            <Check className="h-3.5 w-3.5" />
                            <span>Copied</span>
                          </motion.span>
                        ) : (
                          <motion.span
                            key="copy"
                            initial={{ opacity: 0, scale: 0.85 }}
                            animate={{ opacity: 1, scale: 1 }}
                            exit={{ opacity: 0, scale: 0.85 }}
                            transition={{ duration: 0.15 }}
                            className="inline-flex items-center gap-1"
                          >
                            <Copy className="h-3.5 w-3.5" />
                            <span>Copy</span>
                          </motion.span>
                        )}
                      </AnimatePresence>
                    </button>
                  )}

                  {item.href && item.href.startsWith("http") && (
                    <Link
                      href={item.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`Open ${item.label}`}
                      className="
                        inline-flex h-9 w-9 items-center justify-center rounded-full
                        text-[#827D75] transition-all duration-200
                        group-hover:translate-x-0.5 group-hover:-translate-y-0.5 group-hover:text-[#D97757]
                        dark:text-[#A39D94]
                      "
                    >
                      <ArrowUpRight className="h-4 w-4" />
                    </Link>
                  )}
                </div>
              </div>
            );
          })}
        </motion.div>
      </div>

      {/* Minimal Social Row & Resume Link */}
      <motion.div
        {...revealProps(0.32)}
        className="mt-8 flex flex-wrap items-center justify-between gap-4 pt-2"
      >
        <div className="flex flex-wrap items-center gap-2.5">
          {SOCIAL_LINKS.map((social) => {
            const Icon = social.icon;
            return (
              <motion.div
                key={social.id}
                whileHover={prefersReducedMotion ? undefined : { y: -2 }}
                whileTap={prefersReducedMotion ? undefined : { scale: 0.97 }}
                transition={{ duration: 0.18 }}
              >
                <Link
                  href={social.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  aria-label={social.name}
                  className="
                    inline-flex min-h-[40px] items-center gap-2 rounded-full
                    border border-[#E5E0D8] bg-[#FFFFFF]/80 px-3.5 py-2
                    text-xs font-medium text-[#262624]
                    transition-colors duration-200
                    hover:border-[#D97757]/55 hover:bg-[#F0EAE0] hover:text-[#D97757]
                    focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D97757]/40
                    dark:border-[#FAF9F6]/12 dark:bg-[#33312E]/80 dark:text-[#FAF9F6]
                    dark:hover:border-[#D97757]/55 dark:hover:bg-[#3D3A36] dark:hover:text-[#D97757]
                  "
                >
                  <Icon className="h-3.5 w-3.5" />
                  <span>{social.name}</span>
                </Link>
              </motion.div>
            );
          })}
        </div>

        <Link
          href={RESUME.url}
          target="_blank"
          rel="noopener noreferrer"
          download
          className="
            group inline-flex min-h-[40px] items-center gap-2
            text-xs font-medium tracking-wide text-[#68635C]
            transition-colors duration-200 hover:text-[#D97757]
            focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#D97757]/40 rounded-md px-1
            dark:text-[#A39D94] dark:hover:text-[#D97757]
          "
        >
          <ResumeIcon className="h-3.5 w-3.5 text-[#D97757]" />
          <span className="underline decoration-[#E5E0D8] underline-offset-4 transition-colors group-hover:decoration-[#D97757] dark:decoration-[#FAF9F6]/20">
            {RESUME.subtitle}
          </span>
          <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-200 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </Link>
      </motion.div>
    </div>
  );
}
