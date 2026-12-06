import type { Metadata } from "next";
import { Clock, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import { Breadcrumbs } from "@/components/common/Breadcrumbs";
import { JsonLd } from "@/components/common/JsonLd";
import { BookingForm } from "@/components/forms/BookingForm";
import { PageVisitTracker } from "@/components/analytics/PageVisitTracker";
import {
  BUSINESS_CONFIG,
  getEmailHref,
  getGoogleMapsEmbedUrl,
  getGoogleMapsExternalUrl,
  getPhoneHref,
  getWhatsAppHref,
} from "@/lib/constants";
import { buildPageMetadata } from "@/lib/seo";
import { buildBreadcrumbSchema, buildWebPageSchema } from "@/lib/schema";

const PAGE_DESCRIPTION = `Contact ${BUSINESS_CONFIG.name} in Hyderabad for washing machine, geyser, AC, or microwave oven repair enquiries around Charminar and within 20 km. Call, WhatsApp, or book online.`;

export const metadata: Metadata = buildPageMetadata({
  title: "Contact Us & Book Appliance Repair in Hyderabad",
  description: PAGE_DESCRIPTION,
  path: "/contact-us",
  keywords: [
    "Contact appliance repair Hyderabad",
    "Book appliance technician Hyderabad",
    "Appliance service phone number Hyderabad",
  ],
});

const breadcrumbs = [
  { name: "Home", path: "/" },
  { name: "Contact Us", path: "/contact-us" },
];

export default function ContactUsPage() {
  const mapsEmbedUrl = getGoogleMapsEmbedUrl();
  const mapsExternalUrl = getGoogleMapsExternalUrl();

  return (
    <>
      <JsonLd data={buildBreadcrumbSchema(breadcrumbs)} />
      <JsonLd
        data={buildWebPageSchema({
          pageType: "ContactPage",
          path: "/contact-us",
          name: "Contact Us for Appliance Repair in Hyderabad",
          description: PAGE_DESCRIPTION,
        })}
      />
      <PageVisitTracker
        eventName="contact_page_visit"
        pagePath="/contact-us"
      />

      <section className="bg-white border-b border-slate-200">
        <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
          <Breadcrumbs items={breadcrumbs} />
          <span className="inline-flex items-center rounded-full bg-[#EFF6FF] px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-[#1E40AF]">
            Hyderabad Enquiry Desk
          </span>
          <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-[#0F2A4A] sm:text-4xl lg:text-5xl">
            Contact Us for Appliance Repair in Hyderabad
          </h1>
          <p className="mt-4 max-w-3xl text-base leading-relaxed text-slate-700 sm:text-lg">
            Reach our team directly by phone or WhatsApp, or submit the repair
            enquiry form below with your appliance issue and Hyderabad locality.
          </p>
        </div>
      </section>

      <section
        id="book-repair"
        className="bg-[#F8FAFC] py-12 sm:py-16 border-b border-slate-200"
      >
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
            {/* Contact Channels & NAP Details */}
            <div className="min-w-0 lg:col-span-5 space-y-5">
              <div className="rounded-2xl border border-slate-200 bg-white p-6 shadow-xs">
                <h2 className="text-xl font-bold text-[#0F2A4A]">
                  Direct Contact Channels
                </h2>
                <div className="mt-5 space-y-4">
                  <a
                    href={getPhoneHref()}
                    className="flex items-start gap-3.5 rounded-xl border border-slate-200 bg-[#F8FAFC] p-4 transition-colors hover:border-[#0F2A4A] hover:bg-[#EFF6FF]"
                  >
                    <Phone
                      className="mt-0.5 h-5 w-5 shrink-0 text-[#0F2A4A]"
                      aria-hidden="true"
                    />
                    <div>
                      <span className="block text-xs font-semibold uppercase tracking-wide text-slate-500">
                        Click to Call
                      </span>
                      <span className="mt-0.5 block text-base font-bold text-[#0F2A4A]">
                        {BUSINESS_CONFIG.phone}
                      </span>
                    </div>
                  </a>

                  <a
                    href={getWhatsAppHref()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="flex items-start gap-3.5 rounded-xl border border-emerald-200 bg-emerald-50/60 p-4 transition-colors hover:border-emerald-400 hover:bg-emerald-50"
                  >
                    <MessageCircle
                      className="mt-0.5 h-5 w-5 shrink-0 text-[#15803D]"
                      aria-hidden="true"
                    />
                    <div>
                      <span className="block text-xs font-semibold uppercase tracking-wide text-emerald-800">
                        WhatsApp Enquiry
                      </span>
                      <span className="mt-0.5 block text-base font-bold text-[#14532D]">
                        {BUSINESS_CONFIG.whatsappNumber}
                      </span>
                      <span className="mt-1 block text-xs text-slate-600">
                        Tap to open WhatsApp with a pre-filled Hyderabad service
                        message
                      </span>
                    </div>
                  </a>

                  <a
                    href={getEmailHref()}
                    className="flex items-start gap-3.5 rounded-xl border border-slate-200 bg-[#F8FAFC] p-4 transition-colors hover:border-[#1D4ED8]"
                  >
                    <Mail
                      className="mt-0.5 h-5 w-5 shrink-0 text-[#1D4ED8]"
                      aria-hidden="true"
                    />
                    <div className="min-w-0">
                      <span className="block text-xs font-semibold uppercase tracking-wide text-slate-500">
                        Business Email
                      </span>
                      <span className="mt-0.5 block break-all text-sm font-semibold text-slate-800">
                        {BUSINESS_CONFIG.email}
                      </span>
                    </div>
                  </a>
                </div>

                <div className="mt-6 space-y-3 border-t border-slate-200 pt-5 text-sm text-slate-700">
                  <div className="flex items-start gap-3">
                    <MapPin
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#1D4ED8]"
                      aria-hidden="true"
                    />
                    <div>
                      <span className="block font-semibold text-[#0F2A4A]">
                        Business Address
                      </span>
                      <span>{BUSINESS_CONFIG.address}</span>
                    </div>
                  </div>
                  <div className="flex items-start gap-3">
                    <Clock
                      className="mt-0.5 h-4 w-4 shrink-0 text-[#1D4ED8]"
                      aria-hidden="true"
                    />
                    <div>
                      <span className="block font-semibold text-[#0F2A4A]">
                        Working Hours
                      </span>
                      <span>{BUSINESS_CONFIG.workingHours}</span>
                    </div>
                  </div>
                </div>
              </div>

              {/* Conditional Google Maps Embed */}
              <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-xs">
                <h2 className="text-base font-bold text-[#0F2A4A]">
                  Hyderabad Service Location Map
                </h2>
                {mapsEmbedUrl ? (
                  <div className="mt-3 overflow-hidden rounded-xl border border-slate-200">
                    <iframe
                      title={`${BUSINESS_CONFIG.name} Location Map`}
                      src={mapsEmbedUrl}
                      width="100%"
                      height="260"
                      loading="lazy"
                      referrerPolicy="no-referrer-when-downgrade"
                      className="block w-full border-0"
                    />
                  </div>
                ) : (
                  <div className="mt-3 rounded-xl border border-dashed border-slate-300 bg-[#F8FAFC] p-5 text-sm text-slate-600">
                    <p className="font-semibold text-[#0F2A4A]">
                      Google Maps Location: {BUSINESS_CONFIG.googleMapsUrl}
                    </p>
                    <p className="mt-1.5 text-xs leading-relaxed">
                      An interactive Google Maps embed displays automatically
                      once a verified Google Maps embed URL is configured in{" "}
                      <code>NEXT_PUBLIC_GOOGLE_MAPS_URL</code>.
                    </p>
                    {mapsExternalUrl ? (
                      <a
                        href={mapsExternalUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="mt-3 inline-flex items-center gap-1.5 text-xs font-semibold text-[#1E40AF] hover:underline"
                      >
                        <span>Open Location on Google Maps</span>
                      </a>
                    ) : null}
                  </div>
                )}
              </div>
            </div>

            {/* Enquiry & Booking Form */}
            <div className="min-w-0 lg:col-span-7">
              <BookingForm sourcePage="contact-us" />
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
