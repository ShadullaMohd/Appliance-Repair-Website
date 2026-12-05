import type { MetadataRoute } from "next";
import { BUSINESS_CONFIG } from "@/lib/constants";

export default function robots(): MetadataRoute.Robots {
  return {
    rules: {
      userAgent: "*",
      allow: "/",
      disallow: ["/api/"],
    },
    sitemap: `${BUSINESS_CONFIG.siteUrl}/sitemap.xml`,
  };
}
