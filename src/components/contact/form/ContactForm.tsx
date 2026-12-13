"use client";

import { useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  AlertCircle,
  Mail,
  MessageSquare,
  Type,
  User,
} from "lucide-react";

import { CONTACT_CONTENT } from "../constants/contact";
import { useContactForm } from "../hooks/useContactForm";
import {
  MAX_EMAIL_LENGTH,
  MAX_MESSAGE_LENGTH,
  MAX_NAME_LENGTH,
  MAX_SUBJECT_LENGTH,
} from "../utils/validation";

import { EditorialInput } from "./EditorialInput";
import { EditorialSubmitButton } from "./EditorialSubmitButton";
import { EditorialTextarea } from "./EditorialTextarea";
import { FormSuccessView } from "./FormSuccessView";

interface ContactFormProps {
  className?: string;
  onSuccess?: () => void;
}

/**
 * Refined editorial contact form panel preserving the /api/contact Resend flow,
 * Zod validation, honeypot protection, and duplicate submission guards.
 */
export function ContactForm({ className, onSuccess }: ContactFormProps) {
  const prefersReducedMotion = useReducedMotion();
  const [submittedName, setSubmittedName] = useState<string | null>(null);

  const {
    form,
    submit,
    errors,
    status,
    error,
    resetStatus,
    isSubmitting,
    characterCount,
    remainingCharacters,
    progress,
  } = useContactForm();

  const { register, handleSubmit } = form;

  const handleFormSubmit = handleSubmit(async (values) => {
    const trimmedName = values.name.trim();
    const success = await submit(values);

    if (success) {
      setSubmittedName(trimmedName || null);
      onSuccess?.();
    }
  });

  const handleResetSuccess = () => {
    setSubmittedName(null);
    resetStatus();
  };

  return (
    <motion.div
      initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.55, delay: 0.1, ease: [0.22, 1, 0.36, 1] }}
      className={[
        "relative overflow-hidden rounded-2xl",
        "border border-[#E5E0D8] dark:border-[#FAF9F6]/12",
        "bg-[#FFFFFF] dark:bg-[#2C2A27]",
        "shadow-[0_24px_60px_-28px_rgba(38,38,36,0.12)] dark:shadow-[0_28px_70px_-24px_rgba(0,0,0,0.45)]",
        "p-6 sm:p-8 lg:p-10",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
    >
      {/* Subtle top terracotta accent bar */}
      <div
        aria-hidden="true"
        className="absolute top-0 left-6 h-[2px] w-16 bg-[#D97757] sm:left-8 lg:left-10"
      />

      <AnimatePresence mode="wait">
        {status === "success" ? (
          <FormSuccessView
            key="success"
            senderName={submittedName}
            onReset={handleResetSuccess}
          />
        ) : (
          <motion.div
            key="form"
            initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: -8 }}
            transition={{ duration: 0.25 }}
          >
            {/* Panel Header */}
            <div className="mb-7 border-b border-[#E5E0D8] pb-6 dark:border-[#FAF9F6]/12">
              <div className="flex items-center justify-between gap-4">
                <span className="font-mono text-[11px] font-medium uppercase tracking-[0.2em] text-[#D97757]">
                  {CONTACT_CONTENT.formEyebrow}
                </span>
                <span className="font-mono text-[11px] text-[#827D75] dark:text-[#A39D94]">
                  Reply-To Enabled
                </span>
              </div>

              <h3 className="mt-2.5 font-serif text-2xl font-semibold tracking-tight text-[#262624] sm:text-3xl dark:text-[#FAF9F6]">
                {CONTACT_CONTENT.formTitle}
              </h3>

              <p className="mt-2 text-sm leading-6 text-[#68635C] dark:text-[#A39D94]">
                {CONTACT_CONTENT.formSubtitle}
              </p>
            </div>

            {/* Form */}
            <form
              noValidate
              onSubmit={handleFormSubmit}
              onChange={() => {
                if (status === "error") {
                  resetStatus();
                }
              }}
              className="space-y-5"
            >
              {/* Honeypot field to trap automated bots */}
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -left-[9999px] h-0 w-0 overflow-hidden opacity-0"
              >
                <label htmlFor="contact-website">Website</label>
                <input
                  id="contact-website"
                  type="text"
                  tabIndex={-1}
                  autoComplete="off"
                  {...register("website")}
                />
              </div>

              {/* Name & Email row */}
              <div className="grid grid-cols-1 gap-5 xl:grid-cols-2">
                <EditorialInput
                  label="Full Name"
                  indexLabel="01"
                  icon={User}
                  placeholder="Aarav Mehta"
                  required
                  maxLength={MAX_NAME_LENGTH}
                  autoComplete="name"
                  disabled={isSubmitting || status === "sending"}
                  registration={register("name")}
                  error={errors.name}
                />

                <EditorialInput
                  label="Email Address"
                  indexLabel="02"
                  icon={Mail}
                  type="email"
                  placeholder="aarav@studio.dev"
                  required
                  maxLength={MAX_EMAIL_LENGTH}
                  autoComplete="email"
                  disabled={isSubmitting || status === "sending"}
                  registration={register("email")}
                  error={errors.email}
                />
              </div>

              <EditorialInput
                label="Subject"
                indexLabel="03"
                icon={Type}
                placeholder="Product engineering collaboration or role inquiry"
                required
                maxLength={MAX_SUBJECT_LENGTH}
                disabled={isSubmitting || status === "sending"}
                registration={register("subject")}
                error={errors.subject}
              />

              <EditorialTextarea
                label="Message"
                indexLabel="04"
                icon={MessageSquare}
                placeholder="Tell me about what you're building, your timeline, or how we could work together..."
                required
                disabled={isSubmitting || status === "sending"}
                registration={register("message")}
                error={errors.message}
                characterCount={characterCount}
                remainingCharacters={remainingCharacters}
                progress={progress}
                maxLength={MAX_MESSAGE_LENGTH}
              />

              {/* Error Feedback */}
              <AnimatePresence>
                {status === "error" && (
                  <motion.div
                    role="alert"
                    initial={
                      prefersReducedMotion
                        ? { opacity: 0 }
                        : { opacity: 0, y: -6 }
                    }
                    animate={{ opacity: 1, y: 0 }}
                    exit={
                      prefersReducedMotion
                        ? { opacity: 0 }
                        : { opacity: 0, y: -6 }
                    }
                    transition={{ duration: 0.2 }}
                    className="flex items-start gap-3 rounded-xl border border-[#B44B3E]/30 bg-[#B44B3E]/8 px-4 py-3 text-sm text-[#B44B3E] dark:border-[#D97757]/35 dark:bg-[#D97757]/12 dark:text-[#FAF9F6]"
                  >
                    <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#B44B3E] dark:text-[#D97757]" />
                    <span>{error || CONTACT_CONTENT.errorMessage}</span>
                  </motion.div>
                )}
              </AnimatePresence>

              <div className="pt-1">
                <EditorialSubmitButton
                  status={status}
                  disabled={isSubmitting || status === "sending"}
                />
              </div>
            </form>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  );
}
