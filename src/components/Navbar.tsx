"use client";

import Image from "next/image";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { Menu, Phone, ShieldCheck, X } from "lucide-react";
import { COMPANY_INFO } from "@/data/company";

const NAV_LINKS = [
  { href: "/#services", label: "Services" },
  { href: "/#compliance", label: "Compliance" },
  { href: "/#fleet", label: "Fleet" },
  { href: "/#locations", label: "Ohio Locations" },
  { href: "/drive-with-us", label: "Drive With Us" },
  { href: "/#contact", label: "Contact" },
];

export function Navbar() {
  const [mobileOpen, setMobileOpen] = useState(false);
  const pathname = usePathname();

  return (
    <header className="sticky top-0 z-40 border-b border-[#DBE5EE] bg-white/95 backdrop-blur-md">
      {/* Top compliance & dispatch bar */}
      <div className="bg-[#0A192F] text-white">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2 px-4 py-1.5 text-xs sm:px-6">
          <div className="flex items-center gap-2 font-medium text-[#E2E8F0]">
            <ShieldCheck className="h-3.5 w-3.5 shrink-0 text-[#65D46E]" />
            <span>
              Contracted with <strong className="text-white">Polaris Rx</strong>{" "}
              · HIPAA &amp; OSHA Compliant Medical Logistics
            </span>
          </div>
          <div className="hidden items-center gap-5 sm:flex">
            <a
              href={`tel:${COMPANY_INFO.contact.officeTel}`}
              className="tabular-nums text-[#E2E8F0] transition hover:text-[#65D46E]"
            >
              Office: {COMPANY_INFO.contact.officeDisplay}
            </a>
            <a
              href={`tel:${COMPANY_INFO.contact.execDirTel}`}
              className="tabular-nums text-[#E2E8F0] transition hover:text-[#65D46E]"
            >
              Exec Dir: {COMPANY_INFO.contact.execDirDisplay}
            </a>
          </div>
        </div>
      </div>

      {/* Main sticky nav */}
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-4 px-4 py-3 sm:px-6">
        <Link href="/" className="flex items-center gap-3">
          <div className="relative h-12 w-12 shrink-0 overflow-hidden rounded-full border border-[#DBE5EE] bg-white p-0.5 shadow-xs">
            <Image
              src="/images/anaky-logo-white.png"
              alt="Anaky Human Services System Greater Cleveland logo"
              fill
              sizes="48px"
              className="object-contain"
              priority
            />
          </div>
          <div className="min-w-0">
            <p className="font-display text-base font-bold leading-tight tracking-tight text-[#0A192F] sm:text-lg">
              Anaky Human Services
            </p>
            <p className="truncate text-[10px] font-semibold uppercase tracking-[0.08em] text-[#059669] sm:text-[11px]">
              Greater Cleveland · Ohio Rx
            </p>
          </div>
        </Link>

        {/* Desktop navigation */}
        <nav
          aria-label="Primary navigation"
          className="hidden items-center gap-5 lg:flex"
        >
          {NAV_LINKS.map((link) => {
            const isActive =
              link.href === "/drive-with-us" && pathname === "/drive-with-us";
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`text-sm font-semibold transition hover:text-[#059669] ${
                  isActive
                    ? "text-[#059669] underline decoration-2 underline-offset-4"
                    : "text-[#334155]"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
        </nav>

        {/* Desktop actions */}
        <div className="hidden items-center gap-2.5 md:flex">
          <a
            href={`tel:${COMPANY_INFO.contact.officeTel}`}
            className="inline-flex items-center gap-1.5 rounded-full border border-[#DBE5EE] bg-[#F6F9FB] px-4 py-2 text-xs font-bold tabular-nums text-[#0A192F] transition hover:border-[#059669] hover:text-[#059669]"
          >
            <Phone className="h-3.5 w-3.5 text-[#059669]" />
            {COMPANY_INFO.contact.officeDisplay}
          </a>
          <Link
            href="/#quote"
            className="inline-flex items-center justify-center rounded-full bg-[#059669] px-5 py-2.5 text-xs font-bold text-white shadow-xs transition hover:bg-[#047857]"
          >
            Request a Quote
          </Link>
        </div>

        {/* Mobile menu toggle */}
        <button
          type="button"
          onClick={() => setMobileOpen((prev) => !prev)}
          aria-label={mobileOpen ? "Close menu" : "Open menu"}
          aria-expanded={mobileOpen}
          className="inline-flex h-10 w-10 items-center justify-center rounded-xl border border-[#DBE5EE] bg-[#F6F9FB] text-[#0A192F] lg:hidden"
        >
          {mobileOpen ? (
            <X className="h-5 w-5" />
          ) : (
            <Menu className="h-5 w-5" />
          )}
        </button>
      </div>

      {/* Mobile drawer */}
      {mobileOpen ? (
        <div className="border-t border-[#DBE5EE] bg-white px-4 py-4 lg:hidden">
          <nav className="flex flex-col gap-2">
            {NAV_LINKS.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setMobileOpen(false)}
                className="rounded-xl px-3 py-2 text-sm font-semibold text-[#0A192F] hover:bg-[#EDF3F7]"
              >
                {link.label}
              </Link>
            ))}
            <div className="mt-2 grid grid-cols-2 gap-2 border-t border-[#DBE5EE] pt-3">
              <a
                href={`tel:${COMPANY_INFO.contact.officeTel}`}
                className="inline-flex items-center justify-center gap-1.5 rounded-full border border-[#DBE5EE] bg-[#F6F9FB] px-3 py-2.5 text-xs font-bold tabular-nums text-[#0A192F]"
              >
                <Phone className="h-3.5 w-3.5 text-[#059669]" />
                Call Office
              </a>
              <Link
                href="/#quote"
                onClick={() => setMobileOpen(false)}
                className="inline-flex items-center justify-center rounded-full bg-[#059669] px-3 py-2.5 text-xs font-bold text-white"
              >
                Request Quote
              </Link>
            </div>
          </nav>
        </div>
      ) : null}
    </header>
  );
}
