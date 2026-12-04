"use client";

import { useState } from "react";
import { ArrowRight, MapPin, Navigation } from "lucide-react";
import { SERVICE_AREAS, type ServiceArea } from "@/data/company";
import { useQuoteLocation } from "@/components/QuoteLocationContext";

type CorridorFilter =
  | "All"
  | "Greater Cleveland Metro"
  | "Lake Erie & I-90 East"
  | "Summit & I-77 South";

const CORRIDORS: CorridorFilter[] = [
  "All",
  "Greater Cleveland Metro",
  "Lake Erie & I-90 East",
  "Summit & I-77 South",
];

export function ServiceAreaDirectory() {
  const [filter, setFilter] = useState<CorridorFilter>("All");
  const { selectLocationAndScroll } = useQuoteLocation();

  const visibleAreas: ServiceArea[] =
    filter === "All"
      ? SERVICE_AREAS
      : SERVICE_AREAS.filter((area) => area.corridor === filter);

  return (
    <section
      id="locations"
      className="border-b border-[#DBE5EE] bg-[#F6F9FB] bg-clinical-grid py-16 sm:py-20"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl space-y-3">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-[#DBE5EE] bg-white px-3.5 py-1 text-xs font-bold uppercase tracking-wider text-[#059669]">
              <Navigation className="h-3.5 w-3.5" />
              11 Active Ohio Service Areas
            </span>
            <h2 className="font-display text-3xl font-bold tracking-tight text-[#0A192F] sm:text-4xl">
              Direct Nursing Home &amp; Assisted Living Coverage Across Ohio.
            </h2>
            <p className="text-sm leading-relaxed text-[#334155] sm:text-base">
              Serving 11 key municipalities from Greater Cleveland east along
              the Lake Erie I-90 corridor to Conneaut and south down I-77 into
              Dover and New Philadelphia. Select any city below to pre-fill your
              delivery quote request.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filter Ohio service corridors"
            className="flex flex-wrap gap-2"
          >
            {CORRIDORS.map((corridor) => {
              const active = filter === corridor;
              return (
                <button
                  key={corridor}
                  type="button"
                  role="tab"
                  aria-selected={active}
                  onClick={() => setFilter(corridor)}
                  className={`rounded-full px-4 py-2 text-xs font-bold transition ${
                    active
                      ? "bg-[#0A192F] text-white shadow-xs"
                      : "border border-[#DBE5EE] bg-white text-[#334155] hover:border-[#059669] hover:text-[#059669]"
                  }`}
                >
                  {corridor === "All" ? "All 11 Locations" : corridor}
                </button>
              );
            })}
          </div>
        </div>

        {/* 11-City Interactive Grid */}
        <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
          {visibleAreas.map((area) => (
            <div
              key={area.id}
              className="group flex flex-col justify-between rounded-2xl border border-[#DBE5EE] bg-white p-5 shadow-2xs transition hover:border-[#059669] hover:shadow-md"
            >
              <div>
                <div className="flex items-start justify-between gap-2">
                  <div className="inline-flex h-9 w-9 items-center justify-center rounded-xl bg-[#ECFDF5] text-[#059669]">
                    <MapPin className="h-4 w-4" />
                  </div>
                  <span className="rounded-full bg-[#EDF3F7] px-2.5 py-1 text-[11px] font-bold text-[#0A192F]">
                    {area.routeCadence}
                  </span>
                </div>

                <h3 className="mt-4 font-display text-xl font-bold text-[#0A192F]">
                  {area.displayName}
                </h3>
                <p className="text-xs font-semibold text-[#0891B2]">
                  {area.county} · {area.corridor}
                </p>
                <p className="mt-2.5 text-xs leading-relaxed text-[#475569]">
                  {area.facilityFocus}
                </p>
              </div>

              <button
                type="button"
                onClick={() => selectLocationAndScroll(area.displayName)}
                className="mt-4 inline-flex items-center gap-1.5 text-xs font-bold text-[#059669] transition group-hover:translate-x-0.5 hover:text-[#047857]"
              >
                Request quote for {area.city}
                <ArrowRight className="h-3.5 w-3.5" />
              </button>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
