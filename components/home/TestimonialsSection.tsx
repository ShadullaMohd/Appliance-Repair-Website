import { MessageSquareQuote, ShieldCheck } from "lucide-react";
import { SectionHeading } from "@/components/common/SectionHeading";
import { CallButton } from "@/components/common/CallButton";
import { WhatsAppButton } from "@/components/common/WhatsAppButton";
import {
  BUSINESS_CONFIG,
  VERIFIED_TESTIMONIALS,
} from "@/lib/constants";

export function TestimonialsSection() {
  const hasVerifiedTestimonials = VERIFIED_TESTIMONIALS.length > 0;

  return (
    <section className="bg-white py-14 sm:py-18 border-b border-slate-200">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Customer Feedback"
          title="Verified Customer Reviews"
          description="We publish only genuine feedback shared directly by Hyderabad customers or verified Google Business Profile listings."
          align="center"
        />

        {hasVerifiedTestimonials ? (
          <div className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-3">
            {VERIFIED_TESTIMONIALS.map((review) => (
              <blockquote
                key={review.id}
                className="flex h-full flex-col justify-between rounded-2xl border border-slate-200 bg-[#F8FAFC] p-6"
              >
                <div>
                  <MessageSquareQuote
                    className="h-6 w-6 text-[#1D4ED8]"
                    aria-hidden="true"
                  />
                  <p className="mt-3 text-sm leading-relaxed text-slate-700">
                    &ldquo;{review.quote}&rdquo;
                  </p>
                </div>
                <footer className="mt-5 border-t border-slate-200 pt-3 text-xs text-slate-600">
                  <p className="font-bold text-[#0F2A4A]">
                    {review.customerName}
                  </p>
                  <p>
                    {review.locality}, Hyderabad &bull; {review.appliance}
                  </p>
                  <p className="mt-1 text-slate-500">
                    Source: {review.verifiedSource} ({review.date})
                  </p>
                </footer>
              </blockquote>
            ))}
          </div>
        ) : (
          <div className="mx-auto mt-10 max-w-3xl rounded-2xl border border-slate-200 bg-[#F8FAFC] p-6 sm:p-8 text-center">
            <div className="mx-auto inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-[#EFF6FF] text-[#1E40AF]">
              <ShieldCheck className="h-6 w-6" aria-hidden="true" />
            </div>
            <h3 className="mt-4 text-lg font-bold text-[#0F2A4A] sm:text-xl">
              Genuine Customer Reviews Ready for Google Business Profile Integration
            </h3>
            <p className="mt-2.5 text-sm leading-relaxed text-slate-600 sm:text-base">
              {BUSINESS_CONFIG.name} does not display fabricated customer quotes,
              unverified ratings, or stock testimonials. Verified customer reviews
              are added here only after real completed service visits and
              Google Business Profile verification.
            </p>
            <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
              <CallButton
                label="Speak With Our Team"
                variant="navy"
                size="sm"
                source="testimonials_empty"
              />
              <WhatsAppButton
                label="Enquire on WhatsApp"
                variant="whatsapp"
                size="sm"
                source="testimonials_empty"
              />
            </div>
          </div>
        )}
      </div>
    </section>
  );
}
