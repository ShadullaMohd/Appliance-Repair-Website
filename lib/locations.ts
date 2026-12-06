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
