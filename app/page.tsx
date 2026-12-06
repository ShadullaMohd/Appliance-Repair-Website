import type { Metadata } from "next";
import { Hero } from "@/components/home/Hero";
import { ServiceGrid } from "@/components/home/ServiceGrid";
import { WhyChooseUs } from "@/components/home/WhyChooseUs";
import { ProcessSection } from "@/components/home/ProcessSection";
import { CommonApplianceProblems } from "@/components/home/CommonApplianceProblems";
import { ServiceAreas } from "@/components/home/ServiceAreas";
import { TestimonialsSection } from "@/components/home/TestimonialsSection";
import { LatestGuides } from "@/components/home/LatestGuides";
import { FAQ } from "@/components/home/FAQ";
import { FinalCTA } from "@/components/home/FinalCTA";
import { JsonLd } from "@/components/common/JsonLd";
import {
  HOMEPAGE_FAQS,
  REPAIR_PROCESS_STEPS,
} from "@/lib/constants";
import { buildPageMetadata, getSiteTitleSuffix } from "@/lib/seo";
import {
  buildFAQSchema,
  buildHowToProcessSchema,
} from "@/lib/schema";

export const metadata: Metadata = buildPageMetadata({
  title: `Home Appliance Repair Services in Hyderabad | ${getSiteTitleSuffix()}`,
  useAbsoluteTitle: true,
  description:
    "Looking for reliable washing machine, geyser, AC or microwave oven repair in Hyderabad? Contact AS Appliance Repair for doorstep service around Charminar and within 20 km.",
  path: "/",
  keywords: [
    "Home appliance repair Hyderabad",
    "Appliance repair Charminar",
    "Washing machine repair Hyderabad",
    "Geyser repair Hyderabad",
    "AC repair service in Hyderabad",
    "Microwave oven repair in Hyderabad",
    "Home appliance technician near me",
  ],
});

export default function HomePage() {
  return (
    <>
      <JsonLd data={buildFAQSchema(HOMEPAGE_FAQS)} />
      <JsonLd
        data={buildHowToProcessSchema({
          name: "How to Book a Home Appliance Repair Visit in Hyderabad",
          description:
            "Four clear steps from initial enquiry to doorstep inspection and operational check.",
          steps: REPAIR_PROCESS_STEPS,
        })}
      />

      <Hero />
      <ServiceGrid />
      <WhyChooseUs />
      <ProcessSection />
      <CommonApplianceProblems />
      <ServiceAreas />
      <TestimonialsSection />
      <LatestGuides />
      <FAQ items={HOMEPAGE_FAQS} />
      <FinalCTA sourcePage="homepage" />
    </>
  );
}
