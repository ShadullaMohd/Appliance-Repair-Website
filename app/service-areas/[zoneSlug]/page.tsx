import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowRight,
  CalendarCheck2,
  CheckCircle2,
  Compass,
  MapPin,
} from "lucide-react";
import { Breadcrumbs } from "@/components/common/Breadcrumbs";
import { JsonLd } from "@/components/common/JsonLd";
import { ActionLinkButton } from "@/components/common/Button";
import { CallButton } from "@/components/common/CallButton";
import { WhatsAppButton } from "@/components/common/WhatsAppButton";
import { FAQ } from "@/components/home/FAQ";
import { FinalCTA } from "@/components/home/FinalCTA";
import { AREA_HUBS, getAreaHubBySlug } from "@/lib/area-hubs";
import { APPLIANCE_NAV_LINKS, BUSINESS_CONFIG } from "@/lib/constants";
import { getConfirmedLocalities } from "@/lib/locations";
import { buildCanonicalUrl, buildPageMetadata } from "@/lib/seo";
import {
  buildBreadcrumbSchema,
  buildFAQSchema,
  buildWebPageSchema,
} from "@/lib/schema";

export function generateStaticParams() {
  return AREA_HUBS.map((hub) => ({
    zoneSlug: hub.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ zoneSlug: string }>;
}): Promise<Metadata> {
  const { zoneSlug } = await params;
  const hub = getAreaHubBySlug(zoneSlug);
  if (!hub) return {};

  return buildPageMetadata({
    title: hub.seoTitle,
    description: hub.seoDescription,
    path: `/service-areas/${hub.slug}`,
    keywords: [
      `Appliance repair ${hub.shortName}`,
      `Washing machine repair ${hub.defaultBookingArea}`,
      `Geyser repair ${hub.defaultBookingArea}`,
      `AC repair ${hub.defaultBookingArea}`,
      `Microwave repair ${hub.defaultBookingArea}`,
    ],
  });
}

export default async function AreaHubPage({
  params,
}: {
  params: Promise<{ zoneSlug: string }>;
}) {
  const { zoneSlug } = await params;
  const hub = getAreaHubBySlug(zoneSlug);
  if (!hub) notFound();

  const zoneLocalities = getConfirmedLocalities().filter(
    (loc) => loc.zone === hub.zone
  );
  const otherHubs = AREA_HUBS.filter((item) => item.slug !== hub.slug);
  const pagePath = `/service-areas/${hub.slug}`;

  const breadcrumbs = [
    { name: "Home", path: "/" },
    { name: "Service Areas", path: "/service-areas" },
    { name: hub.shortName, path: pagePath },
  ];

  const zoneServiceSchema = {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${buildCanonicalUrl(pagePath)}#service`,
    name: hub.h1,
    serviceType: "Home Appliance Repair",
    description: hub.seoDescription,
    url: buildCanonicalUrl(pagePath),
    provider: {
      "@id": `${BUSINESS_CONFIG.siteUrl}/#localbusiness`,
    },
    areaServed: zoneLocalities.map((locality) => ({
      "@type": "Place",
      name: `${locality.name}, Hyderabad, Telangana`,
    })),
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: `Appliances Serviced in ${hub.shortName}`,
      itemListElement: APPLIANCE_NAV_LINKS.map((item) => ({
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: item.label,
          url: buildCanonicalUrl(item.href),
        },
      })),
    },
  };

  return (
    <>
      <JsonLd data={buildBreadcrumbSchema(breadcrumbs)} />
      <JsonLd
        data={buildWebPageSchema({
          pageType: "WebPage",
          path: pagePath,
          name: hub.h1,
          description: hub.seoDescription,
        })}
      />
      <JsonLd data={zoneServiceSchema} />
      <JsonLd data={buildFAQSchema(hub.faqs)} />

      {/* Hero Section */}
      <section className="bg-white border-b border-slate-200">
        <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
          <Breadcrumbs items={breadcrumbs} />

          <div className="mt-2 max-w-4xl">
            <span className="inline-flex items-center gap-2 rounded-full bg-[#EFF6FF] px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-[#1E40AF]">
              <Compass className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
              <span>{hub.distanceNote}</span>
            </span>

            <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-[#0F2A4A] sm:text-4xl lg:text-5xl lg:leading-[1.12]">
              {hub.h1}
            </h1>

            <p className="mt-4 text-base leading-relaxed text-slate-700 sm:text-lg">
              {hub.heroSubtitle}
            </p>

            <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
              <ActionLinkButton
                href="#book-repair"
                variant="primary"
                size="lg"
                className="w-full sm:w-auto"
              >
                <CalendarCheck2
                  className="h-5 w-5 shrink-0"
                  aria-hidden="true"
                />
                <span>Book Repair in {hub.defaultBookingArea}</span>
              </ActionLinkButton>

              <CallButton
                label="Call Now"
                showNumber
                variant="navy"
                size="lg"
                source={`zone_${hub.slug}`}
                className="w-full sm:w-auto"
              />

              <WhatsAppButton
                label="WhatsApp Enquiry"
                message={`Hello AS Appliance Repair, I need appliance repair service near ${hub.shortName}, Hyderabad. Please share availability.`}
                variant="whatsapp"
                size="lg"
                source={`zone_${hub.slug}`}
                className="w-full sm:w-auto"
              />
            </div>
          </div>
        </div>
      </section>

      {/* Local Context & Neighborhood Realities */}
      <section className="bg-[#F8FAFC] py-12 sm:py-16 border-b border-slate-200">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
            <div className="min-w-0 lg:col-span-7 space-y-6">
              <div>
                <h2 className="text-2xl font-bold text-[#0F2A4A] sm:text-3xl">
                  {hub.localSummaryHeading}
                </h2>
                <div className="mt-4 space-y-4 text-base leading-relaxed text-slate-700">
                  {hub.localSummaryParagraphs.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                </div>
              </div>

              <div className="rounded-2xl border border-slate-200 bg-white p-6">
                <h3 className="text-xl font-bold text-[#0F2A4A]">
                  {hub.localConditionsHeading}
                </h3>
                <ul className="mt-4 space-y-3 text-sm sm:text-base text-slate-700">
                  {hub.localConditionsBullets.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <CheckCircle2
                        className="mt-1 h-4 w-4 shrink-0 text-[#1D4ED8]"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>

            <aside className="min-w-0 lg:col-span-5 space-y-5">
              <div className="rounded-2xl border border-blue-200 bg-white p-6 shadow-xs">
                <h2 className="text-lg font-bold text-[#0F2A4A]">
                  Major Roads &amp; Landmarks Covered
                </h2>
                <ul className="mt-4 space-y-2.5 text-sm text-slate-700">
                  {hub.keyRoutesAndLandmarks.map((route) => (
                    <li key={route} className="flex items-start gap-2.5">
                      <MapPin
                        className="mt-0.5 h-4 w-4 shrink-0 text-[#C2410C]"
                        aria-hidden="true"
                      />
                      <span>{route}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
                <h2 className="text-lg font-bold text-[#0F2A4A]">
                  Localities in {hub.shortName}
                </h2>
                <div className="mt-4 space-y-3">
                  {zoneLocalities.map((locality) => (
                    <div
                      key={locality.slug}
                      className="rounded-xl border border-slate-100 bg-[#F8FAFC] p-3.5"
                    >
                      <p className="font-bold text-[#0F2A4A] text-sm">
                        {BUSINESS_CONFIG.name} in {locality.name}
                      </p>
                      <p className="mt-0.5 text-xs text-slate-600">
                        Near {locality.nearbyLandmarks}
                      </p>
                      <div className="mt-2 flex flex-wrap gap-1.5">
                        {APPLIANCE_NAV_LINKS.map((item) => (
                          <Link
                            key={item.href}
                            href={`${item.href}?area=${locality.slug}`}
                            className="rounded bg-white border border-slate-200 px-2 py-0.5 text-[11px] font-semibold text-[#1E40AF] hover:bg-[#EFF6FF]"
                          >
                            {item.label
                              .replace(" Repair & Service", "")
                              .replace(" Repair", "")}{" "}
                            in {locality.name}
                          </Link>
                        ))}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </aside>
          </div>
        </div>
      </section>

      {/* Services Available in This Zone */}
      <section className="bg-white py-12 sm:py-16 border-b border-slate-200">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold text-[#0F2A4A] sm:text-3xl">
            {BUSINESS_CONFIG.name} Services Available in {hub.shortName}
          </h2>
          <p className="mt-2.5 text-base text-slate-600">
            Select your appliance below to view supported models, common faults,
            and localized booking for {hub.shortName}.
          </p>

          <div className="mt-7 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {APPLIANCE_NAV_LINKS.map((item) => (
              <Link
                key={item.href}
                href={`${item.href}?area=${hub.defaultBookingArea.toLowerCase().replace(/\s+/g, "-")}`}
                className="group flex flex-col justify-between rounded-2xl border border-slate-200 bg-[#F8FAFC] p-5 transition-colors hover:border-blue-300 hover:bg-[#EFF6FF]"
              >
                <div>
                  <h3 className="text-base font-bold text-[#0F2A4A] group-hover:text-[#1E40AF]">
                    {item.label} in {hub.shortName}
                  </h3>
                  <p className="mt-1.5 text-xs sm:text-sm text-slate-600">
                    {item.shortDesc}
                  </p>
                </div>
                <span className="mt-4 inline-flex items-center gap-1 text-xs font-semibold text-[#1E40AF]">
                  <span>View {item.label}</span>
                  <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Zone FAQs */}
      <FAQ
        items={hub.faqs}
        title={`${hub.shortName} Appliance Repair FAQs`}
        description={`Common customer questions for doorstep service across ${hub.shortName}.`}
      />

      {/* Other Zones Internal Linking */}
      <section className="bg-white py-10 sm:py-12 border-b border-slate-200">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
            <h2 className="text-xl font-bold text-[#0F2A4A]">
              Nearby Hyderabad Service Zones Around Charminar
            </h2>
            <Link
              href="/service-areas"
              className="text-sm font-semibold text-[#1E40AF] hover:underline underline-offset-4"
            >
              View All 18 Localities
            </Link>
          </div>
          <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-3">
            {otherHubs.map((other) => (
              <Link
                key={other.slug}
                href={`/service-areas/${other.slug}`}
                className="flex items-center justify-between rounded-xl border border-slate-200 bg-[#F8FAFC] px-4 py-3.5 text-sm font-semibold text-[#0F2A4A] hover:border-blue-300 hover:bg-[#EFF6FF] transition-colors"
              >
                <span>{other.shortName}</span>
                <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
              </Link>
            ))}
          </div>
        </div>
      </section>

      {/* Pre-selected Locality Booking Form */}
      <FinalCTA
        heading={`Request Appliance Repair in ${hub.shortName}`}
        subheading={`Book an inspection for your home in ${hub.shortName} or call ${BUSINESS_CONFIG.phone} directly.`}
        defaultArea={hub.defaultBookingArea}
        sourcePage={`zone_${hub.slug}`}
      />
    </>
  );
}
