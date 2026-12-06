import Link from "next/link";
import { ArrowRight, MapPin } from "lucide-react";
import { SectionHeading } from "@/components/common/SectionHeading";
import { MotionWrapper } from "@/components/common/MotionWrapper";
import {
  BUSINESS_CONFIG,
  isPlaceholderValue,
} from "@/lib/constants";
import {
  HYDERABAD_ZONES,
  getConfirmedLocalities,
} from "@/lib/locations";
import { getAreaHubByZone } from "@/lib/area-hubs";

interface ServiceAreasProps {
  compact?: boolean;
  serviceSlug?: string;
}

export function ServiceAreas({
  compact = false,
  serviceSlug,
}: ServiceAreasProps) {
  const localities = getConfirmedLocalities();
  const hasServiceAreaPlaceholder = isPlaceholderValue(
    BUSINESS_CONFIG.serviceAreasLabel
  );

  return (
    <section className="bg-[#F8FAFC] py-14 sm:py-18 border-b border-slate-200">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <SectionHeading
            eyebrow="Local Coverage"
            title="Home Appliance Service Areas Across Hyderabad"
            description="Doorstep service enquiries cover key residential neighborhoods, apartments, and colonies across Hyderabad. Contact us to verify technician availability for your exact locality."
          />
          {!compact ? (
            <Link
              href="/service-areas"
              className="inline-flex shrink-0 items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-[#0F2A4A] hover:bg-slate-50 transition-colors"
            >
              <span>View All Hyderabad Areas</span>
              <ArrowRight className="h-4 w-4" aria-hidden="true" />
            </Link>
          ) : null}
        </div>

        <MotionWrapper className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {HYDERABAD_ZONES.map((zone) => {
            const zoneLocalities = localities.filter(
              (item) => item.zone === zone
            );
            if (zoneLocalities.length === 0) return null;
            const zoneHub = getAreaHubByZone(zone);
            return (
              <div
                key={zone}
                className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-white p-5 shadow-sm"
              >
                <div>
                  <div className="flex items-center gap-2 border-b border-slate-100 pb-3">
                    <MapPin
                      className="h-4 w-4 shrink-0 text-[#1D4ED8]"
                      aria-hidden="true"
                    />
                    <h3 className="text-base font-bold text-[#0F2A4A]">
                      {zoneHub ? (
                        <Link
                          href={`/service-areas/${zoneHub.slug}`}
                          className="hover:text-[#1D4ED8] transition-colors"
                        >
                          {zone}
                        </Link>
                      ) : (
                        zone
                      )}
                    </h3>
                  </div>
                  <ul className="mt-3.5 flex flex-wrap gap-2">
                    {zoneLocalities.map((loc) => {
                      const targetHref = serviceSlug
                        ? `/${serviceSlug}?area=${loc.slug}`
                        : zoneHub
                          ? `/service-areas/${zoneHub.slug}`
                          : `/contact-us?area=${loc.slug}#book-repair`;
                      return (
                        <li key={loc.slug}>
                          <Link
                            href={targetHref}
                            className="inline-block rounded-lg bg-[#EFF6FF] px-2.5 py-1 text-xs sm:text-sm font-medium text-[#1E40AF] transition-colors hover:bg-blue-100 hover:text-[#0F2A4A]"
                          >
                            {loc.name}
                          </Link>
                        </li>
                      );
                    })}
                  </ul>
                </div>

                {zoneHub ? (
                  <div className="mt-4 border-t border-slate-100 pt-3">
                    <Link
                      href={`/service-areas/${zoneHub.slug}`}
                      className="inline-flex items-center gap-1 text-xs font-semibold text-[#1E40AF] hover:underline underline-offset-4"
                    >
                      <span>Explore {zoneHub.shortName}</span>
                      <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                    </Link>
                  </div>
                ) : null}
              </div>
            );
          })}
        </MotionWrapper>

        <p className="mt-6 text-xs sm:text-sm text-slate-600">
          Configured service summary:{" "}
          <span className="font-semibold text-slate-800">
            {hasServiceAreaPlaceholder
              ? `${BUSINESS_CONFIG.serviceAreasLabel} (Hyderabad localities listed above)`
              : BUSINESS_CONFIG.serviceAreasLabel}
          </span>
          . Do not see your neighborhood listed? Reach out by phone or WhatsApp
          to check coverage.
        </p>
      </div>
    </section>
  );
}
