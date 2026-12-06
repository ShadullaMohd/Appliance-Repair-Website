"use client";

import { useEffect, useRef, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import {
  ChevronDown,
  Clock,
  MapPin,
  Menu,
  Phone,
  X,
} from "lucide-react";
import {
  APPLIANCE_NAV_LINKS,
  BUSINESS_CONFIG,
  getPhoneHref,
} from "@/lib/constants";
import { trackConversionEvent } from "@/lib/analytics";
import { WhatsAppButton } from "@/components/common/WhatsAppButton";

export function Header() {
  const pathname = usePathname();
  const [openMobilePath, setOpenMobilePath] = useState<string | null>(null);
  const [openServicesPath, setOpenServicesPath] = useState<string | null>(null);
  const dropdownRef = useRef<HTMLDivElement>(null);

  const mobileMenuOpen = openMobilePath === pathname;
  const servicesOpen = openServicesPath === pathname;

  useEffect(() => {
    function handleOutsideClick(event: MouseEvent) {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setOpenServicesPath(null);
      }
    }
    function handleEscape(event: KeyboardEvent) {
      if (event.key === "Escape") {
        setOpenServicesPath(null);
        setOpenMobilePath(null);
      }
    }
    document.addEventListener("mousedown", handleOutsideClick);
    document.addEventListener("keydown", handleEscape);
    return () => {
      document.removeEventListener("mousedown", handleOutsideClick);
      document.removeEventListener("keydown", handleEscape);
    };
  }, []);

  const isServiceActive = APPLIANCE_NAV_LINKS.some(
    (link) => link.href === pathname
  );

  const bookAnchor =
    pathname === "/" ||
    pathname === "/contact-us" ||
    APPLIANCE_NAV_LINKS.some((item) => item.href === pathname)
      ? "#book-repair"
      : "/contact-us#book-repair";

  return (
    <header className="sticky top-0 z-40 w-full bg-white/95 backdrop-blur supports-[backdrop-filter]:bg-white/90 border-b border-slate-200">
      {/* Top local trust & NAP bar */}
      <div className="bg-[#0B1F3A] text-slate-200 text-xs sm:text-sm">
        <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2 px-4 py-2 sm:px-6 lg:px-8">
          <div className="flex flex-wrap items-center gap-x-5 gap-y-1">
            <span className="inline-flex items-center gap-1.5">
              <MapPin
                className="h-3.5 w-3.5 text-sky-300 shrink-0"
                aria-hidden="true"
              />
              <span>Serving Hyderabad, Telangana</span>
            </span>
            <span className="hidden md:inline-flex items-center gap-1.5">
              <Clock
                className="h-3.5 w-3.5 text-sky-300 shrink-0"
                aria-hidden="true"
              />
              <span>Hours: {BUSINESS_CONFIG.workingHours}</span>
            </span>
          </div>
          <a
            href={getPhoneHref()}
            onClick={() =>
              trackConversionEvent("phone_click", {
                event_category: "lead",
                source: "header_topbar",
              })
            }
            className="inline-flex items-center gap-1.5 font-semibold text-white hover:text-sky-300 transition-colors"
          >
            <Phone className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
            <span>{BUSINESS_CONFIG.phone}</span>
          </a>
        </div>
      </div>

      {/* Main Sticky Navigation */}
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-2 sm:gap-4 px-4 py-3 sm:px-6 lg:px-8">
        <Link
          href="/"
          className="flex min-w-0 items-center gap-2.5 rounded-lg focus-visible:outline-2"
        >
          <Image
            src="/icons/brand-mark.svg"
            alt={`${BUSINESS_CONFIG.name} logo`}
            width={40}
            height={40}
            className="h-9 w-9 sm:h-10 sm:w-10 rounded-xl shrink-0"
            priority
          />
          <div className="min-w-0 leading-tight">
            <span className="block truncate text-sm sm:text-lg font-bold text-[#0F2A4A]">
              {BUSINESS_CONFIG.name}
            </span>
            <span className="block truncate text-[11px] sm:text-xs font-medium text-slate-600">
              Hyderabad Appliance Repair
            </span>
          </div>
        </Link>

        {/* Desktop Nav */}
        <nav
          aria-label="Primary Navigation"
          className="hidden lg:flex items-center gap-0.5 xl:gap-1"
        >
          <Link
            href="/"
            className={`rounded-lg px-2.5 xl:px-3.5 py-2 text-xs xl:text-sm font-semibold whitespace-nowrap transition-colors ${
              pathname === "/"
                ? "bg-[#EFF6FF] text-[#1E40AF]"
                : "text-slate-700 hover:bg-slate-100 hover:text-[#0F2A4A]"
            }`}
          >
            Home
          </Link>

          {/* Services Dropdown */}
          <div ref={dropdownRef} className="relative">
            <button
              type="button"
              aria-expanded={servicesOpen}
              aria-controls="desktop-services-dropdown"
              onClick={() =>
                setOpenServicesPath((prev) =>
                  prev === pathname ? null : pathname
                )
              }
              className={`inline-flex items-center gap-1 rounded-lg px-2.5 xl:px-3.5 py-2 text-xs xl:text-sm font-semibold whitespace-nowrap transition-colors cursor-pointer ${
                isServiceActive || servicesOpen
                  ? "bg-[#EFF6FF] text-[#1E40AF]"
                  : "text-slate-700 hover:bg-slate-100 hover:text-[#0F2A4A]"
              }`}
            >
              <span>Services</span>
              <ChevronDown
                className={`h-4 w-4 transition-transform duration-150 ${
                  servicesOpen ? "rotate-180" : ""
                }`}
                aria-hidden="true"
              />
            </button>

            {servicesOpen ? (
              <div
                id="desktop-services-dropdown"
                role="menu"
                className="absolute left-0 mt-2 w-80 rounded-2xl border border-slate-200 bg-white p-2 shadow-xl"
              >
                {APPLIANCE_NAV_LINKS.map((item) => {
                  const active = pathname === item.href;
                  return (
                    <Link
                      key={item.href}
                      href={item.href}
                      role="menuitem"
                      onClick={() => setOpenServicesPath(null)}
                      className={`block rounded-xl px-3.5 py-2.5 transition-colors ${
                        active
                          ? "bg-[#EFF6FF] text-[#1E40AF]"
                          : "hover:bg-slate-50 text-slate-800"
                      }`}
                    >
                      <span className="block text-sm font-semibold">
                        {item.label}
                      </span>
                      <span className="mt-0.5 block text-xs text-slate-500">
                        {item.shortDesc}
                      </span>
                    </Link>
                  );
                })}
              </div>
            ) : null}
          </div>

          <Link
            href="/about-us"
            className={`rounded-lg px-2.5 xl:px-3.5 py-2 text-xs xl:text-sm font-semibold whitespace-nowrap transition-colors ${
              pathname === "/about-us"
                ? "bg-[#EFF6FF] text-[#1E40AF]"
                : "text-slate-700 hover:bg-slate-100 hover:text-[#0F2A4A]"
            }`}
          >
            About Us
          </Link>

          <Link
            href="/service-areas"
            className={`rounded-lg px-2.5 xl:px-3.5 py-2 text-xs xl:text-sm font-semibold whitespace-nowrap transition-colors ${
              pathname === "/service-areas"
                ? "bg-[#EFF6FF] text-[#1E40AF]"
                : "text-slate-700 hover:bg-slate-100 hover:text-[#0F2A4A]"
            }`}
          >
            Service Areas
          </Link>

          <Link
            href="/blog"
            className={`rounded-lg px-2.5 xl:px-3.5 py-2 text-xs xl:text-sm font-semibold whitespace-nowrap transition-colors ${
              pathname.startsWith("/blog")
                ? "bg-[#EFF6FF] text-[#1E40AF]"
                : "text-slate-700 hover:bg-slate-100 hover:text-[#0F2A4A]"
            }`}
          >
            Blog
          </Link>

          <Link
            href="/contact-us"
            className={`rounded-lg px-2.5 xl:px-3.5 py-2 text-xs xl:text-sm font-semibold whitespace-nowrap transition-colors ${
              pathname === "/contact-us"
                ? "bg-[#EFF6FF] text-[#1E40AF]"
                : "text-slate-700 hover:bg-slate-100 hover:text-[#0F2A4A]"
            }`}
          >
            Contact
          </Link>
        </nav>

        {/* Desktop CTAs */}
        <div className="hidden sm:flex shrink-0 items-center gap-2">
          <a
            href={getPhoneHref()}
            onClick={() =>
              trackConversionEvent("phone_click", {
                event_category: "lead",
                source: "header_cta",
              })
            }
            className="inline-flex items-center gap-1.5 rounded-xl bg-[#0F2A4A] px-3 xl:px-4 py-2.5 text-xs xl:text-sm font-semibold text-white hover:bg-[#163A63] transition-colors whitespace-nowrap"
          >
            <Phone className="h-4 w-4 shrink-0" aria-hidden="true" />
            <span>Call Now</span>
          </a>
          <Link
            href={bookAnchor}
            className="hidden md:inline-flex items-center justify-center rounded-xl bg-[#C2410C] px-3 xl:px-4 py-2.5 text-xs xl:text-sm font-semibold text-white hover:bg-[#9A3412] transition-colors whitespace-nowrap"
          >
            Book a Repair
          </Link>
        </div>

        {/* Mobile Hamburger */}
        <button
          type="button"
          onClick={() =>
            setOpenMobilePath((prev) => (prev === pathname ? null : pathname))
          }
          aria-expanded={mobileMenuOpen}
          aria-controls="mobile-nav-drawer"
          aria-label={mobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}
          className="inline-flex lg:hidden h-11 w-11 items-center justify-center rounded-xl border border-slate-200 text-[#0F2A4A] hover:bg-slate-100 transition-colors cursor-pointer"
        >
          {mobileMenuOpen ? (
            <X className="h-5 w-5" aria-hidden="true" />
          ) : (
            <Menu className="h-5 w-5" aria-hidden="true" />
          )}
        </button>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen ? (
        <div
          id="mobile-nav-drawer"
          className="lg:hidden border-t border-slate-200 bg-white px-4 py-4 shadow-lg"
        >
          <nav aria-label="Mobile Navigation" className="space-y-1">
            <Link
              href="/"
              onClick={() => setOpenMobilePath(null)}
              className={`block rounded-xl px-3.5 py-2.5 text-base font-semibold ${
                pathname === "/"
                  ? "bg-[#EFF6FF] text-[#1E40AF]"
                  : "text-slate-800 hover:bg-slate-50"
              }`}
            >
              Home
            </Link>

            <div className="pt-2 pb-1">
              <p className="px-3.5 text-xs font-bold uppercase tracking-wider text-slate-500">
                Appliance Repair Services
              </p>
              <div className="mt-1 space-y-1 pl-2">
                {APPLIANCE_NAV_LINKS.map((item) => (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={() => setOpenMobilePath(null)}
                    className={`block rounded-xl px-3.5 py-2.5 text-sm font-semibold ${
                      pathname === item.href
                        ? "bg-[#EFF6FF] text-[#1E40AF]"
                        : "text-slate-700 hover:bg-slate-50"
                    }`}
                  >
                    {item.label}
                  </Link>
                ))}
              </div>
            </div>

            <Link
              href="/about-us"
              onClick={() => setOpenMobilePath(null)}
              className={`block rounded-xl px-3.5 py-2.5 text-base font-semibold ${
                pathname === "/about-us"
                  ? "bg-[#EFF6FF] text-[#1E40AF]"
                  : "text-slate-800 hover:bg-slate-50"
              }`}
            >
              About Us
            </Link>
            <Link
              href="/service-areas"
              onClick={() => setOpenMobilePath(null)}
              className={`block rounded-xl px-3.5 py-2.5 text-base font-semibold ${
                pathname === "/service-areas"
                  ? "bg-[#EFF6FF] text-[#1E40AF]"
                  : "text-slate-800 hover:bg-slate-50"
              }`}
            >
              Service Areas
            </Link>
            <Link
              href="/blog"
              onClick={() => setOpenMobilePath(null)}
              className={`block rounded-xl px-3.5 py-2.5 text-base font-semibold ${
                pathname.startsWith("/blog")
                  ? "bg-[#EFF6FF] text-[#1E40AF]"
                  : "text-slate-800 hover:bg-slate-50"
              }`}
            >
              Repair Guides & Blog
            </Link>
            <Link
              href="/contact-us"
              onClick={() => setOpenMobilePath(null)}
              className={`block rounded-xl px-3.5 py-2.5 text-base font-semibold ${
                pathname === "/contact-us"
                  ? "bg-[#EFF6FF] text-[#1E40AF]"
                  : "text-slate-800 hover:bg-slate-50"
              }`}
            >
              Contact Us
            </Link>
          </nav>

          <div className="mt-4 grid grid-cols-1 gap-2.5 border-t border-slate-200 pt-4 sm:grid-cols-2">
            <a
              href={getPhoneHref()}
              onClick={() =>
                trackConversionEvent("phone_click", {
                  event_category: "lead",
                  source: "mobile_drawer",
                })
              }
              className="inline-flex min-h-[46px] items-center justify-center gap-2 rounded-xl bg-[#0F2A4A] px-4 py-2.5 text-sm font-semibold text-white"
            >
              <Phone className="h-4 w-4" aria-hidden="true" />
              <span>Call {BUSINESS_CONFIG.phone}</span>
            </a>
            <WhatsAppButton
              label="WhatsApp Enquiry"
              source="mobile_drawer"
              className="w-full"
            />
          </div>
        </div>
      ) : null}
    </header>
  );
}
