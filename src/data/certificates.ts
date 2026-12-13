export type CertificateFrameStyle = "charcoal" | "walnut";
export type CertificateAspectRatio = "landscape" | "poster";

export interface CertificateItem {
  /** Unique identifier for the certificate frame */
  id: string;
  /** Certificate or credential title */
  title: string;
  /** Issuing organization or institution */
  issuer: string;
  /**
   * Path to a landscape certificate image inside `/public/certificates/`
   * Supports PNG, JPG, JPEG, and WebP (e.g. "/certificates/aws-architect.webp")
   */
  image?: string;
  /**
   * Optional path to a PDF certificate inside `/public/certificates/`
   * (e.g. "/certificates/aws-architect.pdf")
   */
  pdf?: string;
  /** Issue date displayed on the gallery plaque and preview */
  issueDate?: string;
  /** Optional credential or license identifier */
  credentialId?: string;
  /** Optional external verification URL */
  verificationUrl?: string;
  /** Physical frame finish: "charcoal" or "walnut" */
  frameStyle?: CertificateFrameStyle;
  /** Frame proportion: "landscape" (7:5, default) or "poster" (935:1024) */
  aspectRatio?: CertificateAspectRatio;
  /** Marks clearly labeled sample slots before real certificates are added */
  isPlaceholder?: boolean;
}

/**
 * Helper to detect whether a media path points to a PDF document.
 */
export function isPdfAsset(path?: string): boolean {
  if (!path) return false;
  return path.trim().toLowerCase().split("?")[0].endsWith(".pdf");
}

/**
 * Helper to check if a certificate has a usable image or PDF asset configured.
 */
export function hasCertificateMedia(cert: CertificateItem): boolean {
  return Boolean((cert.image && cert.image.trim()) || (cert.pdf && cert.pdf.trim()));
}

/**
 * Centralized Certificate Wall Data
 * ---------------------------------------------------------------------------
 * HOW TO ADD YOUR CERTIFICATES:
 * 1. Place your landscape certificate files (PNG, JPG, WebP, or PDF) inside:
 *    `public/certificates/`
 * 2. Replace the placeholder entries below (or append new objects) with your
 *    real certificate details.
 * 3. For image certificates, set `image: "/certificates/your-file.png"`.
 * 4. For PDF certificates, set `pdf: "/certificates/your-file.pdf"`
 *    (optionally also set `image` for a crisp custom thumbnail).
 * 5. Remove `isPlaceholder: true` once you populate an entry.
 *
 * Example entry:
 * {
 *   id: "cert-example",
 *   title: "Full Stack Web Development",
 *   issuer: "Issuing Organization",
 *   image: "/certificates/full-stack.webp",
 *   pdf: "/certificates/full-stack.pdf",
 *   issueDate: "March 2026",
 *   credentialId: "CERT-000123",
 *   verificationUrl: "https://verify.example.com/CERT-000123",
 *   frameStyle: "charcoal",
 * }
 */
export const featuredAchievement: CertificateItem = {
  id: "gssoc-2026-top-50-rank-31",
  title: "Top 50 Contributors · Rank 31",
  issuer: "GSSoC × Smartly AI Agents Track",
  image: "/certificates/Gssoc_top50.jpg",
  issueDate: "2026",
  frameStyle: "charcoal",
  aspectRatio: "poster",
};

export const certificates: CertificateItem[] = [
  {
    id: "gssoc-2026-participation",
    title: "GSSoC 2026 Certificate",
    issuer: "GirlScript Foundation",
    image: "/certificates/Gssoc_26.jpg",
    issueDate: "2026",
    frameStyle: "charcoal",
  },
  {
    id: "gssoc-2026-smartly-ai-track",
    title: "Smartly Labs Certificate",
    issuer: "Smartly & GS Labs (GirlScript Foundation)",
    image: "/certificates/Smartly_in.jpg",
    issueDate: "2026",
    frameStyle: "walnut",
  },
  // {
  //   id: "placeholder-frame-03",
  //   title: "Certificate Slot 03 — Placeholder",
  //   issuer: "Issuing Organization Placeholder",
  //   issueDate: "Month YYYY",
  //   frameStyle: "charcoal",
  //   isPlaceholder: true,
  // },
  // {
  //   id: "placeholder-frame-04",
  //   title: "Certificate Slot 04 — Placeholder",
  //   issuer: "Issuing Organization Placeholder",
  //   issueDate: "Month YYYY",
  //   frameStyle: "walnut",
  //   isPlaceholder: true,
  // },
  // {
  //   id: "placeholder-frame-05",
  //   title: "Certificate Slot 05 — Placeholder",
  //   issuer: "Issuing Organization Placeholder",
  //   issueDate: "Month YYYY",
  //   frameStyle: "charcoal",
  //   isPlaceholder: true,
  // },
  // {
  //   id: "placeholder-frame-06",
  //   title: "Certificate Slot 06 — Placeholder",
  //   issuer: "Issuing Organization Placeholder",
  //   issueDate: "Month YYYY",
  //   frameStyle: "walnut",
  //   isPlaceholder: true,
  // },
];
