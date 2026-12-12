import crypto from "node:crypto";
import { NextRequest, NextResponse } from "next/server";
import { Resend } from "resend";

import { buildContactEmail } from "@/lib/contact-email";
import {
  contactSchema,
  MAX_CONTACT_PAYLOAD_BYTES,
  sanitizeMessage,
  sanitizeSingleLine,
} from "@/lib/contact-validation";

export const runtime = "nodejs";
export const dynamic = "force-dynamic";

const GENERIC_ERROR_MESSAGE =
  "Unable to send your message. Please try again.";
const SUCCESS_MESSAGE =
  "Message sent successfully! I'll get back to you soon.";

const RATE_LIMIT_WINDOW_MS = 15 * 60 * 1000; // 15 minutes
const MAX_REQUESTS_PER_WINDOW = 20;
const MAX_EMAILS_PER_WINDOW = 5;
const DUPLICATE_WINDOW_MS = 2 * 60 * 1000; // 2 minutes
const MAX_STORE_ENTRIES = 1000;

interface RateLimitBucket {
  timestamps: number[];
}

const requestBuckets = new Map<string, RateLimitBucket>();
const emailSendBuckets = new Map<string, RateLimitBucket>();
const recentSubmissions = new Map<string, number>();
const inFlightSubmissions = new Set<string>();

function jsonResponse(
  body: Record<string, unknown>,
  status: number,
  extraHeaders?: HeadersInit
) {
  return NextResponse.json(body, {
    status,
    headers: {
      "Cache-Control": "no-store",
      ...extraHeaders,
    },
  });
}

function getClientIp(request: NextRequest): string {
  const forwardedFor = request.headers.get("x-forwarded-for");
  if (forwardedFor) {
    const firstIp = forwardedFor.split(",")[0]?.trim();
    if (firstIp) return firstIp;
  }

  const realIp = request.headers.get("x-real-ip")?.trim();
  if (realIp) return realIp;

  return "unknown";
}

function pruneExpiredBuckets(
  store: Map<string, RateLimitBucket>,
  now: number,
  windowMs: number
) {
  for (const [key, bucket] of store.entries()) {
    const active = bucket.timestamps.filter((ts) => now - ts < windowMs);
    if (active.length === 0) {
      store.delete(key);
    } else {
      bucket.timestamps = active;
    }
  }
}

function checkRateLimit(
  store: Map<string, RateLimitBucket>,
  key: string,
  limit: number,
  windowMs: number,
  now: number
): { allowed: boolean; retryAfterSeconds: number } {
  if (store.size > MAX_STORE_ENTRIES) {
    pruneExpiredBuckets(store, now, windowMs);
  }

  const existing = store.get(key);
  const recent = existing
    ? existing.timestamps.filter((ts) => now - ts < windowMs)
    : [];

  if (recent.length >= limit) {
    const oldest = recent[0] ?? now;
    const retryAfterSeconds = Math.max(
      1,
      Math.ceil((oldest + windowMs - now) / 1000)
    );
    store.set(key, { timestamps: recent });
    return { allowed: false, retryAfterSeconds };
  }

  recent.push(now);
  store.set(key, { timestamps: recent });
  return { allowed: true, retryAfterSeconds: 0 };
}

function pruneRecentSubmissions(now: number) {
  for (const [hash, timestamp] of recentSubmissions.entries()) {
    if (now - timestamp >= DUPLICATE_WINDOW_MS) {
      recentSubmissions.delete(hash);
    }
  }
}

function createSubmissionFingerprint(
  email: string,
  subject: string,
  message: string
): string {
  const normalized = JSON.stringify([
    email.toLowerCase(),
    subject.toLowerCase(),
    message,
  ]);

  return crypto.createHash("sha256").update(normalized).digest("hex");
}

export async function POST(request: NextRequest) {
  const now = Date.now();
  const clientIp = getClientIp(request);

  // 1. General request flood protection
  const requestLimit = checkRateLimit(
    requestBuckets,
    clientIp,
    MAX_REQUESTS_PER_WINDOW,
    RATE_LIMIT_WINDOW_MS,
    now
  );

  if (!requestLimit.allowed) {
    return jsonResponse(
      {
        success: false,
        error: "Too many requests. Please wait a few minutes and try again.",
      },
      429,
      { "Retry-After": String(requestLimit.retryAfterSeconds) }
    );
  }

  // 2. Validate Content-Type and declared payload size
  const contentType = request.headers.get("content-type") ?? "";
  if (!contentType.toLowerCase().includes("application/json")) {
    return jsonResponse(
      {
        success: false,
        error: "Content-Type must be application/json.",
      },
      415
    );
  }

  const contentLengthHeader = request.headers.get("content-length");
  if (contentLengthHeader) {
    const declaredLength = Number(contentLengthHeader);
    if (
      Number.isFinite(declaredLength) &&
      declaredLength > MAX_CONTACT_PAYLOAD_BYTES
    ) {
      return jsonResponse(
        {
          success: false,
          error: "Request payload is too large.",
        },
        413
      );
    }
  }

  // 3. Read and size-check raw body, then parse JSON safely
  let rawBody: string;
  try {
    rawBody = await request.text();
  } catch {
    return jsonResponse(
      {
        success: false,
        error: "Invalid request body.",
      },
      400
    );
  }

  if (Buffer.byteLength(rawBody, "utf8") > MAX_CONTACT_PAYLOAD_BYTES) {
    return jsonResponse(
      {
        success: false,
        error: "Request payload is too large.",
      },
      413
    );
  }

  let parsedBody: unknown;
  try {
    parsedBody = JSON.parse(rawBody);
  } catch {
    return jsonResponse(
      {
        success: false,
        error: "Malformed JSON payload.",
      },
      400
    );
  }

  if (!parsedBody || typeof parsedBody !== "object" || Array.isArray(parsedBody)) {
    return jsonResponse(
      {
        success: false,
        error: "Invalid contact submission payload.",
      },
      400
    );
  }

  const rawRecord = parsedBody as Record<string, unknown>;

  // 4. Honeypot check (never report success for triggered honeypots)
  if (
    typeof rawRecord.website === "string" &&
    rawRecord.website.trim().length > 0
  ) {
    console.warn("[contact] Honeypot triggered from IP:", clientIp);
    return jsonResponse(
      {
        success: false,
        error: GENERIC_ERROR_MESSAGE,
      },
      400
    );
  }

  // 5. Server-side schema validation
  const validation = contactSchema.safeParse({
    name: rawRecord.name,
    email: rawRecord.email,
    subject: rawRecord.subject,
    message: rawRecord.message,
    website: typeof rawRecord.website === "string" ? rawRecord.website : undefined,
  });

  if (!validation.success) {
    const fieldErrors: Record<string, string> = {};
    for (const issue of validation.error.issues) {
      const field = issue.path[0];
      if (typeof field === "string" && !fieldErrors[field]) {
        fieldErrors[field] = issue.message;
      }
    }

    return jsonResponse(
      {
        success: false,
        error:
          validation.error.issues[0]?.message ??
          "Please check your form inputs and try again.",
        fieldErrors,
      },
      400
    );
  }

  // 6. Sanitize validated inputs
  const name = sanitizeSingleLine(validation.data.name);
  const email = sanitizeSingleLine(validation.data.email);
  const subject = sanitizeSingleLine(validation.data.subject);
  const message = sanitizeMessage(validation.data.message);

  // Re-verify lengths after sanitization
  const postSanitize = contactSchema.safeParse({
    name,
    email,
    subject,
    message,
  });

  if (!postSanitize.success) {
    return jsonResponse(
      {
        success: false,
        error:
          postSanitize.error.issues[0]?.message ??
          "Please check your form inputs and try again.",
      },
      400
    );
  }

  // 7. Duplicate submission protection
  pruneRecentSubmissions(now);
  const fingerprint = createSubmissionFingerprint(email, subject, message);

  if (
    inFlightSubmissions.has(fingerprint) ||
    recentSubmissions.has(fingerprint)
  ) {
    return jsonResponse(
      {
        success: false,
        error:
          "This message was already submitted. Please wait a couple of minutes before sending again.",
      },
      409
    );
  }

  // 8. Per-IP email sending rate limit
  const sendLimit = checkRateLimit(
    emailSendBuckets,
    clientIp,
    MAX_EMAILS_PER_WINDOW,
    RATE_LIMIT_WINDOW_MS,
    now
  );

  if (!sendLimit.allowed) {
    return jsonResponse(
      {
        success: false,
        error:
          "You have reached the message limit. Please wait a few minutes before sending another message.",
      },
      429,
      { "Retry-After": String(sendLimit.retryAfterSeconds) }
    );
  }

  // 9. Verify server-side Resend environment configuration
  const apiKey = process.env.RESEND_API_KEY?.trim();
  const toEmail = process.env.CONTACT_TO_EMAIL?.trim();
  const fromEmail = process.env.CONTACT_FROM_EMAIL?.trim();

  if (!apiKey || !toEmail || !fromEmail) {
    console.error("[contact] Missing required Resend environment configuration.", {
      hasApiKey: Boolean(apiKey),
      hasToEmail: Boolean(toEmail),
      hasFromEmail: Boolean(fromEmail),
    });

    return jsonResponse(
      {
        success: false,
        error: GENERIC_ERROR_MESSAGE,
      },
      503
    );
  }

  // 10. Build email and deliver via Resend
  const renderedEmail = buildContactEmail({
    name,
    email,
    subject,
    message,
    submittedAt: new Date(),
  });

  inFlightSubmissions.add(fingerprint);

  try {
    const resend = new Resend(apiKey);
    const { data, error } = await resend.emails.send({
      from: fromEmail,
      to: toEmail,
      replyTo: email,
      subject: renderedEmail.subject,
      html: renderedEmail.html,
      text: renderedEmail.text,
    });

    if (error || !data?.id) {
      console.error("[contact] Resend API rejected email delivery:", {
        name: error?.name,
        message: error?.message,
        statusCode: (error as { statusCode?: number } | null)?.statusCode,
      });

      return jsonResponse(
        {
          success: false,
          error: GENERIC_ERROR_MESSAGE,
        },
        502
      );
    }

    recentSubmissions.set(fingerprint, Date.now());

    return jsonResponse(
      {
        success: true,
        message: SUCCESS_MESSAGE,
      },
      200
    );
  } catch (err) {
    console.error("[contact] Unexpected error while sending email via Resend:", err);

    return jsonResponse(
      {
        success: false,
        error: GENERIC_ERROR_MESSAGE,
      },
      502
    );
  } finally {
    inFlightSubmissions.delete(fingerprint);
  }
}
