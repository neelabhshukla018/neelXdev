import { CONTACT_CONTENT } from "../constants/contact";
import type { ContactFormData, SendEmailResult } from "../types/contact";

interface ContactApiResponse {
  success?: boolean;
  message?: string;
  error?: string;
  fieldErrors?: Partial<Record<keyof ContactFormData, string>>;
}

export const sendEmail = async (
  data: ContactFormData
): Promise<SendEmailResult> => {
  try {
    const response = await fetch("/api/contact", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
      },
      body: JSON.stringify({
        name: data.name,
        email: data.email,
        subject: data.subject,
        message: data.message,
        website: data.website ?? "",
      }),
    });

    let payload: ContactApiResponse | null = null;
    try {
      payload = (await response.json()) as ContactApiResponse;
    } catch {
      payload = null;
    }

    if (response.ok && payload?.success === true) {
      return {
        success: true,
        message: payload.message ?? CONTACT_CONTENT.successDescription,
      };
    }

    return {
      success: false,
      message: payload?.error ?? CONTACT_CONTENT.errorMessage,
      fieldErrors: payload?.fieldErrors,
    };
  } catch {
    return {
      success: false,
      message: CONTACT_CONTENT.errorMessage,
    };
  }
};
