"use client";

import Image from "next/image";
import { motion } from "framer-motion";

import { AVAILABILITY } from "../constants/contact";
import { AvailabilityBadge } from "./AvailabilityBadge";
import { ContactInfo } from "./ContactInfo";
import { ResumeButton } from "./ResumeButton";

interface DeveloperCardProps {
  className?: string;
}

export function DeveloperCard({
  className,
}: DeveloperCardProps) {
  return (
    <motion.aside
      initial={{
        opacity: 0,
        x: 20,
      }}
      whileInView={{
        opacity: 1,
        x: 0,
      }}
      viewport={{
        once: true,
      }}
      transition={{
        duration: 0.5,
      }}
      className={[
        "rounded-3xl",
        "border border-[#E5E0D8] dark:border-[#FAF9F6]/12",
        "bg-[#FFFFFF] dark:bg-[#33312E]",
        "p-5 sm:p-6 lg:p-7",
        "shadow-[0_18px_48px_rgba(38,38,36,0.06)] dark:shadow-[0_24px_60px_rgba(0,0,0,0.4)]",
        "space-y-8",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
    >
      {/* Profile */}

      <div className="flex flex-col items-center text-center">
        <div className="relative">
          {/* Subtle Warm Backdrop */}

          <div className="absolute inset-0 rounded-full bg-[#D97757]/12 blur-3xl" />

          {/* Avatar */}

          <div className="relative h-32 w-32 overflow-hidden rounded-full border-4 border-[#F0EAE0] dark:border-[#FAF9F6]/15 sm:h-36 sm:w-36">
            <Image
              src="/images/profile/profile.jpeg"
              alt="Neelabh Shukla"
              fill
              priority
              className="object-cover"
            />
          </div>
        </div>

        <h2 className="mt-6 font-serif text-2xl font-semibold text-[#262624] dark:text-[#FAF9F6]">
          Neelabh Shukla
        </h2>

        <p className="mt-2 text-sm text-[#68635C] dark:text-[#A39D94]">
          Full Stack Developer
        </p>

        <p className="mt-1 text-sm text-[#827D75] dark:text-[#A39D94]">
          React • Next.js • Node.js • TypeScript
        </p>
      </div>

      {/* Availability */}

      <AvailabilityBadge
        status={AVAILABILITY.status}
        label={AVAILABILITY.label}
        description={AVAILABILITY.description}
      />

      {/* Contact Info */}

      <ContactInfo />

      {/* Resume */}

      <ResumeButton />
    </motion.aside>
  );
}
