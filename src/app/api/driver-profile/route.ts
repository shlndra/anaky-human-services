import { metric } from "@vercel/functions";
import { COMPANY_INFO } from "@/data/company";
import {
  forwardDriverProfileToWebhook,
  generateDriverReferenceId,
} from "@/lib/store";
import { validateDriverProfilePayload } from "@/lib/validation";

export async function POST(request: Request) {
  const startedAt = performance.now();

  try {
    const body = await request.json().catch(() => null);
    const result = validateDriverProfilePayload(body);

    if (!result.ok || !result.data) {
      metric("driver_profile.submitted", 1, { outcome: "validation_error" });
      return Response.json(
        {
          ok: false,
          error: result.error || "Invalid driver profile submission.",
          fieldErrors: result.fieldErrors || {},
        },
        { status: 400 }
      );
    }

    const profileId = generateDriverReferenceId();
    const submittedAt = new Date().toISOString();
    const {
      fullName,
      email,
      phone,
      cityZip,
      preferredAreas,
      vehicleType,
      vehicleDetails,
      licenseStatus,
      availability,
      experienceNotes,
    } = result.data;

    const emailSubject = `Driver Interest Profile (${profileId}) — ${fullName} (${cityZip})`;
    const emailBody = [
      `Driver Profile Reference: ${profileId}`,
      `Full Name: ${fullName}`,
      `Email: ${email}`,
      `Phone: ${phone}`,
      `Home City / ZIP: ${cityZip}`,
      `Preferred Ohio Service Areas: ${preferredAreas.join(", ")}`,
      `Vehicle Type: ${vehicleType}`,
      `Vehicle Year / Make / Model: ${vehicleDetails}`,
      `Driver's License Status: ${licenseStatus}`,
      `Availability: ${availability.join(", ")}`,
      ...(experienceNotes ? [`Experience & Notes: ${experienceNotes}`] : []),
      `Informational Notice Acknowledged: Yes`,
      `Submitted At: ${submittedAt}`,
    ].join("\n");

    const mailtoUrl = `mailto:${COMPANY_INFO.contact.email}?subject=${encodeURIComponent(
      emailSubject
    )}&body=${encodeURIComponent(emailBody)}`;

    const webhook = await forwardDriverProfileToWebhook({
      profileId,
      submittedAt,
      ...result.data,
    });

    metric("driver_profile.submitted", 1, { outcome: "success" });

    return Response.json({
      ok: true,
      profileId,
      submittedAt,
      summaryText: emailBody,
      mailtoUrl,
      webhookForwarded: webhook.forwarded,
    });
  } catch {
    metric("driver_profile.submitted", 1, { outcome: "error" });
    return Response.json(
      {
        ok: false,
        error:
          "Unable to submit your driver profile right now. Please try again shortly.",
      },
      { status: 500 }
    );
  } finally {
    metric("driver_profile.duration_ms", performance.now() - startedAt);
  }
}
