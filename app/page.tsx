import type { Metadata } from "next";
import { Hero } from "@/components/home/Hero";
import { ServiceGrid } from "@/components/home/ServiceGrid";
import { WhyChooseUs } from "@/components/home/WhyChooseUs";
import { ProcessSection } from "@/components/home/ProcessSection";
import { CommonApplianceProblems } from "@/components/home/CommonApplianceProblems";
import { ServiceAreas } from "@/components/home/ServiceAreas";
import { TestimonialsSection } from "@/components/home/TestimonialsSection";
import { FAQ } from "@/components/home/FAQ";
import { FinalCTA } from "@/components/home/FinalCTA";
import { JsonLd } from "@/components/common/JsonLd";
import { HOMEPAGE_FAQS } from "@/lib/constants";
import { buildPageMetadata, getSiteTitleSuffix } from "@/lib/seo";
import { buildFAQSchema } from "@/lib/schema";

export const metadata: Metadata = buildPageMetadata({
  title: `Home Appliance Repair Services in Hyderabad | ${getSiteTitleSuffix()}`,
  description:
    "Looking for reliable washing machine, refrigerator, AC or microwave oven repair in Hyderabad? Contact our team to book doorstep home appliance inspection and repair.",
  path: "/",
  keywords: [
    "Home appliance repair Hyderabad",
    "Appliance repair services in Hyderabad",
    "Washing machine repair Hyderabad",
    "Refrigerator repair Hyderabad",
    "AC repair service in Hyderabad",
    "Microwave oven repair in Hyderabad",
    "Home appliance technician near me",
  ],
});

export default function HomePage() {
  return (
    <>
      <JsonLd data={buildFAQSchema(HOMEPAGE_FAQS)} />

      <Hero />
      <ServiceGrid />
      <WhyChooseUs />
      <ProcessSection />
      <CommonApplianceProblems />
      <ServiceAreas />
      <TestimonialsSection />
      <FAQ items={HOMEPAGE_FAQS} />
      <FinalCTA sourcePage="homepage" />
    </>
  );
}
