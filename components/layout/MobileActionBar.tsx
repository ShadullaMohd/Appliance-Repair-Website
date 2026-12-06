"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { CalendarCheck2, MessageCircle, Phone } from "lucide-react";
import {
  APPLIANCE_NAV_LINKS,
  BUSINESS_CONFIG,
  getPhoneHref,
  getWhatsAppHref,
} from "@/lib/constants";
import { trackConversionEvent } from "@/lib/analytics";

export function MobileActionBar() {
  const pathname = usePathname();
  const hasInlineBookingForm =
    pathname === "/" ||
    pathname === "/contact-us" ||
    pathname.startsWith("/service-areas/") ||
    APPLIANCE_NAV_LINKS.some((item) => item.href === pathname);

  const bookHref = hasInlineBookingForm
    ? "#book-repair"
    : "/contact-us#book-repair";

  return (
    <div
      role="region"
      aria-label="Quick Contact Actions"
      className="fixed bottom-0 inset-x-0 z-50 md:hidden border-t border-slate-200 bg-white/95 backdrop-blur px-2.5 py-2 pb-[max(0.5rem,env(safe-area-inset-bottom))] shadow-[0_-6px_20px_rgba(15,42,74,0.12)]"
    >
      <div className="mx-auto grid max-w-md grid-cols-3 gap-1.5 sm:gap-2">
        <a
          href={getPhoneHref()}
          onClick={() =>
            trackConversionEvent("phone_click", {
              event_category: "lead",
              source: "mobile_sticky_bar",
            })
          }
          aria-label={`Call ${BUSINESS_CONFIG.phone}`}
          className="flex min-h-[46px] min-w-0 items-center justify-center gap-1 rounded-xl bg-[#0F2A4A] px-1.5 py-2 text-[11px] sm:text-xs font-bold text-white shadow-sm active:scale-[0.99]"
        >
          <Phone className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          <span className="truncate">Call Now</span>
        </a>

        <a
          href={getWhatsAppHref()}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() =>
            trackConversionEvent("whatsapp_click", {
              event_category: "lead",
              source: "mobile_sticky_bar",
            })
          }
          aria-label="Enquire on WhatsApp"
          className="flex min-h-[46px] min-w-0 items-center justify-center gap-1 rounded-xl bg-[#15803D] px-1.5 py-2 text-[11px] sm:text-xs font-bold text-white shadow-sm active:scale-[0.99]"
        >
          <MessageCircle className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          <span className="truncate">WhatsApp</span>
        </a>

        <Link
          href={bookHref}
          className="flex min-h-[46px] min-w-0 items-center justify-center gap-1 rounded-xl bg-[#C2410C] px-1.5 py-2 text-[11px] sm:text-xs font-bold text-white shadow-sm active:scale-[0.99]"
        >
          <CalendarCheck2 className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
          <span className="truncate">Book Service</span>
        </Link>
      </div>
    </div>
  );
}
