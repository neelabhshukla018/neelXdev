"use client";

import { useMemo } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import { DEFAULT_FORM_VALUES } from "../constants/contact";
import { useEmail } from "../email/useEmail";
import {
  contactSchema,
  ContactFormValues,
  MAX_MESSAGE_LENGTH,
} from "../utils/validation";

const FORM_FIELDS: Array<"name" | "email" | "subject" | "message"> = [
  "name",
  "email",
  "subject",
  "message",
];

export const useContactForm = () => {
  const email = useEmail();

  const form = useForm<ContactFormValues>({
    resolver: zodResolver(contactSchema),
    defaultValues: DEFAULT_FORM_VALUES,
    mode: "onTouched",
  });

  const {
    watch,
    reset,
    setError,
    formState: { errors, isSubmitting, isValid },
  } = form;

  const message = watch("message") ?? "";

  const characterCount = message.length;

  const remainingCharacters = useMemo(
    () => MAX_MESSAGE_LENGTH - characterCount,
    [characterCount]
  );

  const progress = useMemo(
    () => (characterCount / MAX_MESSAGE_LENGTH) * 100,
    [characterCount]
  );

  const submit = async (values: ContactFormValues): Promise<boolean> => {
    const result = await email.send(values);

    if (result.success) {
      reset(DEFAULT_FORM_VALUES);
      return true;
    }

    if (result.fieldErrors) {
      for (const field of FORM_FIELDS) {
        const fieldMessage = result.fieldErrors[field];
        if (fieldMessage) {
          setError(field, {
            type: "server",
            message: fieldMessage,
          });
        }
      }
    }

    return false;
  };

  return {
    form,
    errors,
    submit,
    reset,
    status: email.status,
    error: email.error,
    resetStatus: email.reset,
    isSubmitting,
    isValid,
    message,
    characterCount,
    remainingCharacters,
    progress,
  };
};
