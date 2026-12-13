"use client";

/**
 * Subtle warm archival shimmer displayed inside the mat opening
 * while a certificate image or PDF preview is loading.
 */
export function CertificateSkeleton() {
  return (
    <div
      aria-hidden="true"
      className="
        relative
        h-full
        w-full
        overflow-hidden
        bg-[#F0EAE0]
      "
    >
      <div
        className="
          absolute
          inset-0
          animate-pulse
          bg-gradient-to-br
          from-[#F5F0E6]
          via-[#EAE2D3]
          to-[#F5F0E6]
        "
      />
      <div className="absolute inset-4 border border-[#E5E0D8]/70" />
    </div>
  );
}
