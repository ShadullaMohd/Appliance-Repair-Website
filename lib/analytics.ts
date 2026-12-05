"use client";

export type ConversionEventName =
  | "phone_click"
  | "whatsapp_click"
  | "booking_form_submit"
  | "contact_page_visit"
  | "service_page_visit";

type ConversionEventParams = {
  event_category?: string;
  event_label?: string;
  appliance?: string;
  location?: string;
  source?: string;
  page_path?: string;
};

declare global {
  interface Window {
    gtag?: (
      command: "event" | "config" | "js",
      targetOrEvent: string | Date,
      params?: Record<string, unknown>
    ) => void;
    dataLayer?: Array<Record<string, unknown>>;
  }
}

export function trackConversionEvent(
  eventName: ConversionEventName,
  params: ConversionEventParams = {}
): void {
  if (typeof window === "undefined") return;

  const payload = {
    event: eventName,
    ...params,
  };

  if (typeof window.gtag === "function") {
    window.gtag("event", eventName, params);
  }

  if (Array.isArray(window.dataLayer)) {
    window.dataLayer.push(payload);
  }
}
