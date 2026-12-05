import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { ArrowLeft, ArrowRight, Calendar, Clock, User } from "lucide-react";
import { Breadcrumbs } from "@/components/common/Breadcrumbs";
import { JsonLd } from "@/components/common/JsonLd";
import { CallButton } from "@/components/common/CallButton";
import { WhatsAppButton } from "@/components/common/WhatsAppButton";
import { ActionLinkButton } from "@/components/common/Button";
import { BLOG_POSTS, getBlogPostBySlug } from "@/lib/blog";
import { getServiceBySlug } from "@/lib/services";
import { buildPageMetadata } from "@/lib/seo";
import {
  buildArticleSchema,
  buildBreadcrumbSchema,
  buildFAQSchema,
} from "@/lib/schema";

export function generateStaticParams() {
  return BLOG_POSTS.map((post) => ({
    slug: post.slug,
  }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const post = getBlogPostBySlug(slug);
  if (!post) {
    return {};
  }

  return buildPageMetadata({
    title: post.seoTitle,
    description: post.seoDescription,
    path: `/blog/${post.slug}`,
    ogImage: post.featuredImage,
    ogType: "article",
    publishedTime: post.publishedAt,
    modifiedTime: post.updatedAt,
  });
}

export default async function BlogArticlePage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const post = getBlogPostBySlug(slug);

  if (!post) {
    notFound();
  }

  const breadcrumbs = [
    { name: "Home", path: "/" },
    { name: "Blog", path: "/blog" },
    { name: post.title, path: `/blog/${post.slug}` },
  ];

  const relatedServices = post.relatedServiceSlugs
    .map((serviceSlug) => getServiceBySlug(serviceSlug))
    .filter((item): item is NonNullable<typeof item> => Boolean(item));

  return (
    <>
      <JsonLd data={buildBreadcrumbSchema(breadcrumbs)} />
      <JsonLd data={buildArticleSchema(post)} />
      {post.faqs.length > 0 ? <JsonLd data={buildFAQSchema(post.faqs)} /> : null}

      <article className="bg-white">
        {/* Article Header */}
        <header className="border-b border-slate-200 bg-[#F8FAFC]">
          <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
            <Breadcrumbs items={breadcrumbs} />

            <span className="inline-flex items-center rounded-full bg-[#EFF6FF] px-3 py-1 text-xs font-semibold text-[#1E40AF]">
              {post.category}
            </span>

            <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-[#0F2A4A] sm:text-4xl lg:leading-[1.15]">
              {post.title}
            </h1>

            <div className="mt-5 flex flex-wrap items-center gap-x-5 gap-y-2 text-xs sm:text-sm text-slate-600">
              <span className="inline-flex items-center gap-1.5">
                <User className="h-4 w-4 text-[#1D4ED8]" aria-hidden="true" />
                <span>
                  {post.authorName} ({post.authorRole})
                </span>
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Calendar
                  className="h-4 w-4 text-[#1D4ED8]"
                  aria-hidden="true"
                />
                <span>
                  Published: {post.publishedAt} &bull; Updated: {post.updatedAt}
                </span>
              </span>
              <span className="inline-flex items-center gap-1.5">
                <Clock className="h-4 w-4 text-[#1D4ED8]" aria-hidden="true" />
                <span>{post.readingTime}</span>
              </span>
            </div>

            <div className="mt-7 overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
              <Image
                src={post.featuredImage}
                alt={post.featuredImageAlt}
                width={1000}
                height={625}
                priority
                sizes="(max-width: 896px) 100vw, 896px"
                className="aspect-[16/10] w-full object-cover"
              />
            </div>
          </div>
        </header>

        {/* Article Body */}
        <div className="mx-auto max-w-4xl px-4 py-10 sm:px-6 sm:py-14 lg:px-8">
          <p className="text-lg leading-relaxed text-slate-700 font-medium">
            {post.intro}
          </p>

          <div className="mt-8 space-y-10">
            {post.sections.map((section) => (
              <section key={section.heading}>
                <h2 className="text-2xl font-bold text-[#0F2A4A]">
                  {section.heading}
                </h2>
                <div className="mt-3 space-y-3 text-base leading-relaxed text-slate-700">
                  {section.paragraphs.map((paragraph) => (
                    <p key={paragraph}>{paragraph}</p>
                  ))}
                </div>

                {section.bullets ? (
                  <ul className="mt-4 space-y-2 rounded-2xl border border-slate-200 bg-[#F8FAFC] p-5 text-sm sm:text-base text-slate-700">
                    {section.bullets.map((bullet) => (
                      <li key={bullet} className="flex items-start gap-2.5">
                        <span
                          className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#1D4ED8]"
                          aria-hidden="true"
                        />
                        <span>{bullet}</span>
                      </li>
                    ))}
                  </ul>
                ) : null}

                {section.subSections ? (
                  <div className="mt-4 space-y-4">
                    {section.subSections.map((sub) => (
                      <div
                        key={sub.heading}
                        className="rounded-xl border border-blue-200 bg-[#F0F7FF] p-4 sm:p-5"
                      >
                        <h3 className="text-lg font-bold text-[#0F2A4A]">
                          {sub.heading}
                        </h3>
                        <p className="mt-1.5 text-sm sm:text-base leading-relaxed text-slate-700">
                          {sub.body}
                        </p>
                      </div>
                    ))}
                  </div>
                ) : null}
              </section>
            ))}
          </div>

          {/* Article FAQ Section */}
          {post.faqs.length > 0 ? (
            <section className="mt-12 rounded-2xl border border-slate-200 bg-[#F8FAFC] p-6 sm:p-8">
              <h2 className="text-2xl font-bold text-[#0F2A4A]">
                Frequently Asked Questions
              </h2>
              <div className="mt-5 space-y-5">
                {post.faqs.map((faq) => (
                  <div key={faq.question}>
                    <h3 className="text-base font-bold text-[#0F2A4A] sm:text-lg">
                      {faq.question}
                    </h3>
                    <p className="mt-1.5 text-sm sm:text-base leading-relaxed text-slate-700">
                      {faq.answer}
                    </p>
                  </div>
                ))}
              </div>
            </section>
          ) : null}

          {/* Related Service Links & Conversion CTA */}
          <section className="mt-12 rounded-2xl border border-slate-200 bg-[#0B1F3A] p-6 text-white sm:p-8">
            <h2 className="text-xl font-bold sm:text-2xl">
              Need Appliance Repair Help in Hyderabad?
            </h2>
            <p className="mt-2 text-sm sm:text-base text-slate-300">
              Explore our dedicated repair pages or contact our team directly to
              request a doorstep inspection.
            </p>

            {relatedServices.length > 0 ? (
              <div className="mt-5 flex flex-wrap gap-2.5">
                {relatedServices.map((service) => (
                  <Link
                    key={service.slug}
                    href={`/${service.slug}`}
                    className="inline-flex items-center gap-1.5 rounded-xl bg-white/10 px-4 py-2 text-sm font-semibold text-white hover:bg-white/20 transition-colors"
                  >
                    <span>{service.shortTitle}</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </Link>
                ))}
              </div>
            ) : null}

            <div className="mt-6 flex flex-wrap gap-3">
              <ActionLinkButton
                href="/contact-us#book-repair"
                variant="primary"
                size="md"
              >
                Book Repair Inspection
              </ActionLinkButton>
              <CallButton
                label="Call Now"
                variant="light"
                size="md"
                source={`blog_${post.slug}`}
              />
              <WhatsAppButton
                label="WhatsApp Enquiry"
                variant="whatsapp"
                size="md"
                source={`blog_${post.slug}`}
              />
            </div>
          </section>

          <div className="mt-8">
            <Link
              href="/blog"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#1E40AF] hover:underline"
            >
              <ArrowLeft className="h-4 w-4" aria-hidden="true" />
              <span>Back to All Appliance Guides</span>
            </Link>
          </div>
        </div>
      </article>
    </>
  );
}
