"use client";

import { motion } from "framer-motion";
import { Bot } from "lucide-react";
import {
  SiCloudinary,
  SiExpress,
  SiFirebase,
  SiJavascript,
  SiMaplibre,
  SiMongodb,
  SiNextdotjs,
  SiNodedotjs,
  SiPostgresql,
  SiPrisma,
  SiReact,
  SiSocketdotio,
  SiTailwindcss,
  SiTypescript,
  SiVite,
} from "react-icons/si";

import { TechStackItem } from "../types/project";

interface TechBadgeProps {
  tech: TechStackItem;
}

const techMap = {
  React: { icon: SiReact },
  "Next.js": { icon: SiNextdotjs },
  TypeScript: { icon: SiTypescript },
  JavaScript: { icon: SiJavascript },
  "Tailwind CSS": { icon: SiTailwindcss },
  "Node.js": { icon: SiNodedotjs },
  "Express.js": { icon: SiExpress },
  Prisma: { icon: SiPrisma },
  PostgreSQL: { icon: SiPostgresql },
  MongoDB: { icon: SiMongodb },
  Firebase: { icon: SiFirebase },
  Vite: { icon: SiVite },
  Cloudinary: { icon: SiCloudinary },
  "Socket.IO": { icon: SiSocketdotio },
  MapLibre: { icon: SiMaplibre },
  Clerk: { icon: Bot },
  "Groq AI": { icon: Bot },
} as const;

export function TechBadge({ tech }: TechBadgeProps) {
  const item =
    techMap[tech.name as keyof typeof techMap] ?? {
      icon: Bot,
    };

  const Icon = item.icon;

  return (
    <motion.div
      whileHover={{
        y: -3,
        scale: 1.03,
      }}
      whileTap={{
        scale: 0.97,
      }}
      transition={{
        type: "spring",
        stiffness: 350,
        damping: 22,
      }}
      className="
        group
        relative
        flex
        items-center
        gap-3
        overflow-hidden
        rounded-xl
        border
        border-[#E5E0D8]
        bg-[#FAF9F6]
        px-4
        py-3
        transition-all
        duration-300
        hover:border-[#D97757]/55
        hover:bg-[#F0EAE0]
        dark:border-[#FAF9F6]/12
        dark:bg-[#262624]
        dark:hover:border-[#D97757]/55
        dark:hover:bg-[#3D3A36]
      "
    >
      {/* Subtle Warm Hover Tint */}
      <div className="absolute inset-0 bg-[#D97757]/[0.05] opacity-0 transition-opacity duration-300 group-hover:opacity-100" />

      {/* Monochromatic Icon */}
      <Icon
        size={20}
        className="
          relative
          z-10
          text-[#262624]
          transition-all
          duration-300
          group-hover:rotate-6
          group-hover:scale-110
          group-hover:text-[#D97757]
          dark:text-[#FAF9F6]
          dark:group-hover:text-[#D97757]
        "
      />

      {/* Name */}
      <span
        className="
          relative
          z-10
          whitespace-nowrap
          text-sm
          font-medium
          text-[#262624]
          transition-colors
          duration-300
          dark:text-[#FAF9F6]
        "
      >
        {tech.name}
      </span>
    </motion.div>
  );
}

export default TechBadge;
