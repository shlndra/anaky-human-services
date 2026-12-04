import crypto from "node:crypto";

export function generateQuoteReferenceId(): string {
  const randomCode = crypto.randomBytes(3).toString("hex").toUpperCase();
  return `AHS-QT-${randomCode}`;
}

export function generateDriverReferenceId(): string {
  const randomCode = crypto.randomBytes(3).toString("hex").toUpperCase();
  return `AHS-DRV-${randomCode}`;
}

export async function forwardQuoteToWebhook(
  payload: Record<string, unknown>
): Promise<{ forwarded: boolean }> {
  return forwardToWebhook("QUOTE_WEBHOOK_URL", payload);
}

export async function forwardDriverProfileToWebhook(
  payload: Record<string, unknown>
): Promise<{ forwarded: boolean }> {
  return forwardToWebhook("DRIVER_WEBHOOK_URL", payload);
}

async function forwardToWebhook(
  envKey: "QUOTE_WEBHOOK_URL" | "DRIVER_WEBHOOK_URL",
  payload: Record<string, unknown>
): Promise<{ forwarded: boolean }> {
  const url = process.env[envKey];
  if (!url) {
    return { forwarded: false };
  }

  try {
    const res = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload),
      signal: AbortSignal.timeout(4500),
    });
    return { forwarded: res.ok };
  } catch {
    return { forwarded: false };
  }
}
