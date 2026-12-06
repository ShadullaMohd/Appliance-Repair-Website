import Link from "next/link";
import { ArrowRight, BookOpen, Check, Info } from "lucide-react";
import { JsonLd } from "@/components/common/JsonLd";
import { SectionHeading } from "@/components/common/SectionHeading";
import { CallButton } from "@/components/common/CallButton";
import { WhatsAppButton } from "@/components/common/WhatsAppButton";
import { ServiceHero } from "@/components/services/ServiceHero";
import { CommonProblems } from "@/components/services/CommonProblems";
import { ProcessSection } from "@/components/home/ProcessSection";
import { ServiceAreas } from "@/components/home/ServiceAreas";
import { FAQ } from "@/components/home/FAQ";
import { FinalCTA } from "@/components/home/FinalCTA";
import { PageVisitTracker } from "@/components/analytics/PageVisitTracker";
import {
  buildBreadcrumbSchema,
  buildFAQSchema,
  buildServiceSchema,
} from "@/lib/schema";
import { getOtherServices } from "@/lib/services";
import { getBlogPostsBySlugs } from "@/lib/blog";
import type { APPLIANCE_OPTIONS } from "@/lib/validations";
import type { RepairServiceData } from "@/types";

const KEY_TO_FORM_APPLIANCE: Record<
  RepairServiceData["key"],
  (typeof APPLIANCE_OPTIONS)[number]
> = {
  "washing-machine": "Washing Machine",
  geyser: "Geyser / Water Heater",
  ac: "Air Conditioner (AC)",
  microwave: "Microwave Oven",
};

interface ServicePageLayoutProps {
  service: RepairServiceData;
}

export function ServicePageLayout({ service }: ServicePageLayoutProps) {
  const breadcrumbs = [
    { name: "Home", path: "/" },
    { name: service.shortTitle, path: `/${service.slug}` },
  ];

  const otherServices = getOtherServices(service.slug);
  const relatedPosts = getBlogPostsBySlugs(service.relatedBlogSlugs);

  return (
    <>
      <JsonLd data={buildBreadcrumbSchema(breadcrumbs)} />
      <JsonLd data={buildServiceSchema(service)} />
      <JsonLd data={buildFAQSchema(service.faqs)} />

      <PageVisitTracker
        eventName="service_page_visit"
        appliance={service.shortTitle}
        pagePath={`/${service.slug}`}
      />

      <ServiceHero service={service} breadcrumbs={breadcrumbs} />

      {/* Overview & Hyderabad Context */}
      <section className="bg-[#F8FAFC] py-14 sm:py-16 border-b border-slate-200">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-8 lg:grid-cols-12 lg:items-start">
            <div className="min-w-0 lg:col-span-7">
              <h2 className="text-2xl font-bold text-[#0F2A4A] sm:text-3xl">
                {service.overviewHeading}
              </h2>
              <div className="mt-4 space-y-4 text-base leading-relaxed text-slate-700">
                {service.overviewParagraphs.map((paragraph) => (
                  <p key={paragraph}>{paragraph}</p>
                ))}
              </div>
            </div>

            <aside className="min-w-0 lg:col-span-5 rounded-2xl border border-blue-200 bg-white p-6 shadow-xs">
              <div className="flex items-center gap-2.5 text-[#1E40AF]">
                <Info className="h-5 w-5 shrink-0" aria-hidden="true" />
                <h3 className="text-lg font-bold text-[#0F2A4A]">
                  {service.localContextHeading}
                </h3>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-slate-700">
                {service.localContextBody}
              </p>
              <div className="mt-5 flex flex-wrap gap-2.5 border-t border-slate-100 pt-4">
                <CallButton
                  label="Call Technician Team"
                  variant="navy"
                  size="sm"
                  source={`overview_${service.key}`}
                  appliance={service.shortTitle}
                />
                <WhatsAppButton
                  label="Ask on WhatsApp"
                  variant="whatsapp"
                  size="sm"
                  source={`overview_${service.key}`}
                  appliance={service.shortTitle}
                />
              </div>
            </aside>
          </div>
        </div>
      </section>

      {/* Supported Appliance Types */}
      <section className="bg-white py-14 sm:py-16 border-b border-slate-200">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <SectionHeading
            eyebrow="Supported Models & Configurations"
            title={service.supportedTypesHeading}
            description={`Explore the ${service.shortTitle.toLowerCase()} categories and servicing tasks handled by our Hyderabad technicians.`}
          />

          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
            {service.supportedTypes.map((typeItem) => (
              <div
                key={typeItem.name}
                className="rounded-2xl border border-slate-200 bg-[#F8FAFC] p-6"
              >
                <h3 className="text-xl font-bold text-[#0F2A4A]">
                  {typeItem.name}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-700">
                  {typeItem.description}
                </p>
                <ul className="mt-4 space-y-2 border-t border-slate-200 pt-4 text-sm text-slate-700">
                  {typeItem.highlights.map((highlight) => (
                    <li key={highlight} className="flex items-start gap-2">
                      <Check
                        className="mt-0.5 h-4 w-4 shrink-0 text-[#1D4ED8]"
                        aria-hidden="true"
                      />
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Common Problems */}
      <CommonProblems
        heading={service.problemsHeading}
        problems={service.commonProblems}
        safetyNote={service.safetyNote}
      />

      {/* Repair Process */}
      <ProcessSection
        title={`How Our ${service.shortTitle} Visit Works`}
        description="Structured inspection, transparent communication, and functional verification at your Hyderabad residence."
      />

      {/* Service Areas */}
      <ServiceAreas serviceSlug={service.slug} />

      {/* FAQs */}
      <FAQ
        items={service.faqs}
        title={`${service.shortTitle} Frequently Asked Questions`}
        description={`Common customer questions regarding ${service.shortTitle.toLowerCase()} service in Hyderabad.`}
      />

      {/* Helpful Internal Links: Related Guides & Other Services */}
      <section className="bg-white py-12 sm:py-14 border-b border-slate-200">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            {/* Related Guides */}
            <div className="min-w-0 lg:col-span-6">
              <h2 className="text-xl font-bold text-[#0F2A4A] sm:text-2xl">
                Helpful Guides &amp; Troubleshooting Articles
              </h2>
              <div className="mt-5 space-y-4">
                {relatedPosts.map((post) => (
                  <Link
                    key={post.slug}
                    href={`/blog/${post.slug}`}
                    className="block rounded-2xl border border-slate-200 bg-[#F8FAFC] p-5 transition-colors hover:border-blue-300 hover:bg-[#EFF6FF]"
                  >
                    <div className="flex items-center gap-2 text-xs font-semibold text-[#1E40AF]">
                      <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
                      <span>
                        {post.category} &bull; {post.readingTime}
                      </span>
                    </div>
                    <h3 className="mt-1.5 text-base font-bold text-[#0F2A4A]">
                      {post.title}
                    </h3>
                    <p className="mt-1 text-sm text-slate-600">{post.excerpt}</p>
                  </Link>
                ))}
              </div>
            </div>

            {/* Other Services & Key Site Links */}
            <div className="min-w-0 lg:col-span-6">
              <h2 className="text-xl font-bold text-[#0F2A4A] sm:text-2xl">
                Other Appliance Repair Services in Hyderabad
              </h2>
              <div className="mt-5 grid grid-cols-1 gap-3 sm:grid-cols-2">
                {otherServices.map((other) => (
                  <Link
                    key={other.slug}
                    href={`/${other.slug}`}
                    className="flex items-center justify-between rounded-xl border border-slate-200 bg-[#F8FAFC] px-4 py-3.5 text-sm font-semibold text-[#0F2A4A] hover:border-blue-300 hover:bg-[#EFF6FF] transition-colors"
                  >
                    <span>{other.shortTitle}</span>
                    <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                  </Link>
                ))}
              </div>

              <div className="mt-6 flex flex-wrap gap-4 border-t border-slate-200 pt-5 text-sm font-semibold text-[#1E40AF]">
                <Link href="/" className="hover:underline underline-offset-4">
                  Return to Homepage
                </Link>
                <Link
                  href="/service-areas"
                  className="hover:underline underline-offset-4"
                >
                  Check Hyderabad Service Areas
                </Link>
                <Link
                  href="/contact-us"
                  className="hover:underline underline-offset-4"
                >
                  Contact Support Desk
                </Link>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Final Conversion Booking Form */}
      <FinalCTA
        heading={`Book ${service.shortTitle} in Hyderabad`}
        subheading="Submit your appliance issue and Hyderabad area below, or reach our team directly by phone or WhatsApp."
        defaultAppliance={KEY_TO_FORM_APPLIANCE[service.key]}
        sourcePage={service.slug}
      />
    </>
  );
}
