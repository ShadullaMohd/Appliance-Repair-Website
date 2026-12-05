"use client";

import { Phone } from "lucide-react";
import {
  BUSINESS_CONFIG,
  getPhoneHref,
  isPlaceholderValue,
} from "@/lib/constants";
import { trackConversionEvent } from "@/lib/analytics";
import {
  getButtonClasses,
  type ButtonSize,
  type ButtonVariant,
} from "@/components/common/Button";

interface CallButtonProps {
  label?: string;
  showNumber?: boolean;
  variant?: ButtonVariant;
  size?: ButtonSize;
  source?: string;
  appliance?: string;
  className?: string;
}

export function CallButton({
  label = "Call Now",
  showNumber = false,
  variant = "navy",
  size = "md",
  source = "cta",
  appliance,
  className = "",
}: CallButtonProps) {
  const phoneHref = getPhoneHref();
  const displayNumber = BUSINESS_CONFIG.phone;
  const isPlaceholder = isPlaceholderValue(displayNumber);

  const buttonText =
    showNumber && !isPlaceholder
      ? `${label}: ${displayNumber}`
      : showNumber
        ? `${label} (${displayNumber})`
        : label;

  return (
    <a
      href={phoneHref}
      onClick={() =>
        trackConversionEvent("phone_click", {
          event_category: "lead",
          event_label: source,
          appliance,
          source,
        })
      }
      aria-label={`Call ${BUSINESS_CONFIG.name} at ${displayNumber}`}
      className={getButtonClasses(variant, size, className)}
    >
      <Phone className="h-4 w-4 shrink-0" aria-hidden="true" />
      <span>{buttonText}</span>
    </a>
  );
}
