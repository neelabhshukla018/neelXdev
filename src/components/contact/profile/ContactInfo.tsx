"use client";

import { useState } from "react";
import Link from "next/link";
import { AnimatePresence, motion } from "framer-motion";
import { Check, Copy, ExternalLink } from "lucide-react";

import { CONTACT_INFO } from "../constants/contact";
import { cn } from "@/lib/utils";

export function ContactInfo() {
  const [copied, setCopied] = useState<string | null>(null);

  const copyToClipboard = async (
    id: string,
    value: string
  ) => {
    try {
      await navigator.clipboard.writeText(value);

      setCopied(id);

      setTimeout(() => {
        setCopied(null);
      }, 2000);
    } catch (error) {
      console.error(error);
    }
  };

  return (
    <div className="space-y-4">
      {CONTACT_INFO.map((item) => {
        const Icon = item.icon;

        const content = (
          <motion.div
            whileHover={{ y: -2 }}
            transition={{ duration: 0.2 }}
            className="
              group
              flex
              items-center
              gap-4
              rounded-xl
              border
              border-[#E5E0D8]
              bg-[#FAF9F6]
              p-4
              transition-colors
              hover:border-[#D97757]/55
              hover:bg-[#F0EAE0]
              dark:border-[#FAF9F6]/12
              dark:bg-[#262624]
              dark:hover:border-[#D97757]/55
              dark:hover:bg-[#3D3A36]
            "
          >
            {/* Icon */}

            <div
              className="
                flex
                h-11
                w-11
                items-center
                justify-center
                rounded-lg
                bg-[#F0EAE0]
                text-[#D97757]
                dark:bg-[#33312E]
              "
            >
              <Icon className="h-5 w-5" />
            </div>

            {/* Text */}

            <div className="min-w-0 flex-1">
              <p className="text-xs uppercase tracking-wider text-[#827D75] dark:text-[#A39D94]">
                {item.label}
              </p>

              <p className="truncate font-medium text-[#262624] dark:text-[#FAF9F6]">
                {item.value}
              </p>
            </div>

            {/* Copy Button */}

            {item.copyable && (
              <button
                type="button"
                onClick={(e) => {
                  e.preventDefault();
                  copyToClipboard(item.id, item.value);
                }}
                className={cn(
                  "rounded-md p-2 transition-colors",
                  "hover:bg-[#D97757]/10"
                )}
              >
                <AnimatePresence mode="wait">
                  {copied === item.id ? (
                    <motion.div
                      key="check"
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      exit={{ scale: 0 }}
                    >
                      <Check className="h-4 w-4 text-[#D97757]" />
                    </motion.div>
                  ) : (
                    <motion.div
                      key="copy"
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      exit={{ scale: 0 }}
                    >
                      <Copy className="h-4 w-4 text-[#827D75] dark:text-[#A39D94]" />
                    </motion.div>
                  )}
                </AnimatePresence>
              </button>
            )}

            {/* External Link */}

            {item.href && (
              <ExternalLink className="h-4 w-4 text-[#827D75] transition group-hover:text-[#D97757] dark:text-[#A39D94]" />
            )}
          </motion.div>
        );

        if (item.href) {
          return (
            <Link
              key={item.id}
              href={item.href}
              target={
                item.href.startsWith("http")
                  ? "_blank"
                  : undefined
              }
            >
              {content}
            </Link>
          );
        }

        return (
          <div key={item.id}>
            {content}
          </div>
        );
      })}
    </div>
  );
}
