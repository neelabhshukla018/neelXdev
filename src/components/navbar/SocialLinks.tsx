"use client";

import Link from "next/link";
import {
  FaGithub,
  FaLinkedinIn,
} from "react-icons/fa";
import { HiOutlineMail } from "react-icons/hi";
import { FiDownload } from "react-icons/fi";

const socialLinks = [
  {
    name: "GitHub",
    href: "https://github.com/neelabhshukla018",
    icon: FaGithub,
    hoverClassName:
      "hover:border-[#181717]/40 hover:bg-[#F0EAE0] dark:hover:border-[#FAF9F6]/40 dark:hover:bg-[#3D3A36]",
    iconClassName: "text-[#181717] dark:text-[#FFFFFF]",
  },
  {
    name: "LinkedIn",
    href: "https://www.linkedin.com/in/neelabh18shukla/",
    icon: FaLinkedinIn,
    hoverClassName:
      "hover:border-[#0A66C2]/55 hover:bg-[#F0EAE0] dark:hover:border-[#3897F0]/55 dark:hover:bg-[#3D3A36]",
    iconClassName: "text-[#0A66C2] dark:text-[#3897F0]",
  },
  {
    name: "Email",
    href: "mailto:neelabhshukla79@email.com",
    icon: HiOutlineMail,
    hoverClassName:
      "hover:border-[#D97757]/55 hover:bg-[#F0EAE0] dark:hover:border-[#D97757]/60 dark:hover:bg-[#3D3A36]",
    iconClassName:
      "text-[#827D75] group-hover:text-[#D97757] dark:text-[#A39D94] dark:group-hover:text-[#D97757]",
  },
  {
    name: "Resume",
    href: "/resume/Neelabh's_Resume.pdf",
    icon: FiDownload,
    hoverClassName:
      "hover:border-[#D97757]/55 hover:bg-[#F0EAE0] dark:hover:border-[#D97757]/60 dark:hover:bg-[#3D3A36]",
    iconClassName:
      "text-[#827D75] group-hover:text-[#D97757] dark:text-[#A39D94] dark:group-hover:text-[#D97757]",
  },
];

export default function SocialLinks() {
  return (
    <div className="flex items-center gap-3">
      {socialLinks.map((item) => {
        const Icon = item.icon;

        return (
          <Link
            key={item.name}
            href={item.href}
            target={item.name !== "Resume" ? "_blank" : "_self"}
            aria-label={item.name}
            className={`
              group
              flex
              h-11
              w-11
              items-center
              justify-center
              rounded-2xl
              border
              border-[#E5E0D8]
              bg-[#FFFFFF]
              transition-all
              duration-300
              hover:-translate-y-0.5
              dark:border-[#FAF9F6]/12
              dark:bg-[#33312E]
              ${item.hoverClassName}
            `}
          >
            <Icon
              size={18}
              className={`transition-colors duration-300 ${item.iconClassName}`}
            />
          </Link>
        );
      })}
    </div>
  );
}
