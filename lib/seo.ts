import type { Metadata } from "next";
import { BUSINESS_CONFIG, isPlaceholderValue } from "@/lib/constants";

interface ImageDimensions {
  width: number;
  height: number;
}

const IMAGE_DIMENSIONS: Record<string, ImageDimensions> = {
  "/images/hero-appliance-repair.jpg": { width: 1376, height: 768 },
  "/images/washing-machine-repair.jpg": { width: 1200, height: 896 },
  "/images/refrigerator-repair.jpg": { width: 1200, height: 896 },
  "/images/ac-repair.jpg": { width: 1200, height: 896 },
  "/images/microwave-repair.jpg": { width: 1200, height: 896 },
};

interface BuildPageMetadataInput {
  title: string;
  description: string;
  path: string;
  keywords?: string[];
  ogImage?: string;
  ogType?: "website" | "article";
  publishedTime?: string;
  modifiedTime?: string;
  useAbsoluteTitle?: boolean;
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
  useAbsoluteTitle = false,
}: BuildPageMetadataInput): Metadata {
  const canonicalUrl = buildCanonicalUrl(path);
  const fullImageUrl = ogImage.startsWith("http")
    ? ogImage
    : `${BUSINESS_CONFIG.siteUrl}${ogImage}`;
  const dimensions = IMAGE_DIMENSIONS[ogImage] ?? { width: 1200, height: 896 };
  const socialTitle = useAbsoluteTitle
    ? title
    : `${title} | ${getSiteTitleSuffix()}`;

  return {
    title: useAbsoluteTitle ? { absolute: title } : title,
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
      title: socialTitle,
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
          width: dimensions.width,
          height: dimensions.height,
          alt: socialTitle,
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title: socialTitle,
      description,
      images: [fullImageUrl],
    },
  };
}
