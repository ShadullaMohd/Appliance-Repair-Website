import {
  BUSINESS_CONFIG,
  isPlaceholderValue,
  isValidHttpUrl,
} from "@/lib/constants";
import { getConfirmedLocalities } from "@/lib/locations";
import { buildCanonicalUrl } from "@/lib/seo";
import type {
  BlogPost,
  FAQItem,
  RepairProcessStep,
  RepairServiceData,
  ServiceLocality,
} from "@/types";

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
  const validSameAs = (BUSINESS_CONFIG.sameAsUrls || []).filter((url) =>
    isValidHttpUrl(url)
  );

  const localBusiness: Record<string, unknown> = {
    "@type": ["LocalBusiness", "HomeAndConstructionBusiness"],
    "@id": `${siteUrl}/#localbusiness`,
    name: businessName,
    url: `${siteUrl}/`,
    image: `${siteUrl}/images/hero-appliance-repair.jpg`,
    currenciesAccepted: "INR",
    description:
      "Independent residential home appliance repair service in Hyderabad for washing machines, water geysers, air conditioners, and microwave ovens within 20 km of Charminar.",
    areaServed: confirmedAreas.map((locality) => ({
      "@type": "Place",
      name: `${locality.name}, Hyderabad, Telangana`,
    })),
    address: {
      "@type": "PostalAddress",
      streetAddress: BUSINESS_CONFIG.address,
      addressLocality: "Hyderabad",
      addressRegion: "Telangana",
      ...(BUSINESS_CONFIG.address.includes("500002")
        ? { postalCode: "500002" }
        : {}),
      addressCountry: "IN",
    },
    knowsAbout: [
      "Washing Machine Repair",
      "Geyser Repair",
      "Water Heater Repair",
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
    localBusiness.openingHours = "Mo-Su 07:00-22:00";
    localBusiness.openingHoursSpecification = [
      {
        "@type": "OpeningHoursSpecification",
        dayOfWeek: [
          "Monday",
          "Tuesday",
          "Wednesday",
          "Thursday",
          "Friday",
          "Saturday",
          "Sunday",
        ],
        opens: "07:00",
        closes: "22:00",
      },
    ];
  }

  if (isValidHttpUrl(BUSINESS_CONFIG.googleMapsUrl)) {
    localBusiness.hasMap = BUSINESS_CONFIG.googleMapsUrl;
  }

  const parsedLat = Number(BUSINESS_CONFIG.geoLat);
  const parsedLng = Number(BUSINESS_CONFIG.geoLng);
  if (
    BUSINESS_CONFIG.geoLat &&
    BUSINESS_CONFIG.geoLng &&
    Number.isFinite(parsedLat) &&
    Number.isFinite(parsedLng)
  ) {
    localBusiness.geo = {
      "@type": "GeoCoordinates",
      latitude: parsedLat,
      longitude: parsedLng,
    };
  }

  if (validSameAs.length > 0) {
    localBusiness.sameAs = validSameAs;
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

  if (validSameAs.length > 0) {
    organization.sameAs = validSameAs;
  }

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

export function buildWebPageSchema({
  pageType,
  path,
  name,
  description,
}: {
  pageType: "WebPage" | "AboutPage" | "ContactPage" | "CollectionPage";
  path: string;
  name: string;
  description: string;
}) {
  const siteUrl = BUSINESS_CONFIG.siteUrl;
  const pageUrl = buildCanonicalUrl(path);

  return {
    "@context": "https://schema.org",
    "@type": pageType,
    "@id": `${pageUrl}#webpage`,
    url: pageUrl,
    name,
    description,
    inLanguage: "en-IN",
    isPartOf: {
      "@id": `${siteUrl}/#website`,
    },
    about: {
      "@id": `${siteUrl}/#localbusiness`,
    },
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

export function buildHowToProcessSchema({
  name,
  description,
  steps,
}: {
  name: string;
  description: string;
  steps: RepairProcessStep[];
}) {
  return {
    "@context": "https://schema.org",
    "@type": "HowTo",
    name,
    description,
    step: steps.map((step) => ({
      "@type": "HowToStep",
      position: step.stepNumber,
      name: step.title,
      text: step.description,
    })),
  };
}

export function buildLocalitiesItemListSchema(localities: ServiceLocality[]) {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Hyderabad Home Appliance Repair Service Areas",
    numberOfItems: localities.length,
    itemListElement: localities.map((loc, index) => ({
      "@type": "ListItem",
      position: index + 1,
      name: `${loc.name}, Hyderabad`,
      description: `${loc.zone} — near ${loc.nearbyLandmarks}`,
    })),
  };
}

export function buildBlogItemListSchema(posts: BlogPost[]) {
  return {
    "@context": "https://schema.org",
    "@type": "ItemList",
    name: "Hyderabad Appliance Troubleshooting & Maintenance Guides",
    numberOfItems: posts.length,
    itemListElement: posts.map((post, index) => ({
      "@type": "ListItem",
      position: index + 1,
      url: buildCanonicalUrl(`/blog/${post.slug}`),
      name: post.title,
    })),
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
