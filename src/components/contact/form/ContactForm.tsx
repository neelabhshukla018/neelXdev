"use client";

import { useEffect } from "react";
import { AnimatePresence, motion } from "framer-motion";
import { AlertCircle, Mail, MessageSquare, Type, User } from "lucide-react";

import { CONTACT_CONTENT } from "../constants/contact";
import { useContactForm } from "../hooks/useContactForm";
import {
  MAX_EMAIL_LENGTH,
  MAX_MESSAGE_LENGTH,
  MAX_NAME_LENGTH,
  MAX_SUBJECT_LENGTH,
} from "../utils/validation";

import { InputField } from "./InputField";
import { SendingState } from "./SendingState";
import { SubmitButton } from "./SubmitButton";
import { SuccessState } from "./SuccessState";
import { TextAreaField } from "./TextAreaField";

interface ContactFormProps {
  className?: string;

  /**
   * Called after the email is sent successfully.
   */
  onSuccess?: () => void;
}

export function ContactForm({
  className,
  onSuccess,
}: ContactFormProps) {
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
    const success = await submit(values);

    if (success) {
      onSuccess?.();
    }
  });

  // Automatically close success overlay after 3.5s
  useEffect(() => {
    if (status !== "success") return;

    const timer = setTimeout(() => {
      resetStatus();
    }, 3500);

    return () => clearTimeout(timer);
  }, [status, resetStatus]);

  return (
    <div
      className={[
        "relative overflow-hidden rounded-3xl",
        "border border-[#E5E0D8] dark:border-[#FAF9F6]/12",
        "bg-[#FFFFFF] dark:bg-[#33312E]",
        "shadow-[0_18px_48px_rgba(38,38,36,0.06)] dark:shadow-[0_24px_60px_rgba(0,0,0,0.4)]",
        "p-5 sm:p-6 lg:p-8",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
    >
      {/* Sending Overlay */}
      <SendingState visible={status === "sending"} />

      {/* Success Overlay */}
      <SuccessState visible={status === "success"} />

      {/* Header */}
      <div className="mb-8">
        <h2 className="font-serif text-2xl font-semibold text-[#262624] dark:text-[#FAF9F6] sm:text-3xl">
          Send Me a Message
        </h2>

        <p className="mt-2 text-sm leading-6 text-[#68635C] dark:text-[#A39D94]">
          Have an idea, project, internship, or freelance opportunity?
          Fill out the form below and I&apos;ll get back to you soon.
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
        className="space-y-6"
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

        <InputField
          label="Full Name"
          icon={User}
          placeholder="John Doe"
          required
          maxLength={MAX_NAME_LENGTH}
          autoComplete="name"
          registration={register("name")}
          error={errors.name}
        />

        <InputField
          label="Email Address"
          icon={Mail}
          type="email"
          placeholder="john@example.com"
          required
          maxLength={MAX_EMAIL_LENGTH}
          autoComplete="email"
          registration={register("email")}
          error={errors.email}
        />

        <InputField
          label="Subject"
          icon={Type}
          placeholder="Project Discussion"
          required
          maxLength={MAX_SUBJECT_LENGTH}
          registration={register("subject")}
          error={errors.subject}
        />

        <TextAreaField
          label="Message"
          icon={MessageSquare}
          placeholder="Tell me about your project..."
          required
          registration={register("message")}
          error={errors.message}
          characterCount={characterCount}
          remainingCharacters={remainingCharacters}
          progress={progress}
          maxLength={MAX_MESSAGE_LENGTH}
        />

        <AnimatePresence>
          {status === "error" && (
            <motion.div
              role="alert"
              initial={{ opacity: 0, y: -6 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -6 }}
              transition={{ duration: 0.2 }}
              className="flex items-start gap-3 rounded-xl border border-[#B44B3E]/30 bg-[#B44B3E]/8 px-4 py-3 text-sm text-[#B44B3E] dark:border-[#D97757]/35 dark:bg-[#D97757]/12 dark:text-[#FAF9F6]"
            >
              <AlertCircle className="mt-0.5 h-4 w-4 shrink-0 text-[#B44B3E] dark:text-[#D97757]" />
              <span>{error || CONTACT_CONTENT.errorMessage}</span>
            </motion.div>
          )}
        </AnimatePresence>

        <SubmitButton
          status={status}
          disabled={isSubmitting || status === "sending"}
        />
      </form>
    </div>
  );
}
