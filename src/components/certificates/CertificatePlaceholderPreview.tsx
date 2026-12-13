"use client";

import type { CertificateItem } from "@/data/certificates";
import { Award } from "lucide-react";

interface CertificatePlaceholderPreviewProps {
  certificate: CertificateItem;
  index: number;
  variant?: "frame" | "modal";
}

/**
 * Museum-grade archival mount shown inside a frame when an entry is a
 * placeholder or its image asset has not been added yet.
 */
export function CertificatePlaceholderPreview({
  certificate,
  index,
  variant = "frame",
}: CertificatePlaceholderPreviewProps) {
  const frameNumber = String(index + 1).padStart(2, "0");
  const isModal = variant === "modal";

  return (
    <div
      className="
        relative
        flex
        h-full
        w-full
        flex-col
        items-center
        justify-center
        overflow-hidden
        bg-[#FAF7F0]
        px-6
        py-5
        text-center
        select-none
      "
    >
      {/* Subtle archival paper grain & recessed hairline border */}
      <div
        aria-hidden="true"
        className="
          pointer-events-none
          absolute
          inset-3
          border
          border-[#E5E0D8]
        "
      />

      {/* Corner exhibition registration marks */}
      <span
        aria-hidden="true"
        className="pointer-events-none absolute left-4 top-4 h-3 w-3 border-l border-t border-[#D97757]/55"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute right-4 top-4 h-3 w-3 border-r border-t border-[#D97757]/55"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute bottom-4 left-4 h-3 w-3 border-b border-l border-[#D97757]/55"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute bottom-4 right-4 h-3 w-3 border-b border-r border-[#D97757]/55"
      />

      <div
        className={`relative z-10 flex flex-col items-center ${
          isModal ? "max-w-md gap-3.5" : "max-w-[85%] gap-2"
        }`}
      >
        {/* Minimal emblem */}
        <div
          className={`
            flex
            items-center
            justify-center
            rounded-full
            border
            border-[#E5E0D8]
            bg-[#F0EAE0]/70
            text-[#D97757]
            ${isModal ? "h-12 w-12" : "h-9 w-9 sm:h-10 sm:w-10"}
          `}
        >
          <Award className={isModal ? "h-5 w-5" : "h-4 w-4"} />
        </div>

        <span className="font-mono text-[10px] uppercase tracking-[0.24em] text-[#827D75] sm:text-[11px]">
          Plate {frameNumber} · Reserved Placeholder
        </span>

        <h4
          className={`
            font-serif
            font-semibold
            leading-snug
            text-[#262624]
            ${isModal ? "text-xl sm:text-2xl" : "text-sm sm:text-base"}
          `}
        >
          {certificate.title}
        </h4>

        <p
          className={`
            text-[#827D75]
            ${isModal ? "text-sm" : "text-xs"}
          `}
        >
          {certificate.issuer}
          {certificate.issueDate ? ` · ${certificate.issueDate}` : ""}
        </p>

        <div className="mt-1 h-px w-14 bg-[#E5E0D8]" />

        <p
          className={`
            font-mono
            text-[#827D75]/90
            ${isModal ? "text-xs leading-relaxed" : "text-[10px] leading-relaxed sm:text-[11px]"}
          `}
        >
          Add landscape PNG, JPG, WebP, or PDF in{" "}
          <span className="text-[#D97757]">public/certificates/</span>
        </p>
      </div>
    </div>
  );
}
