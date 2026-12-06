import type { MetadataRoute } from "next";
import { BUSINESS_CONFIG, isPlaceholderValue } from "@/lib/constants";

export default function manifest(): MetadataRoute.Manifest {
  const appName = isPlaceholderValue(BUSINESS_CONFIG.name)
    ? "AS Appliance Repair"
    : BUSINESS_CONFIG.name;

  return {
    name: appName,
    short_name: "AS Repair",
    description:
      "Home appliance repair services around Charminar, Hyderabad for washing machines, water geysers, air conditioners, and microwave ovens.",
    start_url: "/",
    display: "standalone",
    background_color: "#ffffff",
    theme_color: "#0F2A4A",
    icons: [
      {
        src: "/icons/icon-192.png",
        sizes: "192x192",
        type: "image/png",
      },
      {
        src: "/icons/icon-512.png",
        sizes: "512x512",
        type: "image/png",
      },
      {
        src: "/icons/brand-mark.svg",
        sizes: "any",
        type: "image/svg+xml",
      },
    ],
  };
}
