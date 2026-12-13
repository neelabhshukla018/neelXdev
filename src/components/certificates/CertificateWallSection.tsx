"use client";

import { useCallback, useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import { Frame } from "lucide-react";

import { certificates } from "@/data/certificates";
import { CertificateCard } from "./CertificateCard";
import { CertificateModal } from "./CertificateModal";

export function CertificateWallSection() {
  const prefersReducedMotion = useReducedMotion();
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const triggerElementRef = useRef<HTMLButtonElement | null>(null);

  const handleSelectCertificate = useCallback(
    (index: number, triggerEl: HTMLButtonElement | null) => {
      triggerElementRef.current = triggerEl;
      setSelectedIndex(index);
    },
    []
  );

  const handleCloseModal = useCallback(() => {
    setSelectedIndex(null);
  }, []);

  const totalDisplayed = certificates.length;
  const desktopColumns: 1 | 2 | 3 =
    totalDisplayed === 1 ? 1 : totalDisplayed === 2 ? 2 : 3;

  const gridClassName =
    desktopColumns === 1
      ? "mx-auto grid max-w-3xl grid-cols-1 gap-10"
      : desktopColumns === 2
        ? "grid grid-cols-1 gap-x-8 gap-y-12 md:grid-cols-2 md:gap-x-10 md:gap-y-14 lg:gap-x-12 xl:gap-x-16"
        : "grid grid-cols-1 gap-x-8 gap-y-12 md:grid-cols-2 md:gap-x-9 md:gap-y-14 lg:grid-cols-3 lg:gap-x-10 lg:gap-y-16 xl:gap-x-12";

  return (
    <section
      id="certificates"
      aria-labelledby="certificate-wall-heading"
      className="
        relative
        w-full
        scroll-mt-20
        overflow-hidden
        py-24
        sm:py-28
        lg:py-32
      "
    >
      {/* Subtle Overhead Exhibition Wall Lighting */}
      <div
        aria-hidden="true"
        className="
          pointer-events-none
          absolute
          inset-x-0
          top-0
          h-[520px]
          bg-gradient-to-b
          from-[#F0EAE0]/55
          via-[#FAF9F6]/20
          to-transparent
          dark:from-[#33312E]/45
          dark:via-[#262624]/15
          dark:to-transparent
        "
      />

      {/* Warm Ambient Spotlight Depth */}
      <div
        aria-hidden="true"
        className="
          pointer-events-none
          absolute
          left-1/2
          top-1/2
          h-[760px]
          w-[760px]
          -translate-x-1/2
          -translate-y-1/2
          rounded-full
          bg-[#F0EAE0]/70
          blur-[170px]
          dark:bg-[#33312E]/40
        "
      />

      <div className="relative z-10 mx-auto w-full max-w-[1520px] px-5 sm:px-8 lg:px-10 xl:px-12">
        {/* Gallery Heading */}
        <motion.div
          initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 24 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.3 }}
          transition={{ duration: 0.55, ease: "easeOut" }}
          className="mx-auto mb-14 max-w-3xl text-center sm:mb-16 lg:mb-20"
        >
          <div className="inline-flex items-center gap-2 rounded-full border border-[#E5E0D8] bg-[#F0EAE0] px-4 py-1.5 text-xs font-semibold uppercase tracking-[0.22em] text-[#D97757] dark:border-[#FAF9F6]/12 dark:bg-[#33312E] dark:text-[#D97757]">
            <Frame className="h-3.5 w-3.5" />
            <span>Exhibition Gallery</span>
          </div>

          <h2
            id="certificate-wall-heading"
            className="mt-6 font-serif text-4xl font-semibold tracking-tight text-[#262624] sm:text-5xl lg:text-6xl dark:text-[#FAF9F6]"
          >
            Certificate <span className="italic text-[#D97757]">Wall</span>
          </h2>

          <p className="mx-auto mt-5 max-w-2xl text-base leading-8 text-[#827D75] sm:text-lg dark:text-[#A39D94]">
            A collection of milestones, skills and achievements earned throughout
            my journey.
          </p>

          {/* Subtle Dynamic Certificate Count */}
     
        </motion.div>

        {/* Physical Gallery Wall Grid: 1 col mobile, 2 cols tablet, 3 cols desktop */}
        <div
          className="
            relative
            rounded-3xl
            border
            border-[#E5E0D8]/80
            bg-[#F0EAE0]/35
            p-5
            shadow-[inset_0_1px_0_rgba(255,255,255,0.65)]
            sm:p-8
            lg:p-11
            xl:p-14
            dark:border-[#FAF9F6]/10
            dark:bg-[#1E1D1B]/55
            dark:shadow-[inset_0_1px_0_rgba(250,249,246,0.06)]
          "
        >
          {/* Subtle Architectural Picture Rail Accent */}
          <div
            aria-hidden="true"
            className="
              pointer-events-none
              mx-auto
              mb-8
              h-px
              w-full
              bg-gradient-to-r
              from-transparent
              via-[#E5E0D8]
              to-transparent
              sm:mb-10
              lg:mb-12
              dark:via-[#FAF9F6]/14
            "
          />

          <div className={gridClassName}>
            {certificates.map((certificate, index) => (
              <CertificateCard
                key={certificate.id}
                certificate={certificate}
                index={index}
                desktopColumns={desktopColumns}
                onSelect={handleSelectCertificate}
              />
            ))}
          </div>
        </div>
      </div>

      {/* Cinematic Landscape Preview Modal */}
      <CertificateModal
        certificates={certificates}
        activeIndex={selectedIndex}
        onClose={handleCloseModal}
        onNavigate={setSelectedIndex}
        returnFocusRef={triggerElementRef}
      />
    </section>
  );
}

export default CertificateWallSection;
