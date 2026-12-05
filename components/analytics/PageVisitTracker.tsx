"use client";

import { useEffect } from "react";
import { trackConversionEvent, type ConversionEventName } from "@/lib/analytics";

interface PageVisitTrackerProps {
  eventName: Extract<
    ConversionEventName,
    "service_page_visit" | "contact_page_visit"
  >;
  appliance?: string;
  pagePath: string;
}

export function PageVisitTracker({
  eventName,
  appliance,
  pagePath,
}: PageVisitTrackerProps) {
  useEffect(() => {
    trackConversionEvent(eventName, {
      event_category: "engagement",
      appliance,
      page_path: pagePath,
    });
  }, [eventName, appliance, pagePath]);

  return null;
}
