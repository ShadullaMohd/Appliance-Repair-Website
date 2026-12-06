import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import {
  ArrowRight,
  CheckCircle2,
  ClipboardCheck,
  MapPin,
  ShieldCheck,
} from "lucide-react";
import { Breadcrumbs } from "@/components/common/Breadcrumbs";
import { JsonLd } from "@/components/common/JsonLd";
import { CallButton } from "@/components/common/CallButton";
import { WhatsAppButton } from "@/components/common/WhatsAppButton";
import { ActionLinkButton } from "@/components/common/Button";
import { APPLIANCE_NAV_LINKS, BUSINESS_CONFIG } from "@/lib/constants";
import { buildPageMetadata } from "@/lib/seo";
import { buildBreadcrumbSchema, buildWebPageSchema } from "@/lib/schema";

const PAGE_DESCRIPTION = `Learn about ${BUSINESS_CONFIG.name}, our home appliance repair approach in Hyderabad, service values, and residential coverage areas.`;

export const metadata: Metadata = buildPageMetadata({
  title: "About Us & Service Commitment in Hyderabad",
  description: PAGE_DESCRIPTION,
  path: "/about-us",
  keywords: [
    "About home appliance repair Hyderabad",
    "Appliance service Hyderabad",
    "Independent appliance technicians Hyderabad",
  ],
});

const breadcrumbs = [
  { name: "Home", path: "/" },
  { name: "About Us", path: "/about-us" },
];

export default function AboutUsPage() {
  return (
    <>
      <JsonLd data={buildBreadcrumbSchema(breadcrumbs)} />
      <JsonLd
        data={buildWebPageSchema({
          pageType: "AboutPage",
          path: "/about-us",
          name: `About ${BUSINESS_CONFIG.name}`,
          description: PAGE_DESCRIPTION,
        })}
      />

      {/* Header & Introduction */}
      <section className="bg-white border-b border-slate-200">
        <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
          <Breadcrumbs items={breadcrumbs} />

          <div className="mt-3 grid grid-cols-1 items-center gap-10 lg:grid-cols-12">
            <div className="min-w-0 lg:col-span-7">
              <span className="inline-flex items-center rounded-full bg-[#EFF6FF] px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-[#1E40AF]">
                About Our Service
              </span>
              <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-[#0F2A4A] sm:text-4xl lg:text-5xl">
                About {BUSINESS_CONFIG.name}
              </h1>
              <p className="mt-4 text-base leading-relaxed text-slate-700 sm:text-lg">
                {BUSINESS_CONFIG.name} is an independent residential home
                appliance repair service focused on helping families, homeowners,
                apartment residents, and tenants across Hyderabad resolve everyday
                appliance breakdowns safely and conveniently.
              </p>
              <p className="mt-4 text-base leading-relaxed text-slate-700">
                We concentrate specifically on four essential household
                appliances—washing machines, water geysers, split and window air
                conditioners, and microwave ovens—so customers around Charminar
                and across South and Central Hyderabad can get focused doorstep
                troubleshooting rather than vague call-center handoffs.
              </p>

              <div className="mt-7 flex flex-wrap gap-3">
                <ActionLinkButton
                  href="/contact-us#book-repair"
                  variant="primary"
                  size="lg"
                >
                  Request a Service Visit
                </ActionLinkButton>
                <CallButton
                  label="Call Now"
                  variant="navy"
                  size="lg"
                  source="about_hero"
                />
                <WhatsAppButton
                  label="WhatsApp Us"
                  variant="whatsapp"
                  size="lg"
                  source="about_hero"
                />
              </div>
            </div>

            <div className="min-w-0 lg:col-span-5">
              <div className="overflow-hidden rounded-2xl border border-slate-200 bg-slate-50 shadow-sm">
                <Image
                  src="/images/hero-appliance-repair.jpg"
                  alt="Technician inspecting a residential front-load washing machine"
                  width={900}
                  height={600}
                  priority
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  className="h-auto w-full object-cover"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Mission, Values & Service Commitment */}
      <section className="bg-[#F8FAFC] py-14 sm:py-16 border-b border-slate-200">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-6 md:grid-cols-3">
            <article className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
              <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#EFF6FF] text-[#1E40AF]">
                <ClipboardCheck className="h-5 w-5" aria-hidden="true" />
              </div>
              <h2 className="mt-4 text-xl font-bold text-[#0F2A4A]">
                Our Mission
              </h2>
              <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                To make residential appliance inspection and repair across
                Hyderabad clear, approachable, and reliable—especially for busy
                families and senior citizens who prefer straightforward phone or
                WhatsApp communication.
              </p>
            </article>

            <article className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
              <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#EFF6FF] text-[#1E40AF]">
                <ShieldCheck className="h-5 w-5" aria-hidden="true" />
              </div>
              <h2 className="mt-4 text-xl font-bold text-[#0F2A4A]">
                Honest Communication
              </h2>
              <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                We explain identified faults plainly after inspecting the unit
                and discuss repair options before carrying out work. As an
                independent service provider, we never claim brand authorization
                or exaggerate credentials.
              </p>
            </article>

            <article className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
              <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#EFF6FF] text-[#1E40AF]">
                <CheckCircle2 className="h-5 w-5" aria-hidden="true" />
              </div>
              <h2 className="mt-4 text-xl font-bold text-[#0F2A4A]">
                Service Commitment
              </h2>
              <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
                Every visit follows structured safety checks across water lines,
                electrical terminals, compressor pressure, and door interlocks,
                concluding with a post-repair operational check.
              </p>
            </article>
          </div>
        </div>
      </section>

      {/* Why Contact Us & Service Coverage */}
      <section className="bg-white py-14 sm:py-16">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12">
            <div className="min-w-0 lg:col-span-7">
              <h2 className="text-2xl font-bold text-[#0F2A4A] sm:text-3xl">
                Why Households Across Hyderabad Contact Us
              </h2>
              <ul className="mt-5 space-y-3 text-base text-slate-700">
                <li className="flex items-start gap-2.5">
                  <CheckCircle2
                    className="mt-1 h-5 w-5 shrink-0 text-[#1D4ED8]"
                    aria-hidden="true"
                  />
                  <span>
                    Focused troubleshooting across washing machines, water
                    geysers, air conditioners, and microwave ovens.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2
                    className="mt-1 h-5 w-5 shrink-0 text-[#1D4ED8]"
                    aria-hidden="true"
                  />
                  <span>
                    Easy enquiry channels by phone, WhatsApp, or online service
                    booking form.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2
                    className="mt-1 h-5 w-5 shrink-0 text-[#1D4ED8]"
                    aria-hidden="true"
                  />
                  <span>
                    Explicit pre-repair explanation so you know what needs
                    attention before committing.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <CheckCircle2
                    className="mt-1 h-5 w-5 shrink-0 text-[#1D4ED8]"
                    aria-hidden="true"
                  />
                  <span>
                    Doorstep inspection across configured Hyderabad apartments
                    and independent homes.
                  </span>
                </li>
              </ul>

              <div className="mt-8 grid grid-cols-1 gap-3 sm:grid-cols-2">
                {APPLIANCE_NAV_LINKS.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    className="flex items-center justify-between rounded-xl border border-slate-200 bg-[#F8FAFC] px-4 py-3 text-sm font-semibold text-[#0F2A4A] hover:border-blue-300 hover:bg-[#EFF6FF] transition-colors"
                  >
                    <span>{item.label}</span>
                    <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                  </Link>
                ))}
              </div>
            </div>

            <aside className="min-w-0 lg:col-span-5 rounded-2xl border border-slate-200 bg-[#F8FAFC] p-6 sm:p-8">
              <div className="flex items-center gap-2 text-[#1E40AF]">
                <MapPin className="h-5 w-5 shrink-0" aria-hidden="true" />
                <h2 className="text-xl font-bold text-[#0F2A4A]">
                  Hyderabad Coverage &amp; Contact
                </h2>
              </div>
              <p className="mt-3 text-sm leading-relaxed text-slate-700">
                Service Areas: {BUSINESS_CONFIG.serviceAreasLabel}
              </p>
              <p className="mt-2 text-sm leading-relaxed text-slate-700">
                Base Location: {BUSINESS_CONFIG.address}
              </p>
              <p className="mt-2 text-sm leading-relaxed text-slate-700">
                Working Hours: {BUSINESS_CONFIG.workingHours}
              </p>

              <div className="mt-6 flex flex-col gap-3">
                <Link
                  href="/service-areas"
                  className="inline-flex min-h-[44px] items-center justify-center rounded-xl border border-slate-300 bg-white px-4 py-2 text-sm font-semibold text-[#0F2A4A] hover:bg-slate-100"
                >
                  Browse Hyderabad Service Areas
                </Link>
                <Link
                  href="/contact-us"
                  className="inline-flex min-h-[44px] items-center justify-center rounded-xl bg-[#0F2A4A] px-4 py-2 text-sm font-semibold text-white hover:bg-[#163A63]"
                >
                  Go to Contact Us Page
                </Link>
              </div>
            </aside>
          </div>
        </div>
      </section>
    </>
  );
}
