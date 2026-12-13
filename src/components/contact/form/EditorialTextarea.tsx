"use client";

import {
  TextareaHTMLAttributes,
  useEffect,
  useId,
  useRef,
  useState,
} from "react";
import { motion, useReducedMotion } from "framer-motion";
import { FieldError, UseFormRegisterReturn } from "react-hook-form";
import { LucideIcon } from "lucide-react";

import { cn } from "@/lib/utils";

interface EditorialTextareaProps
  extends Omit<TextareaHTMLAttributes<HTMLTextAreaElement>, "size"> {
  label: string;
  indexLabel?: string;
  icon: LucideIcon;
  registration: UseFormRegisterReturn;
  error?: FieldError;
  characterCount: number;
  remainingCharacters: number;
  progress: number;
  maxLength: number;
}

/**
 * Large auto-expanding editorial textarea with focus elevation,
 * animated terracotta accent rule, and minimal character gauge.
 */
export function EditorialTextarea({
  label,
  indexLabel,
  icon: Icon,
  registration,
  error,
  className,
  required,
  characterCount,
  remainingCharacters,
  progress,
  maxLength,
  onFocus,
  onBlur,
  ...props
}: EditorialTextareaProps) {
  const [isFocused, setIsFocused] = useState(false);
  const prefersReducedMotion = useReducedMotion();
  const textareaRef = useRef<HTMLTextAreaElement | null>(null);
  const textareaId = useId();
  const errorId = `${textareaId}-error`;

  useEffect(() => {
    const textarea = textareaRef.current;
    if (!textarea) return;

    textarea.style.height = "0px";
    textarea.style.height = `${Math.max(168, textarea.scrollHeight)}px`;
  }, [characterCount]);

  return (
    <div className="w-full">
      <div className="mb-2 flex items-center justify-between gap-2">
        <label
          htmlFor={textareaId}
          className={cn(
            "inline-flex items-center gap-2 text-xs font-semibold uppercase tracking-[0.14em] transition-colors duration-200",
            error
              ? "text-[#B44B3E] dark:text-[#D97757]"
              : isFocused
                ? "text-[#D97757]"
                : "text-[#68635C] dark:text-[#A39D94]"
          )}
        >
          {indexLabel && (
            <span className="font-mono text-[10px] text-[#827D75] dark:text-[#A39D94]">
              {indexLabel}
            </span>
          )}
          <span>{label}</span>
          {required && (
            <span aria-hidden="true" className="text-[#D97757]">
              *
            </span>
          )}
        </label>

        <span
          className={cn(
            "font-mono text-[11px] transition-colors duration-200",
            remainingCharacters < 80
              ? "text-[#D97757]"
              : "text-[#827D75] dark:text-[#A39D94]"
          )}
        >
          {characterCount} / {maxLength}
        </span>
      </div>

      <div className="relative">
        <Icon
          aria-hidden="true"
          className={cn(
            "pointer-events-none absolute left-4 top-4 h-4 w-4 transition-colors duration-200",
            error
              ? "text-[#B44B3E] dark:text-[#D97757]"
              : isFocused
                ? "text-[#D97757]"
                : "text-[#827D75] dark:text-[#A39D94]"
          )}
        />

        <textarea
          id={textareaId}
          {...registration}
          {...props}
          required={required}
          maxLength={maxLength}
          rows={5}
          aria-invalid={Boolean(error)}
          aria-required={required}
          aria-describedby={error ? errorId : undefined}
          ref={(element) => {
            registration.ref(element);
            textareaRef.current = element;
          }}
          onFocus={(e) => {
            setIsFocused(true);
            onFocus?.(e);
          }}
          onBlur={(e) => {
            setIsFocused(false);
            registration.onBlur(e);
            onBlur?.(e);
          }}
          className={cn(
            "min-h-[168px] w-full resize-none overflow-hidden rounded-xl border py-3.5 pl-11 pr-4 text-sm leading-relaxed transition-all duration-200",
            "text-[#262624] placeholder:text-[#827D75]/70",
            "dark:text-[#FAF9F6] dark:placeholder:text-[#A39D94]/60",
            "focus:outline-none disabled:cursor-not-allowed disabled:opacity-60",
            error
              ? "border-[#B44B3E] bg-[#B44B3E]/[0.03] focus:ring-2 focus:ring-[#B44B3E]/15 dark:border-[#D97757] dark:bg-[#D97757]/[0.06] dark:focus:ring-[#D97757]/20"
              : isFocused
                ? "border-[#D97757] bg-[#FFFFFF] shadow-[0_0_0_3px_rgba(217,119,87,0.1)] dark:border-[#D97757] dark:bg-[#33312E] dark:shadow-[0_0_0_3px_rgba(217,119,87,0.14)]"
                : "border-[#E5E0D8] bg-[#FAF9F6]/75 hover:border-[#827D75]/50 dark:border-[#FAF9F6]/12 dark:bg-[#262624]/85 dark:hover:border-[#FAF9F6]/24",
            className
          )}
        />

        {/* Animated bottom terracotta focus indicator */}
        <motion.span
          aria-hidden="true"
          initial={false}
          animate={{ scaleX: isFocused && !error ? 1 : 0 }}
          transition={
            prefersReducedMotion
              ? { duration: 0 }
              : { duration: 0.25, ease: [0.22, 1, 0.36, 1] }
          }
          className="pointer-events-none absolute right-3 bottom-0 left-3 h-[2px] origin-center rounded-full bg-[#D97757]"
        />
      </div>

      {/* Subtle hairline progress gauge */}
      <div className="mt-2.5 h-[2px] w-full overflow-hidden rounded-full bg-[#E5E0D8]/70 dark:bg-[#FAF9F6]/10">
        <div
          className={cn(
            "h-full rounded-full transition-all duration-300",
            progress >= 100
              ? "bg-[#B44B3E] dark:bg-[#D97757]"
              : "bg-[#D97757]"
          )}
          style={{ width: `${Math.min(progress, 100)}%` }}
        />
      </div>

      {error && (
        <p
          id={errorId}
          role="alert"
          className="mt-1.5 text-xs font-medium text-[#B44B3E] dark:text-[#D97757]"
        >
          {error.message}
        </p>
      )}
    </div>
  );
}
