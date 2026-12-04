import Image from "next/image";
import Link from "next/link";
import {
  ArrowRight,
  Building2,
  Car,
  CheckCircle2,
  Clock,
  Lock,
  Mail,
  MapPin,
  Phone,
  ShieldCheck,
  UserCheck,
} from "lucide-react";
import {
  COMPANY_INFO,
  COMPLIANCE_PILLARS,
  DELIVERY_PROTOCOLS,
} from "@/data/company";
import { FleetShowcase } from "@/components/FleetShowcase";
import { ServiceAreaDirectory } from "@/components/ServiceAreaDirectory";
import { QuoteForm } from "@/components/QuoteForm";

export default function HomePage() {
  return (
    <div className="overflow-x-clip">
      {/* Hero Section */}
      <section className="relative border-b border-[#DBE5EE] bg-[#F6F9FB] bg-clinical-grid">
        <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:py-16">
          <div className="grid items-center gap-10 lg:grid-cols-12">
            {/* Left Copy Column */}
            <div className="space-y-6 lg:col-span-6">
              <div className="flex flex-wrap items-center gap-2.5">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#ECFDF5] px-3.5 py-1 text-xs font-bold text-[#047857] ring-1 ring-[#A7F3D0]">
                  <ShieldCheck className="h-3.5 w-3.5 text-[#059669]" />
                  HIPAA &amp; OSHA Compliant
                </span>
                <span className="inline-flex items-center gap-1.5 rounded-full border border-[#DBE5EE] bg-white px-3.5 py-1 text-xs font-bold text-[#0A192F]">
                  Contracted with {COMPANY_INFO.partnerName}
                </span>
              </div>

              <div className="space-y-3.5">
                <p className="text-xs font-bold uppercase tracking-[0.12em] text-[#0891B2]">
                  {COMPANY_INFO.name}
                </p>
                <h1 className="font-display text-4xl font-bold leading-[1.06] tracking-tight text-[#0A192F] sm:text-5xl lg:text-[3.4rem]">
                  On-Time Pharmaceutical Delivery for{" "}
                  <span className="text-[#059669]">
                    Ohio Nursing Homes &amp; Assisted Living.
                  </span>
                </h1>
                <p className="max-w-xl text-base leading-relaxed text-[#334155] sm:text-lg">
                  {COMPANY_INFO.aboutSummary}
                </p>
              </div>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <a
                  href="#quote"
                  className="inline-flex items-center gap-2 rounded-full bg-[#059669] px-6 py-3.5 text-sm font-bold text-white shadow-sm transition hover:bg-[#047857]"
                >
                  Request a Delivery Quote
                  <ArrowRight className="h-4 w-4" />
                </a>
                <a
                  href="#locations"
                  className="inline-flex items-center gap-2 rounded-full border border-[#0A192F] bg-white px-6 py-3.5 text-sm font-bold text-[#0A192F] transition hover:bg-[#0A192F] hover:text-white"
                >
                  11 Ohio Locations
                </a>
                <a
                  href={`tel:${COMPANY_INFO.contact.officeTel}`}
                  className="inline-flex items-center gap-2 rounded-full border border-[#DBE5EE] bg-[#EDF3F7] px-5 py-3.5 text-sm font-bold tabular-nums text-[#0A192F] transition hover:border-[#059669]"
                >
                  <Phone className="h-4 w-4 text-[#059669]" />
                  {COMPANY_INFO.contact.officeDisplay}
                </a>
              </div>

              {/* 3 Clinical Proof Metrics */}
              <div className="grid grid-cols-2 gap-3 pt-2 sm:grid-cols-3">
                <div className="rounded-2xl border border-[#DBE5EE] bg-white p-4">
                  <p className="font-display text-2xl font-bold tabular-nums text-[#059669]">
                    11 Cities
                  </p>
                  <p className="text-xs font-medium text-[#475569]">
                    Cleveland to New Philadelphia
                  </p>
                </div>
                <div className="rounded-2xl border border-[#DBE5EE] bg-white p-4">
                  <p className="font-display text-2xl font-bold text-[#0A192F]">
                    HIPAA / OSHA
                  </p>
                  <p className="text-xs font-medium text-[#475569]">
                    Tamper-Evident Chain of Custody
                  </p>
                </div>
                <div className="col-span-2 rounded-2xl border border-[#DBE5EE] bg-white p-4 sm:col-span-1">
                  <p className="font-display text-2xl font-bold text-[#0891B2]">
                    Polaris Rx
                  </p>
                  <p className="text-xs font-medium text-[#475569]">
                    Contracted LTC Distribution
                  </p>
                </div>
              </div>
            </div>

            {/* Right Visual Showcase Column */}
            <div className="lg:col-span-6">
              <div className="grid gap-4 sm:grid-cols-12">
                {/* Branded Fleet Van Centerpiece */}
                <div className="overflow-hidden rounded-3xl border border-[#DBE5EE] bg-[#0A192F] shadow-lg sm:col-span-12">
                  <div className="relative aspect-[16/10]">
                    <Image
                      src="/images/hero-fleet-van.jpg"
                      alt="Anaky Human Services Greater Cleveland branded medical courier Sprinter van with courier carrying green-sealed pharmacy tote at nursing home entrance"
                      fill
                      priority
                      sizes="(max-width: 1024px) 100vw, 50vw"
                      className="object-cover"
                    />
                  </div>
                  <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[#1E3554] bg-[#0A192F] px-4 py-3 text-white sm:px-5">
                    <div>
                      <p className="text-[11px] font-bold uppercase tracking-wider text-[#65D46E]">
                        Branded Medical Courier Fleet
                      </p>
                      <p className="text-xs font-semibold sm:text-sm">
                        Direct Facility Handoff · Locked Tamper-Evident Med Totes
                      </p>
                    </div>
                    <span className="rounded-full bg-[#059669] px-3 py-1 text-xs font-bold">
                      Ohio LTC Ready
                    </span>
                  </div>
                </div>

                {/* Tamper-Evident Cargo Bay Card */}
                <div className="flex flex-col overflow-hidden rounded-2xl border border-[#DBE5EE] bg-[#0A192F] shadow-xs sm:col-span-6">
                  <div className="relative aspect-[4/3]">
                    <Image
                      src="/images/pharmacy-totes-custody.jpg"
                      alt="Locked tan-and-smoked-clear pharmacy delivery totes with green tamper-evident seals and blue insulated courier pouches inside courier cargo bay"
                      fill
                      sizes="(max-width: 1024px) 100vw, 25vw"
                      className="object-cover"
                    />
                  </div>
                  <div className="border-t border-[#1E3554] bg-[#0A192F] px-3.5 py-2.5 text-white">
                    <p className="text-[11px] font-bold text-[#65D46E]">
                      Sealed Chain of Custody
                    </p>
                    <p className="text-xs font-medium text-[#E2E8F0]">
                      Green-sealed totes &amp; HIPAA pouches
                    </p>
                  </div>
                </div>

                {/* Direct Dispatch Contact Card */}
                <div className="flex flex-col justify-between rounded-2xl border border-[#DBE5EE] bg-[#0A192F] p-5 text-white sm:col-span-6">
                  <div className="space-y-2">
                    <span className="inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-[#65D46E]">
                      <Building2 className="h-3.5 w-3.5" />
                      Dispatch &amp; Leadership
                    </span>
                    <p className="font-display text-lg font-bold leading-snug text-white">
                      Direct Line for Facilities &amp; Pharmacy Coordinators
                    </p>
                  </div>

                  <div className="mt-4 space-y-2 border-t border-[#1E3554] pt-3 text-xs">
                    <a
                      href={`tel:${COMPANY_INFO.contact.officeTel}`}
                      className="flex items-center justify-between rounded-lg bg-[#112440] px-3 py-2 transition hover:bg-[#193257]"
                    >
                      <span className="text-[#94A3B8]">Office</span>
                      <span className="font-bold tabular-nums text-white">
                        {COMPANY_INFO.contact.officeDisplay}
                      </span>
                    </a>
                    <a
                      href={`tel:${COMPANY_INFO.contact.execDirTel}`}
                      className="flex items-center justify-between rounded-lg bg-[#112440] px-3 py-2 transition hover:bg-[#193257]"
                    >
                      <span className="text-[#94A3B8]">Exec Dir</span>
                      <span className="font-bold tabular-nums text-[#65D46E]">
                        {COMPANY_INFO.contact.execDirDisplay}
                      </span>
                    </a>
                    <a
                      href={`mailto:${COMPANY_INFO.contact.email}`}
                      className="flex items-center justify-between rounded-lg bg-[#112440] px-3 py-2 transition hover:bg-[#193257]"
                    >
                      <span className="text-[#94A3B8]">Email</span>
                      <span className="truncate pl-2 font-semibold text-[#38BDF8]">
                        {COMPANY_INFO.contact.email}
                      </span>
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Core Delivery Services Section */}
      <section
        id="services"
        className="border-b border-[#DBE5EE] bg-white py-16 sm:py-20"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="max-w-2xl space-y-3">
            <span className="inline-flex items-center gap-1.5 rounded-full bg-[#ECFDF5] px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#047857]">
              <Clock className="h-3.5 w-3.5" />
              Pharmaceutical Distribution Solutions
            </span>
            <h2 className="font-display text-3xl font-bold tracking-tight text-[#0A192F] sm:text-4xl">
              Built Specifically for Nursing Homes &amp; Assisted Living.
            </h2>
            <p className="text-sm leading-relaxed text-[#475569] sm:text-base">
              Contracted with {COMPANY_INFO.partnerName}, we execute disciplined
              medication transport so nursing teams receive every blister pack,
              reconstitution order, and urgent STAT fill right on schedule.
            </p>
          </div>

          <div className="mt-10 grid gap-6 lg:grid-cols-3">
            {DELIVERY_PROTOCOLS.map((protocol) => (
              <div
                key={protocol.id}
                className="flex flex-col justify-between rounded-3xl border border-[#DBE5EE] bg-[#F6F9FB] p-6 transition hover:border-[#059669]"
              >
                <div>
                  <span className="inline-block rounded-full bg-white px-3 py-1 text-[11px] font-bold uppercase tracking-wider text-[#0891B2] ring-1 ring-[#DBE5EE]">
                    {protocol.badge}
                  </span>
                  <h3 className="mt-4 font-display text-2xl font-bold text-[#0A192F]">
                    {protocol.title}
                  </h3>
                  <p className="mt-2.5 text-sm leading-relaxed text-[#475569]">
                    {protocol.summary}
                  </p>
                </div>

                <ul className="mt-6 space-y-2.5 border-t border-[#DBE5EE] pt-4">
                  {protocol.highlights.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-xs font-medium leading-relaxed text-[#334155]"
                    >
                      <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#059669]" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Compliance & Chain of Custody Section */}
      <section
        id="compliance"
        className="border-b border-[#DBE5EE] bg-[#EDF3F7] py-16 sm:py-20"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="grid items-center gap-10 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <div className="relative aspect-[4/3] overflow-hidden rounded-3xl border border-[#DBE5EE] bg-[#0A192F] shadow-md">
                <Image
                  src="/images/pharmacy-totes-custody.jpg"
                  alt="Tamper-evident pharmacy transport totes secured with green numbered security seals and blue insulated courier bags"
                  fill
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  className="object-cover"
                />
              </div>
              <div className="mt-4 flex items-center gap-3 rounded-2xl border border-[#DBE5EE] bg-white p-4">
                <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-full border border-[#DBE5EE] bg-white p-0.5">
                  <Image
                    src="/images/anaky-logo-white.png"
                    alt="Anaky Human Services circular emblem"
                    fill
                    sizes="48px"
                    className="object-contain"
                  />
                </div>
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-[#059669]">
                    Verified Chain of Custody
                  </p>
                  <p className="text-xs text-[#475569]">
                    Locked multi-drawer totes, green tamper seals &amp; enclosed
                    manifests on every Ohio run.
                  </p>
                </div>
              </div>
            </div>

            <div className="space-y-6 lg:col-span-7">
              <div className="space-y-3">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-white px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#0A192F] ring-1 ring-[#DBE5EE]">
                  <Lock className="h-3.5 w-3.5 text-[#059669]" />
                  HIPAA &amp; OSHA Protocols
                </span>
                <h2 className="font-display text-3xl font-bold tracking-tight text-[#0A192F] sm:text-4xl">
                  Compliant Handling From Pharmacy Staging to Nurse Station.
                </h2>
                <p className="text-sm leading-relaxed text-[#334155] sm:text-base">
                  Long-term care medication transport demands strict regulatory
                  accountability. Our trained drivers follow standardized OSHA
                  handling safety and HIPAA confidentiality at every handoff.
                </p>
              </div>

              <div className="grid gap-4 sm:grid-cols-2">
                {COMPLIANCE_PILLARS.map((pillar) => (
                  <div
                    key={pillar.code}
                    className="rounded-2xl border border-[#DBE5EE] bg-white p-5 shadow-2xs"
                  >
                    <span className="inline-block rounded-lg bg-[#0A192F] px-2.5 py-1 text-[11px] font-bold uppercase tracking-wider text-[#65D46E]">
                      {pillar.code}
                    </span>
                    <h3 className="mt-3 font-display text-lg font-bold text-[#0A192F]">
                      {pillar.title}
                    </h3>
                    <p className="mt-1.5 text-xs leading-relaxed text-[#475569]">
                      {pillar.detail}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Creative Branded Fleet Showcase */}
      <FleetShowcase />

      {/* 11 Ohio Service Areas Directory */}
      <ServiceAreaDirectory />

      {/* Independent Courier Recruitment Banner */}
      <section className="border-b border-[#1E3554] bg-[#0A192F] py-12 text-white">
        <div className="mx-auto flex max-w-7xl flex-col items-start justify-between gap-6 px-4 sm:px-6 lg:flex-row lg:items-center">
          <div className="max-w-2xl space-y-2">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#1E3554] bg-[#112440] px-3 py-1 text-xs font-bold uppercase tracking-wider text-[#65D46E]">
              <Car className="h-3.5 w-3.5" />
              Drive With Us · Independent Couriers
            </span>
            <h2 className="font-display text-2xl font-bold tracking-tight text-white sm:text-3xl">
              Interested in Contracting for Medical Delivery Routes Across Ohio?
            </h2>
            <p className="text-sm leading-relaxed text-[#CBD5E1]">
              Review our driver &amp; vehicle compliance standards and submit a
              driver interest profile for upcoming routes in Greater Cleveland
              and Northeast Ohio.
            </p>
          </div>
          <Link
            href="/drive-with-us"
            className="inline-flex shrink-0 items-center gap-2 rounded-full bg-[#059669] px-6 py-3.5 text-sm font-bold text-white shadow-sm transition hover:bg-[#047857]"
          >
            Drive With Us &amp; Driver Info
            <ArrowRight className="h-4 w-4" />
          </Link>
        </div>
      </section>

      {/* Quote Request Form & Direct Contact Section */}
      <section
        id="quote"
        className="border-b border-[#DBE5EE] bg-white py-16 sm:py-20"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6">
          <div className="grid gap-10 lg:grid-cols-12">
            {/* Quote Request Form (7 cols) */}
            <div className="lg:col-span-7">
              <QuoteForm />
            </div>

            {/* Contact Section (5 cols) */}
            <div id="contact" className="space-y-6 lg:col-span-5">
              <div className="space-y-3">
                <span className="inline-flex items-center gap-1.5 rounded-full bg-[#ECFDF5] px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#047857]">
                  <UserCheck className="h-3.5 w-3.5" />
                  Contact Our Team
                </span>
                <h2 className="font-display text-3xl font-bold tracking-tight text-[#0A192F]">
                  Speak Directly With Dispatch or Our Executive Director.
                </h2>
                <p className="text-sm leading-relaxed text-[#475569]">
                  Whether setting up recurring daily routes with{" "}
                  {COMPANY_INFO.partnerName} or requesting immediate coverage in
                  any of our 11 Ohio cities, reach our team directly below.
                </p>
              </div>

              <div className="space-y-3">
                <a
                  href={`tel:${COMPANY_INFO.contact.officeTel}`}
                  className="flex items-center gap-4 rounded-2xl border border-[#DBE5EE] bg-[#F6F9FB] p-4 transition hover:border-[#059669] hover:bg-white"
                >
                  <div className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#059669] text-white">
                    <Phone className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-[#059669]">
                      Office / Dispatch Infoline
                    </p>
                    <p className="font-display text-xl font-bold tabular-nums text-[#0A192F]">
                      {COMPANY_INFO.contact.officeDisplay}
                    </p>
                    <p className="text-xs text-[#64748B]">
                      Primary scheduling &amp; route coordination
                    </p>
                  </div>
                </a>

                <a
                  href={`tel:${COMPANY_INFO.contact.execDirTel}`}
                  className="flex items-center gap-4 rounded-2xl border border-[#DBE5EE] bg-[#F6F9FB] p-4 transition hover:border-[#059669] hover:bg-white"
                >
                  <div className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#0A192F] text-[#65D46E]">
                    <Phone className="h-5 w-5" />
                  </div>
                  <div>
                    <p className="text-xs font-bold uppercase tracking-wider text-[#0891B2]">
                      Executive Director
                    </p>
                    <p className="font-display text-xl font-bold tabular-nums text-[#0A192F]">
                      {COMPANY_INFO.contact.execDirDisplay}
                    </p>
                    <p className="text-xs text-[#64748B]">
                      Facility partnerships &amp; leadership oversight
                    </p>
                  </div>
                </a>

                <a
                  href={`mailto:${COMPANY_INFO.contact.email}`}
                  className="flex items-center gap-4 rounded-2xl border border-[#DBE5EE] bg-[#F6F9FB] p-4 transition hover:border-[#059669] hover:bg-white"
                >
                  <div className="inline-flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#0891B2] text-white">
                    <Mail className="h-5 w-5" />
                  </div>
                  <div className="min-w-0">
                    <p className="text-xs font-bold uppercase tracking-wider text-[#0891B2]">
                      Official Email
                    </p>
                    <p className="truncate font-display text-xl font-bold text-[#0A192F]">
                      {COMPANY_INFO.contact.email}
                    </p>
                    <p className="text-xs text-[#64748B]">
                      Route proposals, manifests &amp; facility onboarding
                    </p>
                  </div>
                </a>
              </div>

              <div className="rounded-2xl border border-[#DBE5EE] bg-[#EDF3F7] p-5">
                <div className="flex items-start gap-3">
                  <MapPin className="mt-0.5 h-5 w-5 shrink-0 text-[#059669]" />
                  <div>
                    <p className="font-display text-sm font-bold uppercase tracking-wide text-[#0A192F]">
                      Serving All 11 Ohio Municipalities
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-[#475569]">
                      Maple Heights · Beachwood · Randall · Cleveland Heights ·
                      Euclid · Geneva · Madison · Conneaut · Hudson · Dover ·
                      New Philadelphia
                    </p>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
