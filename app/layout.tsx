import type { Metadata, Viewport } from "next";
import { Inter, Plus_Jakarta_Sans } from "next/font/google";
import "./globals.css";
import { Header } from "@/components/layout/Header";
import { Footer } from "@/components/layout/Footer";
import { MobileActionBar } from "@/components/layout/MobileActionBar";
import { GoogleAnalytics } from "@/components/analytics/GoogleAnalytics";
import { JsonLd } from "@/components/common/JsonLd";
import { BUSINESS_CONFIG } from "@/lib/constants";
import { getSiteTitleSuffix } from "@/lib/seo";
import { buildBaseSiteSchema } from "@/lib/schema";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const plusJakartaSans = Plus_Jakarta_Sans({
  subsets: ["latin"],
  variable: "--font-jakarta",
  display: "swap",
});

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  themeColor: "#0F2A4A",
};

export const metadata: Metadata = {
  metadataBase: new URL(BUSINESS_CONFIG.siteUrl),
  title: {
    default: `Home Appliance Repair Services in Hyderabad | ${getSiteTitleSuffix()}`,
    template: `%s | ${getSiteTitleSuffix()}`,
  },
  description:
    "Looking for reliable washing machine, geyser, AC or microwave oven repair in Hyderabad? Contact AS Appliance Repair for doorstep service around Charminar and within 20 km across Hyderabad.",
  verification: BUSINESS_CONFIG.googleSiteVerification
    ? {
        google: BUSINESS_CONFIG.googleSiteVerification,
      }
    : undefined,
  formatDetection: {
    telephone: false,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html
      lang="en-IN"
      suppressHydrationWarning
      className={`${inter.variable} ${plusJakartaSans.variable} h-full antialiased`}
    >
      <body
        suppressHydrationWarning
        className="min-h-full flex flex-col bg-white text-slate-900"
      >
        <a href="#main-content" className="skip-link">
          Skip to main content
        </a>

        <JsonLd data={buildBaseSiteSchema()} />
        <GoogleAnalytics />

        <Header />

        <main id="main-content" className="flex-1">
          {children}
        </main>

        <Footer />
        <MobileActionBar />
      </body>
    </html>
  );
}
