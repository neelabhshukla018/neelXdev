import { escapeHtml } from "./contact-validation";

export interface ContactEmailPayload {
  name: string;
  email: string;
  subject: string;
  message: string;
  submittedAt: Date;
}

export interface RenderedContactEmail {
  subject: string;
  html: string;
  text: string;
}

/**
 * Formats a UTC and local-friendly submission timestamp for email readability.
 */
function formatSubmissionTimestamp(date: Date): string {
  const utcFormatted = new Intl.DateTimeFormat("en-US", {
    dateStyle: "full",
    timeStyle: "medium",
    timeZone: "UTC",
  }).format(date);

  return `${utcFormatted} UTC (${date.toISOString()})`;
}

/**
 * Builds both the styled HTML email and plain-text fallback for portfolio contact inquiries.
 * All visitor-supplied fields are escaped prior to HTML interpolation.
 */
export function buildContactEmail(
  payload: ContactEmailPayload
): RenderedContactEmail {
  const formattedTime = formatSubmissionTimestamp(payload.submittedAt);

  const safeName = escapeHtml(payload.name);
  const safeEmail = escapeHtml(payload.email);
  const safeSubject = escapeHtml(payload.subject);
  const safeMessageHtml = escapeHtml(payload.message).replace(/\n/g, "<br />");
  const safeTimestamp = escapeHtml(formattedTime);
  const safeMailtoHref = escapeHtml(`mailto:${payload.email}`);

  const emailSubject = `Portfolio Contact: ${payload.subject}`;

  const text = [
    "New Portfolio Contact Message",
    "",
    `Name: ${payload.name}`,
    `Email: ${payload.email}`,
    `Subject: ${payload.subject}`,
    `Submitted: ${formattedTime}`,
    "",
    "Message:",
    payload.message,
  ].join("\n");

  const html = `<!DOCTYPE html>
<html lang="en">
  <head>
    <meta charset="UTF-8" />
    <meta name="viewport" content="width=device-width, initial-scale=1.0" />
    <title>New Portfolio Contact Message</title>
  </head>
  <body style="margin:0;padding:0;background-color:#FAF9F6;color:#262624;font-family:-apple-system,BlinkMacSystemFont,'Segoe UI',Roboto,Helvetica,Arial,sans-serif;">
    <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="background-color:#FAF9F6;padding:32px 16px;">
      <tr>
        <td align="center">
          <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="max-width:600px;background-color:#FFFFFF;border:1px solid #E5E0D8;border-radius:16px;overflow:hidden;">
            <tr>
              <td style="background-color:#F0EAE0;border-bottom:1px solid #E5E0D8;padding:24px 28px;">
                <p style="margin:0 0 6px 0;font-size:12px;font-weight:600;letter-spacing:0.08em;text-transform:uppercase;color:#D97757;">
                  Portfolio Inquiry
                </p>
                <h1 style="margin:0;font-size:22px;line-height:1.3;font-weight:600;color:#262624;">
                  New Portfolio Contact Message
                </h1>
              </td>
            </tr>

            <tr>
              <td style="padding:28px;">
                <table role="presentation" width="100%" cellspacing="0" cellpadding="0" border="0" style="border-collapse:collapse;margin-bottom:24px;">
                  <tr>
                    <td style="padding:10px 0;border-bottom:1px solid #E5E0D8;width:110px;font-size:13px;font-weight:600;color:#827D75;vertical-align:top;">
                      Name:
                    </td>
                    <td style="padding:10px 0;border-bottom:1px solid #E5E0D8;font-size:14px;color:#262624;vertical-align:top;">
                      ${safeName}
                    </td>
                  </tr>
                  <tr>
                    <td style="padding:10px 0;border-bottom:1px solid #E5E0D8;width:110px;font-size:13px;font-weight:600;color:#827D75;vertical-align:top;">
                      Email:
                    </td>
                    <td style="padding:10px 0;border-bottom:1px solid #E5E0D8;font-size:14px;color:#262624;vertical-align:top;">
                      <a href="${safeMailtoHref}" style="color:#D97757;text-decoration:none;font-weight:500;">${safeEmail}</a>
                    </td>
                  </tr>
                  <tr>
                    <td style="padding:10px 0;border-bottom:1px solid #E5E0D8;width:110px;font-size:13px;font-weight:600;color:#827D75;vertical-align:top;">
                      Subject:
                    </td>
                    <td style="padding:10px 0;border-bottom:1px solid #E5E0D8;font-size:14px;font-weight:600;color:#262624;vertical-align:top;">
                      ${safeSubject}
                    </td>
                  </tr>
                  <tr>
                    <td style="padding:10px 0;border-bottom:1px solid #E5E0D8;width:110px;font-size:13px;font-weight:600;color:#827D75;vertical-align:top;">
                      Submitted:
                    </td>
                    <td style="padding:10px 0;border-bottom:1px solid #E5E0D8;font-size:13px;color:#827D75;vertical-align:top;">
                      ${safeTimestamp}
                    </td>
                  </tr>
                </table>

                <div>
                  <p style="margin:0 0 10px 0;font-size:13px;font-weight:600;color:#827D75;text-transform:uppercase;letter-spacing:0.06em;">
                    Message:
                  </p>
                  <div style="background-color:#FAF9F6;border:1px solid #E5E0D8;border-radius:12px;padding:18px 20px;font-size:14px;line-height:1.65;color:#262624;word-break:break-word;">
                    ${safeMessageHtml}
                  </div>
                </div>
              </td>
            </tr>

            <tr>
              <td style="background-color:#FAF9F6;border-top:1px solid #E5E0D8;padding:16px 28px;font-size:12px;line-height:1.5;color:#827D75;">
                Reply directly to this email to respond to ${safeName} (${safeEmail}).
              </td>
            </tr>
          </table>
        </td>
      </tr>
    </table>
  </body>
</html>`;

  return {
    subject: emailSubject,
    html,
    text,
  };
}
