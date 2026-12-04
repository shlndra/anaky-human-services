import { metric } from "@vercel/functions";
import { COMPANY_INFO } from "@/data/company";
import { forwardQuoteToWebhook, generateQuoteReferenceId } from "@/lib/store";
import { validateQuotePayload } from "@/lib/validation";

export async function POST(request: Request) {
  const startedAt = performance.now();

  try {
    const body = await request.json().catch(() => null);
    const result = validateQuotePayload(body);

    if (!result.ok || !result.data) {
      metric("quote_request.submitted", 1, { outcome: "validation_error" });
      return Response.json(
        {
          ok: false,
          error: result.error || "Invalid quote request.",
          fieldErrors: result.fieldErrors || {},
        },
        { status: 400 }
      );
    }

    const quoteId = generateQuoteReferenceId();
    const submittedAt = new Date().toISOString();
    const {
      facilityName,
      contactName,
      phoneOrEmail,
      location,
      deliveryDetails,
    } = result.data;

    const emailSubject = `Delivery Quote Request (${quoteId}) — ${facilityName} (${location})`;
    const emailBody = [
      `Quote Reference: ${quoteId}`,
      `Facility / Company: ${facilityName}`,
      `Contact Name: ${contactName}`,
      `Phone / Email: ${phoneOrEmail}`,
      `Ohio Service Location: ${location}`,
      `Delivery Details: ${deliveryDetails}`,
      `Submitted At: ${submittedAt}`,
    ].join("\n");

    const mailtoUrl = `mailto:${COMPANY_INFO.contact.email}?subject=${encodeURIComponent(
      emailSubject
    )}&body=${encodeURIComponent(emailBody)}`;

    const webhook = await forwardQuoteToWebhook({
      quoteId,
      submittedAt,
      ...result.data,
    });

    metric("quote_request.submitted", 1, { outcome: "success" });

    return Response.json({
      ok: true,
      quoteId,
      submittedAt,
      summaryText: emailBody,
      mailtoUrl,
      webhookForwarded: webhook.forwarded,
    });
  } catch {
    metric("quote_request.submitted", 1, { outcome: "error" });
    return Response.json(
      {
        ok: false,
        error: "Unable to process your quote request right now. Please call our dispatch office directly.",
      },
      { status: 500 }
    );
  } finally {
    metric("quote_request.duration_ms", performance.now() - startedAt);
  }
}
