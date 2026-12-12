"use client";

import { InputHTMLAttributes } from "react";
import { FieldError, UseFormRegisterReturn } from "react-hook-form";
import { LucideIcon } from "lucide-react";
import { cn } from "@/lib/utils";

interface InputFieldProps
  extends Omit<InputHTMLAttributes<HTMLInputElement>, "size"> {
  label: string;
  icon: LucideIcon;
  registration: UseFormRegisterReturn;
  error?: FieldError;
}

export function InputField({
  label,
  icon: Icon,
  registration,
  error,
  className,
  ...props
}: InputFieldProps) {
  return (
    <div className="w-full">
      <label className="mb-2 flex items-center gap-2 text-sm font-medium text-[#68635C] dark:text-[#A39D94]">
        <Icon className="h-4 w-4 text-[#D97757]" />
        {label}
      </label>

      <div className="relative">
        <Icon className="pointer-events-none absolute left-4 top-1/2 h-5 w-5 -translate-y-1/2 text-[#827D75] transition-colors duration-200 dark:text-[#A39D94]" />

        <input
          {...registration}
          {...props}
          aria-invalid={Boolean(error)}
          aria-required={props.required}
          className={cn(
            "h-12 w-full rounded-xl border",
            "border-[#E5E0D8] dark:border-[#FAF9F6]/12",
            "bg-[#FAF9F6] dark:bg-[#262624]",
            "text-[#262624] dark:text-[#FAF9F6]",
            "pl-12 pr-4",
            "text-sm",
            "transition-all duration-300",

            "placeholder:text-[#827D75]/75 dark:placeholder:text-[#A39D94]/65",

            "focus:border-[#D97757] dark:focus:border-[#D97757]",
            "focus:bg-[#FFFFFF] dark:focus:bg-[#2D2B28]",
            "focus:ring-2",
            "focus:ring-[#D97757]/20",
            "focus:outline-none",

            "disabled:cursor-not-allowed",
            "disabled:opacity-60",

            error &&
              "border-destructive focus:border-destructive focus:ring-destructive/20",

            className
          )}
        />
      </div>

      <div className="mt-1 min-h-[20px]">
        {error && (
          <p className="text-sm text-destructive">{error.message}</p>
        )}
      </div>
    </div>
  );
}
