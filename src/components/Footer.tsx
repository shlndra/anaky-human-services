import Image from "next/image";
import Link from "next/link";
import { ArrowRight, Mail, MapPin, Phone, ShieldCheck } from "lucide-react";
import { COMPANY_INFO, SERVICE_AREAS } from "@/data/company";

export function Footer() {
  return (
    <footer className="bg-[#0A192F] text-white">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6">
        <div className="grid gap-10 lg:grid-cols-12">
          {/* Brand summary */}
          <div className="space-y-4 lg:col-span-4">
            <div className="flex items-center gap-3">
              <div className="relative h-14 w-14 shrink-0 overflow-hidden rounded-full border border-[#1E3554] bg-[#0A192F] p-1">
                <Image
                  src="/images/anaky-logo-dark.png"
                  alt="Anaky Human Services System Greater Cleveland logo"
                  fill
                  sizes="56px"
                  className="object-contain"
                />
              </div>
              <div>
                <p className="font-display text-lg font-bold text-white">
                  {COMPANY_INFO.name}
                </p>
                <p className="text-xs font-semibold text-[#65D46E]">
                  Contracted with {COMPANY_INFO.partnerName} · HIPAA &amp; OSHA
                </p>
              </div>
            </div>
            <p className="text-sm leading-relaxed text-[#CBD5E1]">
              {COMPANY_INFO.aboutSummary}
            </p>
            <div className="flex flex-wrap gap-2">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#1E3554] bg-[#112440] px-3.5 py-1.5 text-xs font-semibold text-[#65D46E]">
                <ShieldCheck className="h-4 w-4" />
                Nursing Homes &amp; Assisted Living
              </div>
              <Link
                href="/drive-with-us"
                className="inline-flex items-center gap-1.5 rounded-full border border-[#059669] bg-[#059669]/15 px-3.5 py-1.5 text-xs font-bold text-[#65D46E] transition hover:bg-[#059669] hover:text-white"
              >
                Drive With Us
                <ArrowRight className="h-3.5 w-3.5" />
              </Link>
            </div>
          </div>

          {/* 11 Locations */}
          <div className="space-y-3 lg:col-span-4">
            <h3 className="font-display text-sm font-bold uppercase tracking-wider text-[#38BDF8]">
              11 Ohio Service Areas
            </h3>
            <ul className="grid grid-cols-2 gap-x-4 gap-y-2 text-xs text-[#CBD5E1]">
              {SERVICE_AREAS.map((area) => (
                <li key={area.id} className="flex items-center gap-1.5">
                  <MapPin className="h-3 w-3 shrink-0 text-[#65D46E]" />
                  <span>{area.city}, OH</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Direct Contact */}
          <div className="space-y-3 lg:col-span-4">
            <h3 className="font-display text-sm font-bold uppercase tracking-wider text-[#38BDF8]">
              Direct Dispatch &amp; Leadership
            </h3>
            <div className="space-y-2.5 text-sm">
              <a
                href={`tel:${COMPANY_INFO.contact.officeTel}`}
                className="flex items-center gap-3 rounded-xl border border-[#1E3554] bg-[#112440] px-4 py-2.5 transition hover:border-[#65D46E]"
              >
                <Phone className="h-4 w-4 text-[#65D46E]" />
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-[#94A3B8]">
                    Office / Infoline
                  </p>
                  <p className="font-bold tabular-nums text-white">
                    {COMPANY_INFO.contact.officeDisplay}
                  </p>
                </div>
              </a>

              <a
                href={`tel:${COMPANY_INFO.contact.execDirTel}`}
                className="flex items-center gap-3 rounded-xl border border-[#1E3554] bg-[#112440] px-4 py-2.5 transition hover:border-[#65D46E]"
              >
                <Phone className="h-4 w-4 text-[#38BDF8]" />
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-[#94A3B8]">
                    Executive Director
                  </p>
                  <p className="font-bold tabular-nums text-white">
                    {COMPANY_INFO.contact.execDirDisplay}
                  </p>
                </div>
              </a>

              <a
                href={`mailto:${COMPANY_INFO.contact.email}`}
                className="flex items-center gap-3 rounded-xl border border-[#1E3554] bg-[#112440] px-4 py-2.5 transition hover:border-[#65D46E]"
              >
                <Mail className="h-4 w-4 text-[#65D46E]" />
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-wider text-[#94A3B8]">
                    Email Desk
                  </p>
                  <p className="font-bold text-white">
                    {COMPANY_INFO.contact.email}
                  </p>
                </div>
              </a>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-col items-start justify-between gap-3 border-t border-[#1E3554] pt-6 text-xs text-[#94A3B8] sm:flex-row sm:items-center">
          <p>© 2026 {COMPANY_INFO.name}. All rights reserved.</p>
          <p>
            HIPAA &amp; OSHA Compliant Pharmaceutical Courier · Greater
            Cleveland &amp; Ohio
          </p>
        </div>
      </div>
    </footer>
  );
}
