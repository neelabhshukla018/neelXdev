import { FileText, Mail, MapPin } from "lucide-react";
import { FaGithub, FaGlobe, FaLinkedin } from "react-icons/fa6";

import type {
  ContactFormData,
  ContactInfoItem,
  SocialLink,
} from "../types/contact";

/* ==========================================================
   DIRECT CONTACT DETAILS
========================================================== */

export const DIRECT_EMAIL = "neelabhshukla79@gmail.com";

export const CONTACT_DETAILS: ContactInfoItem[] = [
  {
    id: "email",
    label: "Direct Email",
    value: DIRECT_EMAIL,
    href: `mailto:${DIRECT_EMAIL}`,
    copyable: true,
    icon: Mail,
  },
  {
    id: "github",
    label: "GitHub",
    value: "github.com/neelabhshukla018",
    href: "https://github.com/neelabhshukla018",
    icon: FaGithub,
  },
  {
    id: "location",
    label: "Location",
    value: "Lucknow, India",
    meta: "IST (UTC+5:30)",
    icon: MapPin,
  },
];

/* ==========================================================
   MINIMAL SOCIAL LINKS
========================================================== */

export const SOCIAL_LINKS: SocialLink[] = [
  {
    id: "github",
    name: "GitHub",
    handle: "@neelabhshukla018",
    url: "https://github.com/neelabhshukla018",
    icon: FaGithub,
  },
  {
    id: "linkedin",
    name: "LinkedIn",
    handle: "in/neelabh18shukla",
    url: "https://www.linkedin.com/in/neelabh18shukla/",
    icon: FaLinkedin,
  },
  {
    id: "blogs",
    name: "Writing",
    handle: "despire-blogsmt",
    url: "https://despire-blogsmt.netlify.app/",
    icon: FaGlobe,
  },
];

/* ==========================================================
   RESUME
========================================================== */

export const RESUME = {
  title: "Curriculum Vitae",
  subtitle: "PDF Resume",
  url: "/resume/Neelabh's_Resume.pdf",
  icon: FileText,
};

/* ==========================================================
   DEFAULT FORM VALUES
========================================================== */

export const DEFAULT_FORM_VALUES: ContactFormData = {
  name: "",
  email: "",
  subject: "",
  message: "",
  website: "",
};

/* ==========================================================
   EDITORIAL SECTION COPY
========================================================== */

export const CONTACT_CONTENT = {
  eyebrow: "Contact & Collaboration",
  headingStart: "Let's Build Something",
  headingEmphasis: "Meaningful.",
  intro:
    "Whether you are shaping an ambitious product, looking for a dedicated full-stack engineer, or want to explore an idea together — my inbox is always open for thoughtful conversations.",
  formEyebrow: "Direct Dispatch",
  formTitle: "Start a Conversation",
  formSubtitle:
    "Share a bit of context around your timeline, goals, or role. Expect a personal reply within 24 hours.",
  submitText: "Send Message",
  sendingText: "Delivering Message...",
  successTitle: "Note Received",
  successDescription:
    "Your message has been delivered directly to my inbox. I'll review it and reply shortly.",
  errorMessage: "Unable to send your message. Please try again.",
};
