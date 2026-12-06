import Image from "next/image";
import {
  CalendarCheck2,
  CheckCircle2,
  Clock,
  IndianRupee,
  MapPin,
  ShieldCheck,
  Zap,
} from "lucide-react";
import { ActionLinkButton } from "@/components/common/Button";
import { CallButton } from "@/components/common/CallButton";
import { WhatsAppButton } from "@/components/common/WhatsAppButton";
import { QuickAreaServiceFinder } from "@/components/common/QuickAreaServiceFinder";
import { BUSINESS_CONFIG } from "@/lib/constants";

const HERO_OFFER_HIGHLIGHTS = [
  {
    label: "Flat ₹199 doorstep inspection charge",
    Icon: IndianRupee,
  },
  {
    label: "90-day warranty on repair & replaced parts",
    Icon: ShieldCheck,
  },
  {
    label: "Fast same-day doorstep service",
    Icon: Zap,
  },
] as const;

export function Hero() {
  return (
    <section className="bg-white border-b border-slate-200">
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8 lg:py-16">
        <div className="grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          {/* Hero Content */}
          <div className="min-w-0 lg:col-span-6">
            <div className="inline-flex items-center gap-2 rounded-full border border-blue-200 bg-[#EFF6FF] px-3.5 py-1.5 text-xs sm:text-sm font-semibold text-[#1E40AF]">
              <MapPin className="h-4 w-4 shrink-0" aria-hidden="true" />
              <span>Hyderabad Doorstep Home Appliance Service</span>
            </div>

            <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-[#0F2A4A] sm:text-4xl lg:text-5xl lg:leading-[1.12]">
              Home Appliance Repair Services in Hyderabad
            </h1>

            <p className="mt-4 text-base leading-relaxed text-slate-700 sm:text-lg">
              Looking for reliable washing machine, geyser, AC or microwave oven
              repair in Hyderabad? Contact {BUSINESS_CONFIG.name} for doorstep
              appliance repair across Charminar and surrounding localities
              within 20 km.
            </p>

            {/* Key Service Offer Highlights */}
            <ul
              className="mt-5 flex flex-wrap gap-2.5"
              aria-label="Key service highlights"
            >
              {HERO_OFFER_HIGHLIGHTS.map(({ label, Icon }) => (
                <li
                  key={label}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-slate-200 bg-[#F8FAFC] px-3 py-1.5 text-xs sm:text-sm font-semibold text-[#0F2A4A]"
                >
                  <Icon
                    className="h-4 w-4 shrink-0 text-[#1D4ED8]"
                    aria-hidden="true"
                  />
                  <span>{label}</span>
                </li>
              ))}
            </ul>

            {/* Primary & Secondary Conversion CTAs */}
            <div className="mt-6 flex flex-col gap-3 sm:flex-row sm:flex-wrap sm:items-center">
              <ActionLinkButton
                href="#book-repair"
                variant="primary"
                size="lg"
                className="w-full sm:w-auto"
              >
                <CalendarCheck2 className="h-5 w-5 shrink-0" aria-hidden="true" />
                <span>Book a Repair</span>
              </ActionLinkButton>

              <CallButton
                label="Call Now"
                variant="navy"
                size="lg"
                source="homepage_hero"
                className="w-full sm:w-auto"
              />

              <WhatsAppButton
                label="WhatsApp Enquiry"
                variant="whatsapp"
                size="lg"
                source="homepage_hero"
                className="w-full sm:w-auto"
              />
            </div>

            <QuickAreaServiceFinder />

            {/* Factual Service Highlights */}
            <div className="mt-8 grid grid-cols-1 gap-3 border-t border-slate-200 pt-6 sm:grid-cols-2">
              <div className="flex items-start gap-2.5 text-sm text-slate-700">
                <CheckCircle2
                  className="mt-0.5 h-5 w-5 shrink-0 text-[#1D4ED8]"
                  aria-hidden="true"
                />
                <span>
                  On-site inspection before repair scope is finalized
                </span>
              </div>
              <div className="flex items-start gap-2.5 text-sm text-slate-700">
                <Clock
                  className="mt-0.5 h-5 w-5 shrink-0 text-[#1D4ED8]"
                  aria-hidden="true"
                />
                <span>Working Hours: {BUSINESS_CONFIG.workingHours}</span>
              </div>
              <div className="flex items-start gap-2.5 text-sm text-slate-700">
                <CheckCircle2
                  className="mt-0.5 h-5 w-5 shrink-0 text-[#1D4ED8]"
                  aria-hidden="true"
                />
                <span>
                  Covers Washers, Geysers, Split/Window ACs &amp; Microwaves
                </span>
              </div>
              <div className="flex items-start gap-2.5 text-sm text-slate-700">
                <CheckCircle2
                  className="mt-0.5 h-5 w-5 shrink-0 text-[#1D4ED8]"
                  aria-hidden="true"
                />
                <span>
                  Direct call &amp; WhatsApp support for Hyderabad homes
                </span>
              </div>
            </div>
          </div>

          {/* Hero Photography */}
          <div className="min-w-0 lg:col-span-6">
            <div className="relative overflow-hidden rounded-2xl border border-slate-200 bg-slate-50 shadow-md">
              <Image
                src="/images/hero-appliance-repair.jpg"
                alt="Appliance repair technician in uniform inspecting a modern front-load washing machine in a bright residential utility room"
                width={1200}
                height={675}
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="h-auto w-full object-cover"
              />
            </div>
            <div className="mt-4 rounded-xl border border-slate-200 bg-[#F8FAFC] px-4 py-3 text-xs sm:text-sm text-slate-600 flex flex-wrap items-center justify-between gap-2">
              <span>
                <strong className="font-semibold text-[#0F2A4A]">
                  {BUSINESS_CONFIG.name}
                </strong>{" "}
                &mdash; Independent Home Appliance Repair
              </span>
              <span className="font-medium text-slate-700">
                Call: {BUSINESS_CONFIG.phone}
              </span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
