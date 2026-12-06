import Link from "next/link";
import Image from "next/image";
import { Clock, Mail, MapPin, MessageCircle, Phone } from "lucide-react";
import {
  APPLIANCE_NAV_LINKS,
  BUSINESS_CONFIG,
  getEmailHref,
  getGoogleMapsExternalUrl,
  getPhoneHref,
  getWhatsAppHref,
} from "@/lib/constants";

export function Footer() {
  const mapsExternalUrl = getGoogleMapsExternalUrl();

  return (
    <footer className="bg-[#0B1F3A] text-slate-200 pb-24 md:pb-8">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8 lg:py-16">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-2 lg:grid-cols-4">
          {/* Column 1: Business Summary */}
          <div>
            <Link href="/" className="inline-flex items-center gap-2.5">
              <Image
                src="/icons/brand-mark.svg"
                alt={`${BUSINESS_CONFIG.name} logo`}
                width={38}
                height={38}
                className="h-9 w-9 rounded-lg border border-slate-700"
              />
              <div>
                <span className="block text-base font-bold text-white">
                  {BUSINESS_CONFIG.name}
                </span>
                <span className="block text-xs text-sky-300">
                  Hyderabad, Telangana
                </span>
              </div>
            </Link>
            <p className="mt-4 text-sm leading-relaxed text-slate-300">
              Doorstep repair and maintenance enquiries for washing machines,
              water geysers, split &amp; window air conditioners, and microwave
              ovens across Charminar and surrounding Hyderabad localities within
              20 km.
            </p>
            <p className="mt-3 text-xs leading-relaxed text-slate-400">
              Independent home appliance service provider. We do not claim
              manufacturer authorization unless explicitly stated.
            </p>
          </div>

          {/* Column 2: Services */}
          <div>
            <h2 className="text-sm font-bold uppercase tracking-wider text-white">
              Repair Services
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              {APPLIANCE_NAV_LINKS.map((item) => (
                <li key={item.href}>
                  <Link
                    href={item.href}
                    className="text-slate-300 transition-colors hover:text-white hover:underline underline-offset-4"
                  >
                    {item.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Column 3: Company & Guides */}
          <div>
            <h2 className="text-sm font-bold uppercase tracking-wider text-white">
              Quick Links
            </h2>
            <ul className="mt-4 space-y-2.5 text-sm">
              <li>
                <Link
                  href="/"
                  className="text-slate-300 transition-colors hover:text-white hover:underline underline-offset-4"
                >
                  Home
                </Link>
              </li>
              <li>
                <Link
                  href="/about-us"
                  className="text-slate-300 transition-colors hover:text-white hover:underline underline-offset-4"
                >
                  About Us
                </Link>
              </li>
              <li>
                <Link
                  href="/service-areas"
                  className="text-slate-300 transition-colors hover:text-white hover:underline underline-offset-4"
                >
                  Hyderabad Service Areas
                </Link>
              </li>
              <li>
                <Link
                  href="/blog"
                  className="text-slate-300 transition-colors hover:text-white hover:underline underline-offset-4"
                >
                  Appliance Care Blog
                </Link>
              </li>
              <li>
                <Link
                  href="/contact-us"
                  className="text-slate-300 transition-colors hover:text-white hover:underline underline-offset-4"
                >
                  Contact &amp; Book Repair
                </Link>
              </li>
            </ul>
          </div>

          {/* Column 4: Consistent NAP Contact Info */}
          <div>
            <h2 className="text-sm font-bold uppercase tracking-wider text-white">
              Contact Details
            </h2>
            <ul className="mt-4 space-y-3 text-sm text-slate-300">
              <li className="flex items-start gap-2.5">
                <Phone
                  className="mt-0.5 h-4 w-4 shrink-0 text-sky-300"
                  aria-hidden="true"
                />
                <a
                  href={getPhoneHref()}
                  className="font-medium text-white hover:text-sky-300 transition-colors"
                >
                  {BUSINESS_CONFIG.phone}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <MessageCircle
                  className="mt-0.5 h-4 w-4 shrink-0 text-emerald-400"
                  aria-hidden="true"
                />
                <a
                  href={getWhatsAppHref()}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="hover:text-white transition-colors"
                >
                  WhatsApp: {BUSINESS_CONFIG.whatsappNumber}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <Mail
                  className="mt-0.5 h-4 w-4 shrink-0 text-sky-300"
                  aria-hidden="true"
                />
                <a
                  href={getEmailHref()}
                  className="break-all hover:text-white transition-colors"
                >
                  {BUSINESS_CONFIG.email}
                </a>
              </li>
              <li className="flex items-start gap-2.5">
                <MapPin
                  className="mt-0.5 h-4 w-4 shrink-0 text-sky-300"
                  aria-hidden="true"
                />
                <div>
                  <span className="block">{BUSINESS_CONFIG.address}</span>
                  {mapsExternalUrl ? (
                    <a
                      href={mapsExternalUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-1 inline-block text-xs font-semibold text-sky-300 hover:underline"
                    >
                      View Location on Google Maps
                    </a>
                  ) : null}
                </div>
              </li>
              <li className="flex items-start gap-2.5">
                <Clock
                  className="mt-0.5 h-4 w-4 shrink-0 text-sky-300"
                  aria-hidden="true"
                />
                <span>Hours: {BUSINESS_CONFIG.workingHours}</span>
              </li>
            </ul>
          </div>
        </div>

        <div className="mt-12 border-t border-slate-800 pt-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between text-xs text-slate-400">
          <p>
            &copy; 2026 {BUSINESS_CONFIG.name}. Serving{" "}
            {BUSINESS_CONFIG.serviceAreasLabel} &bull; Hyderabad, Telangana.
          </p>
          <p>
            Final visit scheduling and pricing estimates are confirmed following
            enquiry &amp; technician inspection.
          </p>
        </div>
      </div>
    </footer>
  );
}
