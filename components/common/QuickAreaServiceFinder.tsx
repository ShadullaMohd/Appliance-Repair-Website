"use client";

import { useMemo, useState } from "react";
import Link from "next/link";
import { ArrowRight, MapPin, MessageCircle, Phone, Search } from "lucide-react";
import {
  APPLIANCE_NAV_LINKS,
  BUSINESS_CONFIG,
  getPhoneHref,
  getWhatsAppHref,
} from "@/lib/constants";
import {
  detectServiceFromQuery,
  findLocalityBySlugOrQuery,
  getConfirmedLocalities,
} from "@/lib/locations";
import { getAreaHubByZone } from "@/lib/area-hubs";
import { trackConversionEvent } from "@/lib/analytics";

const QUICK_POPULAR_AREAS = [
  "Charminar",
  "Attapur",
  "Mehdipatnam",
  "Malakpet",
  "Santosh Nagar",
  "Falaknuma",
];

export function QuickAreaServiceFinder() {
  const [query, setQuery] = useState("");
  const localities = useMemo(() => getConfirmedLocalities(), []);

  const matchedLocality = useMemo(() => {
    if (!query.trim()) return undefined;
    return findLocalityBySlugOrQuery(query);
  }, [query]);

  const matchedService = useMemo(() => {
    if (!query.trim()) return undefined;
    return detectServiceFromQuery(query);
  }, [query]);

  const matchedHub = matchedLocality
    ? getAreaHubByZone(matchedLocality.zone)
    : undefined;

  const targetHref = useMemo(() => {
    if (matchedService && matchedLocality) {
      return `${matchedService.href}?area=${matchedLocality.slug}`;
    }
    if (matchedService) {
      return matchedService.href;
    }
    if (matchedHub) {
      return `/service-areas/${matchedHub.slug}`;
    }
    return "/service-areas";
  }, [matchedHub, matchedLocality, matchedService]);

  const dynamicHeadline = useMemo(() => {
    if (matchedService && matchedLocality) {
      return `${BUSINESS_CONFIG.name} — ${matchedService.label} in ${matchedLocality.name}`;
    }
    if (matchedLocality) {
      return `${BUSINESS_CONFIG.name} in ${matchedLocality.name}`;
    }
    if (matchedService) {
      return `${BUSINESS_CONFIG.name} — ${matchedService.label} in Hyderabad`;
    }
    return null;
  }, [matchedLocality, matchedService]);

  const whatsappText = matchedLocality
    ? `Hello ${BUSINESS_CONFIG.name}, I need ${
        matchedService?.label.toLowerCase() || "appliance repair"
      } in ${matchedLocality.name}, Hyderabad. Please share availability.`
    : undefined;

  return (
    <div className="mt-7 rounded-2xl border border-slate-200 bg-[#F8FAFC] p-4 sm:p-5">
      <label
        htmlFor="quick-local-search"
        className="block text-xs sm:text-sm font-bold text-[#0F2A4A]"
      >
        Search Service &amp; Area Around Charminar (e.g. &ldquo;AC repair near
        Charminar&rdquo;, &ldquo;Geyser Attapur&rdquo;)
      </label>

      <div className="mt-2.5 flex flex-col gap-2 sm:flex-row">
        <div className="relative flex-1 min-w-0">
          <Search
            className="pointer-events-none absolute left-3.5 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400"
            aria-hidden="true"
          />
          <input
            id="quick-local-search"
            type="search"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Type e.g. AC repair near Charminar or your area..."
            list="charminar-localities-datalist"
            className="w-full min-w-0 rounded-xl border border-slate-300 bg-white py-2.5 pl-10 pr-3.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-[#1D4ED8]"
          />
          <datalist id="charminar-localities-datalist">
            {localities.map((loc) => (
              <option key={loc.slug} value={`AC repair near ${loc.name}`} />
            ))}
          </datalist>
        </div>
        {query ? (
          <button
            type="button"
            onClick={() => setQuery("")}
            className="shrink-0 rounded-xl border border-slate-300 bg-white px-3.5 py-2 text-xs font-semibold text-slate-700 hover:bg-slate-100 cursor-pointer"
          >
            Clear
          </button>
        ) : null}
      </div>

      {/* Quick Locality Pills */}
      <div className="mt-3 flex flex-wrap items-center gap-1.5">
        <span className="text-[11px] font-semibold uppercase tracking-wide text-slate-500 mr-1">
          Popular:
        </span>
        {QUICK_POPULAR_AREAS.map((areaName) => (
          <button
            key={areaName}
            type="button"
            onClick={() => setQuery(`AC repair near ${areaName}`)}
            className="rounded-lg border border-blue-200 bg-white px-2.5 py-1 text-xs font-semibold text-[#1E40AF] hover:bg-[#EFF6FF] transition-colors cursor-pointer"
          >
            {areaName}
          </button>
        ))}
      </div>

      {/* Dynamic Localized Result Card */}
      {dynamicHeadline ? (
        <div className="mt-4 rounded-xl border border-blue-200 bg-white p-4 shadow-xs">
          <div className="flex items-start gap-2.5">
            <MapPin
              className="mt-0.5 h-4 w-4 shrink-0 text-[#C2410C]"
              aria-hidden="true"
            />
            <div className="min-w-0 flex-1">
              <p className="text-base font-extrabold text-[#0F2A4A]">
                {dynamicHeadline}
              </p>
              <p className="mt-1 text-xs text-slate-600">
                {matchedLocality
                  ? `Serving ${matchedLocality.name} (near ${matchedLocality.nearbyLandmarks}) • Open ${BUSINESS_CONFIG.workingHours}`
                  : `Serving Charminar & within 20 km across Hyderabad • Open ${BUSINESS_CONFIG.workingHours}`}
              </p>
            </div>
          </div>

          <div className="mt-3.5 flex flex-wrap gap-2">
            <Link
              href={targetHref}
              className="inline-flex items-center gap-1.5 rounded-lg bg-[#C2410C] px-3.5 py-2 text-xs font-semibold text-white hover:bg-[#9A3412] transition-colors"
            >
              <span>
                {matchedService
                  ? `Open ${matchedService.label}`
                  : `Explore ${matchedLocality?.name || "Service"} Page`}
              </span>
              <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
            </Link>

            <a
              href={getPhoneHref()}
              onClick={() =>
                trackConversionEvent("phone_click", {
                  event_category: "lead",
                  location: matchedLocality?.name,
                  source: "quick_area_finder",
                })
              }
              className="inline-flex items-center gap-1.5 rounded-lg bg-[#0F2A4A] px-3.5 py-2 text-xs font-semibold text-white hover:bg-[#163A63] transition-colors"
            >
              <Phone className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Call {BUSINESS_CONFIG.phone}</span>
            </a>

            <a
              href={getWhatsAppHref(whatsappText)}
              target="_blank"
              rel="noopener noreferrer"
              onClick={() =>
                trackConversionEvent("whatsapp_click", {
                  event_category: "lead",
                  location: matchedLocality?.name,
                  source: "quick_area_finder",
                })
              }
              className="inline-flex items-center gap-1.5 rounded-lg bg-[#15803D] px-3.5 py-2 text-xs font-semibold text-white hover:bg-[#166534] transition-colors"
            >
              <MessageCircle className="h-3.5 w-3.5" aria-hidden="true" />
              <span>WhatsApp</span>
            </a>
          </div>

          {!matchedService && matchedLocality ? (
            <div className="mt-3 flex flex-wrap gap-2 border-t border-slate-100 pt-2.5">
              {APPLIANCE_NAV_LINKS.map((item) => (
                <Link
                  key={item.href}
                  href={`${item.href}?area=${matchedLocality.slug}`}
                  className="rounded-md bg-[#EFF6FF] px-2.5 py-1 text-[11px] font-semibold text-[#1E40AF] hover:bg-blue-100"
                >
                  {item.label} in {matchedLocality.name}
                </Link>
              ))}
            </div>
          ) : null}
        </div>
      ) : query.trim().length > 1 ? (
        <p className="mt-3 text-xs text-slate-600">
          Serving Charminar and areas within 20 km across Hyderabad. Call{" "}
          <a
            href={getPhoneHref()}
            className="font-semibold text-[#0F2A4A] underline"
          >
            {BUSINESS_CONFIG.phone}
          </a>{" "}
          or browse{" "}
          <Link
            href="/service-areas"
            className="font-semibold text-[#1E40AF] underline"
          >
            all 18 Hyderabad localities
          </Link>
          .
        </p>
      ) : null}
    </div>
  );
}
