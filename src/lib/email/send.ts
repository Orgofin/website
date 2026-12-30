import { env } from "@/env";

const TIMEOUT_MS = 8_000;

export type Email = { to: string; subject: string; text: string };

/**
 * Send one plain-text email through Resend's HTTP API. Server only.
 *
 * Returns false instead of throwing, and logs the HTTP status only: a
 * provider's error body can repeat the recipient's address.
 */
export async function sendEmail({ to, subject, text }: Email) {
  if (!env.RESEND_API_KEY || !env.EMAIL_FROM) {
    console.error("sendEmail: RESEND_API_KEY or EMAIL_FROM is not set");
    return false;
  }
  try {
    const response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${env.RESEND_API_KEY}`,
        "Content-Type": "application/json",
      },
      body: JSON.stringify({ from: env.EMAIL_FROM, to: [to], subject, text }),
      signal: AbortSignal.timeout(TIMEOUT_MS),
    });
    if (!response.ok) console.error("sendEmail: rejected", response.status);
    return response.ok;
  } catch {
    console.error("sendEmail: provider unreachable");
    return false;
  }
}
