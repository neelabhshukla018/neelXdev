"use client";

import { motion } from "framer-motion";
import { Mail } from "lucide-react";

import { CONTACT_CONTENT } from "../constants/contact";

interface ContactHeaderProps {
  className?: string;
}

export function ContactHeader({
  className,
}: ContactHeaderProps) {
  return (
    <div className={className}>
      <motion.div
        initial={{
          opacity: 0,
          y: 24,
        }}
        whileInView={{
          opacity: 1,
          y: 0,
        }}
        viewport={{
          once: true,
          amount: 0.3,
        }}
        transition={{
          duration: 0.5,
        }}
        className="mx-auto max-w-3xl text-center"
      >
        {/* Badge */}

        <motion.div
          initial={{
            opacity: 0,
            scale: 0.9,
          }}
          whileInView={{
            opacity: 1,
            scale: 1,
          }}
          viewport={{
            once: true,
          }}
          transition={{
            delay: 0.1,
            duration: 0.4,
          }}
          className="inline-flex items-center gap-2 rounded-full border border-[#E5E0D8] bg-[#F0EAE0] px-4 py-2 dark:border-[#FAF9F6]/12 dark:bg-[#33312E]"
        >
          <Mail className="h-4 w-4 text-[#D97757]" />

          <span className="text-sm font-medium text-[#D97757]">
            {CONTACT_CONTENT.badge}
          </span>
        </motion.div>

        {/* Heading */}

        <motion.h2
          initial={{
            opacity: 0,
            y: 24,
          }}
          whileInView={{
            opacity: 1,
            y: 0,
          }}
          viewport={{
            once: true,
          }}
          transition={{
            delay: 0.15,
            duration: 0.5,
          }}
          className="
            mt-6
            font-serif
            text-3xl
            font-semibold
            tracking-tight
            text-[#262624]
            dark:text-[#FAF9F6]

            sm:text-4xl

            lg:text-5xl

            xl:text-6xl
          "
        >
          {CONTACT_CONTENT.heading}
        </motion.h2>

        {/* Description */}

        <motion.p
          initial={{
            opacity: 0,
            y: 20,
          }}
          whileInView={{
            opacity: 1,
            y: 0,
          }}
          viewport={{
            once: true,
          }}
          transition={{
            delay: 0.25,
            duration: 0.5,
          }}
          className="
            mx-auto
            mt-6
            max-w-2xl
            text-sm
            leading-7
            text-[#68635C]
            dark:text-[#A39D94]

            sm:text-base

            lg:text-lg
          "
        >
          {CONTACT_CONTENT.description}
        </motion.p>
      </motion.div>
    </div>
  );
}
