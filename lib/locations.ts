import type { HyderabadZone, ServiceLocality } from "@/types";

/**
 * Configure which Hyderabad localities the business actively serves.
 * Set NEXT_PUBLIC_ACTIVE_AREAS as a comma-separated list of slugs or names
 * to restrict active localities, or update the `confirmed` flags directly below
 * once service coverage is verified with the business owner.
 */
const DEFAULT_HYDERABAD_LOCALITIES: Omit<ServiceLocality, "confirmed">[] = [
  {
    name: "Kukatpally",
    slug: "kukatpally",
    zone: "North & Northwest",
    nearbyLandmarks: "KPHB Colony, JNTU, Moosapet & Forum Sujana area",
  },
  {
    name: "Miyapur",
    slug: "miyapur",
    zone: "North & Northwest",
    nearbyLandmarks: "Miyapur X Roads, Bollaram Road & Metro Station vicinity",
  },
  {
    name: "Nizampet",
    slug: "nizampet",
    zone: "North & Northwest",
    nearbyLandmarks: "Nizampet Road, Pragathi Nagar & Vasanth Nagar",
  },
  {
    name: "Bachupally",
    slug: "bachupally",
    zone: "North & Northwest",
    nearbyLandmarks: "Mallampet Road, Bowrampet & nearby gated apartments",
  },
  {
    name: "Kompally",
    slug: "kompally",
    zone: "North & Northwest",
    nearbyLandmarks: "Suchitra Junction, Gundlapochampally & Dulapally Road",
  },
  {
    name: "Madhapur",
    slug: "madhapur",
    zone: "West & IT Corridor",
    nearbyLandmarks: "Ayyappa Society, Kavuri Hills & Image Hospital Road",
  },
  {
    name: "Kondapur",
    slug: "kondapur",
    zone: "West & IT Corridor",
    nearbyLandmarks: "Botanical Garden Road, Kothaguda & Hafeezpet",
  },
  {
    name: "Gachibowli",
    slug: "gachibowli",
    zone: "West & IT Corridor",
    nearbyLandmarks: "Financial District Road, Telecom Nagar & Nanakramguda",
  },
  {
    name: "Hitech City",
    slug: "hitech-city",
    zone: "West & IT Corridor",
    nearbyLandmarks: "Cyber Towers, Shilparamam & Raidurgam residential blocks",
  },
  {
    name: "Manikonda",
    slug: "manikonda",
    zone: "West & IT Corridor",
    nearbyLandmarks: "Puppalaguda, Alkapoor Township & Shaikpet",
  },
  {
    name: "Ameerpet",
    slug: "ameerpet",
    zone: "Central Hyderabad",
    nearbyLandmarks: "Punjagutta, Balkampet & Dharam Karam Road",
  },
  {
    name: "SR Nagar",
    slug: "sr-nagar",
    zone: "Central Hyderabad",
    nearbyLandmarks: "Sanjeeva Reddy Nagar, ESI Hospital & Vengal Rao Nagar",
  },
  {
    name: "Begumpet",
    slug: "begumpet",
    zone: "Central Hyderabad",
    nearbyLandmarks: "Prakash Nagar, Greenlands & Chikoti Gardens",
  },
  {
    name: "Secunderabad",
    slug: "secunderabad",
    zone: "Central Hyderabad",
    nearbyLandmarks: "Marredpally, Trimulgherry, Karkhana & Tarnaka",
  },
  {
    name: "Mehdipatnam",
    slug: "mehdipatnam",
    zone: "Central Hyderabad",
    nearbyLandmarks: "Humayun Nagar, Rethibowli & Masab Tank",
  },
  {
    name: "Tolichowki",
    slug: "tolichowki",
    zone: "West & IT Corridor",
    nearbyLandmarks: "7 Tombs Road, Paramount Colony & Hakimpet",
  },
  {
    name: "Attapur",
    slug: "attapur",
    zone: "East & South Hyderabad",
    nearbyLandmarks: "Rambagh, Pillar No. 143 corridor & Rajendranagar",
  },
  {
    name: "LB Nagar",
    slug: "lb-nagar",
    zone: "East & South Hyderabad",
    nearbyLandmarks: "Hastinapuram, Vanasthalipuram & Nagole Road",
  },
  {
    name: "Dilsukhnagar",
    slug: "dilsukhnagar",
    zone: "East & South Hyderabad",
    nearbyLandmarks: "Chaitanyapuri, Kothapet & Malakpet",
  },
  {
    name: "Uppal",
    slug: "uppal",
    zone: "East & South Hyderabad",
    nearbyLandmarks: "Habsiguda, Boduppal & Ramanthapur",
  },
];

function parseConfiguredAreaFilter(): Set<string> | null {
  const raw = process.env.NEXT_PUBLIC_ACTIVE_AREAS;
  if (!raw || raw.trim().length === 0) {
    return null;
  }
  const items = raw
    .split(",")
    .map((entry) => entry.trim().toLowerCase())
    .filter(Boolean);
  return items.length > 0 ? new Set(items) : null;
}

export function getServiceLocalities(): ServiceLocality[] {
  const activeFilter = parseConfiguredAreaFilter();
  return DEFAULT_HYDERABAD_LOCALITIES.map((locality) => ({
    ...locality,
    confirmed: activeFilter
      ? activeFilter.has(locality.slug) ||
        activeFilter.has(locality.name.toLowerCase())
      : true,
  }));
}

export function getConfirmedLocalities(): ServiceLocality[] {
  return getServiceLocalities().filter((item) => item.confirmed);
}

export const HYDERABAD_ZONES: HyderabadZone[] = [
  "West & IT Corridor",
  "North & Northwest",
  "Central Hyderabad",
  "East & South Hyderabad",
];

export function hasCustomActiveAreaFilter(): boolean {
  return Boolean(parseConfiguredAreaFilter());
}
