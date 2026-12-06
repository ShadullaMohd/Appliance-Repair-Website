import type { Metadata } from "next";
import Link from "next/link";
import { ArrowRight, Info } from "lucide-react";
import { Breadcrumbs } from "@/components/common/Breadcrumbs";
import { JsonLd } from "@/components/common/JsonLd";
import { CallButton } from "@/components/common/CallButton";
import { WhatsAppButton } from "@/components/common/WhatsAppButton";
import { ServiceAreasExplorer } from "@/components/areas/ServiceAreasExplorer";
import { AREA_HUBS } from "@/lib/area-hubs";
import { APPLIANCE_NAV_LINKS, BUSINESS_CONFIG } from "@/lib/constants";
import {
  getConfirmedLocalities,
  hasCustomActiveAreaFilter,
} from "@/lib/locations";
import { buildPageMetadata } from "@/lib/seo";
import {
  buildBreadcrumbSchema,
  buildLocalitiesItemListSchema,
  buildWebPageSchema,
} from "@/lib/schema";

const PAGE_DESCRIPTION =
  "Check Hyderabad localities within 20 km of Charminar covered for doorstep washing machine, geyser, AC, and microwave oven repair including Old City, Attapur, Mehdipatnam, Malakpet, Santosh Nagar, Koti, and Amberpet.";

export const metadata: Metadata = buildPageMetadata({
  title: "Hyderabad Service Areas Around Charminar",
  description: PAGE_DESCRIPTION,
  path: "/service-areas",
  keywords: [
    "Appliance repair near Charminar Hyderabad",
    "Washing machine repair Attapur Mehdipatnam Malakpet",
    "AC and geyser repair Santosh Nagar Koti Amberpet",
  ],
});

const breadcrumbs = [
  { name: "Home", path: "/" },
  { name: "Service Areas", path: "/service-areas" },
];

export default function ServiceAreasPage() {
  const confirmedLocalities = getConfirmedLocalities();
  const isFiltered = hasCustomActiveAreaFilter();

  return (
    <>
      <JsonLd data={buildBreadcrumbSchema(breadcrumbs)} />
      <JsonLd
        data={buildWebPageSchema({
          pageType: "CollectionPage",
          path: "/service-areas",
          name: "Appliance Repair Service Areas in Hyderabad",
          description: PAGE_DESCRIPTION,
        })}
      />
      <JsonLd data={buildLocalitiesItemListSchema(confirmedLocalities)} />

      <section className="bg-white border-b border-slate-200">
        <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
          <Breadcrumbs items={breadcrumbs} />

          <span className="inline-flex items-center rounded-full bg-[#EFF6FF] px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-[#1E40AF]">
            Hyderabad Localities
          </span>
          <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-[#0F2A4A] sm:text-4xl lg:text-5xl">
            Appliance Repair Service Areas in Hyderabad
          </h1>
          <p className="mt-4 max-w-3xl text-base leading-relaxed text-slate-700 sm:text-lg">
            Browse residential neighborhoods within 20 km around Charminar in
            Hyderabad where our team handles doorstep inspection requests for
            washing machines, geysers, air conditioners, and microwave ovens.
          </p>

          <div className="mt-5 flex items-start gap-2.5 rounded-2xl border border-blue-200 bg-[#F0F7FF] p-4 text-sm text-slate-700 max-w-3xl">
            <Info
              className="mt-0.5 h-5 w-5 shrink-0 text-[#1E40AF]"
              aria-hidden="true"
            />
            <div>
              <p className="font-semibold text-[#0F2A4A]">
                Configured Areas: {BUSINESS_CONFIG.serviceAreasLabel}
              </p>
              <p className="mt-1 text-xs sm:text-sm text-slate-600">
                {isFiltered
                  ? "Showing verified active service localities configured via NEXT_PUBLIC_ACTIVE_AREAS."
                  : "Confirm coverage in your exact apartment complex or colony by calling or messaging us on WhatsApp before scheduling."}
              </p>
            </div>
          </div>

          <div className="mt-6 flex flex-wrap gap-3">
            <CallButton
              label="Confirm Availability by Call"
              variant="navy"
              size="md"
              source="service_areas_hero"
            />
            <WhatsAppButton
              label="Check Locality on WhatsApp"
              variant="whatsapp"
              size="md"
              source="service_areas_hero"
            />
          </div>
        </div>
      </section>

      <section className="bg-[#F8FAFC] py-12 sm:py-16 border-b border-slate-200">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="mb-10">
            <h2 className="text-2xl font-bold text-[#0F2A4A]">
              Explore Regional Service Hubs Around Charminar
            </h2>
            <p className="mt-2 text-sm sm:text-base text-slate-600">
              Open a regional hub below for area-specific appliance insights,
              localities covered, and localized enquiry booking.
            </p>
            <div className="mt-5 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {AREA_HUBS.map((hub) => (
                <Link
                  key={hub.slug}
                  href={`/service-areas/${hub.slug}`}
                  className="group flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 shadow-xs transition-colors hover:border-blue-300 hover:bg-[#EFF6FF]"
                >
                  <div>
                    <p className="text-xs font-semibold uppercase tracking-wide text-[#C2410C]">
                      {hub.zone}
                    </p>
                    <h3 className="mt-1.5 text-base font-bold text-[#0F2A4A] group-hover:text-[#1E40AF]">
                      {hub.shortName}
                    </h3>
                    <p className="mt-1.5 text-xs text-slate-600">
                      {hub.distanceNote}
                    </p>
                  </div>
                  <span className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-[#1E40AF]">
                    <span>View Zone Details</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </span>
                </Link>
              ))}
            </div>
          </div>

          <ServiceAreasExplorer localities={confirmedLocalities} />
        </div>
      </section>

      <section className="bg-white py-12 sm:py-14">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold text-[#0F2A4A]">
            Appliance Repair Services Available Across These Zones
          </h2>
          <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {APPLIANCE_NAV_LINKS.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="flex items-center justify-between rounded-xl border border-slate-200 bg-[#F8FAFC] px-4 py-3.5 text-sm font-semibold text-[#0F2A4A] hover:border-blue-300 hover:bg-[#EFF6FF] transition-colors"
              >
                <span>{item.label}</span>
                <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
              </Link>
            ))}
          </div>
        </div>
      </section>
    </>
  );
}
