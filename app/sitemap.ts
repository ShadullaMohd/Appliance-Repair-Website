import type { MetadataRoute } from "next";
import { cacheLife } from "next/cache";
import { AREA_HUBS } from "@/lib/area-hubs";
import { BLOG_POSTS } from "@/lib/blog";
import { BUSINESS_CONFIG } from "@/lib/constants";
import { REPAIR_SERVICES } from "@/lib/services";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  "use cache";
  cacheLife("max");

  const baseUrl = BUSINESS_CONFIG.siteUrl;
  const generatedAt = new Date();

  const staticRoutes: MetadataRoute.Sitemap = [
    {
      url: `${baseUrl}/`,
      lastModified: generatedAt,
      changeFrequency: "weekly",
      priority: 1,
      images: [`${baseUrl}/images/hero-appliance-repair.jpg`],
    },
    {
      url: `${baseUrl}/about-us`,
      lastModified: generatedAt,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/service-areas`,
      lastModified: generatedAt,
      changeFrequency: "monthly",
      priority: 0.8,
    },
    {
      url: `${baseUrl}/contact-us`,
      lastModified: generatedAt,
      changeFrequency: "monthly",
      priority: 0.85,
    },
    {
      url: `${baseUrl}/blog`,
      lastModified: generatedAt,
      changeFrequency: "weekly",
      priority: 0.75,
    },
  ];

  const serviceRoutes: MetadataRoute.Sitemap = REPAIR_SERVICES.map(
    (service) => ({
      url: `${baseUrl}/${service.slug}`,
      lastModified: generatedAt,
      changeFrequency: "weekly",
      priority: 0.9,
      images: [`${baseUrl}${service.image}`],
    })
  );

  const areaHubRoutes: MetadataRoute.Sitemap = AREA_HUBS.map((hub) => ({
    url: `${baseUrl}/service-areas/${hub.slug}`,
    lastModified: generatedAt,
    changeFrequency: "weekly",
    priority: 0.85,
  }));

  const blogRoutes: MetadataRoute.Sitemap = BLOG_POSTS.map((post) => ({
    url: `${baseUrl}/blog/${post.slug}`,
    lastModified: new Date(post.updatedAt),
    changeFrequency: "monthly",
    priority: 0.7,
    images: [`${baseUrl}${post.featuredImage}`],
  }));

  return [...staticRoutes, ...serviceRoutes, ...areaHubRoutes, ...blogRoutes];
}
