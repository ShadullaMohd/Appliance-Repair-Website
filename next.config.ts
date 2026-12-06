import type { NextConfig } from "next";

const nextConfig: NextConfig = {
  cacheComponents: true,
  partialPrefetching: true,
  experimental: {
    turbopackPluginRuntimeStrategy: "forceWorkerThreads",
  },
  images: {
    formats: ["image/avif", "image/webp"],
    deviceSizes: [360, 640, 768, 1024, 1280, 1536],
  },
  turbopack: {
    rules: {
      "*.css": {
        loaders: ["@tailwindcss/turbopack"],
        as: "*.css",
      },
    },
  },
  async redirects() {
    return [
      {
        source: "/washing-machine-repair",
        destination: "/washing-machine-repair-hyderabad",
        permanent: true,
      },
      {
        source: "/refrigerator-repair",
        destination: "/refrigerator-repair-hyderabad",
        permanent: true,
      },
      {
        source: "/fridge-repair-hyderabad",
        destination: "/refrigerator-repair-hyderabad",
        permanent: true,
      },
      {
        source: "/ac-repair",
        destination: "/ac-repair-hyderabad",
        permanent: true,
      },
      {
        source: "/microwave-repair-hyderabad",
        destination: "/microwave-oven-repair-hyderabad",
        permanent: true,
      },
      {
        source: "/microwave-oven-repair",
        destination: "/microwave-oven-repair-hyderabad",
        permanent: true,
      },
      {
        source: "/about",
        destination: "/about-us",
        permanent: true,
      },
      {
        source: "/contact",
        destination: "/contact-us",
        permanent: true,
      },
    ];
  },
  async headers() {
    const isNonProductionPreview =
      Boolean(process.env.VERCEL_ENV) &&
      process.env.VERCEL_ENV !== "production";

    const securityHeaders = [
      {
        key: "X-Content-Type-Options",
        value: "nosniff",
      },
      {
        key: "X-Frame-Options",
        value: "SAMEORIGIN",
      },
      {
        key: "Referrer-Policy",
        value: "strict-origin-when-cross-origin",
      },
      ...(isNonProductionPreview
        ? [
            {
              key: "X-Robots-Tag",
              value: "noindex, nofollow",
            },
          ]
        : []),
    ];

    return [
      {
        source: "/(.*)",
        headers: securityHeaders,
      },
    ];
  },
};

export default nextConfig;
