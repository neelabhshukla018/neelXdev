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
    iconClassName: "text-[#181717] dark:text-[#FFFFFF]",
    hoverClassName:
      "hover:border-[#181717]/40 hover:bg-[#181717]/[0.06] dark:hover:border-[#FAF9F6]/40 dark:hover:bg-[#FAF9F6]/[0.08]",
  },
  {
    id: "linkedin",
    name: "LinkedIn",
    handle: "in/neelabh18shukla",
    url: "https://www.linkedin.com/in/neelabh18shukla/",
    icon: FaLinkedin,
    iconClassName: "text-[#0A66C2] dark:text-[#3897F0]",
    hoverClassName:
      "hover:border-[#0A66C2]/50 hover:bg-[#0A66C2]/[0.08] hover:text-[#0A66C2] dark:hover:border-[#3897F0]/55 dark:hover:bg-[#0A66C2]/[0.18] dark:hover:text-[#70B5F9]",
  },
  {
    id: "blogs",
    name: "Writing",
    handle: "despire-blogsmt",
    url: "https://despire-blogsmt.netlify.app/",
    icon: FaGlobe,
    iconClassName: "text-[#D97757] dark:text-[#E58A6C]",
    hoverClassName:
      "hover:border-[#D97757]/55 hover:bg-[#D97757]/[0.08] hover:text-[#D97757] dark:hover:border-[#D97757]/55 dark:hover:bg-[#D97757]/[0.15] dark:hover:text-[#E58A6C]",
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








