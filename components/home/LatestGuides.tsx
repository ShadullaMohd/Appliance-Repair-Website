import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Clock } from "lucide-react";
import { SectionHeading } from "@/components/common/SectionHeading";
import { MotionWrapper } from "@/components/common/MotionWrapper";
import { getBlogPostsBySlugs } from "@/lib/blog";

const FEATURED_SLUGS = [
  "common-washing-machine-problems-and-solutions",
  "why-is-your-geyser-not-heating-water",
  "when-should-you-service-your-ac",
  "common-microwave-oven-problems",
];

export function LatestGuides() {
  const posts = getBlogPostsBySlugs(FEATURED_SLUGS);

  return (
    <section className="bg-white py-14 sm:py-18 border-b border-slate-200">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-4 md:flex-row md:items-end md:justify-between">
          <SectionHeading
            eyebrow="Homeowner Guides"
            title="Appliance Care & Troubleshooting Articles"
            description="Practical checks and maintenance advice written for Hyderabad apartments and homes before you call a technician."
          />
          <Link
            href="/blog"
            className="inline-flex shrink-0 items-center gap-1.5 rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm font-semibold text-[#0F2A4A] hover:bg-slate-50 transition-colors"
          >
            <span>Browse All Appliance Guides</span>
            <ArrowRight className="h-4 w-4" aria-hidden="true" />
          </Link>
        </div>

        <MotionWrapper className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {posts.map((post) => (
            <article
              key={post.slug}
              className="group flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200 bg-[#F8FAFC] transition-shadow hover:shadow-md"
            >
              <Link
                href={`/blog/${post.slug}`}
                className="block overflow-hidden bg-slate-100"
              >
                <Image
                  src={post.featuredImage}
                  alt={post.featuredImageAlt}
                  width={800}
                  height={533}
                  sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
                  className="aspect-[16/10] w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
                />
              </Link>
              <div className="flex flex-1 flex-col p-5">
                <div className="flex items-center justify-between gap-2 text-xs text-slate-500">
                  <span className="rounded-full bg-[#EFF6FF] px-2.5 py-0.5 font-semibold text-[#1E40AF]">
                    {post.category}
                  </span>
                  <span className="inline-flex items-center gap-1">
                    <Clock className="h-3.5 w-3.5" aria-hidden="true" />
                    {post.readingTime}
                  </span>
                </div>
                <h3 className="mt-3 text-base font-bold text-[#0F2A4A]">
                  <Link
                    href={`/blog/${post.slug}`}
                    className="hover:text-[#1D4ED8] transition-colors"
                  >
                    {post.title}
                  </Link>
                </h3>
                <p className="mt-2 text-xs sm:text-sm leading-relaxed text-slate-600">
                  {post.excerpt}
                </p>
                <div className="mt-auto pt-4">
                  <Link
                    href={`/blog/${post.slug}`}
                    className="inline-flex items-center gap-1 text-xs sm:text-sm font-semibold text-[#1E40AF] hover:underline underline-offset-4"
                  >
                    <span>Read Troubleshooting Guide</span>
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </Link>
                </div>
              </div>
            </article>
          ))}
        </MotionWrapper>
      </div>
    </section>
  );
}
