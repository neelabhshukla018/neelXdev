"use client";

import { ContactForm } from "./form/ContactForm";
import { EditorialBackdrop } from "./layout/EditorialBackdrop";
import { ContactIntro } from "./profile/ContactIntro";

export default function ContactSection() {
  return (
    <section
      id="contact"
      aria-labelledby="contact-heading"
      className="relative w-full scroll-mt-20 overflow-hidden py-14 sm:py-16 lg:py-24"
    >
      <EditorialBackdrop />

      <div className="relative z-10 mx-auto w-full max-w-[1360px] px-5 sm:px-8 lg:px-10">
        {/* Asymmetric Two-Column Composition */}
        <div
          className="
            grid grid-cols-1 gap-10
            md:grid-cols-[0.88fr_1.12fr] md:items-start md:gap-8
            lg:grid-cols-[0.86fr_1.14fr] lg:gap-14
            xl:gap-20
          "
        >
          {/* Left Column — Editorial Intro & Direct Conduits */}
          <div className="min-w-0 md:sticky md:top-24">
            <ContactIntro />
          </div>

          {/* Right Column — Refined Interactive Form Panel */}
          <div className="min-w-0">
            <ContactForm />
          </div>
        </div>
      </div>
    </section>
  );
}
