"use client";

import Image from "next/image";
import { useState } from "react";
import { CheckCircle2, ShieldCheck, Truck } from "lucide-react";
import { COMPANY_INFO, FLEET_UNITS } from "@/data/company";

export function FleetShowcase() {
  const [activeId, setActiveId] = useState<string>(FLEET_UNITS[0].id);
  const activeUnit =
    FLEET_UNITS.find((unit) => unit.id === activeId) ?? FLEET_UNITS[0];

  return (
    <section
      id="fleet"
      className="border-b border-[#1E3554] bg-[#0A192F] bg-navy-mesh py-16 text-white sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="grid items-end gap-8 lg:grid-cols-12">
          <div className="space-y-4 lg:col-span-8">
            <span className="inline-flex items-center gap-2 rounded-full border border-[#1E3554] bg-[#112440] px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#65D46E]">
              <Truck className="h-3.5 w-3.5" />
              Dedicated Medical Courier Fleet
            </span>
            <h2 className="font-display text-3xl font-bold tracking-tight text-white sm:text-4xl lg:text-5xl">
              Marked, Climate-Controlled Vehicles Built for Ohio Nursing Home
              Routes.
            </h2>
            <p className="max-w-2xl text-sm leading-relaxed text-[#CBD5E1] sm:text-base">
              Every Anaky Human Services Greater Cleveland vehicle carries our
              official medical logistics insignia so facility reception, nurses,
              and pharmacy dock teams immediately verify authorized chain of
              custody on arrival.
            </p>
          </div>

          <div className="flex items-center gap-4 rounded-2xl border border-[#1E3554] bg-[#112440]/90 p-4 lg:col-span-4">
            <div className="relative h-16 w-16 shrink-0 overflow-hidden rounded-full border border-[#65D46E]/40 bg-[#0A192F] p-1">
              <Image
                src="/images/anaky-logo-dark.png"
                alt="Anaky Human Services System Greater Cleveland fleet emblem"
                fill
                sizes="64px"
                className="object-contain"
              />
            </div>
            <div className="min-w-0">
              <p className="text-xs font-bold uppercase tracking-wider text-[#65D46E]">
                Official Fleet Emblem
              </p>
              <p className="text-sm font-semibold text-white">
                {COMPANY_INFO.name}
              </p>
              <p className="text-xs text-[#94A3B8]">
                Contracted with {COMPANY_INFO.partnerName}
              </p>
            </div>
          </div>
        </div>

        {/* Fleet Unit Selector */}
        <div className="mt-8 flex flex-wrap gap-3">
          {FLEET_UNITS.map((unit) => {
            const isSelected = unit.id === activeUnit.id;
            return (
              <button
                key={unit.id}
                type="button"
                onClick={() => setActiveId(unit.id)}
                className={`rounded-full px-5 py-2.5 text-xs font-bold transition sm:text-sm ${
                  isSelected
                    ? "bg-[#059669] text-white shadow-sm"
                    : "border border-[#1E3554] bg-[#112440] text-[#CBD5E1] hover:border-[#65D46E]/60 hover:text-white"
                }`}
              >
                {unit.name}
              </button>
            );
          })}
        </div>

        {/* Active Vehicle Display */}
        <div className="mt-6 grid items-center gap-8 rounded-3xl border border-[#1E3554] bg-[#112440]/85 p-5 sm:p-7 lg:grid-cols-12">
          <div className="overflow-hidden rounded-2xl border border-[#1E3554] bg-[#0A192F] lg:col-span-7">
            <div className="relative aspect-[16/10]">
              <Image
                src={activeUnit.image}
                alt={activeUnit.imageAlt}
                fill
                sizes="(max-width: 1024px) 100vw, 58vw"
                className="object-cover"
              />
            </div>
            <div className="flex flex-wrap items-center justify-between gap-2 border-t border-[#1E3554] bg-[#0A192F]/95 px-4 py-2.5">
              <span className="text-xs font-bold text-[#65D46E]">
                {activeUnit.role}
              </span>
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-white">
                <ShieldCheck className="h-3.5 w-3.5 text-[#38BDF8]" />
                HIPAA &amp; OSHA Equipped
              </span>
            </div>
          </div>

          <div className="space-y-5 lg:col-span-5">
            <div>
              <p className="text-xs font-bold uppercase tracking-wider text-[#38BDF8]">
                {activeUnit.role}
              </p>
              <h3 className="mt-1 font-display text-2xl font-bold text-white sm:text-3xl">
                {activeUnit.name}
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-[#CBD5E1]">
                {activeUnit.description}
              </p>
            </div>

            <ul className="space-y-2.5 border-t border-[#1E3554] pt-4">
              {activeUnit.specs.map((spec) => (
                <li
                  key={spec}
                  className="flex items-start gap-2.5 text-sm text-[#E2E8F0]"
                >
                  <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#65D46E]" />
                  <span>{spec}</span>
                </li>
              ))}
            </ul>

            <div className="flex flex-wrap gap-3 pt-2">
              <a
                href="#quote"
                className="inline-flex items-center justify-center rounded-full bg-[#059669] px-5 py-2.5 text-xs font-bold text-white transition hover:bg-[#047857]"
              >
                Schedule Facility Route
              </a>
              <a
                href={`tel:${COMPANY_INFO.contact.execDirTel}`}
                className="inline-flex items-center justify-center rounded-full border border-[#334155] px-5 py-2.5 text-xs font-bold tabular-nums text-white transition hover:border-[#65D46E]"
              >
                Exec Dir: {COMPANY_INFO.contact.execDirDisplay}
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
