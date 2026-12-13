"use client";

import { useEffect, useId, useRef, useState, useSyncExternalStore } from "react";
import { createPortal } from "react-dom";
import Image from "next/image";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import {
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  FileText,
  Image as ImageIcon,
  X,
} from "lucide-react";

import {
  type CertificateItem,
  isPdfAsset,
} from "@/data/certificates";
import { CertificatePlaceholderPreview } from "./CertificatePlaceholderPreview";
import { CertificateSkeleton } from "./CertificateSkeleton";

interface CertificateModalProps {
  certificates: CertificateItem[];
  activeIndex: number | null;
  onClose: () => void;
  onNavigate: (nextIndex: number) => void;
  returnFocusRef?: React.RefObject<HTMLButtonElement | null>;
}

const emptySubscribe = () => () => {};

function useIsClient(): boolean {
  return useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false
  );
}

interface CertificateModalViewportProps {
  certificate: CertificateItem;
  index: number;
  hasImageAsset: boolean;
  hasPdfAsset: boolean;
  imagePath: string;
  pdfPath: string;
  isExternalImage: boolean;
  isWalnut: boolean;
  viewMode: "image" | "pdf";
}

function CertificateModalViewport({
  certificate,
  index,
  hasImageAsset,
  hasPdfAsset,
  imagePath,
  pdfPath,
  isExternalImage,
  isWalnut,
  viewMode,
}: CertificateModalViewportProps) {
  const [imageLoaded, setImageLoaded] = useState(false);
  const [imageError, setImageError] = useState(false);

  const canRenderImage = hasImageAsset && !imageError;

  return (
    <div
      className={`
        relative
        rounded-[4px]
        p-3
        shadow-[0_32px_90px_rgba(0,0,0,0.65)]
        sm:p-4
        ${
          isWalnut
            ? "bg-gradient-to-br from-[#6B4A34] via-[#4D3322] to-[#362216]"
            : "bg-gradient-to-br from-[#32322F] via-[#232321] to-[#171715]"
        }
      `}
      style={{
        boxShadow: isWalnut
          ? "0 32px 90px rgba(0,0,0,0.65), inset 0 1px 0 rgba(255, 232, 206, 0.24)"
          : "0 32px 90px rgba(0,0,0,0.65), inset 0 1px 0 rgba(255, 255, 255, 0.16)",
      }}
    >
      {/* Thin Metallic Fillet */}
      <div
        className={`
          p-[2px]
          ${
            isWalnut
              ? "bg-gradient-to-br from-[#D7C6AF] via-[#A9967D] to-[#DFD0BC]"
              : "bg-gradient-to-br from-[#C8C0B4] via-[#8B847B] to-[#D6CFC4]"
          }
        `}
      >
        {/* Warm Ivory Museum Mat */}
        <div className="bg-[#F4EFE4] p-3.5 sm:p-5 lg:p-6">
          <div className="bg-[#DDD4C5] p-[1.5px]">
            {/* Certificate Viewport */}
            <div
              className={`
                relative
                ${certificate.aspectRatio === "poster" ? "aspect-[935/1024]" : "aspect-[7/5]"}
                w-full
                overflow-hidden
                bg-[#FAF9F6]
              `}
              style={{
                boxShadow: "inset 0 2px 10px rgba(38, 38, 36, 0.2)",
              }}
            >
              {viewMode === "pdf" && hasPdfAsset ? (
                <iframe
                  src={`${pdfPath}#view=Fit`}
                  title={`${certificate.title} PDF document`}
                  className="h-full w-full border-0 bg-white"
                />
              ) : canRenderImage ? (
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
                    priority
                    unoptimized={isExternalImage}
                    sizes="(max-width: 1024px) 94vw, 896px"
                    onLoad={() => setImageLoaded(true)}
                    onError={() => setImageError(true)}
                    className={`
                      object-contain
                      transition-opacity
                      duration-300
                      ${imageLoaded ? "opacity-100" : "opacity-0"}
                    `}
                  />
                </>
              ) : hasPdfAsset ? (
                <iframe
                  src={`${pdfPath}#view=Fit`}
                  title={`${certificate.title} PDF document`}
                  className="h-full w-full border-0 bg-white"
                />
              ) : (
                <CertificatePlaceholderPreview
                  certificate={certificate}
                  index={index}
                  variant="modal"
                />
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

export function CertificateModal({
  certificates,
  activeIndex,
  onClose,
  onNavigate,
  returnFocusRef,
}: CertificateModalProps) {
  const prefersReducedMotion = useReducedMotion();
  const isClient = useIsClient();
  const titleId = useId();
  const descId = useId();
  const closeButtonRef = useRef<HTMLButtonElement | null>(null);

  const [preferredModeById, setPreferredModeById] = useState<
    Record<string, "image" | "pdf">
  >({});

  const isOpen = activeIndex !== null && certificates[activeIndex] !== undefined;
  const activeCertificate = isOpen ? certificates[activeIndex] : null;
  const total = certificates.length;

  // Body scroll lock & focus management
  useEffect(() => {
    if (!isOpen) return;

    const previousOverflow = document.body.style.overflow;
    const returnTarget = returnFocusRef?.current ?? null;
    document.body.style.overflow = "hidden";

    const focusTimer = window.setTimeout(() => {
      closeButtonRef.current?.focus();
    }, 30);

    return () => {
      window.clearTimeout(focusTimer);
      document.body.style.overflow = previousOverflow;
      returnTarget?.focus?.();
    };
  }, [isOpen, returnFocusRef]);

  // Keyboard shortcuts: Escape, ArrowLeft, ArrowRight
  useEffect(() => {
    if (!isOpen || activeIndex === null) return;

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        e.preventDefault();
        onClose();
      } else if (e.key === "ArrowLeft" && total > 1) {
        e.preventDefault();
        onNavigate((activeIndex - 1 + total) % total);
      } else if (e.key === "ArrowRight" && total > 1) {
        e.preventDefault();
        onNavigate((activeIndex + 1) % total);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [isOpen, activeIndex, total, onClose, onNavigate]);

  if (!isClient) return null;

  const handlePrev = () => {
    if (activeIndex === null || total <= 1) return;
    onNavigate((activeIndex - 1 + total) % total);
  };

  const handleNext = () => {
    if (activeIndex === null || total <= 1) return;
    onNavigate((activeIndex + 1) % total);
  };

  const imagePath = activeCertificate?.image?.trim() || "";
  const pdfPath =
    activeCertificate?.pdf?.trim() ||
    (isPdfAsset(imagePath) ? imagePath : "");
  const hasImageAsset = Boolean(imagePath) && !isPdfAsset(imagePath);
  const hasPdfAsset = Boolean(pdfPath);
  const isExternalImage =
    hasImageAsset &&
    (imagePath.startsWith("http://") || imagePath.startsWith("https://"));

  const defaultMode: "image" | "pdf" = hasImageAsset
    ? "image"
    : hasPdfAsset
      ? "pdf"
      : "image";
  const viewMode = activeCertificate
    ? preferredModeById[activeCertificate.id] ?? defaultMode
    : "image";

  const frameStyle =
    activeCertificate &&
    (activeCertificate.frameStyle ??
      ((activeIndex ?? 0) % 2 === 0 ? "charcoal" : "walnut"));
  const isWalnut = frameStyle === "walnut";

  return createPortal(
    <AnimatePresence>
      {isOpen && activeCertificate && activeIndex !== null && (
        <motion.div
          key="certificate-lightbox-backdrop"
          role="dialog"
          aria-modal="true"
          aria-labelledby={titleId}
          aria-describedby={descId}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: prefersReducedMotion ? 0.12 : 0.24 }}
          onClick={onClose}
          className="
            fixed
            inset-0
            z-[1100]
            flex
            flex-col
            items-center
            justify-between
            overflow-y-auto
            bg-[#161513]/90
            px-4
            py-5
            backdrop-blur-md
            sm:px-8
            sm:py-7
          "
        >
          {/* Top Gallery Controls Bar */}
          <div
            onClick={(e) => e.stopPropagation()}
            className="flex w-full max-w-6xl items-center justify-between gap-4"
          >
            <div className="flex items-center gap-3">
              <span className="rounded-full border border-[#FAF9F6]/15 bg-[#262624]/85 px-3 py-1 font-mono text-xs tracking-wider text-[#FAF9F6]/85">
                {String(activeIndex + 1).padStart(2, "0")} /{" "}
                {String(total).padStart(2, "0")}
              </span>
              <span className="hidden text-xs text-[#A39D94] sm:inline">
                Use ← → to browse · Esc to close
              </span>
            </div>

            <div className="flex items-center gap-2.5">
              {hasImageAsset && hasPdfAsset && (
                <div
                  role="group"
                  aria-label="Preview format"
                  className="inline-flex rounded-full border border-[#FAF9F6]/15 bg-[#262624]/85 p-0.5"
                >
                  <button
                    type="button"
                    onClick={() =>
                      setPreferredModeById((prev) => ({
                        ...prev,
                        [activeCertificate.id]: "image",
                      }))
                    }
                    className={`
                      inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-medium transition-colors
                      ${
                        viewMode === "image"
                          ? "bg-[#D97757] text-white"
                          : "text-[#A39D94] hover:text-[#FAF9F6]"
                      }
                    `}
                  >
                    <ImageIcon className="h-3.5 w-3.5" />
                    <span>Framed</span>
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setPreferredModeById((prev) => ({
                        ...prev,
                        [activeCertificate.id]: "pdf",
                      }))
                    }
                    className={`
                      inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-xs font-medium transition-colors
                      ${
                        viewMode === "pdf"
                          ? "bg-[#D97757] text-white"
                          : "text-[#A39D94] hover:text-[#FAF9F6]"
                      }
                    `}
                  >
                    <FileText className="h-3.5 w-3.5" />
                    <span>PDF</span>
                  </button>
                </div>
              )}

              <button
                ref={closeButtonRef}
                type="button"
                onClick={onClose}
                aria-label="Close certificate preview"
                className="
                  inline-flex
                  h-10
                  w-10
                  items-center
                  justify-center
                  rounded-full
                  border
                  border-[#FAF9F6]/15
                  bg-[#262624]/90
                  text-[#FAF9F6]
                  transition-colors
                  hover:border-[#D97757]
                  hover:text-[#D97757]
                  focus-visible:outline-none
                  focus-visible:ring-2
                  focus-visible:ring-[#D97757]
                "
              >
                <X className="h-5 w-5" />
              </button>
            </div>
          </div>

          {/* Centerpiece Framed Certificate + Side Navigation */}
          <div className="my-auto flex w-full max-w-6xl items-center justify-center gap-3 py-4 sm:gap-5">
            {total > 1 && (
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  handlePrev();
                }}
                aria-label="Previous certificate"
                className="
                  hidden
                  h-12
                  w-12
                  shrink-0
                  items-center
                  justify-center
                  rounded-full
                  border
                  border-[#FAF9F6]/15
                  bg-[#262624]/85
                  text-[#FAF9F6]
                  transition-all
                  hover:border-[#D97757]
                  hover:text-[#D97757]
                  focus-visible:outline-none
                  focus-visible:ring-2
                  focus-visible:ring-[#D97757]
                  md:inline-flex
                "
              >
                <ChevronLeft className="h-5 w-5" />
              </button>
            )}

            <AnimatePresence mode="wait">
              <motion.div
                key={activeCertificate.id}
                onClick={(e) => e.stopPropagation()}
                initial={
                  prefersReducedMotion
                    ? { opacity: 0 }
                    : { opacity: 0, scale: 0.96, y: 12 }
                }
                animate={{ opacity: 1, scale: 1, y: 0 }}
                exit={
                  prefersReducedMotion
                    ? { opacity: 0 }
                    : { opacity: 0, scale: 0.97, y: -8 }
                }
                transition={{
                  type: "spring",
                  stiffness: 260,
                  damping: 26,
                }}
                className={
                  activeCertificate.aspectRatio === "poster"
                    ? "w-full max-w-[min(34rem,calc((100dvh-15rem)*0.86))]"
                    : "w-full max-w-[min(56rem,calc((100dvh-15rem)*1.32))]"
                }
              >
                <CertificateModalViewport
                  key={activeCertificate.id}
                  certificate={activeCertificate}
                  index={activeIndex}
                  hasImageAsset={hasImageAsset}
                  hasPdfAsset={hasPdfAsset}
                  imagePath={imagePath}
                  pdfPath={pdfPath}
                  isExternalImage={isExternalImage}
                  isWalnut={isWalnut}
                  viewMode={viewMode}
                />
              </motion.div>
            </AnimatePresence>

            {total > 1 && (
              <button
                type="button"
                onClick={(e) => {
                  e.stopPropagation();
                  handleNext();
                }}
                aria-label="Next certificate"
                className="
                  hidden
                  h-12
                  w-12
                  shrink-0
                  items-center
                  justify-center
                  rounded-full
                  border
                  border-[#FAF9F6]/15
                  bg-[#262624]/85
                  text-[#FAF9F6]
                  transition-all
                  hover:border-[#D97757]
                  hover:text-[#D97757]
                  focus-visible:outline-none
                  focus-visible:ring-2
                  focus-visible:ring-[#D97757]
                  md:inline-flex
                "
              >
                <ChevronRight className="h-5 w-5" />
              </button>
            )}
          </div>

          {/* Bottom Metadata & Action Bar */}
          <div
            onClick={(e) => e.stopPropagation()}
            className="
              flex
              w-full
              max-w-4xl
              flex-col
              gap-4
              rounded-2xl
              border
              border-[#FAF9F6]/12
              bg-[#262624]/85
              px-5
              py-4
              text-[#FAF9F6]
              sm:flex-row
              sm:items-center
              sm:justify-between
            "
          >
            <div className="min-w-0">
              <h3
                id={titleId}
                className="font-serif text-lg font-semibold tracking-tight text-[#FAF9F6] sm:text-xl"
              >
                {activeCertificate.title}
              </h3>
              <p
                id={descId}
                className="mt-1 flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs text-[#A39D94] sm:text-sm"
              >
                <span>{activeCertificate.issuer}</span>
                {activeCertificate.issueDate && (
                  <>
                    <span className="text-[#D97757]">·</span>
                    <span>{activeCertificate.issueDate}</span>
                  </>
                )}
                {activeCertificate.credentialId && (
                  <>
                    <span className="text-[#D97757]">·</span>
                    <span className="font-mono text-xs text-[#FAF9F6]/80">
                      ID: {activeCertificate.credentialId}
                    </span>
                  </>
                )}
              </p>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2.5 sm:justify-end">
              {/* Mobile Prev/Next Controls */}
              {total > 1 && (
                <div className="flex items-center gap-2 md:hidden">
                  <button
                    type="button"
                    onClick={handlePrev}
                    aria-label="Previous certificate"
                    className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#FAF9F6]/15 bg-[#33312E] text-[#FAF9F6] hover:border-[#D97757]"
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={handleNext}
                    aria-label="Next certificate"
                    className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[#FAF9F6]/15 bg-[#33312E] text-[#FAF9F6] hover:border-[#D97757]"
                  >
                    <ChevronRight className="h-4 w-4" />
                  </button>
                </div>
              )}

              {hasPdfAsset && (
                <a
                  href={pdfPath}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="
                    inline-flex
                    items-center
                    gap-1.5
                    rounded-full
                    border
                    border-[#FAF9F6]/18
                    bg-[#33312E]
                    px-3.5
                    py-1.5
                    text-xs
                    font-medium
                    text-[#FAF9F6]
                    transition-colors
                    hover:border-[#D97757]
                    hover:text-[#D97757]
                  "
                >
                  <FileText className="h-3.5 w-3.5" />
                  <span>Open PDF</span>
                </a>
              )}

              {activeCertificate.verificationUrl && (
                <a
                  href={activeCertificate.verificationUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="
                    inline-flex
                    items-center
                    gap-1.5
                    rounded-full
                    bg-[#D97757]
                    px-4
                    py-1.5
                    text-xs
                    font-semibold
                    text-white
                    transition-opacity
                    hover:opacity-90
                  "
                >
                  <span>Verify Credential</span>
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              )}
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body
  );
}
