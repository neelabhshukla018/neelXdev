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
  },
  {
    name: "LinkedIn",
    href: "https://www.linkedin.com/in/neelabh18shukla/",
    icon: FaLinkedinIn,
  },
  {
    name: "Email",
    href: "mailto:neelabhshukla79@email.com",
    icon: HiOutlineMail,
  },
  {
    name: "Resume",
    href: "/resume/Neelabh's_Resume.pdf",
    icon: FiDownload,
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
            className="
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
              hover:border-[#D97757]/55
              hover:bg-[#F0EAE0]
              dark:border-[#FAF9F6]/12
              dark:bg-[#33312E]
              dark:hover:border-[#D97757]/60
              dark:hover:bg-[#3D3A36]
            "
          >
            <Icon
              size={18}
              className="
                text-[#827D75]
                transition-colors
                duration-300
                group-hover:text-[#D97757]
                dark:text-[#A39D94]
                dark:group-hover:text-[#D97757]
              "
            />
          </Link>
        );
      })}
    </div>
  );
}
