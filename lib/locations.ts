import type { HyderabadZone, ServiceLocality } from "@/types";

/**
 * Service localities within ~20 km around Charminar, Hyderabad.
 * Set NEXT_PUBLIC_ACTIVE_AREAS as a comma-separated list of slugs or names
 * to restrict active localities if needed.
 */
const DEFAULT_HYDERABAD_LOCALITIES: Omit<ServiceLocality, "confirmed">[] = [
  {
    name: "Charminar",
    slug: "charminar",
    zone: "Charminar & Old City",
    nearbyLandmarks: "Laad Bazaar, Gulzar Houz, Moti Galli & Charminar Road",
  },
  {
    name: "Old City",
    slug: "old-city",
    zone: "Charminar & Old City",
    nearbyLandmarks: "Shah Ali Banda, Patthergatti, Shalibanda & Chowmahalla",
  },
  {
    name: "Falaknuma",
    slug: "falaknuma",
    zone: "Charminar & Old City",
    nearbyLandmarks: "Falaknuma Road, Jahanuma, Engine Bowli & Railway Station",
  },
  {
    name: "Uppuguda",
    slug: "uppuguda",
    zone: "Charminar & Old City",
    nearbyLandmarks: "Lal Darwaza, Chatrinaka, Gowlipura & Kandikal Gate",
  },
  {
    name: "Aliabad",
    slug: "aliabad",
    zone: "Charminar & Old City",
    nearbyLandmarks: "Aliabad X Roads, Syed Ali Chabutra & Hari Bowli",
  },
  {
    name: "Bahadurpura",
    slug: "bahadurpura",
    zone: "Charminar & Old City",
    nearbyLandmarks: "Zoo Park Road, Kishan Bagh, Tadban & Kalapather",
  },
  {
    name: "Chandrayangutta",
    slug: "chandrayangutta",
    zone: "South Hyderabad",
    nearbyLandmarks: "Chandrayangutta X Roads, Barkas, Riyasat Nagar & Bandlaguda",
  },
  {
    name: "Balapur",
    slug: "balapur",
    zone: "South Hyderabad",
    nearbyLandmarks: "Balapur X Roads, Shaheen Nagar, Mallapur & Nadergul Road",
  },
  {
    name: "Tukkuguda",
    slug: "tukkuguda",
    zone: "South Hyderabad",
    nearbyLandmarks: "Srisailam Highway, ORR Exit 14, Fab City & Mankhal",
  },
  {
    name: "Santosh Nagar",
    slug: "santosh-nagar",
    zone: "South Hyderabad",
    nearbyLandmarks: "IS Sadan, Kanchanbagh, Owaisi Hospital & Saidabad",
  },
  {
    name: "Attapur",
    slug: "attapur",
    zone: "Southwest & Attapur",
    nearbyLandmarks: "PVNR Expressway Pillar 143, Rambagh & Upperpally",
  },
  {
    name: "Hasan Nagar",
    slug: "hasan-nagar",
    zone: "Southwest & Attapur",
    nearbyLandmarks: "Shivarampally, Suleman Nagar & Inner Ring Road South",
  },
  {
    name: "Mehdipatnam",
    slug: "mehdipatnam",
    zone: "Southwest & Attapur",
    nearbyLandmarks: "Rethibowli, Humayun Nagar, Gudimalkapur & Asif Nagar",
  },
  {
    name: "Begum Bazaar",
    slug: "begum-bazaar",
    zone: "Central & East Hyderabad",
    nearbyLandmarks: "Feelkhana, Afzal Gunj, Goshamahal & Mozamjahi Market",
  },
  {
    name: "Koti",
    slug: "koti",
    zone: "Central & East Hyderabad",
    nearbyLandmarks: "Sultan Bazaar, Bank Street, Abids & King Koti",
  },
  {
    name: "Kachiguda",
    slug: "kachiguda",
    zone: "Central & East Hyderabad",
    nearbyLandmarks: "Kachiguda Station Road, Barkatpura & Narayanguda",
  },
  {
    name: "Malakpet",
    slug: "malakpet",
    zone: "Central & East Hyderabad",
    nearbyLandmarks: "Chaderghat, Moosarambagh, Gaddiannaram & Saleem Nagar",
  },
  {
    name: "Amberpet",
    slug: "amberpet",
    zone: "Central & East Hyderabad",
    nearbyLandmarks: "Tilak Nagar, Golnaka, Ali Cafe Crossroads & DD Colony",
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
  "Charminar & Old City",
  "South Hyderabad",
  "Southwest & Attapur",
  "Central & East Hyderabad",
];

export function hasCustomActiveAreaFilter(): boolean {
  return Boolean(parseConfiguredAreaFilter());
}

const LOCALITY_SEARCH_ALIASES: Record<string, string> = {
  charminar: "charminar",
  "old city": "old-city",
  "shah ali banda": "old-city",
  shalibanda: "old-city",
  falaknuma: "falaknuma",
  falaknama: "falaknuma",
  uppuguda: "uppuguda",
  "uppu guda": "uppuguda",
  aliabad: "aliabad",
  "alia bhat": "aliabad",
  aliabhat: "aliabad",
  bahadurpura: "bahadurpura",
  "bahadur pura": "bahadurpura",
  chandrayangutta: "chandrayangutta",
  "chandran gutta": "chandrayangutta",
  chandrangutta: "chandrayangutta",
  balapur: "balapur",
  tukkuguda: "tukkuguda",
  thukkuguda: "tukkuguda",
  "santosh nagar": "santosh-nagar",
  "santhosh nagar": "santosh-nagar",
  santoshnagar: "santosh-nagar",
  attapur: "attapur",
  "hasan nagar": "hasan-nagar",
  hasannagar: "hasan-nagar",
  mehdipatnam: "mehdipatnam",
  mehidipatnam: "mehdipatnam",
  mehidipatuma: "mehdipatnam",
  "begum bazaar": "begum-bazaar",
  "begum bazar": "begum-bazaar",
  "begum bagar": "begum-bazaar",
  koti: "koti",
  kachiguda: "kachiguda",
  malakpet: "malakpet",
  mallakpet: "malakpet",
  amberpet: "amberpet",
};

export function findLocalityBySlugOrQuery(
  input: string
): ServiceLocality | undefined {
  const normalized = input.trim().toLowerCase();
  if (!normalized) return undefined;

  const localities = getConfirmedLocalities();

  const exactMatch = localities.find(
    (loc) =>
      loc.slug === normalized || loc.name.toLowerCase() === normalized
  );
  if (exactMatch) return exactMatch;

  for (const [alias, targetSlug] of Object.entries(LOCALITY_SEARCH_ALIASES)) {
    if (normalized.includes(alias)) {
      const matched = localities.find((loc) => loc.slug === targetSlug);
      if (matched) return matched;
    }
  }

  return localities.find(
    (loc) =>
      normalized.includes(loc.name.toLowerCase()) ||
      loc.nearbyLandmarks.toLowerCase().includes(normalized)
  );
}

export interface DetectedServiceMatch {
  label: string;
  href: string;
}

export function detectServiceFromQuery(
  input: string
): DetectedServiceMatch | undefined {
  const normalized = input.trim().toLowerCase();
  if (!normalized) return undefined;

  if (
    /\bac\b/.test(normalized) ||
    normalized.includes("air conditioner") ||
    normalized.includes("split ac") ||
    normalized.includes("window ac")
  ) {
    return {
      label: "AC Repair & Service",
      href: "/ac-repair-hyderabad",
    };
  }

  if (
    normalized.includes("washing") ||
    normalized.includes("washer") ||
    normalized.includes("front load") ||
    normalized.includes("top load")
  ) {
    return {
      label: "Washing Machine Repair",
      href: "/washing-machine-repair-hyderabad",
    };
  }

  if (
    normalized.includes("geyser") ||
    normalized.includes("geaser") ||
    normalized.includes("water heater") ||
    normalized.includes("heater")
  ) {
    return {
      label: "Geyser / Water Heater Repair",
      href: "/geyser-repair-hyderabad",
    };
  }

  if (normalized.includes("microwave") || normalized.includes("oven")) {
    return {
      label: "Microwave Oven Repair",
      href: "/microwave-oven-repair-hyderabad",
    };
  }

  return undefined;
}
