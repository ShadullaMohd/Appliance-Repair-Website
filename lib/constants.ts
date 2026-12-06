import type {
  ApplianceTypeKey,
  BusinessConfig,
  FAQItem,
  RepairProcessStep,
  ServiceSlug,
  TestimonialItem,
} from "@/types";

export const BUSINESS_CONFIG: BusinessConfig = {
  name: process.env.NEXT_PUBLIC_BUSINESS_NAME || "AS Appliance Repair",
  phone: process.env.NEXT_PUBLIC_PHONE_NUMBER || "+91 88867 86774",
  whatsappNumber:
    process.env.NEXT_PUBLIC_WHATSAPP_NUMBER || "+91 88867 86774",
  email: process.env.NEXT_PUBLIC_EMAIL || "shaikasif4080@gmail.com",
  address:
    process.env.NEXT_PUBLIC_BUSINESS_ADDRESS ||
    "Charminar, Hyderabad, Telangana 500002",
  googleMapsUrl:
    process.env.NEXT_PUBLIC_GOOGLE_MAPS_URL ||
    "https://maps.google.com/maps?q=Charminar,Hyderabad,Telangana&z=14&output=embed",
  workingHours:
    process.env.NEXT_PUBLIC_WORKING_HOURS ||
    "Sunday to Sunday, 7:00 AM – 10:00 PM",
  serviceAreasLabel:
    process.env.NEXT_PUBLIC_SERVICE_AREAS ||
    "Charminar & within 20 km across Hyderabad",
  siteUrl: (
    process.env.NEXT_PUBLIC_SITE_URL || "https://example.com"
  ).replace(/\/+$/, ""),
  googleSiteVerification: process.env.NEXT_PUBLIC_GOOGLE_SITE_VERIFICATION,
  gaMeasurementId: process.env.NEXT_PUBLIC_GA_MEASUREMENT_ID,
  gtmId: process.env.NEXT_PUBLIC_GTM_ID,
  geoLat: process.env.NEXT_PUBLIC_GEO_LAT,
  geoLng: process.env.NEXT_PUBLIC_GEO_LNG,
  sameAsUrls: (process.env.NEXT_PUBLIC_SAME_AS_URLS || "")
    .split(",")
    .map((entry) => entry.trim())
    .filter(
      (entry) => entry.startsWith("https://") || entry.startsWith("http://")
    ),
};

export const DEFAULT_WHATSAPP_MESSAGE =
  "Hello, I need appliance repair service in Hyderabad. Please share the details.";

export function isPlaceholderValue(value: string): boolean {
  const trimmed = value.trim();
  return (
    trimmed.length === 0 ||
    (trimmed.startsWith("[") && trimmed.endsWith("]"))
  );
}

export function getPhoneHref(phone: string = BUSINESS_CONFIG.phone): string {
  const trimmed = phone.trim();
  if (isPlaceholderValue(trimmed)) {
    return "tel:[PHONE_NUMBER]";
  }
  const sanitized = trimmed.replace(/[^\d+]/g, "");
  return `tel:${sanitized || trimmed}`;
}

export function getWhatsAppHref(
  message: string = DEFAULT_WHATSAPP_MESSAGE,
  whatsappNumber: string = BUSINESS_CONFIG.whatsappNumber
): string {
  const trimmed = whatsappNumber.trim();
  const encodedMessage = encodeURIComponent(message);
  if (isPlaceholderValue(trimmed)) {
    return `https://wa.me/[WHATSAPP_NUMBER]?text=${encodedMessage}`;
  }
  let digitsOnly = trimmed.replace(/\D/g, "");
  if (digitsOnly.length === 10 && /^[6-9]/.test(digitsOnly)) {
    digitsOnly = `91${digitsOnly}`;
  }
  return `https://wa.me/${digitsOnly}?text=${encodedMessage}`;
}

export function getEmailHref(email: string = BUSINESS_CONFIG.email): string {
  const trimmed = email.trim();
  if (isPlaceholderValue(trimmed)) {
    return "mailto:[EMAIL]";
  }
  return `mailto:${trimmed}`;
}

export function isValidHttpUrl(value: string): boolean {
  if (isPlaceholderValue(value)) return false;
  try {
    const parsed = new URL(value);
    return parsed.protocol === "https:" || parsed.protocol === "http:";
  } catch {
    return false;
  }
}

export function getGoogleMapsEmbedUrl(
  url: string = BUSINESS_CONFIG.googleMapsUrl
): string | null {
  if (!isValidHttpUrl(url)) return null;
  try {
    const parsed = new URL(url);
    const isGoogleMapsHost =
      parsed.hostname.includes("google.") ||
      parsed.hostname.includes("goo.gl");
    const isEmbedPath =
      parsed.pathname.includes("/maps/embed") ||
      parsed.searchParams.get("output") === "embed";
    if (isGoogleMapsHost && isEmbedPath) {
      return parsed.toString();
    }
    return null;
  } catch {
    return null;
  }
}

export function getGoogleMapsExternalUrl(
  url: string = BUSINESS_CONFIG.googleMapsUrl
): string | null {
  if (!isValidHttpUrl(url)) return null;
  try {
    const parsed = new URL(url);
    const query = parsed.searchParams.get("q");
    if (parsed.searchParams.get("output") === "embed" && query) {
      return `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(query)}`;
    }
  } catch {
    // Fall back to raw URL
  }
  return url;
}

export const APPLIANCE_NAV_LINKS: {
  label: string;
  href: `/${ServiceSlug}`;
  key: ApplianceTypeKey;
  shortDesc: string;
}[] = [
  {
    label: "Washing Machine Repair",
    href: "/washing-machine-repair-hyderabad",
    key: "washing-machine",
    shortDesc: "Front load, top load & semi-automatic diagnostics",
  },
  {
    label: "Geyser Repair",
    href: "/geyser-repair-hyderabad",
    key: "geyser",
    shortDesc: "Storage, instant & gas water heater servicing",
  },
  {
    label: "AC Repair & Service",
    href: "/ac-repair-hyderabad",
    key: "ac",
    shortDesc: "Split & window AC cooling, servicing & gas checks",
  },
  {
    label: "Microwave Oven Repair",
    href: "/microwave-oven-repair-hyderabad",
    key: "microwave",
    shortDesc: "Solo, grill & convection heating and door repairs",
  },
];

export const REPAIR_PROCESS_STEPS: RepairProcessStep[] = [
  {
    stepNumber: 1,
    title: "Enquire by Phone, WhatsApp or Form",
    description:
      "Share your appliance type, symptom, and Hyderabad locality using our booking form, direct call link, or WhatsApp enquiry.",
  },
  {
    stepNumber: 2,
    title: "Schedule Confirmation",
    description:
      "Our coordinator contacts you to confirm technician availability and agree on a convenient doorstep visit window.",
  },
  {
    stepNumber: 3,
    title: "Doorstep Inspection & Clear Estimate",
    description:
      "The technician inspects the appliance on-site, explains the diagnosed fault in plain language, and shares repair options before proceeding.",
  },
  {
    stepNumber: 4,
    title: "Repair & Operational Check",
    description:
      "Once approved, the repair is completed and tested thoroughly for safe, stable operation before wrapping up.",
  },
];

export const WHY_CHOOSE_US_POINTS = [
  {
    title: "Doorstep Home Inspection",
    description:
      "Convenient on-site inspection across Charminar, Old City, and residential localities within 20 km around Charminar in Hyderabad.",
    icon: "home" as const,
  },
  {
    title: "Direct Phone & WhatsApp Support",
    description:
      "Speak directly or share appliance fault photos and model details over WhatsApp without complex ticket portals.",
    icon: "message" as const,
  },
  {
    title: "Clear Pre-Repair Explanation",
    description:
      "Fault diagnosis and repair scope are explained clearly so homeowners and tenants can approve work with confidence.",
    icon: "clipboard" as const,
  },
  {
    title: "Four Essential Home Appliances",
    description:
      "Dedicated troubleshooting and servicing support for washing machines, water geysers, air conditioners, and microwave ovens.",
    icon: "wrench" as const,
  },
  {
    title: "Independent Service Transparency",
    description:
      "Honest independent servicing without exaggerated claims or false brand authorization statements.",
    icon: "shield" as const,
  },
  {
    title: "Safety-First Troubleshooting",
    description:
      "Careful checks on electrical connections, thermostats, water inlets, refrigerant pressure, and door interlocks during every visit.",
    icon: "check" as const,
  },
];

export const HOMEPAGE_COMMON_PROBLEMS = [
  {
    appliance: "Washing Machine",
    href: "/washing-machine-repair-hyderabad",
    problems: [
      "Drum not spinning or agitating properly",
      "Water leaking from door seal or drain hose",
      "Machine stopping mid-cycle with error codes",
      "Slow or incomplete water drainage",
    ],
  },
  {
    appliance: "Geyser / Water Heater",
    href: "/geyser-repair-hyderabad",
    problems: [
      "Water not heating or taking unusually long to warm up",
      "Water dripping from the bottom tank body or safety valve",
      "MCB or power switch tripping when the geyser turns on",
      "Faulty thermostat cut-off causing lukewarm or scalding water",
    ],
  },
  {
    appliance: "Air Conditioner (AC)",
    href: "/ac-repair-hyderabad",
    problems: [
      "Weak or warm airflow during Hyderabad summer afternoons",
      "Water dripping from the indoor split AC unit",
      "Ice formation on evaporator coils or copper pipes",
      "Outdoor unit failing to start or tripping MCB",
    ],
  },
  {
    appliance: "Microwave Oven",
    href: "/microwave-oven-repair-hyderabad",
    problems: [
      "Power turns on and plate spins without heating food",
      "Sparking or crackling inside the cooking cavity",
      "Door latch not closing cleanly or preventing start",
      "Unresponsive keypad buttons or rotary dial",
    ],
  },
];

export const HOMEPAGE_FAQS: FAQItem[] = [
  {
    question: "Which home appliances do you repair in Hyderabad?",
    answer:
      "AS Appliance Repair focuses on four core household appliances: washing machines (front-load, top-load, semi-automatic), geysers and water heaters (electric storage, instant, and gas models), air conditioners (split and window units), and microwave ovens (solo, grill, and convection).",
  },
  {
    question: "Which Hyderabad areas do you serve around Charminar?",
    answer:
      "We cover localities within approximately 20 km around Charminar, including Old City, Falaknuma, Uppuguda, Aliabad, Bahadurpura, Chandrayangutta, Balapur, Tukkuguda, Santosh Nagar, Hasan Nagar, Attapur, Mehdipatnam, Begum Bazaar, Koti, Kachiguda, Malakpet, and Amberpet.",
  },
  {
    question: "How do I book an appliance repair visit?",
    answer:
      "You can submit the online service booking form on this website, click Call Now (+91 88867 86774) to speak directly, or tap the WhatsApp button to send a pre-filled enquiry. Your request is confirmed once our coordinator verifies availability for your locality.",
  },
  {
    question: "Are you an authorized service center for a specific appliance brand?",
    answer:
      "No. AS Appliance Repair operates as an independent home appliance repair service provider in Hyderabad and does not claim manufacturer authorization unless explicitly verified.",
  },
  {
    question: "Do I get an explanation before repair work begins?",
    answer:
      "Yes. After inspecting the appliance, the technician explains what component or issue is causing the fault and discusses repair options with you before carrying out any component replacement or repair.",
  },
  {
    question: "What details are helpful to share when enquiring on WhatsApp or phone?",
    answer:
      "Sharing the appliance type (e.g., front-load washer, 25L storage geyser, or 1.5-ton split AC), the visible problem or error code displayed, and your Hyderabad locality helps our team prepare for the inspection efficiently.",
  },
];

/**
 * Only add genuine, verified customer reviews collected directly from customers
 * or verified Google Business Profile listings. Do not fabricate reviews or ratings.
 */
export const VERIFIED_TESTIMONIALS: TestimonialItem[] = [];
