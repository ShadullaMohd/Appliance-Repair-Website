import { Suspense } from "react";
import Image from "next/image";
import { CalendarCheck2, MapPin, ShieldAlert } from "lucide-react";
import { Breadcrumbs } from "@/components/common/Breadcrumbs";
import { ActionLinkButton } from "@/components/common/Button";
import { CallButton } from "@/components/common/CallButton";
import { WhatsAppButton } from "@/components/common/WhatsAppButton";
import { ServiceHeroDynamic } from "@/components/services/ServiceHeroDynamic";
import { BUSINESS_CONFIG } from "@/lib/constants";
import type { BreadcrumbItem } from "@/lib/schema";
import type { RepairServiceData } from "@/types";

interface ServiceHeroProps {
  service: RepairServiceData;
  breadcrumbs: BreadcrumbItem[];
}

function ServiceHeroFallback({ service }: { service: RepairServiceData }) {
  return (
    <>
      <span className="inline-flex items-center gap-1.5 rounded-full bg-[#EFF6FF] px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-[#1E40AF]">
        <MapPin className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
        <span>{BUSINESS_CONFIG.name} &bull; Hyderabad Doorstep Service</span>
      </span>

      <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-[#0F2A4A] sm:text-4xl lg:text-[2.65rem] lg:leading-[1.15]">
        {service.h1}
      </h1>

      <p className="mt-4 text-base leading-relaxed text-slate-700 sm:text-lg">
        {service.heroSubtitle}
      </p>

      <div className="mt-7 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
        <ActionLinkButton
          href="#book-repair"
          variant="primary"
          size="lg"
          className="w-full sm:w-auto"
        >
          <CalendarCheck2 className="h-5 w-5 shrink-0" aria-hidden="true" />
          <span>Book {service.shortTitle}</span>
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
          message={`Hello ${BUSINESS_CONFIG.name}, I need ${service.shortTitle.toLowerCase()} service in Hyderabad. Please share details.`}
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

export function ServiceHero({ service, breadcrumbs }: ServiceHeroProps) {
  return (
    <section className="bg-white border-b border-slate-200">
      <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
        <Breadcrumbs items={breadcrumbs} />

        <div className="mt-2 grid grid-cols-1 items-center gap-10 lg:grid-cols-12 lg:gap-12">
          <div className="min-w-0 lg:col-span-6">
            <Suspense fallback={<ServiceHeroFallback service={service} />}>
              <ServiceHeroDynamic service={service} />
            </Suspense>
          </div>

          <div className="min-w-0 lg:col-span-6">
            <div className="overflow-hidden rounded-2xl border border-slate-200 bg-slate-50 shadow-md">
              <Image
                src={service.image}
                alt={service.imageAlt}
                width={1000}
                height={750}
                priority
                sizes="(max-width: 1024px) 100vw, 50vw"
                className="aspect-[4/3] w-full object-cover"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
