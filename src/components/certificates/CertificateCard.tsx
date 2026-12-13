"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import Image from "next/image";
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useSpring,
  useTransform,
} from "framer-motion";
import { FileText } from "lucide-react";

import {
  type CertificateItem,
  isPdfAsset,
} from "@/data/certificates";
import { CertificatePlaceholderPreview } from "./CertificatePlaceholderPreview";
import { CertificateSkeleton } from "./CertificateSkeleton";

interface CertificateCardProps {
  certificate: CertificateItem;
  index: number;
  desktopColumns?: 1 | 2 | 3;
  onSelect: (index: number, triggerEl: HTMLButtonElement | null) => void;
}

const SPRING_CONFIG = {
  stiffness: 220,
  damping: 24,
  mass: 0.65,
};

export function CertificateCard({
  certificate,
  index,
  desktopColumns = 3,
  onSelect,
}: CertificateCardProps) {
  const buttonRef = useRef<HTMLButtonElement | null>(null);
  const prefersReducedMotion = useReducedMotion();

  const [isFinePointer, setIsFinePointer] = useState(false);
  const [isHovered, setIsHovered] = useState(false);
  const [imageLoaded, setImageLoaded] = useState(false);
  const [imageError, setImageError] = useState(false);

  useEffect(() => {
    if (typeof window === "undefined" || !window.matchMedia) return;
    const mq = window.matchMedia("(hover: hover) and (pointer: fine)");
    const update = () => setIsFinePointer(mq.matches);
    update();
    mq.addEventListener("change", update);
    return () => mq.removeEventListener("change", update);
  }, []);

  const canTilt = isFinePointer && !prefersReducedMotion;

  // Normalized pointer coordinates [-0.5, 0.5]
  const rawX = useMotionValue(0);
  const rawY = useMotionValue(0);
  const rawHover = useMotionValue(0);

  const springX = useSpring(rawX, SPRING_CONFIG);
  const springY = useSpring(rawY, SPRING_CONFIG);
  const springHover = useSpring(rawHover, SPRING_CONFIG);

  // Subtle physical tilt & dynamic specular glare coordinates
  const rotateX = useTransform(springY, [-0.5, 0.5], [6, -6]);
  const rotateY = useTransform(springX, [-0.5, 0.5], [-7, 7]);
  const glareX = useTransform(springX, [-0.5, 0.5], [15, 85]);
  const glareY = useTransform(springY, [-0.5, 0.5], [15, 85]);
  const shadowX = useTransform(springX, [-0.5, 0.5], [10, -10]);
  const shadowY = useTransform(springY, [-0.5, 0.5], [16, 26]);
  const shadowBlur = useTransform(springHover, [0, 1], [32, 48]);
  const shadowAlpha = useTransform(springHover, [0, 1], [0.22, 0.36]);

  const glareBackground = useMotionTemplate`radial-gradient(circle at ${glareX}% ${glareY}%, rgba(255, 252, 245, 0.24) 0%, rgba(255, 252, 245, 0.06) 38%, rgba(255, 252, 245, 0) 70%)`;
  const dynamicShadow = useMotionTemplate`${shadowX}px ${shadowY}px ${shadowBlur}px -10px rgba(20, 18, 16, ${shadowAlpha}), 0 8px 18px -6px rgba(20, 18, 16, 0.16)`;

  const handlePointerMove = useCallback(
    (e: React.PointerEvent<HTMLButtonElement>) => {
      if (!canTilt || e.pointerType !== "mouse") return;
      const rect = e.currentTarget.getBoundingClientRect();
      if (!rect.width || !rect.height) return;
      const x = (e.clientX - rect.left) / rect.width - 0.5;
      const y = (e.clientY - rect.top) / rect.height - 0.5;
      rawX.set(x);
      rawY.set(y);
    },
    [canTilt, rawX, rawY]
  );

  const handlePointerEnter = useCallback(
    (e: React.PointerEvent<HTMLButtonElement>) => {
      if (!canTilt || e.pointerType !== "mouse") return;
      setIsHovered(true);
      rawHover.set(1);
    },
    [canTilt, rawHover]
  );

  const handlePointerLeave = useCallback(() => {
    setIsHovered(false);
    rawX.set(0);
    rawY.set(0);
    rawHover.set(0);
  }, [rawX, rawY, rawHover]);

  const imagePath = certificate.image?.trim() || "";
  const pdfPath =
    certificate.pdf?.trim() || (isPdfAsset(imagePath) ? imagePath : "");
  const hasImageAsset = Boolean(imagePath) && !isPdfAsset(imagePath) && !imageError;
  const hasPdfOnly = !hasImageAsset && Boolean(pdfPath);
  const isExternalImage =
    hasImageAsset &&
    (imagePath.startsWith("http://") || imagePath.startsWith("https://"));

  const frameStyle = certificate.frameStyle ?? (index % 2 === 0 ? "charcoal" : "walnut");
  const isWalnut = frameStyle === "walnut";
  const imageSizes =
    desktopColumns === 1
      ? "(max-width: 767px) 92vw, 768px"
      : desktopColumns === 2
        ? "(max-width: 767px) 92vw, 46vw"
        : "(max-width: 767px) 92vw, (max-width: 1023px) 46vw, 31vw";

  return (
    <motion.article
      initial={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, y: 28 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.12 }}
      transition={{
        duration: 0.55,
        delay: Math.min((index % 3) * 0.09, 0.25),
        ease: [0.22, 1, 0.36, 1],
      }}
      className="group flex flex-col"
    >
      {/* 3D Perspective Stage */}
      <div style={{ perspective: 1200 }} className="relative w-full">
        <button
          ref={buttonRef}
          type="button"
          onClick={() => onSelect(index, buttonRef.current)}
          onPointerMove={handlePointerMove}
          onPointerEnter={handlePointerEnter}
          onPointerLeave={handlePointerLeave}
          aria-label={`Inspect ${certificate.title} by ${certificate.issuer}`}
          className="
            relative
            block
            w-full
            rounded-[3px]
            text-left
            focus-visible:outline-none
            focus-visible:ring-2
            focus-visible:ring-[#D97757]
            focus-visible:ring-offset-4
            focus-visible:ring-offset-[#FAF9F6]
            dark:focus-visible:ring-offset-[#262624]
          "
        >
          {/* Floating 3D Frame Assembly */}
          <motion.div
            animate={
              prefersReducedMotion
                ? undefined
                : {
                    scale: isHovered ? 1.024 : 1,
                    y: isHovered ? -6 : 0,
                  }
            }
            transition={{
              type: "spring",
              stiffness: 240,
              damping: 22,
            }}
            style={{
              transformStyle: "preserve-3d",
              rotateX: canTilt ? rotateX : 0,
              rotateY: canTilt ? rotateY : 0,
              boxShadow: canTilt
                ? dynamicShadow
                : "0 18px 34px -14px rgba(24, 22, 20, 0.24), 0 6px 14px -4px rgba(24, 22, 20, 0.14)",
            }}
            className="relative w-full rounded-[3px] will-change-transform"
          >
            {/* Outer Physical Frame Moulding */}
            <div
              className={`
                relative
                overflow-hidden
                rounded-[3px]
                p-[11px]
                sm:p-[13px]
                lg:p-[14px]
                ${
                  isWalnut
                    ? "bg-gradient-to-br from-[#6B4A34] via-[#4D3322] to-[#362216]"
                    : "bg-gradient-to-br from-[#32322F] via-[#232321] to-[#171715]"
                }
              `}
              style={{
                boxShadow: isWalnut
                  ? "inset 0 1px 0 rgba(255, 232, 206, 0.22), inset 0 -2px 4px rgba(18, 10, 6, 0.55), inset 1px 0 0 rgba(255, 232, 206, 0.1)"
                  : "inset 0 1px 0 rgba(255, 255, 255, 0.16), inset 0 -2px 4px rgba(0, 0, 0, 0.6), inset 1px 0 0 rgba(255, 255, 255, 0.08)",
              }}
            >
              {/* Subtle Wood Grain Texture for Walnut Moulding */}
              {isWalnut && (
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-0 opacity-45 mix-blend-overlay"
                  style={{
                    backgroundImage:
                      "repeating-linear-gradient(92deg, rgba(255,238,215,0.08) 0px, transparent 2px, rgba(0,0,0,0.22) 5px, transparent 9px)",
                  }}
                />
              )}

              {/* Corner Miter Joint Lines */}
              <span
                aria-hidden="true"
                className="pointer-events-none absolute left-0 top-0 h-4 w-4 border-b border-black/25 opacity-45"
                style={{
                  background:
                    "linear-gradient(45deg, transparent 48%, rgba(0,0,0,0.35) 50%, transparent 52%)",
                }}
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute right-0 top-0 h-4 w-4 opacity-45"
                style={{
                  background:
                    "linear-gradient(135deg, transparent 48%, rgba(0,0,0,0.35) 50%, transparent 52%)",
                }}
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute bottom-0 left-0 h-4 w-4 opacity-45"
                style={{
                  background:
                    "linear-gradient(135deg, transparent 48%, rgba(0,0,0,0.35) 50%, transparent 52%)",
                }}
              />
              <span
                aria-hidden="true"
                className="pointer-events-none absolute bottom-0 right-0 h-4 w-4 opacity-45"
                style={{
                  background:
                    "linear-gradient(45deg, transparent 48%, rgba(0,0,0,0.35) 50%, transparent 52%)",
                }}
              />

              {/* Inner Moulding Lip & Thin Metallic/Neutral Fillet */}
              <div
                className={`
                  relative
                  p-[2px]
                  ${
                    isWalnut
                      ? "bg-gradient-to-br from-[#D7C6AF] via-[#A9967D] to-[#DFD0BC]"
                      : "bg-gradient-to-br from-[#C8C0B4] via-[#8B847B] to-[#D6CFC4]"
                  }
                `}
                style={{
                  boxShadow:
                    "0 1px 2px rgba(0,0,0,0.45), inset 0 1px 1px rgba(255,255,255,0.3)",
                }}
              >
                {/* Warm Archival Ivory Mat Board */}
                <div
                  className="
                    relative
                    bg-[#F4EFE4]
                    p-3
                    sm:p-3.5
                    lg:p-4
                  "
                  style={{
                    boxShadow:
                      "inset 0 1px 2px rgba(255, 255, 255, 0.75), inset 0 -2px 5px rgba(38, 38, 36, 0.08)",
                  }}
                >
                  {/* Beveled Mat Cutout Opening */}
                  <div
                    className="
                      relative
                      bg-[#DDD4C5]
                      p-[1.5px]
                    "
                  >
                    {/* Landscape Certificate Artwork Viewport */}
                    <div
                      className="
                        relative
                        aspect-[7/5]
                        w-full
                        overflow-hidden
                        bg-[#FAF9F6]
                      "
                      style={{
                        boxShadow:
                          "inset 0 2px 7px rgba(38, 38, 36, 0.2), inset 0 0 0 1px rgba(38, 38, 36, 0.07)",
                      }}
                    >
                      {hasImageAsset ? (
                        <>
                          {!imageLoaded && (
                            <div className="absolute inset-0 z-10">
                              <CertificateSkeleton />
                            </div>
                          )}
                            <Image
                              src={imagePath}
                              alt={`${certificate.title} — issued by ${certificate.issuer}`}
                              fill
                              loading="lazy"
                              unoptimized={isExternalImage}
                              sizes={imageSizes}
                            onLoad={() => setImageLoaded(true)}
                            onError={() => setImageError(true)}
                            className={`
                              object-contain
                              transition-opacity
                              duration-500
                              ${imageLoaded ? "opacity-100" : "opacity-0"}
                            `}
                          />
                        </>
                      ) : hasPdfOnly ? (
                        <div className="relative h-full w-full bg-[#FAF7F0]">
                          {/* Fallback underlay if browser disables inline PDF embed */}
                          <div className="flex h-full w-full flex-col items-center justify-center gap-2 px-4 text-center">
                            <FileText className="h-7 w-7 text-[#D97757]" />
                            <p className="font-serif text-sm font-semibold text-[#262624]">
                              {certificate.title}
                            </p>
                            <span className="font-mono text-[11px] uppercase tracking-wider text-[#827D75]">
                              PDF Document · Click to inspect
                            </span>
                          </div>
                          <iframe
                            src={`${pdfPath}#page=1&toolbar=0&navpanes=0&scrollbar=0&view=Fit`}
                            title={`${certificate.title} PDF preview`}
                            tabIndex={-1}
                            className="pointer-events-none absolute inset-0 h-full w-full border-0 bg-white"
                          />
                        </div>
                      ) : (
                        <CertificatePlaceholderPreview
                          certificate={certificate}
                          index={index}
                          variant="frame"
                        />
                      )}

                      {/* Subtle Glass Glazing Ambient Sheen */}
                      <div
                        aria-hidden="true"
                        className="pointer-events-none absolute inset-0 z-20"
                        style={{
                          background:
                            "linear-gradient(128deg, rgba(255,255,255,0.12) 0%, rgba(255,255,255,0.03) 34%, transparent 52%)",
                        }}
                      />

                      {/* Dynamic Pointer-Reactive Museum Glass Highlight */}
                      {canTilt && (
                        <motion.div
                          aria-hidden="true"
                          className="pointer-events-none absolute inset-0 z-20 transition-opacity duration-300"
                          style={{
                            background: glareBackground,
                            opacity: isHovered ? 1 : 0,
                          }}
                        />
                      )}
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </motion.div>
        </button>
      </div>

      {/* Minimal Museum Exhibition Wall Placard Below Frame */}
      <div className="mt-4 px-1">
        <h3 className="font-serif text-base font-medium leading-snug tracking-tight text-[#262624] sm:text-lg dark:text-[#FAF9F6]">
          {certificate.title}
        </h3>
        <p className="mt-0.5 text-xs leading-relaxed text-[#827D75] sm:text-[13px] dark:text-[#A39D94]">
          <span>{certificate.issuer}</span>
          {certificate.issueDate ? (
            <>
              <span className="mx-1.5 text-[#D97757]">·</span>
              <span>{certificate.issueDate}</span>
            </>
          ) : null}
        </p>
      </div>
    </motion.article>
  );
}
