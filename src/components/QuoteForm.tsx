"use client";

import { useState } from "react";
import {
  CheckCircle2,
  Copy,
  Loader2,
  Mail,
  Send,
  ShieldCheck,
} from "lucide-react";
import { COMPANY_INFO, SERVICE_AREAS } from "@/data/company";
import { useQuoteLocation } from "@/components/QuoteLocationContext";

interface QuoteSuccess {
  quoteId: string;
  summaryText: string;
  mailtoUrl: string;
}

export function QuoteForm() {
  const { selectedLocation, setSelectedLocation } = useQuoteLocation();

  const [facilityName, setFacilityName] = useState("");
  const [contactName, setContactName] = useState("");
  const [phoneOrEmail, setPhoneOrEmail] = useState("");
  const [deliveryDetails, setDeliveryDetails] = useState("");

  const [submitting, setSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [success, setSuccess] = useState<QuoteSuccess | null>(null);
  const [copied, setCopied] = useState(false);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSubmitting(true);
    setErrorMessage(null);
    setFieldErrors({});

    try {
      const response = await fetch("/api/quote", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          facilityName,
          contactName,
          phoneOrEmail,
          location: selectedLocation,
          deliveryDetails,
        }),
      });

      const data = await response.json();

      if (!response.ok || !data.ok) {
        setErrorMessage(
          data.error || "Please review the fields below and try again."
        );
        setFieldErrors(data.fieldErrors || {});
        return;
      }

      setSuccess({
        quoteId: data.quoteId,
        summaryText: data.summaryText,
        mailtoUrl: data.mailtoUrl,
      });
      setFacilityName("");
      setContactName("");
      setPhoneOrEmail("");
      setDeliveryDetails("");
    } catch {
      setErrorMessage(
        "Network error submitting your request. Please call (646) 300-4901 or email anakyhhs@gmail.com."
      );
    } finally {
      setSubmitting(false);
    }
  }

  async function handleCopySummary() {
    if (!success) return;
    try {
      await navigator.clipboard.writeText(success.summaryText);
      setCopied(true);
      setTimeout(() => setCopied(false), 2400);
    } catch {
      // Clipboard may be unavailable in restricted contexts
    }
  }

  if (success) {
    return (
      <div className="rounded-3xl border border-[#A7F3D0] bg-white p-6 shadow-sm sm:p-8">
        <div className="flex items-start gap-3">
          <div className="inline-flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-[#ECFDF5] text-[#059669]">
            <CheckCircle2 className="h-6 w-6" />
          </div>
          <div>
            <p className="text-xs font-bold uppercase tracking-wider text-[#059669]">
              Quote Request Logged
            </p>
            <h3 className="font-display text-2xl font-bold text-[#0A192F]">
              Reference {success.quoteId}
            </h3>
            <p className="mt-1 text-sm text-[#475569]">
              Thank you. Our dispatch coordination desk will follow up promptly
              regarding your facility route. For immediate STAT scheduling, call{" "}
              <a
                href={`tel:${COMPANY_INFO.contact.officeTel}`}
                className="font-bold text-[#0A192F] underline"
              >
                {COMPANY_INFO.contact.officeDisplay}
              </a>
              .
            </p>
          </div>
        </div>

        <pre className="mt-5 overflow-x-auto whitespace-pre-wrap rounded-2xl border border-[#DBE5EE] bg-[#F6F9FB] p-4 font-sans text-xs leading-relaxed text-[#334155]">
          {success.summaryText}
        </pre>

        <div className="mt-5 flex flex-wrap gap-3">
          <a
            href={success.mailtoUrl}
            className="inline-flex items-center gap-2 rounded-full bg-[#059669] px-5 py-2.5 text-xs font-bold text-white transition hover:bg-[#047857]"
          >
            <Mail className="h-4 w-4" />
            Send Copy via Email ({COMPANY_INFO.contact.email})
          </a>
          <button
            type="button"
            onClick={handleCopySummary}
            className="inline-flex items-center gap-2 rounded-full border border-[#DBE5EE] bg-white px-5 py-2.5 text-xs font-bold text-[#0A192F] transition hover:border-[#059669]"
          >
            <Copy className="h-4 w-4" />
            {copied ? "Copied!" : "Copy Summary"}
          </button>
          <button
            type="button"
            onClick={() => setSuccess(null)}
            className="inline-flex items-center rounded-full px-4 py-2.5 text-xs font-bold text-[#475569] hover:text-[#0A192F]"
          >
            Submit Another Request
          </button>
        </div>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      noValidate
      className="rounded-3xl border border-[#DBE5EE] bg-white p-6 shadow-sm sm:p-8"
    >
      <div className="mb-6 flex flex-wrap items-center justify-between gap-2 border-b border-[#DBE5EE] pb-4">
        <div>
          <p className="text-xs font-bold uppercase tracking-wider text-[#059669]">
            Fast Facility Onboarding
          </p>
          <h3 className="font-display text-2xl font-bold text-[#0A192F]">
            Request a Delivery Quote
          </h3>
        </div>
        <span className="inline-flex items-center gap-1.5 rounded-full bg-[#ECFDF5] px-3 py-1 text-[11px] font-bold text-[#047857]">
          <ShieldCheck className="h-3.5 w-3.5" />
          HIPAA &amp; OSHA Ready
        </span>
      </div>

      {errorMessage ? (
        <div
          role="alert"
          className="mb-5 rounded-2xl border border-red-200 bg-red-50 px-4 py-3 text-xs font-semibold text-red-700"
        >
          {errorMessage}
        </div>
      ) : null}

      <div className="grid gap-4 sm:grid-cols-2">
        {/* Field 1: Facility/Company Name */}
        <div className="sm:col-span-2">
          <label
            htmlFor="facilityName"
            className="mb-1.5 block text-xs font-bold uppercase tracking-wide text-[#0A192F]"
          >
            Facility / Company Name <span className="text-[#059669]">*</span>
          </label>
          <input
            id="facilityName"
            name="facilityName"
            type="text"
            required
            placeholder="e.g., Maplewood Skilled Nursing & Assisted Living"
            value={facilityName}
            onChange={(e) => setFacilityName(e.target.value)}
            className="w-full rounded-xl border border-[#CBD5E1] bg-[#F8FAFC] px-4 py-3 text-sm text-[#0A192F] placeholder:text-[#94A3B8] focus:border-[#059669] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#059669]/20"
          />
          {fieldErrors.facilityName ? (
            <p className="mt-1 text-xs font-medium text-red-600">
              {fieldErrors.facilityName}
            </p>
          ) : null}
        </div>

        {/* Field 2: Contact Name */}
        <div>
          <label
            htmlFor="contactName"
            className="mb-1.5 block text-xs font-bold uppercase tracking-wide text-[#0A192F]"
          >
            Contact Name <span className="text-[#059669]">*</span>
          </label>
          <input
            id="contactName"
            name="contactName"
            type="text"
            required
            placeholder="e.g., Director of Nursing / Coordinator"
            value={contactName}
            onChange={(e) => setContactName(e.target.value)}
            className="w-full rounded-xl border border-[#CBD5E1] bg-[#F8FAFC] px-4 py-3 text-sm text-[#0A192F] placeholder:text-[#94A3B8] focus:border-[#059669] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#059669]/20"
          />
          {fieldErrors.contactName ? (
            <p className="mt-1 text-xs font-medium text-red-600">
              {fieldErrors.contactName}
            </p>
          ) : null}
        </div>

        {/* Field 3: Phone / Email */}
        <div>
          <label
            htmlFor="phoneOrEmail"
            className="mb-1.5 block text-xs font-bold uppercase tracking-wide text-[#0A192F]"
          >
            Phone or Email <span className="text-[#059669]">*</span>
          </label>
          <input
            id="phoneOrEmail"
            name="phoneOrEmail"
            type="text"
            required
            placeholder="(330) 555-0199 or admin@facility.org"
            value={phoneOrEmail}
            onChange={(e) => setPhoneOrEmail(e.target.value)}
            className="w-full rounded-xl border border-[#CBD5E1] bg-[#F8FAFC] px-4 py-3 text-sm text-[#0A192F] placeholder:text-[#94A3B8] focus:border-[#059669] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#059669]/20"
          />
          {fieldErrors.phoneOrEmail ? (
            <p className="mt-1 text-xs font-medium text-red-600">
              {fieldErrors.phoneOrEmail}
            </p>
          ) : null}
        </div>

        {/* Field 4: Location */}
        <div className="sm:col-span-2">
          <label
            htmlFor="location"
            className="mb-1.5 block text-xs font-bold uppercase tracking-wide text-[#0A192F]"
          >
            Location (Ohio Service Area){" "}
            <span className="text-[#059669]">*</span>
          </label>
          <select
            id="location"
            name="location"
            value={selectedLocation}
            onChange={(e) => setSelectedLocation(e.target.value)}
            className="w-full rounded-xl border border-[#CBD5E1] bg-[#F8FAFC] px-4 py-3 text-sm font-medium text-[#0A192F] focus:border-[#059669] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#059669]/20"
          >
            {SERVICE_AREAS.map((area) => (
              <option key={area.id} value={area.displayName}>
                {area.displayName} — {area.county}
              </option>
            ))}
            <option value="Multiple Ohio Facilities / Custom Route">
              Multiple Ohio Facilities / Custom Route
            </option>
          </select>
          {fieldErrors.location ? (
            <p className="mt-1 text-xs font-medium text-red-600">
              {fieldErrors.location}
            </p>
          ) : null}
        </div>

        {/* Field 5: Delivery Details */}
        <div className="sm:col-span-2">
          <label
            htmlFor="deliveryDetails"
            className="mb-1.5 block text-xs font-bold uppercase tracking-wide text-[#0A192F]"
          >
            Delivery Details <span className="text-[#059669]">*</span>
          </label>
          <textarea
            id="deliveryDetails"
            name="deliveryDetails"
            rows={4}
            required
            placeholder="Share preferred delivery windows, daily medication cycle volume, STAT frequency, or Polaris Rx receiving notes (no patient PHI needed)."
            value={deliveryDetails}
            onChange={(e) => setDeliveryDetails(e.target.value)}
            className="w-full rounded-xl border border-[#CBD5E1] bg-[#F8FAFC] px-4 py-3 text-sm text-[#0A192F] placeholder:text-[#94A3B8] focus:border-[#059669] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#059669]/20"
          />
          {fieldErrors.deliveryDetails ? (
            <p className="mt-1 text-xs font-medium text-red-600">
              {fieldErrors.deliveryDetails}
            </p>
          ) : null}
        </div>
      </div>

      <div className="mt-6 flex flex-col items-start justify-between gap-3 sm:flex-row sm:items-center">
        <p className="text-[11px] leading-snug text-[#64748B]">
          Please omit protected patient names/PHI in web quote inquiries.
        </p>
        <button
          type="submit"
          disabled={submitting}
          className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#059669] px-7 py-3.5 text-sm font-bold text-white shadow-sm transition hover:bg-[#047857] disabled:cursor-not-allowed disabled:opacity-70 sm:w-auto"
        >
          {submitting ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" />
              Submitting Quote...
            </>
          ) : (
            <>
              <Send className="h-4 w-4" />
              Submit Quote Request
            </>
          )}
        </button>
      </div>
    </form>
  );
}
