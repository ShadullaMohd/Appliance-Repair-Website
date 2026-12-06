"use client";

import { useRouter, useSearchParams } from "next/navigation";
import { CalendarCheck2, MapPin, ShieldAlert } from "lucide-react";
import { ActionLinkButton } from "@/components/common/Button";
import { CallButton } from "@/components/common/CallButton";
import { WhatsAppButton } from "@/components/common/WhatsAppButton";
import { BUSINESS_CONFIG } from "@/lib/constants";
import {
  findLocalityBySlugOrQuery,
  getConfirmedLocalities,
} from "@/lib/locations";
import type { RepairServiceData } from "@/types";

interface ServiceHeroDynamicProps {
  service: RepairServiceData;
}

export function ServiceHeroDynamic({ service }: ServiceHeroDynamicProps) {
  const searchParams = useSearchParams();
  const router = useRouter();
  const confirmedLocalities = getConfirmedLocalities();

  const areaParam = searchParams.get("area") || "";
  const matchedLocality = areaParam
    ? findLocalityBySlugOrQuery(areaParam)
    : undefined;

  const badgeText = matchedLocality
    ? `${BUSINESS_CONFIG.name} • ${matchedLocality.name}, Hyderabad`
    : `${BUSINESS_CONFIG.name} • Hyderabad Doorstep Service`;

  const displayH1 = matchedLocality
    ? `${BUSINESS_CONFIG.name} — ${service.shortTitle} in ${matchedLocality.name}`
    : service.h1;

  const displaySubtitle = matchedLocality
    ? `Looking for ${service.shortTitle.toLowerCase()} near ${matchedLocality.name}? ${BUSINESS_CONFIG.name} serves homes near ${matchedLocality.nearbyLandmarks} — open ${BUSINESS_CONFIG.workingHours}.`
    : service.heroSubtitle;

  const whatsappMessage = matchedLocality
    ? `Hello ${BUSINESS_CONFIG.name}, I need ${service.shortTitle.toLowerCase()} service in ${matchedLocality.name}, Hyderabad. Please share availability.`
    : `Hello ${BUSINESS_CONFIG.name}, I need ${service.shortTitle.toLowerCase()} service in Hyderabad. Please share details.`;

  return (
    <>
      <span className="inline-flex items-center gap-1.5 rounded-full bg-[#EFF6FF] px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-[#1E40AF]">
        <MapPin className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
        <span>{badgeText}</span>
      </span>

      <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-[#0F2A4A] sm:text-4xl lg:text-[2.65rem] lg:leading-[1.15]">
        {displayH1}
      </h1>

      <p className="mt-4 text-base leading-relaxed text-slate-700 sm:text-lg">
        {displaySubtitle}
      </p>

      {/* Locality Switcher for Instant Localized View */}
      <div className="mt-5 rounded-xl border border-slate-200 bg-[#F8FAFC] p-3.5">
        <div className="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between">
          <label
            htmlFor={`hero-area-switcher-${service.key}`}
            className="text-xs font-semibold text-[#0F2A4A]"
          >
            Select Your Hyderabad Area (20 km around Charminar):
          </label>
          <select
            id={`hero-area-switcher-${service.key}`}
            value={matchedLocality?.slug || ""}
            onChange={(e) => {
              const slug = e.target.value;
              if (!slug) {
                router.replace(`/${service.slug}`, { scroll: false });
              } else {
                router.replace(`/${service.slug}?area=${slug}`, {
                  scroll: false,
                });
              }
            }}
            className="w-full sm:w-56 rounded-lg border border-slate-300 bg-white px-3 py-1.5 text-xs sm:text-sm font-medium text-slate-900 focus:border-[#1D4ED8]"
          >
            <option value="">All Charminar &amp; Hyderabad Areas</option>
            {confirmedLocalities.map((loc) => (
              <option key={loc.slug} value={loc.slug}>
                {loc.name}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
        <ActionLinkButton
          href="#book-repair"
          variant="primary"
          size="lg"
          className="w-full sm:w-auto"
        >
          <CalendarCheck2 className="h-5 w-5 shrink-0" aria-hidden="true" />
          <span>
            {matchedLocality
              ? `Book Repair in ${matchedLocality.name}`
              : `Book ${service.shortTitle}`}
          </span>
        </ActionLinkButton>

        <CallButton
          label="Call Now"
          variant="navy"
          size="lg"
          source={`service_hero_${service.key}`}
          appliance={service.shortTitle}
          className="w-full sm:w-auto"
        />

        <WhatsAppButton
          label="WhatsApp Enquiry"
          message={whatsappMessage}
          variant="whatsapp"
          size="lg"
          source={`service_hero_${service.key}`}
          appliance={service.shortTitle}
          className="w-full sm:w-auto"
        />
      </div>

      {service.brandDisclaimer ? (
        <p className="mt-5 flex items-start gap-2 rounded-xl border border-slate-200 bg-[#F8FAFC] px-3.5 py-2.5 text-xs text-slate-600">
          <ShieldAlert
            className="mt-0.5 h-4 w-4 shrink-0 text-[#1D4ED8]"
            aria-hidden="true"
          />
          <span>{service.brandDisclaimer}</span>
        </p>
      ) : null}
    </>
  );
}
