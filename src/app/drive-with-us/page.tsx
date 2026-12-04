import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import {
  AlertCircle,
  ArrowDown,
  Car,
  CheckCircle2,
  ClipboardCheck,
  Clock,
  FileCheck2,
  MapPin,
  ShieldCheck,
} from "lucide-react";
import { COMPANY_INFO, SERVICE_AREAS } from "@/data/company";
import { DriverProfileForm } from "@/components/DriverProfileForm";

export const metadata: Metadata = {
  title: "Drive With Us | Driver Profile & Application Information",
  description:
    "Interested in contracting with Anaky Human Services Greater Cleveland as an independent medical and pharmaceutical courier across Ohio? Review driver requirements and submit your driver profile.",
};

const APPLICATION_INFO_CARDS = [
  {
    icon: FileCheck2,
    title: "Valid License, Insurance & Driving Record",
    detail:
      "Active valid driver's license, clean motor vehicle history, current vehicle registration, and active automotive liability insurance coverage.",
  },
  {
    icon: Car,
    title: "Clean, Reliable Delivery Vehicle",
    detail:
      "Well-maintained sedan, crossover SUV, minivan, or cargo van with clean interior cargo space suited for locked pharmacy totes and insulated bags.",
  },
  {
    icon: ShieldCheck,
    title: "HIPAA & OSHA Compliance Readiness",
    detail:
      "Strict commitment to resident privacy, tamper-evident green seal chain-of-custody, PPE glove hygiene, and safe pharmaceutical handling.",
  },
  {
    icon: Clock,
    title: "Dependable Scheduled & STAT Runs",
    detail:
      "Punctual arrival at pharmacy staging docks and courteous, professional handoffs at Ohio nursing homes and assisted living nurse stations.",
  },
];

const ONBOARDING_STEPS = [
  {
    step: "01",
    title: "Submit Driver Interest Profile",
    detail:
      "Share your preferred Ohio service cities, vehicle details, license status, and route availability using the profile form below.",
  },
  {
    step: "02",
    title: "Corridor & Volume Matching",
    detail:
      "Our logistics coordinators match submitted driver profiles against open scheduled cycle routes and STAT demand across our 11 Ohio areas.",
  },
  {
    step: "03",
    title: "Compliance & Onboarding Outreach",
    detail:
      "When route opportunities open in your area, a team member contacts you directly for documentation verification and HIPAA/OSHA onboarding.",
  },
];

export default function DriveWithUsPage() {
  return (
    <div className="overflow-x-clip">
      {/* Navy Header Hero modeled for clarity & trust */}
      <section className="relative border-b border-[#1E3554] bg-[#0A192F] bg-navy-mesh py-14 text-white sm:py-20">
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6">
          <div className="mx-auto mb-5 flex w-fit items-center gap-3 rounded-full border border-[#1E3554] bg-[#112440] px-4 py-1.5 text-xs font-semibold text-[#65D46E]">
            <ShieldCheck className="h-4 w-4" />
            <span>
              {COMPANY_INFO.name} · Independent Courier Network
            </span>
          </div>

          <h1 className="font-display text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl">
            <span className="text-[#38BDF8]">Drive</span> With Us
          </h1>

          <p className="mx-auto mt-5 max-w-2xl text-base leading-relaxed text-[#E2E8F0] sm:text-lg">
            If you&apos;re interested in contracting with{" "}
            <strong className="text-white">{COMPANY_INFO.name}</strong> for
            on-time pharmaceutical &amp; medication deliveries to Ohio nursing
            homes and assisted living facilities, please fill out and submit a
            driver profile.
          </p>

          {/* Reference Notice Card */}
          <div className="mx-auto mt-7 max-w-2xl rounded-2xl border border-[#2B4A73] bg-[#112440]/90 p-5 text-left shadow-sm sm:p-6">
            <div className="flex items-start gap-3">
              <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-[#65D46E]" />
              <div className="space-y-2 text-sm leading-relaxed text-[#CBD5E1]">
                <p>
                  <strong className="text-white">
                    Informational Profile Notice:
                  </strong>{" "}
                  This form is not an application nor guarantee of work; it is
                  used for informational purposes only.
                </p>
                <p>
                  If we have work available in your area, a team member will
                  reach out to you directly.{" "}
                  <strong className="text-white">
                    Phone calls will not be accepted.
                  </strong>
                </p>
                <p className="text-xs font-semibold text-[#65D46E]">
                  ( * ) represents required fields.
                </p>
              </div>
            </div>
          </div>

          <div className="mt-8 flex flex-wrap items-center justify-center gap-3">
            <a
              href="#driver-form"
              className="inline-flex items-center gap-2 rounded-full bg-[#059669] px-6 py-3.5 text-sm font-bold text-white shadow-sm transition hover:bg-[#047857]"
            >
              Fill Out Driver Profile
              <ArrowDown className="h-4 w-4" />
            </a>
            <a
              href="#driver-info"
              className="inline-flex items-center gap-2 rounded-full border border-[#334155] bg-[#112440] px-6 py-3.5 text-sm font-bold text-white transition hover:border-[#65D46E]"
            >
              Application Information
            </a>
          </div>
        </div>
      </section>

      {/* Application Information & Courier Requirements */}
      <section
        id="driver-info"
        className="border-b border-[#DBE5EE] bg-[#F6F9FB] bg-clinical-grid py-16 sm:py-20"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="grid items-center gap-10 lg:grid-cols-12">
            <div className="space-y-4 lg:col-span-6">
              <span className="inline-flex items-center gap-1.5 rounded-full border border-[#DBE5EE] bg-white px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#059669]">
                <ClipboardCheck className="h-3.5 w-3.5" />
                Application Information &amp; Standards
              </span>
              <h2 className="font-display text-3xl font-bold tracking-tight text-[#0A192F] sm:text-4xl">
                What Independent Medical Couriers Should Prepare.
              </h2>
              <p className="text-sm leading-relaxed text-[#334155] sm:text-base">
                As a contracted distribution partner for{" "}
                <strong>{COMPANY_INFO.partnerName}</strong>, our routes serve
                vulnerable long-term care residents. Every driver operating
                within our Ohio network upholds clinical reliability and
                compliance from pickup to nurse-station handoff.
              </p>

              <div className="overflow-hidden rounded-2xl border border-[#DBE5EE] bg-[#0A192F] shadow-sm">
                <div className="relative aspect-[16/10]">
                  <Image
                    src="/images/fleet-corridor-lineup.jpg"
                    alt="Anaky Human Services Greater Cleveland branded medical courier crossover SUV and cargo van fleet"
                    fill
                    sizes="(max-width: 1024px) 100vw, 45vw"
                    className="object-cover"
                  />
                </div>
                <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[#1E3554] bg-[#0A192F] px-4 py-2.5 text-xs">
                  <span className="font-bold text-[#65D46E]">
                    Active Across 11 Ohio Municipalities
                  </span>
                  <span className="font-medium text-[#CBD5E1]">
                    SUV · Minivan · Sprinter Fleet
                  </span>
                </div>
              </div>
            </div>

            <div className="grid gap-4 sm:grid-cols-2 lg:col-span-6">
              {APPLICATION_INFO_CARDS.map((card) => {
                const Icon = card.icon;
                return (
                  <div
                    key={card.title}
                    className="rounded-2xl border border-[#DBE5EE] bg-white p-5 shadow-2xs"
                  >
                    <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#ECFDF5] text-[#059669]">
                      <Icon className="h-5 w-5" />
                    </div>
                    <h3 className="mt-3.5 font-display text-lg font-bold text-[#0A192F]">
                      {card.title}
                    </h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-[#475569]">
                      {card.detail}
                    </p>
                  </div>
                );
              })}

              {/* 11-City Corridor Snapshot */}
              <div className="rounded-2xl border border-[#DBE5EE] bg-[#0A192F] p-5 text-white sm:col-span-2">
                <div className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[#65D46E]" />
                  <div>
                    <p className="font-display text-base font-bold text-white">
                      Active Route Corridors Across Ohio
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-[#CBD5E1]">
                      {SERVICE_AREAS.map((area) => area.city).join(" · ")}
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* 3-Step Process */}
          <div className="mt-12 grid gap-5 lg:grid-cols-3">
            {ONBOARDING_STEPS.map((item) => (
              <div
                key={item.step}
                className="rounded-2xl border border-[#DBE5EE] bg-white p-6"
              >
                <span className="font-display text-2xl font-bold tabular-nums text-[#059669]">
                  {item.step}
                </span>
                <h3 className="mt-2 font-display text-xl font-bold text-[#0A192F]">
                  {item.title}
                </h3>
                <p className="mt-2 text-xs leading-relaxed text-[#475569]">
                  {item.detail}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Driver Profile Submission Section */}
      <section
        id="driver-form"
        className="border-b border-[#DBE5EE] bg-[#EDF3F7] py-16 sm:py-20"
      >
        <div className="mx-auto max-w-4xl px-4 sm:px-6">
          <DriverProfileForm />

          <div className="mt-6 flex flex-wrap items-center justify-between gap-4 rounded-2xl border border-[#DBE5EE] bg-white px-5 py-4 text-xs text-[#475569]">
            <div className="flex items-center gap-2">
              <CheckCircle2 className="h-4 w-4 shrink-0 text-[#059669]" />
              <span>
                Looking to arrange pharmaceutical delivery for a nursing home or
                assisted living facility instead?
              </span>
            </div>
            <Link
              href="/#quote"
              className="font-bold text-[#059669] underline underline-offset-2 hover:text-[#047857]"
            >
              Go to Facility Quote Form →
            </Link>
          </div>
        </div>
      </section>
    </div>
  );
}
