"use client";

import { useCallback, useRef, useState } from "react";

import { CONTACT_CONTENT } from "../constants/contact";
import type {
  ContactFormData,
  EmailStatus,
  SendEmailResult,
} from "../types/contact";
import { sendEmail } from "./contactApi";

interface UseEmailReturn {
  status: EmailStatus;
  error: string | null;
  send: (data: ContactFormData) => Promise<SendEmailResult>;
  reset: () => void;
}

export const useEmail = (): UseEmailReturn => {
  const [status, setStatus] = useState<EmailStatus>("idle");
  const [error, setError] = useState<string | null>(null);
  const inFlightRef = useRef(false);

  const reset = useCallback(() => {
    setStatus("idle");
    setError(null);
  }, []);

  const send = useCallback(
    async (data: ContactFormData): Promise<SendEmailResult> => {
      if (inFlightRef.current) {
        return {
          success: false,
          message: "Your message is already being sent.",
        };
      }

      inFlightRef.current = true;

      try {
        setStatus("sending");
        setError(null);

        const response = await sendEmail(data);

        if (response.success) {
          setStatus("success");
          return response;
        }

        setStatus("error");
        setError(response.message);

        return response;
      } catch {
        const message = CONTACT_CONTENT.errorMessage;
        setStatus("error");
        setError(message);

        return {
          success: false,
          message,
        };
      } finally {
        inFlightRef.current = false;
      }
    },
    []
  );

  return {
    status,
    error,
    send,
    reset,
  };
};
