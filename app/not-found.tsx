import Link from "next/link";
import { ArrowRight, Home, SearchX } from "lucide-react";
import { CallButton } from "@/components/common/CallButton";
import { WhatsAppButton } from "@/components/common/WhatsAppButton";
import { APPLIANCE_NAV_LINKS } from "@/lib/constants";

export default function NotFound() {
  return (
    <section className="bg-[#F8FAFC] py-16 sm:py-24">
      <div className="mx-auto max-w-3xl px-4 text-center sm:px-6 lg:px-8">
        <div className="mx-auto inline-flex h-14 w-14 items-center justify-center rounded-2xl bg-[#EFF6FF] text-[#1E40AF]">
          <SearchX className="h-7 w-7" aria-hidden="true" />
        </div>

        <p className="mt-4 text-sm font-bold uppercase tracking-wider text-[#C2410C]">
          404 &mdash; Page Not Found
        </p>
        <h1 className="mt-2 text-3xl font-extrabold text-[#0F2A4A] sm:text-4xl">
          We Could Not Find That Page
        </h1>
        <p className="mt-4 text-base leading-relaxed text-slate-600">
          The page you requested may have moved or the URL may contain a typo.
          Choose one of our appliance repair services below or contact our
          Hyderabad team directly.
        </p>

        <div className="mt-7 flex flex-wrap items-center justify-center gap-3">
          <Link
            href="/"
            className="inline-flex min-h-[46px] items-center gap-2 rounded-xl bg-[#C2410C] px-5 py-2.5 text-sm font-semibold text-white hover:bg-[#9A3412] transition-colors"
          >
            <Home className="h-4 w-4" aria-hidden="true" />
            <span>Back to Homepage</span>
          </Link>
          <CallButton label="Call Now" variant="navy" size="md" source="404" />
          <WhatsAppButton
            label="WhatsApp Enquiry"
            variant="whatsapp"
            size="md"
            source="404"
          />
        </div>

        <div className="mt-10 grid grid-cols-1 gap-3 text-left sm:grid-cols-2">
          {APPLIANCE_NAV_LINKS.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className="flex items-center justify-between rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-semibold text-[#0F2A4A] hover:border-blue-300 hover:bg-[#EFF6FF] transition-colors"
            >
              <span>{item.label}</span>
              <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
            </Link>
          ))}
        </div>
      </div>
    </section>
  );
}
