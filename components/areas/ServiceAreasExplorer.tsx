"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight, MapPin, MessageCircle, Phone, Search } from "lucide-react";
import {
  HYDERABAD_ZONES,
  detectServiceFromQuery,
  findLocalityBySlugOrQuery,
} from "@/lib/locations";
import { getAreaHubByZone } from "@/lib/area-hubs";
import {
  APPLIANCE_NAV_LINKS,
  BUSINESS_CONFIG,
  getPhoneHref,
  getWhatsAppHref,
} from "@/lib/constants";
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

  const detectedService = useMemo(
    () => detectServiceFromQuery(query),
    [query]
  );

  const detectedLocality = useMemo(
    () => findLocalityBySlugOrQuery(query),
    [query]
  );

  const filteredLocalities = useMemo(() => {
    const normalizedQuery = query.trim().toLowerCase();
    return localities.filter((loc) => {
      const matchesZone =
        selectedZone === "All" || loc.zone === selectedZone;
      if (!normalizedQuery) return matchesZone;
      if (detectedLocality && loc.slug === detectedLocality.slug) {
        return matchesZone;
      }
      const matchesQuery =
        loc.name.toLowerCase().includes(normalizedQuery) ||
        loc.nearbyLandmarks.toLowerCase().includes(normalizedQuery) ||
        loc.zone.toLowerCase().includes(normalizedQuery);
      return matchesZone && matchesQuery;
    });
  }, [detectedLocality, localities, query, selectedZone]);

  const highlightedHeadline = useMemo(() => {
    if (detectedService && detectedLocality) {
      return `${BUSINESS_CONFIG.name} — ${detectedService.label} in ${detectedLocality.name}`;
    }
    if (detectedLocality) {
      return `${BUSINESS_CONFIG.name} in ${detectedLocality.name}`;
    }
    if (detectedService) {
      return `${BUSINESS_CONFIG.name} — ${detectedService.label} Around Charminar`;
    }
    return null;
  }, [detectedLocality, detectedService]);

  return (
    <div>
      {/* Search & Zone Filter Controls */}
      <div className="rounded-2xl border border-slate-200 bg-white p-4 sm:p-6 shadow-xs">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
          <div className="relative flex-1 max-w-md min-w-0">
            <label htmlFor="area-search" className="sr-only">
              Search Hyderabad locality or service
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
              placeholder="Search e.g. AC repair near Charminar, Attapur, Malakpet..."
              className="w-full min-w-0 rounded-xl border border-slate-300 bg-white py-2.5 pl-10 pr-4 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#1D4ED8]"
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

        {/* Highlighted Localized Match Banner */}
        {highlightedHeadline ? (
          <div className="mt-4 rounded-xl border border-blue-200 bg-[#F0F7FF] p-4">
            <p className="text-base sm:text-lg font-extrabold text-[#0F2A4A]">
              {highlightedHeadline}
            </p>
            <p className="mt-1 text-xs sm:text-sm text-slate-600">
              {detectedLocality
                ? `Doorstep repair near ${detectedLocality.nearbyLandmarks} • Open ${BUSINESS_CONFIG.workingHours}`
                : `Available across Charminar & 20 km radius • Open ${BUSINESS_CONFIG.workingHours}`}
            </p>
            <div className="mt-3 flex flex-wrap gap-2">
              {detectedService ? (
                <Link
                  href={
                    detectedLocality
                      ? `${detectedService.href}?area=${detectedLocality.slug}`
                      : detectedService.href
                  }
                  className="inline-flex items-center gap-1.5 rounded-lg bg-[#C2410C] px-3.5 py-2 text-xs font-semibold text-white hover:bg-[#9A3412]"
                >
                  <span>
                    {detectedLocality
                      ? `Open ${detectedService.label} in ${detectedLocality.name}`
                      : `Open ${detectedService.label}`}
                  </span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </Link>
              ) : null}
              <a
                href={getPhoneHref()}
                className="inline-flex items-center gap-1.5 rounded-lg bg-[#0F2A4A] px-3.5 py-2 text-xs font-semibold text-white hover:bg-[#163A63]"
              >
                <Phone className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Call {BUSINESS_CONFIG.phone}</span>
              </a>
              <a
                href={getWhatsAppHref(
                  detectedLocality
                    ? `Hello ${BUSINESS_CONFIG.name}, I need ${
                        detectedService?.label.toLowerCase() ||
                        "appliance repair"
                      } in ${detectedLocality.name}, Hyderabad.`
                    : undefined
                )}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 rounded-lg bg-[#15803D] px-3.5 py-2 text-xs font-semibold text-white hover:bg-[#166534]"
              >
                <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
                <span>WhatsApp</span>
              </a>
            </div>
          </div>
        ) : null}
      </div>

      {/* Results Grid */}
      {filteredLocalities.length === 0 ? (
        <div className="mt-8 rounded-2xl border border-slate-200 bg-white p-8 text-center">
          <p className="text-base font-semibold text-[#0F2A4A]">
            No matching locality found in the configured list.
          </p>
          <p className="mt-2 text-sm text-slate-600">
            Please contact {BUSINESS_CONFIG.name} by phone ({BUSINESS_CONFIG.phone}) or
            WhatsApp to confirm technician availability in your neighborhood.
          </p>
        </div>
      ) : (
        <div className="mt-8 grid grid-cols-1 gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {filteredLocalities.map((locality) => {
            const zoneHub = getAreaHubByZone(locality.zone);
            return (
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
                    {BUSINESS_CONFIG.name} in {locality.name}
                  </h2>
                  <p className="mt-1.5 text-sm leading-relaxed text-slate-600">
                    Near {locality.nearbyLandmarks}
                  </p>

                  <div className="mt-3.5 flex flex-wrap gap-1.5">
                    {APPLIANCE_NAV_LINKS.map((item) => (
                      <Link
                        key={item.href}
                        href={`${item.href}?area=${locality.slug}`}
                        className="rounded-md bg-[#F8FAFC] border border-slate-200 px-2 py-1 text-[11px] font-semibold text-[#0F2A4A] hover:border-blue-300 hover:bg-[#EFF6FF] hover:text-[#1E40AF]"
                      >
                        {item.label.replace(" Repair & Service", "").replace(" Repair", "")} in {locality.name}
                      </Link>
                    ))}
                  </div>
                </div>

                <div className="mt-4 border-t border-slate-100 pt-3 flex flex-wrap items-center justify-between gap-3 text-xs font-semibold text-[#1E40AF]">
                  <Link
                    href={`/contact-us?area=${locality.slug}#book-repair`}
                    className="hover:underline underline-offset-4"
                  >
                    Book in {locality.name}
                  </Link>
                  {zoneHub ? (
                    <Link
                      href={`/service-areas/${zoneHub.slug}`}
                      className="text-slate-600 hover:text-[#0F2A4A] hover:underline underline-offset-4"
                    >
                      Zone Guide
                    </Link>
                  ) : null}
                </div>
              </article>
            );
          })}
        </div>
      )}
    </div>
  );
}
