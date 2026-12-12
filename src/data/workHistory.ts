export interface WorkExperienceItem {
  id: string;
  position: string;
  company: string;
  companyUrl: string;
  brand?: string;
  brandUrl?: string;
  duration: string;
  workMode?: string;
  employmentType?: string;
  workFocus?: string;
  description: string;
  responsibilities: string[];
  accent: "blue" | "violet";
  icon: "shopify" | "backend";
}

export const workHistory: WorkExperienceItem[] = [
  {
    id: "sira-fabrics-lyvn",
    position: "Shopify Developer Intern",
    company: "Sira Fabrics",
    companyUrl: "https://lyvn.in/",
    brand: "LYVN",
    brandUrl: "https://lyvn.in/",
    duration: "August 2026 – October 2026 (3 Months)",
    workMode: "Remote",
    employmentType: "Paid Internship",
    description:
      "Worked as a Shopify Developer Intern at Sira Fabrics, contributing to the development and management of its LYVN e-commerce website.",
    responsibilities: [
      "Shopify store development and customization.",
      "Website UI and user experience improvements.",
      "Managing website updates and modifications.",
      "Improving the overall e-commerce shopping experience.",
    ],
    accent: "blue",
    icon: "shopify",
  },
  {
    id: "iitiancraft-backend",
    position: "Backend Developer Intern",
    company: "IITianCraft",
    companyUrl: "https://iitiancraft.com/",
    duration: "July 27, 2026 – Present",
    workFocus: "Backend Development and Database Management",
    description:
      "Worked as a Backend Developer Intern at IITianCraft, contributing to backend operations and database management.",
    responsibilities: [
      "Backend development and server-side functionality.",
      "Handling database maintenance and management.",
      "Managing database operations and data organization.",
      "Supporting backend functionality and reliability.",
    ],
    accent: "violet",
    icon: "backend",
  },
];
