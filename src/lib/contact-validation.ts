import { z } from "zod";

/* ==========================================================
   CONTACT FORM CONSTRAINTS
========================================================== */

export const MIN_NAME_LENGTH = 2;
export const MAX_NAME_LENGTH = 50;

export const MAX_EMAIL_LENGTH = 254;

export const MIN_SUBJECT_LENGTH = 3;
export const MAX_SUBJECT_LENGTH = 100;

export const MIN_MESSAGE_LENGTH = 20;
export const MAX_MESSAGE_LENGTH = 1000;

export const MAX_CONTACT_PAYLOAD_BYTES = 16 * 1024; // 16 KB

const STRICT_EMAIL_REGEX = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const HEADER_INJECTION_REGEX = /[\r\n\0]/;

/* ==========================================================
   SANITIZATION HELPERS
========================================================== */

/**
 * Strips control characters and collapses whitespace for single-line fields
 * (such as name, email, and subject) to prevent header injection.
 */
export function sanitizeSingleLine(value: string): string {
  return value
    .replace(/[\u0000-\u001F\u007F]/g, " ")
    .replace(/\s+/g, " ")
    .trim();
}

/**
 * Normalizes line endings and strips unsafe control characters while
 * preserving intentional line breaks and tabs in the message body.
 */
export function sanitizeMessage(value: string): string {
  return value
    .replace(/\r\n?/g, "\n")
    .replace(/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/g, "")
    .trim();
}

/**
 * Escapes HTML special characters so untrusted user input cannot inject
 * markup or scripts into HTML email templates.
 */
export function escapeHtml(value: string): string {
  return value
    .replace(/&/g, "&amp;")
    .replace(/</g, "&lt;")
    .replace(/>/g, "&gt;")
    .replace(/"/g, "&quot;")
    .replace(/'/g, "&#39;");
}

/* ==========================================================
   SHARED VALIDATION SCHEMAS
========================================================== */

export const contactSchema = z.object({
  name: z
    .string({ error: "Full name is required." })
    .trim()
    .min(MIN_NAME_LENGTH, `Name must be at least ${MIN_NAME_LENGTH} characters.`)
    .max(MAX_NAME_LENGTH, `Name must be less than ${MAX_NAME_LENGTH} characters.`)
    .refine(
      (value) => !HEADER_INJECTION_REGEX.test(value),
      "Name contains invalid characters."
    ),

  email: z
    .string({ error: "Email address is required." })
    .trim()
    .min(1, "Email address is required.")
    .max(MAX_EMAIL_LENGTH, `Email must be less than ${MAX_EMAIL_LENGTH} characters.`)
    .email("Please enter a valid email address.")
    .refine(
      (value) => STRICT_EMAIL_REGEX.test(value),
      "Please enter a valid email address."
    )
    .refine(
      (value) => !HEADER_INJECTION_REGEX.test(value),
      "Email contains invalid characters."
    ),

  subject: z
    .string({ error: "Subject is required." })
    .trim()
    .min(MIN_SUBJECT_LENGTH, `Subject must be at least ${MIN_SUBJECT_LENGTH} characters.`)
    .max(MAX_SUBJECT_LENGTH, `Subject must be less than ${MAX_SUBJECT_LENGTH} characters.`)
    .refine(
      (value) => !HEADER_INJECTION_REGEX.test(value),
      "Subject contains invalid characters."
    ),

  message: z
    .string({ error: "Message is required." })
    .trim()
    .min(MIN_MESSAGE_LENGTH, `Message must contain at least ${MIN_MESSAGE_LENGTH} characters.`)
    .max(MAX_MESSAGE_LENGTH, `Message must be less than ${MAX_MESSAGE_LENGTH} characters.`),

  // Honeypot field: must remain empty for legitimate users
  website: z.string().max(200).optional(),
});

export type ContactFormValues = z.infer<typeof contactSchema>;

export const getRemainingCharacters = (value: string) =>
  MAX_MESSAGE_LENGTH - value.length;

export const isMessageValid = (value: string) =>
  value.trim().length >= MIN_MESSAGE_LENGTH;
