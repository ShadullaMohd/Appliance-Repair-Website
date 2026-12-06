import { Clock, MapPin, Phone } from "lucide-react";
import { BookingForm } from "@/components/forms/BookingForm";
import { CallButton } from "@/components/common/CallButton";
import { WhatsAppButton } from "@/components/common/WhatsAppButton";
import { BUSINESS_CONFIG } from "@/lib/constants";
import type { APPLIANCE_OPTIONS } from "@/lib/validations";

interface FinalCTAProps {
  heading?: string;
  subheading?: string;
  defaultAppliance?: (typeof APPLIANCE_OPTIONS)[number];
  defaultArea?: string;
  sourcePage?: string;
}

export function FinalCTA({
  heading = "Book a Home Appliance Repair Inspection in Hyderabad",
  subheading = "Need help with a washing machine, geyser, AC, or microwave oven? Call directly, send a WhatsApp message, or submit your repair enquiry below.",
  defaultAppliance = "Washing Machine",
  defaultArea,
  sourcePage = "homepage",
}: FinalCTAProps) {
  return (
    <section id="book-repair" className="bg-white py-14 sm:py-18">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-start">
          {/* Left Conversion Column */}
          <div className="min-w-0 lg:col-span-5">
            <p className="mb-2.5 inline-flex items-center rounded-full bg-[#EFF6FF] px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-[#1E40AF]">
              Schedule Your Visit
            </p>
            <h2 className="text-2xl font-bold tracking-tight text-[#0F2A4A] sm:text-3xl lg:text-4xl">
              {heading}
            </h2>
            <p className="mt-3.5 text-base leading-relaxed text-slate-600">
              {subheading}
            </p>

            <div className="mt-6 grid grid-cols-1 gap-3 sm:grid-cols-2 lg:grid-cols-1">
              <CallButton
                label="Call Now"
                showNumber
                variant="navy"
                size="lg"
                source={`${sourcePage}_final_cta`}
                appliance={defaultAppliance}
                className="w-full"
              />
              <WhatsAppButton
                label="WhatsApp Enquiry"
                variant="whatsapp"
                size="lg"
                source={`${sourcePage}_final_cta`}
                appliance={defaultAppliance}
                className="w-full"
              />
            </div>

            <div className="mt-8 rounded-2xl border border-slate-200 bg-[#F8FAFC] p-5 space-y-3.5 text-sm text-slate-700">
              <div className="flex items-start gap-3">
                <Phone
                  className="mt-0.5 h-4 w-4 shrink-0 text-[#1D4ED8]"
                  aria-hidden="true"
                />
                <div>
                  <span className="block font-semibold text-[#0F2A4A]">
                    Direct Phone
                  </span>
                  <span>{BUSINESS_CONFIG.phone}</span>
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
              <div className="flex items-start gap-3">
                <MapPin
                  className="mt-0.5 h-4 w-4 shrink-0 text-[#1D4ED8]"
                  aria-hidden="true"
                />
                <div>
                  <span className="block font-semibold text-[#0F2A4A]">
                    Office / Service Base
                  </span>
                  <span>{BUSINESS_CONFIG.address}</span>
                </div>
              </div>
            </div>
          </div>

          {/* Right Form Column */}
          <div className="min-w-0 lg:col-span-7">
            <BookingForm
              defaultAppliance={defaultAppliance}
              defaultArea={defaultArea}
              sourcePage={sourcePage}
            />
          </div>
        </div>
      </div>
    </section>
  );
}
