"use client";

import {
  TextareaHTMLAttributes,
  useEffect,
  useRef,
} from "react";

import {
  FieldError,
  UseFormRegisterReturn,
} from "react-hook-form";

import { LucideIcon } from "lucide-react";

import { cn } from "@/lib/utils";

interface TextAreaFieldProps
  extends Omit<TextareaHTMLAttributes<HTMLTextAreaElement>, "size"> {
  label: string;
  icon: LucideIcon;
  registration: UseFormRegisterReturn;
  error?: FieldError;

  characterCount: number;
  remainingCharacters: number;
  progress: number;
  maxLength: number;
}

export function TextAreaField({
  label,
  icon: Icon,
  registration,
  error,
  className,

  characterCount,
  remainingCharacters,
  progress,
  maxLength,

  ...props
}: TextAreaFieldProps) {
  const textareaRef = useRef<HTMLTextAreaElement | null>(null);

  useEffect(() => {
    const textarea = textareaRef.current;

    if (!textarea) return;

    textarea.style.height = "0px";
    textarea.style.height = `${textarea.scrollHeight}px`;
  }, [characterCount]);

  return (
    <div className="w-full">
      {/* Label */}

      <div className="mb-2 flex items-center gap-2">
        <Icon className="h-4 w-4 text-[#D97757]" />

        <label className="text-sm font-medium text-[#68635C] dark:text-[#A39D94]">
          {label}
        </label>
      </div>

      {/* Textarea */}

      <div className="relative">
        <textarea
          {...registration}
          {...props}
          aria-invalid={Boolean(error)}
          aria-required={props.required}
          ref={(element) => {
            registration.ref(element);
            textareaRef.current = element;
          }}
          maxLength={maxLength}
          rows={5}
          className={cn(
            "min-h-[160px]",
            "w-full",
            "resize-none",
            "overflow-hidden",

            "rounded-xl",
            "border",
            "border-[#E5E0D8] dark:border-[#FAF9F6]/12",

            "bg-[#FAF9F6] dark:bg-[#262624]",
            "text-[#262624] dark:text-[#FAF9F6]",

            "p-4",

            "text-sm",

            "transition-all",
            "duration-300",

            "placeholder:text-[#827D75]/75 dark:placeholder:text-[#A39D94]/65",

            "focus:border-[#D97757] dark:focus:border-[#D97757]",
            "focus:bg-[#FFFFFF] dark:focus:bg-[#2D2B28]",
            "focus:ring-2",
            "focus:ring-[#D97757]/20",
            "focus:outline-none",

            error &&
              "border-destructive focus:border-destructive focus:ring-destructive/20",

            className
          )}
        />
      </div>

      {/* Footer */}

      <div className="mt-3 space-y-2">
        {/* Progress */}

        <div className="h-1.5 overflow-hidden rounded-full bg-[#F0EAE0] dark:bg-[#262624]">
          <div
            className={cn(
              "h-full rounded-full transition-all duration-300",
              progress >= 100
                ? "bg-destructive"
                : "bg-[#D97757]"
            )}
            style={{
              width: `${Math.min(progress, 100)}%`,
            }}
          />
        </div>

        {/* Counter */}

        <div className="flex items-center justify-between">
          <div className="min-h-[20px]">
            {error && (
              <p className="text-sm text-destructive">
                {error.message}
              </p>
            )}
          </div>

          <span
            className={cn(
              "text-xs font-medium",

              remainingCharacters < 100
                ? "text-[#D97757]"
                : "text-[#827D75] dark:text-[#A39D94]"
            )}
          >
            {characterCount}/{maxLength}
          </span>
        </div>
      </div>
    </div>
  );
}
