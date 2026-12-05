import {
  BUSINESS_CONFIG,
  isPlaceholderValue,
  isValidHttpUrl,
} from "@/lib/constants";
import { getConfirmedLocalities } from "@/lib/locations";
import { buildCanonicalUrl } from "@/lib/seo";
import type { BlogPost, FAQItem, RepairServiceData } from "@/types";

export interface BreadcrumbItem {
  name: string;
  path: string;
}

/**
 * Generates accurate LocalBusiness + Organization + WebSite JSON-LD.
 * Never fabricates aggregateRating, reviews, pricing, or unverified claims.
 */
export function buildBaseSiteSchema() {
  const businessName = BUSINESS_CONFIG.name;
  const siteUrl = BUSINESS_CONFIG.siteUrl;
  const confirmedAreas = getConfirmedLocalities();

  const localBusiness: Record<string, unknown> = {
    "@type": ["LocalBusiness", "HomeAndConstructionBusiness"],
    "@id": `${siteUrl}/#localbusiness`,
    name: businessName,
    url: `${siteUrl}/`,
    image: `${siteUrl}/images/hero-appliance-repair.jpg`,
    description:
      "Independent residential home appliance repair service in Hyderabad for washing machines, refrigerators, air conditioners, and microwave ovens.",
    areaServed: confirmedAreas.map((locality) => ({
      "@type": "Place",
      name: `${locality.name}, Hyderabad, Telangana`,
    })),
    address: {
      "@type": "PostalAddress",
      streetAddress: BUSINESS_CONFIG.address,
      addressLocality: "Hyderabad",
      addressRegion: "Telangana",
      addressCountry: "IN",
    },
    knowsAbout: [
      "Washing Machine Repair",
      "Refrigerator Repair",
      "Air Conditioner Repair",
      "Microwave Oven Repair",
    ],
  };

  if (!isPlaceholderValue(BUSINESS_CONFIG.phone)) {
    localBusiness.telephone = BUSINESS_CONFIG.phone;
  }

  if (!isPlaceholderValue(BUSINESS_CONFIG.email)) {
    localBusiness.email = BUSINESS_CONFIG.email;
  }

  if (!isPlaceholderValue(BUSINESS_CONFIG.workingHours)) {
    localBusiness.openingHours = BUSINESS_CONFIG.workingHours;
  }

  if (isValidHttpUrl(BUSINESS_CONFIG.googleMapsUrl)) {
    localBusiness.hasMap = BUSINESS_CONFIG.googleMapsUrl;
  }

  const organization: Record<string, unknown> = {
    "@type": "Organization",
    "@id": `${siteUrl}/#organization`,
    name: businessName,
    url: `${siteUrl}/`,
    logo: {
      "@type": "ImageObject",
      url: `${siteUrl}/icons/brand-mark.svg`,
    },
  };

  if (!isPlaceholderValue(BUSINESS_CONFIG.phone)) {
    organization.contactPoint = {
      "@type": "ContactPoint",
      telephone: BUSINESS_CONFIG.phone,
      contactType: "customer service",
      areaServed: "IN",
      availableLanguage: ["English", "Hindi", "Telugu"],
    };
  }

  const website = {
    "@type": "WebSite",
    "@id": `${siteUrl}/#website`,
    url: `${siteUrl}/`,
    name: isPlaceholderValue(businessName)
      ? "Home Appliance Repair Services in Hyderabad"
      : businessName,
    inLanguage: "en-IN",
    publisher: {
      "@id": `${siteUrl}/#organization`,
    },
  };

  return {
    "@context": "https://schema.org",
    "@graph": [localBusiness, organization, website],
  };
}

export function buildBreadcrumbSchema(items: BreadcrumbItem[]) {
  return {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: items.map((item, idx) => ({
      "@type": "ListItem",
      position: idx + 1,
      name: item.name,
      item: buildCanonicalUrl(item.path),
    })),
  };
}

export function buildServiceSchema(service: RepairServiceData) {
  const siteUrl = BUSINESS_CONFIG.siteUrl;
  const serviceUrl = buildCanonicalUrl(`/${service.slug}`);
  const confirmedAreas = getConfirmedLocalities();

  return {
    "@context": "https://schema.org",
    "@type": "Service",
    "@id": `${serviceUrl}#service`,
    name: service.h1,
    serviceType: service.shortTitle,
    description: service.seoDescription,
    url: serviceUrl,
    image: `${siteUrl}${service.image}`,
    provider: {
      "@id": `${siteUrl}/#localbusiness`,
    },
    areaServed: confirmedAreas.map((locality) => ({
      "@type": "City",
      name: `${locality.name}, Hyderabad`,
    })),
    hasOfferCatalog: {
      "@type": "OfferCatalog",
      name: service.supportedTypesHeading,
      itemListElement: service.supportedTypes.map((typeItem) => ({
        "@type": "Offer",
        itemOffered: {
          "@type": "Service",
          name: typeItem.name,
          description: typeItem.description,
        },
      })),
    },
  };
}

export function buildFAQSchema(faqs: FAQItem[]) {
  return {
    "@context": "https://schema.org",
    "@type": "FAQPage",
    mainEntity: faqs.map((faq) => ({
      "@type": "Question",
      name: faq.question,
      acceptedAnswer: {
        "@type": "Answer",
        text: faq.answer,
      },
    })),
  };
}

export function buildArticleSchema(post: BlogPost) {
  const siteUrl = BUSINESS_CONFIG.siteUrl;
  const articleUrl = buildCanonicalUrl(`/blog/${post.slug}`);

  return {
    "@context": "https://schema.org",
    "@type": "BlogPosting",
    "@id": `${articleUrl}#article`,
    headline: post.title,
    description: post.seoDescription,
    image: `${siteUrl}${post.featuredImage}`,
    datePublished: post.publishedAt,
    dateModified: post.updatedAt,
    inLanguage: "en-IN",
    mainEntityOfPage: {
      "@type": "WebPage",
      "@id": articleUrl,
    },
    author: {
      "@type": "Organization",
      name: post.authorName,
    },
    publisher: {
      "@id": `${siteUrl}/#organization`,
    },
  };
}
