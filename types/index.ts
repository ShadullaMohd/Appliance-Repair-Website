export type ApplianceTypeKey =
  | "washing-machine"
  | "geyser"
  | "ac"
  | "microwave";

export type ServiceSlug =
  | "washing-machine-repair-hyderabad"
  | "geyser-repair-hyderabad"
  | "ac-repair-hyderabad"
  | "microwave-oven-repair-hyderabad";

export interface BusinessConfig {
  name: string;
  phone: string;
  whatsappNumber: string;
  email: string;
  address: string;
  googleMapsUrl: string;
  workingHours: string;
  serviceAreasLabel: string;
  siteUrl: string;
  googleSiteVerification?: string;
  gaMeasurementId?: string;
  gtmId?: string;
  geoLat?: string;
  geoLng?: string;
  sameAsUrls?: string[];
}

export interface ServiceProblemItem {
  title: string;
  symptom: string;
  description: string;
  recommendedAction: string;
}

export interface SupportedApplianceType {
  name: string;
  description: string;
  highlights: string[];
}

export interface FAQItem {
  question: string;
  answer: string;
}

export interface RepairProcessStep {
  stepNumber: number;
  title: string;
  description: string;
}

export interface RepairServiceData {
  key: ApplianceTypeKey;
  slug: ServiceSlug;
  navLabel: string;
  shortTitle: string;
  cardDescription: string;
  h1: string;
  heroSubtitle: string;
  seoTitle: string;
  seoDescription: string;
  targetKeywords: string[];
  image: string;
  imageAlt: string;
  overviewHeading: string;
  overviewParagraphs: string[];
  localContextHeading: string;
  localContextBody: string;
  supportedTypesHeading: string;
  supportedTypes: SupportedApplianceType[];
  problemsHeading: string;
  commonProblems: ServiceProblemItem[];
  brandDisclaimer?: string;
  safetyNote?: string;
  faqs: FAQItem[];
  relatedBlogSlugs: string[];
}

export type HyderabadZone =
  | "Charminar & Old City"
  | "South Hyderabad"
  | "Central & East Hyderabad"
  | "Southwest & Attapur";

export interface ServiceLocality {
  name: string;
  slug: string;
  zone: HyderabadZone;
  nearbyLandmarks: string;
  confirmed: boolean;
}

export interface AreaHubPageData {
  slug: string;
  zone: HyderabadZone;
  shortName: string;
  h1: string;
  seoTitle: string;
  seoDescription: string;
  heroSubtitle: string;
  defaultBookingArea: string;
  distanceNote: string;
  localSummaryHeading: string;
  localSummaryParagraphs: string[];
  localConditionsHeading: string;
  localConditionsBullets: string[];
  keyRoutesAndLandmarks: string[];
  faqs: FAQItem[];
}

export interface TestimonialItem {
  id: string;
  customerName: string;
  locality: string;
  appliance: string;
  quote: string;
  verifiedSource: string;
  date: string;
}

export interface BlogArticleSection {
  heading: string;
  paragraphs: string[];
  bullets?: string[];
  subSections?: {
    heading: string;
    body: string;
  }[];
}

export interface BlogPost {
  slug: string;
  title: string;
  seoTitle: string;
  seoDescription: string;
  category:
    | "Washing Machine"
    | "Geyser"
    | "Air Conditioner"
    | "Microwave Oven"
    | "Maintenance Guide";
  publishedAt: string;
  updatedAt: string;
  readingTime: string;
  authorName: string;
  authorRole: string;
  featuredImage: string;
  featuredImageAlt: string;
  excerpt: string;
  intro: string;
  sections: BlogArticleSection[];
  faqs: FAQItem[];
  relatedServiceSlugs: ServiceSlug[];
}

export interface BookingEnquiryResponse {
  success: boolean;
  referenceId?: string;
  status?: "enquiry_received";
  message: string;
  receivedAt?: string;
  errors?: Record<string, string[]>;
}
