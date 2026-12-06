"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { MapPin, Search } from "lucide-react";
import { HYDERABAD_ZONES } from "@/lib/locations";
import type { HyderabadZone, ServiceLocality } from "@/types";

interface ServiceAreasExplorerProps {
  localities: ServiceLocality[];
}

export function ServiceAreasExplorer({
  localities,
}: ServiceAreasExplorerProps) {
  const [query, setQuery] = useState("");
  const [selectedZone, setSelectedZone] = useState<HyderabadZone | "All">(
    "All"
  );

  const filteredLocalities = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();
    return localities.filter((loc) => {
      const matchesZone =
        selectedZone === "All" || loc.zone === selectedZone;
      const matchesQuery =
        !normalizedQuery ||
        loc.name.toLowerCase().includes(normalizedQuery) ||
        loc.nearbyLandmarks.toLowerCase().includes(normalizedQuery) ||
        loc.zone.toLowerCase().includes(normalizedQuery);
      return matchesZone && matchesQuery;
    });
  }, [localities, query, selectedZone]);

  return (
    <div>
      {/* Search & Zone Filter Controls */}
      <div className="rounded-2xl border border-slate-200 bg-white p-4 sm:p-6 shadow-xs">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="relative flex-1 max-w-md">
            <label htmlFor="area-search" className="sr-only">
              Search Hyderabad locality
            </label>
            <Search
              className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
              aria-hidden="true"
            />
            <input
              id="area-search"
              type="search"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search locality (e.g. Charminar, Attapur, Mehdipatnam, Malakpet)"
              className="w-full rounded-xl border border-slate-300 bg-white py-2.5 pl-10 pr-4 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#1D4ED8]"
            />
          </div>

          <div
            role="group"
            aria-label="Filter by Hyderabad zone"
            className="flex flex-wrap gap-2"
          >
            <button
              type="button"
              onClick={() => setSelectedZone("All")}
              className={`rounded-xl px-3.5 py-2 text-xs sm:text-sm font-semibold transition-colors cursor-pointer ${
                selectedZone === "All"
                  ? "bg-[#0F2A4A] text-white"
                  : "bg-slate-100 text-slate-700 hover:bg-slate-200"
              }`}
            >
              All Zones ({localities.length})
            </button>
            {HYDERABAD_ZONES.map((zone) => (
              <button
                key={zone}
                type="button"
                onClick={() => setSelectedZone(zone)}
                className={`rounded-xl px-3.5 py-2 text-xs sm:text-sm font-semibold transition-colors cursor-pointer ${
                  selectedZone === zone
                    ? "bg-[#0F2A4A] text-white"
                    : "bg-slate-100 text-slate-700 hover:bg-slate-200"
                }`}
              >
                {zone}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Results Grid */}
      {filteredLocalities.length === 0 ? (
        <div className="mt-8 rounded-2xl border border-slate-200 bg-white p-8 text-center">
          <p className="text-base font-semibold text-[#0F2A4A]">
            No matching locality found in the configured list.
          </p>
          <p className="mt-2 text-sm text-slate-600">
            Please contact our coordinator by phone or WhatsApp to confirm if a
            technician is available in your Hyderabad neighborhood.
          </p>
        </div>
      ) : (
        <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {filteredLocalities.map((locality) => (
            <article
              key={locality.slug}
              className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 shadow-xs"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wide text-[#1E40AF]">
                    <MapPin className="h-3.5 w-3.5" aria-hidden="true" />
                    {locality.zone}
                  </span>
                </div>
                <h2 className="mt-2 text-lg font-bold text-[#0F2A4A]">
                  {locality.name}
                </h2>
                <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                  Near {locality.nearbyLandmarks}
                </p>
              </div>

              <div className="mt-4 border-t border-slate-100 pt-3 flex flex-wrap gap-3 text-xs font-semibold text-[#1E40AF]">
                <Link
                  href="/contact-us#book-repair"
                  className="hover:underline underline-offset-4"
                >
                  Enquire for {locality.name}
                </Link>
              </div>
            </article>
          ))}
        </div>
      )}
    </div>
  );
}
