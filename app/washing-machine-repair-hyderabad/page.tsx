import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ServicePageLayout } from "@/components/services/ServicePageLayout";
import { buildPageMetadata } from "@/lib/seo";
import { getServiceBySlug } from "@/lib/services";

const SLUG = "washing-machine-repair-hyderabad";
const service = getServiceBySlug(SLUG);

export const metadata: Metadata = service
  ? buildPageMetadata({
      title: service.seoTitle,
      description: service.seoDescription,
      path: `/${service.slug}`,
      keywords: service.targetKeywords,
      ogImage: service.image,
    })
  : {};

export default function WashingMachineRepairPage() {
  if (!service) notFound();
  return <ServicePageLayout service={service} />;
}
