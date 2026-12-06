import type { Metadata } from "next";
import { Breadcrumbs } from "@/components/common/Breadcrumbs";
import { JsonLd } from "@/components/common/JsonLd";
import { BlogListClient } from "@/components/blog/BlogListClient";
import { CallButton } from "@/components/common/CallButton";
import { WhatsAppButton } from "@/components/common/WhatsAppButton";
import { BLOG_POSTS } from "@/lib/blog";
import { buildPageMetadata } from "@/lib/seo";
import {
  buildBlogItemListSchema,
  buildBreadcrumbSchema,
  buildWebPageSchema,
} from "@/lib/schema";

const PAGE_DESCRIPTION =
  "Practical home appliance troubleshooting guides for Hyderabad households—covering washing machine care, refrigerator cooling tips, AC servicing, and microwave safety.";

export const metadata: Metadata = buildPageMetadata({
  title: "Home Appliance Care & Troubleshooting Blog",
  description: PAGE_DESCRIPTION,
  path: "/blog",
  keywords: [
    "Appliance repair guides Hyderabad",
    "Washing machine troubleshooting tips",
    "Why fridge not cooling guide",
    "AC servicing schedule Hyderabad",
  ],
});

const breadcrumbs = [
  { name: "Home", path: "/" },
  { name: "Blog", path: "/blog" },
];

export default function BlogIndexPage() {
  return (
    <>
      <JsonLd data={buildBreadcrumbSchema(breadcrumbs)} />
      <JsonLd
        data={buildWebPageSchema({
          pageType: "CollectionPage",
          path: "/blog",
          name: "Appliance Repair & Maintenance Guides",
          description: PAGE_DESCRIPTION,
        })}
      />
      <JsonLd data={buildBlogItemListSchema(BLOG_POSTS)} />

      <section className="bg-white border-b border-slate-200">
        <div className="mx-auto max-w-7xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
          <Breadcrumbs items={breadcrumbs} />
          <span className="inline-flex items-center rounded-full bg-[#EFF6FF] px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-[#1E40AF]">
            Homeowner Resource Hub
          </span>
          <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-[#0F2A4A] sm:text-4xl lg:text-5xl">
            Appliance Repair &amp; Maintenance Guides
          </h1>
          <p className="mt-4 max-w-3xl text-base leading-relaxed text-slate-700 sm:text-lg">
            Practical, easy-to-follow articles covering common washing machine,
            refrigerator, air conditioner, and microwave oven issues in
            Hyderabad homes—helping you decide what is safe to check yourself
            and when to call a technician.
          </p>
        </div>
      </section>

      <section className="bg-[#F8FAFC] py-12 sm:py-16 border-b border-slate-200">
        <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
          <BlogListClient posts={BLOG_POSTS} />
        </div>
      </section>

      <section className="bg-white py-12 sm:py-14">
        <div className="mx-auto max-w-4xl px-4 text-center sm:px-6 lg:px-8">
          <h2 className="text-2xl font-bold text-[#0F2A4A] sm:text-3xl">
            Need a Technician to Inspect Your Appliance in Hyderabad?
          </h2>
          <p className="mt-3 text-base text-slate-600">
            Reach out by phone or WhatsApp if basic troubleshooting checks did
            not resolve your appliance issue.
          </p>
          <div className="mt-6 flex flex-wrap items-center justify-center gap-3">
            <CallButton
              label="Call Now"
              variant="navy"
              size="lg"
              source="blog_index_cta"
            />
            <WhatsAppButton
              label="WhatsApp Enquiry"
              variant="whatsapp"
              size="lg"
              source="blog_index_cta"
            />
          </div>
        </div>
      </section>
    </>
  );
}
