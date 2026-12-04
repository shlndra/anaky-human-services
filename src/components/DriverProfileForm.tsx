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
import {
  DRIVER_AVAILABILITY_OPTIONS,
  DRIVER_LICENSE_OPTIONS,
  DRIVER_VEHICLE_TYPES,
} from "@/lib/validation";

interface DriverProfileSuccess {
  profileId: string;
  summaryText: string;
  mailtoUrl: string;
}

const AREA_OPTIONS = [
  ...SERVICE_AREAS.map((area) => area.displayName),
  "Flexible / Multiple Ohio Corridors",
];

export function DriverProfileForm() {
  const [fullName, setFullName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [cityZip, setCityZip] = useState("");
  const [preferredAreas, setPreferredAreas] = useState<string[]>([]);
  const [vehicleType, setVehicleType] = useState<string>(
    DRIVER_VEHICLE_TYPES[1]
  );
  const [vehicleDetails, setVehicleDetails] = useState("");
  const [licenseStatus, setLicenseStatus] = useState<string>(
    DRIVER_LICENSE_OPTIONS[0]
  );
  const [availability, setAvailability] = useState<string[]>([]);
  const [experienceNotes, setExperienceNotes] = useState("");
  const [acknowledgedNotice, setAcknowledgedNotice] = useState(false);

  const [submitting, setSubmitting] = useState(false);
  const [errorMessage, setErrorMessage] = useState<string | null>(null);
  const [fieldErrors, setFieldErrors] = useState<Record<string, string>>({});
  const [success, setSuccess] = useState<DriverProfileSuccess | null>(null);
  const [copied, setCopied] = useState(false);

  function toggleSelection(
    list: string[],
    setter: React.Dispatch<React.SetStateAction<string[]>>,
    value: string
  ) {
    setter(
      list.includes(value)
        ? list.filter((item) => item !== value)
        : [...list, value]
    );
  }

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setSubmitting(true);
    setErrorMessage(null);
    setFieldErrors({});

    try {
      const response = await fetch("/api/driver-profile", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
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
          acknowledgedNotice,
        }),
      });

      const data = await response.json();

      if (!response.ok || !data.ok) {
        setErrorMessage(
          data.error || "Please complete all required (*) fields."
        );
        setFieldErrors(data.fieldErrors || {});
        return;
      }

      setSuccess({
        profileId: data.profileId,
        summaryText: data.summaryText,
        mailtoUrl: data.mailtoUrl,
      });
      setFullName("");
      setEmail("");
      setPhone("");
      setCityZip("");
      setPreferredAreas([]);
      setVehicleDetails("");
      setAvailability([]);
      setExperienceNotes("");
      setAcknowledgedNotice(false);
    } catch {
      setErrorMessage(
        "Unable to submit your driver profile right now. Please try again shortly."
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
      // Clipboard may be restricted in some browsers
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
              Driver Interest Profile Received
            </p>
            <h3 className="font-display text-2xl font-bold text-[#0A192F]">
              Reference {success.profileId}
            </h3>
            <p className="mt-1.5 text-sm leading-relaxed text-[#475569]">
              Thank you for submitting your driver profile. If contracted route
              capacity opens in your Ohio service area, a member of our team
              will reach out directly. Reminder: phone calls regarding driver
              profiles are not accepted.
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
            Email Copy to {COMPANY_INFO.contact.email}
          </a>
          <button
            type="button"
            onClick={handleCopySummary}
            className="inline-flex items-center gap-2 rounded-full border border-[#DBE5EE] bg-white px-5 py-2.5 text-xs font-bold text-[#0A192F] transition hover:border-[#059669]"
          >
            <Copy className="h-4 w-4" />
            {copied ? "Copied!" : "Copy Profile Summary"}
          </button>
          <button
            type="button"
            onClick={() => setSuccess(null)}
            className="inline-flex items-center rounded-full px-4 py-2.5 text-xs font-bold text-[#475569] hover:text-[#0A192F]"
          >
            Submit Another Profile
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
            Independent Contractor Interest
          </p>
          <h2 className="font-display text-2xl font-bold text-[#0A192F]">
            Submit Your Driver Profile
          </h2>
        </div>
        <span className="inline-flex items-center gap-1.5 rounded-full bg-[#EDF3F7] px-3 py-1 text-[11px] font-bold text-[#0A192F]">
          <ShieldCheck className="h-3.5 w-3.5 text-[#059669]" />
          ( * ) Required Fields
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

      <div className="grid gap-5 sm:grid-cols-2">
        {/* Full Name */}
        <div>
          <label
            htmlFor="driverFullName"
            className="mb-1.5 block text-xs font-bold uppercase tracking-wide text-[#0A192F]"
          >
            Full Name <span className="text-[#059669]">*</span>
          </label>
          <input
            id="driverFullName"
            name="fullName"
            type="text"
            required
            placeholder="First and Last Name"
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            className="w-full rounded-xl border border-[#CBD5E1] bg-[#F8FAFC] px-4 py-3 text-sm text-[#0A192F] placeholder:text-[#94A3B8] focus:border-[#059669] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#059669]/20"
          />
          {fieldErrors.fullName ? (
            <p className="mt-1 text-xs font-medium text-red-600">
              {fieldErrors.fullName}
            </p>
          ) : null}
        </div>

        {/* Email */}
        <div>
          <label
            htmlFor="driverEmail"
            className="mb-1.5 block text-xs font-bold uppercase tracking-wide text-[#0A192F]"
          >
            Email Address <span className="text-[#059669]">*</span>
          </label>
          <input
            id="driverEmail"
            name="email"
            type="email"
            required
            placeholder="driver@example.com"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className="w-full rounded-xl border border-[#CBD5E1] bg-[#F8FAFC] px-4 py-3 text-sm text-[#0A192F] placeholder:text-[#94A3B8] focus:border-[#059669] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#059669]/20"
          />
          {fieldErrors.email ? (
            <p className="mt-1 text-xs font-medium text-red-600">
              {fieldErrors.email}
            </p>
          ) : null}
        </div>

        {/* Phone */}
        <div>
          <label
            htmlFor="driverPhone"
            className="mb-1.5 block text-xs font-bold uppercase tracking-wide text-[#0A192F]"
          >
            Phone Number <span className="text-[#059669]">*</span>
          </label>
          <input
            id="driverPhone"
            name="phone"
            type="tel"
            required
            placeholder="(216) 555-0199"
            value={phone}
            onChange={(e) => setPhone(e.target.value)}
            className="w-full rounded-xl border border-[#CBD5E1] bg-[#F8FAFC] px-4 py-3 text-sm tabular-nums text-[#0A192F] placeholder:text-[#94A3B8] focus:border-[#059669] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#059669]/20"
          />
          {fieldErrors.phone ? (
            <p className="mt-1 text-xs font-medium text-red-600">
              {fieldErrors.phone}
            </p>
          ) : null}
        </div>

        {/* Home City & ZIP */}
        <div>
          <label
            htmlFor="driverCityZip"
            className="mb-1.5 block text-xs font-bold uppercase tracking-wide text-[#0A192F]"
          >
            Home City &amp; ZIP Code <span className="text-[#059669]">*</span>
          </label>
          <input
            id="driverCityZip"
            name="cityZip"
            type="text"
            required
            placeholder="e.g., Maple Heights, OH 44137"
            value={cityZip}
            onChange={(e) => setCityZip(e.target.value)}
            className="w-full rounded-xl border border-[#CBD5E1] bg-[#F8FAFC] px-4 py-3 text-sm text-[#0A192F] placeholder:text-[#94A3B8] focus:border-[#059669] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#059669]/20"
          />
          {fieldErrors.cityZip ? (
            <p className="mt-1 text-xs font-medium text-red-600">
              {fieldErrors.cityZip}
            </p>
          ) : null}
        </div>

        {/* Preferred Ohio Service Areas */}
        <div className="sm:col-span-2">
          <p className="mb-2 text-xs font-bold uppercase tracking-wide text-[#0A192F]">
            Preferred Ohio Service Area(s){" "}
            <span className="text-[#059669]">*</span>
          </p>
          <div className="flex flex-wrap gap-2">
            {AREA_OPTIONS.map((areaName) => {
              const selected = preferredAreas.includes(areaName);
              return (
                <button
                  key={areaName}
                  type="button"
                  aria-pressed={selected}
                  onClick={() =>
                    toggleSelection(preferredAreas, setPreferredAreas, areaName)
                  }
                  className={`rounded-full px-3.5 py-1.5 text-xs font-semibold transition ${
                    selected
                      ? "bg-[#059669] text-white shadow-2xs"
                      : "border border-[#CBD5E1] bg-[#F8FAFC] text-[#334155] hover:border-[#059669] hover:text-[#059669]"
                  }`}
                >
                  {areaName}
                </button>
              );
            })}
          </div>
          {fieldErrors.preferredAreas ? (
            <p className="mt-1.5 text-xs font-medium text-red-600">
              {fieldErrors.preferredAreas}
            </p>
          ) : null}
        </div>

        {/* Vehicle Type */}
        <div>
          <label
            htmlFor="driverVehicleType"
            className="mb-1.5 block text-xs font-bold uppercase tracking-wide text-[#0A192F]"
          >
            Vehicle Type <span className="text-[#059669]">*</span>
          </label>
          <select
            id="driverVehicleType"
            name="vehicleType"
            value={vehicleType}
            onChange={(e) => setVehicleType(e.target.value)}
            className="w-full rounded-xl border border-[#CBD5E1] bg-[#F8FAFC] px-4 py-3 text-sm font-medium text-[#0A192F] focus:border-[#059669] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#059669]/20"
          >
            {DRIVER_VEHICLE_TYPES.map((type) => (
              <option key={type} value={type}>
                {type}
              </option>
            ))}
          </select>
          {fieldErrors.vehicleType ? (
            <p className="mt-1 text-xs font-medium text-red-600">
              {fieldErrors.vehicleType}
            </p>
          ) : null}
        </div>

        {/* Vehicle Year, Make & Model */}
        <div>
          <label
            htmlFor="driverVehicleDetails"
            className="mb-1.5 block text-xs font-bold uppercase tracking-wide text-[#0A192F]"
          >
            Vehicle Year, Make &amp; Model{" "}
            <span className="text-[#059669]">*</span>
          </label>
          <input
            id="driverVehicleDetails"
            name="vehicleDetails"
            type="text"
            required
            placeholder="e.g., 2022 Toyota RAV4 Hybrid"
            value={vehicleDetails}
            onChange={(e) => setVehicleDetails(e.target.value)}
            className="w-full rounded-xl border border-[#CBD5E1] bg-[#F8FAFC] px-4 py-3 text-sm text-[#0A192F] placeholder:text-[#94A3B8] focus:border-[#059669] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#059669]/20"
          />
          {fieldErrors.vehicleDetails ? (
            <p className="mt-1 text-xs font-medium text-red-600">
              {fieldErrors.vehicleDetails}
            </p>
          ) : null}
        </div>

        {/* Driver's License Status */}
        <div className="sm:col-span-2">
          <label
            htmlFor="driverLicenseStatus"
            className="mb-1.5 block text-xs font-bold uppercase tracking-wide text-[#0A192F]"
          >
            Driver&apos;s License Status <span className="text-[#059669]">*</span>
          </label>
          <select
            id="driverLicenseStatus"
            name="licenseStatus"
            value={licenseStatus}
            onChange={(e) => setLicenseStatus(e.target.value)}
            className="w-full rounded-xl border border-[#CBD5E1] bg-[#F8FAFC] px-4 py-3 text-sm font-medium text-[#0A192F] focus:border-[#059669] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#059669]/20"
          >
            {DRIVER_LICENSE_OPTIONS.map((opt) => (
              <option key={opt} value={opt}>
                {opt}
              </option>
            ))}
          </select>
          {fieldErrors.licenseStatus ? (
            <p className="mt-1 text-xs font-medium text-red-600">
              {fieldErrors.licenseStatus}
            </p>
          ) : null}
        </div>

        {/* Route Availability */}
        <div className="sm:col-span-2">
          <p className="mb-2 text-xs font-bold uppercase tracking-wide text-[#0A192F]">
            Route Availability <span className="text-[#059669]">*</span>
          </p>
          <div className="grid gap-2.5 sm:grid-cols-2">
            {DRIVER_AVAILABILITY_OPTIONS.map((windowName) => {
              const selected = availability.includes(windowName);
              return (
                <button
                  key={windowName}
                  type="button"
                  aria-pressed={selected}
                  onClick={() =>
                    toggleSelection(availability, setAvailability, windowName)
                  }
                  className={`flex items-center gap-2.5 rounded-xl border px-4 py-3 text-left text-xs font-semibold transition ${
                    selected
                      ? "border-[#059669] bg-[#ECFDF5] text-[#047857]"
                      : "border-[#CBD5E1] bg-[#F8FAFC] text-[#334155] hover:border-[#059669]"
                  }`}
                >
                  <span
                    className={`flex h-4 w-4 shrink-0 items-center justify-center rounded border text-[10px] ${
                      selected
                        ? "border-[#059669] bg-[#059669] text-white"
                        : "border-[#94A3B8] bg-white"
                    }`}
                  >
                    {selected ? "✓" : ""}
                  </span>
                  <span>{windowName}</span>
                </button>
              );
            })}
          </div>
          {fieldErrors.availability ? (
            <p className="mt-1.5 text-xs font-medium text-red-600">
              {fieldErrors.availability}
            </p>
          ) : null}
        </div>

        {/* Experience & Notes */}
        <div className="sm:col-span-2">
          <label
            htmlFor="driverExperienceNotes"
            className="mb-1.5 block text-xs font-bold uppercase tracking-wide text-[#0A192F]"
          >
            Medical Courier Experience &amp; Compliance Notes{" "}
            <span className="text-[#64748B]">(Optional)</span>
          </label>
          <textarea
            id="driverExperienceNotes"
            name="experienceNotes"
            rows={3}
            placeholder="Briefly note any prior pharmacy, laboratory, HIPAA/OSHA, or long-term care delivery experience."
            value={experienceNotes}
            onChange={(e) => setExperienceNotes(e.target.value)}
            className="w-full rounded-xl border border-[#CBD5E1] bg-[#F8FAFC] px-4 py-3 text-sm text-[#0A192F] placeholder:text-[#94A3B8] focus:border-[#059669] focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#059669]/20"
          />
        </div>

        {/* Acknowledgment */}
        <div className="sm:col-span-2">
          <label className="flex cursor-pointer items-start gap-3 rounded-2xl border border-[#DBE5EE] bg-[#F6F9FB] p-4">
            <input
              type="checkbox"
              name="acknowledgedNotice"
              checked={acknowledgedNotice}
              onChange={(e) => setAcknowledgedNotice(e.target.checked)}
              className="mt-0.5 h-4 w-4 rounded border-[#CBD5E1] text-[#059669] focus:ring-[#059669]"
            />
            <span className="text-xs leading-relaxed text-[#334155]">
              I understand that this form is not a formal application nor a
              guarantee of work and is used for informational purposes only. If
              contracted delivery opportunities become available in my area, an
              Anaky Human Services team member will reach out to me.{" "}
              <span className="font-bold text-[#059669]">*</span>
            </span>
          </label>
          {fieldErrors.acknowledgedNotice ? (
            <p className="mt-1.5 text-xs font-medium text-red-600">
              {fieldErrors.acknowledgedNotice}
            </p>
          ) : null}
        </div>
      </div>

      <div className="mt-6 flex flex-col items-start justify-between gap-3 sm:flex-row sm:items-center">
        <p className="text-xs font-medium text-[#64748B]">
          No phone calls regarding driver profile submissions will be accepted.
        </p>
        <button
          type="submit"
          disabled={submitting}
          className="inline-flex w-full items-center justify-center gap-2 rounded-full bg-[#059669] px-7 py-3.5 text-sm font-bold text-white shadow-sm transition hover:bg-[#047857] disabled:cursor-not-allowed disabled:opacity-70 sm:w-auto"
        >
          {submitting ? (
            <>
              <Loader2 className="h-4 w-4 animate-spin" />
              Submitting Profile...
            </>
          ) : (
            <>
              <Send className="h-4 w-4" />
              Submit Driver Profile
            </>
          )}
        </button>
      </div>
    </form>
  );
}
