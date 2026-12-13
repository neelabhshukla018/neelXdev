/* ==========================================================
   CONTACT FORM
========================================================== */

export interface ContactFormData {
  name: string;
  email: string;
  subject: string;
  message: string;
  website?: string;
}

/* ==========================================================
   EMAIL STATUS
========================================================== */

export type EmailStatus = "idle" | "sending" | "success" | "error";

/* ==========================================================
   CONTACT INFO
========================================================== */

export interface ContactInfoItem {
  id: string;
  label: string;
  value: string;
  href?: string;
  copyable?: boolean;
  meta?: string;
  icon: React.ElementType;
}

/* ==========================================================
   SOCIAL LINKS
========================================================== */

export interface SocialLink {
  id: string;
  name: string;
  handle: string;
  url: string;
  icon: React.ElementType;
  iconClassName?: string;
  hoverClassName?: string;
}

/* ==========================================================
   SEND RESULT
========================================================== */

export interface SendEmailResult {
  success: boolean;
  message: string;
  fieldErrors?: Partial<Record<keyof ContactFormData, string>>;
}
