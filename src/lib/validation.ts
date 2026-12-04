import { SERVICE_AREAS } from "@/data/company";

export interface QuotePayload {
  facilityName: string;
  contactName: string;
  phoneOrEmail: string;
  location: string;
  deliveryDetails: string;
}

export interface ValidationResult {
  ok: boolean;
  data?: QuotePayload;
  error?: string;
  fieldErrors?: Partial<Record<keyof QuotePayload, string>>;
}

export interface DriverProfilePayload {
  fullName: string;
  email: string;
  phone: string;
  cityZip: string;
  preferredAreas: string[];
  vehicleType: string;
  vehicleDetails: string;
  licenseStatus: string;
  availability: string[];
  experienceNotes: string;
  acknowledgedNotice: boolean;
}

export interface DriverValidationResult {
  ok: boolean;
  data?: DriverProfilePayload;
  error?: string;
  fieldErrors?: Partial<Record<keyof DriverProfilePayload, string>>;
}

const VALID_LOCATIONS = new Set([
  ...SERVICE_AREAS.map((area) => area.displayName),
  ...SERVICE_AREAS.map((area) => area.city),
  "Multiple Ohio Facilities / Custom Route",
]);

export const DRIVER_VEHICLE_TYPES = [
  "Sedan / Hatchback",
  "SUV / Crossover",
  "Minivan",
  "Cargo / Sprinter Van",
] as const;

export const DRIVER_AVAILABILITY_OPTIONS = [
  "Weekday Morning Cycles",
  "Weekday Afternoon / Evening",
  "Weekends & Holidays",
  "STAT / On-Call Urgent Runs",
] as const;

export const DRIVER_LICENSE_OPTIONS = [
  "Valid Ohio Driver's License",
  "Valid Out-of-State Driver's License",
] as const;

function cleanString(value: unknown, maxLen: number): string {
  if (typeof value !== "string") return "";
  return value.trim().replace(/\s+/g, " ").slice(0, maxLen);
}

export function isValidPhoneOrEmail(input: string): boolean {
  const trimmed = input.trim();
  if (!trimmed || trimmed.length < 5) return false;

  if (trimmed.includes("@")) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(trimmed);
  }

  const digits = trimmed.replace(/\D/g, "");
  return digits.length >= 10 && digits.length <= 15;
}

export function validateQuotePayload(raw: unknown): ValidationResult {
  if (!raw || typeof raw !== "object") {
    return { ok: false, error: "Invalid request payload." };
  }

  const body = raw as Record<string, unknown>;
  const facilityName = cleanString(body.facilityName, 140);
  const contactName = cleanString(body.contactName, 100);
  const phoneOrEmail = cleanString(body.phoneOrEmail, 140);
  const location = cleanString(body.location, 100);
  const deliveryDetails =
    typeof body.deliveryDetails === "string"
      ? body.deliveryDetails.trim().slice(0, 1200)
      : "";

  const fieldErrors: Partial<Record<keyof QuotePayload, string>> = {};

  if (facilityName.length < 2) {
    fieldErrors.facilityName = "Please enter your facility or company name.";
  }

  if (contactName.length < 2) {
    fieldErrors.contactName = "Please enter the contact person's name.";
  }

  if (!isValidPhoneOrEmail(phoneOrEmail)) {
    fieldErrors.phoneOrEmail =
      "Enter a valid 10-digit phone number or email address.";
  }

  if (!location || !VALID_LOCATIONS.has(location)) {
    fieldErrors.location = "Please select one of our Ohio service locations.";
  }

  if (deliveryDetails.length < 5) {
    fieldErrors.deliveryDetails =
      "Please share brief delivery details (e.g., daily cycle, STAT run, tote volume).";
  }

  if (Object.keys(fieldErrors).length > 0) {
    return {
      ok: false,
      error: "Please check the highlighted fields and try again.",
      fieldErrors,
    };
  }

  return {
    ok: true,
    data: {
      facilityName,
      contactName,
      phoneOrEmail,
      location,
      deliveryDetails,
    },
  };
}

export function validateDriverProfilePayload(
  raw: unknown
): DriverValidationResult {
  if (!raw || typeof raw !== "object") {
    return { ok: false, error: "Invalid driver profile payload." };
  }

  const body = raw as Record<string, unknown>;
  const fullName = cleanString(body.fullName, 100);
  const email = cleanString(body.email, 140);
  const phone = cleanString(body.phone, 40);
  const cityZip = cleanString(body.cityZip, 100);
  const vehicleType = cleanString(body.vehicleType, 60);
  const vehicleDetails = cleanString(body.vehicleDetails, 120);
  const licenseStatus = cleanString(body.licenseStatus, 80);
  const experienceNotes =
    typeof body.experienceNotes === "string"
      ? body.experienceNotes.trim().slice(0, 1200)
      : "";
  const acknowledgedNotice = body.acknowledgedNotice === true;

  const preferredAreas = Array.isArray(body.preferredAreas)
    ? body.preferredAreas
        .filter((item): item is string => typeof item === "string")
        .map((item) => cleanString(item, 80))
        .filter((item) => item.length > 0)
        .slice(0, 12)
    : [];

  const availability = Array.isArray(body.availability)
    ? body.availability
        .filter((item): item is string => typeof item === "string")
        .map((item) => cleanString(item, 80))
        .filter((item) => item.length > 0)
        .slice(0, 6)
    : [];

  const fieldErrors: Partial<Record<keyof DriverProfilePayload, string>> = {};

  if (fullName.length < 2) {
    fieldErrors.fullName = "Please enter your full name.";
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(email)) {
    fieldErrors.email = "Please enter a valid email address.";
  }

  const phoneDigits = phone.replace(/\D/g, "");
  if (phoneDigits.length < 10 || phoneDigits.length > 15) {
    fieldErrors.phone = "Please enter a valid 10-digit phone number.";
  }

  if (cityZip.length < 3) {
    fieldErrors.cityZip = "Please enter your home city and ZIP code.";
  }

  if (preferredAreas.length === 0) {
    fieldErrors.preferredAreas =
      "Select at least one Ohio service area you can cover.";
  }

  if (!DRIVER_VEHICLE_TYPES.includes(vehicleType as (typeof DRIVER_VEHICLE_TYPES)[number])) {
    fieldErrors.vehicleType = "Please select your vehicle type.";
  }

  if (vehicleDetails.length < 4) {
    fieldErrors.vehicleDetails =
      "Please enter your vehicle year, make, and model.";
  }

  if (
    !DRIVER_LICENSE_OPTIONS.includes(
      licenseStatus as (typeof DRIVER_LICENSE_OPTIONS)[number]
    )
  ) {
    fieldErrors.licenseStatus = "Please select your driver's license status.";
  }

  if (availability.length === 0) {
    fieldErrors.availability =
      "Select at least one route availability window.";
  }

  if (!acknowledgedNotice) {
    fieldErrors.acknowledgedNotice =
      "Please confirm the informational profile notice before submitting.";
  }

  if (Object.keys(fieldErrors).length > 0) {
    return {
      ok: false,
      error: "Please complete all required (*) fields.",
      fieldErrors,
    };
  }

  return {
    ok: true,
    data: {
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
    },
  };
}
