import type { Metadata } from "next";
import { BUSINESS_CONFIG, isPlaceholderValue } from "@/lib/constants";

interface BuildPageMetadataInput {
  title: string;
  description: string;
  path: string;
  keywords?: string[];
  ogImage?: string;
  ogType?: "website" | "article";
  publishedTime?: string;
  modifiedTime?: string;
}

export function getSiteTitleSuffix(): string {
  return isPlaceholderValue(BUSINESS_CONFIG.name)
    ? "Hyderabad Appliance Repair"
    : BUSINESS_CONFIG.name;
}

export function buildCanonicalUrl(path: string): string {
  const normalizedPath = path.startsWith("/") ? path : `/${path}`;
  return normalizedPath === "/"
    ? `${BUSINESS_CONFIG.siteUrl}/`
    : `${BUSINESS_CONFIG.siteUrl}${normalizedPath}`;
}

export function buildPageMetadata({
  title,
  description,
  path,
  keywords,
  ogImage = "/images/hero-appliance-repair.jpg",
  ogType = "website",
  publishedTime,
  modifiedTime,
}: BuildPageMetadataInput): Metadata {
  const canonicalUrl = buildCanonicalUrl(path);
  const fullImageUrl = ogImage.startsWith("http")
    ? ogImage
    : `${BUSINESS_CONFIG.siteUrl}${ogImage}`;

  return {
    title,
    description,
    keywords,
    alternates: {
      canonical: canonicalUrl,
    },
    robots: {
      index: true,
      follow: true,
      googleBot: {
        index: true,
        follow: true,
        "max-video-preview": -1,
        "max-image-preview": "large",
        "max-snippet": -1,
      },
    },
    openGraph: {
      title,
      description,
      url: canonicalUrl,
      siteName: getSiteTitleSuffix(),
      locale: "en_IN",
      type: ogType,
      ...(publishedTime ? { publishedTime } : {}),
      ...(modifiedTime ? { modifiedTime } : {}),
      images: [
        {
          url: fullImageUrl,
          width: 1200,
          height: 675,
          alt: title,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: [fullImageUrl],
    },
  };
}
