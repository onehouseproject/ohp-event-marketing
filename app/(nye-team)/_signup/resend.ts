// Sends one email through Resend (api.resend.com).

import type { Email } from "./emails.ts";

const TIMEOUT_MS = 8000;

/** Thrown when Resend doesn't accept an email. The message holds the status, never an address. */
export class ResendError extends Error {
  constructor(status: number | string) {
    super(`Resend POST /emails failed: ${status}`);
    this.name = "ResendError";
  }
}

export async function sendEmail({
  apiKey,
  fetch,
  from,
  email,
  idempotencyKey,
}: {
  apiKey: string;
  fetch: typeof globalThis.fetch;
  from: string;
  email: Email;
  /** Resend sends one email per key for 24 hours, so a retried signup can't send it twice. */
  idempotencyKey: string;
}): Promise<void> {
  let response: Response;
  try {
    response = await fetch("https://api.resend.com/emails", {
      method: "POST",
      headers: {
        Authorization: `Bearer ${apiKey}`,
        "Content-Type": "application/json",
        "Idempotency-Key": idempotencyKey,
      },
      body: JSON.stringify({
        from,
        to: email.to,
        reply_to: email.replyTo,
        subject: email.subject,
        text: email.text,
        html: email.html,
      }),
      signal: AbortSignal.timeout(TIMEOUT_MS),
    });
  } catch {
    throw new ResendError("network error or timeout");
  }
  if (!response.ok) throw new ResendError(response.status);
}
