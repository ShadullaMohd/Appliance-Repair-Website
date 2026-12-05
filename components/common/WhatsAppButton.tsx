"use client";

import { MessageCircle } from "lucide-react";
import {
  BUSINESS_CONFIG,
  DEFAULT_WHATSAPP_MESSAGE,
  getWhatsAppHref,
} from "@/lib/constants";
import { trackConversionEvent } from "@/lib/analytics";
import {
  getButtonClasses,
  type ButtonSize,
  type ButtonVariant,
} from "@/components/common/Button";

interface WhatsAppButtonProps {
  label?: string;
  message?: string;
  variant?: ButtonVariant;
  size?: ButtonSize;
  source?: string;
  appliance?: string;
  className?: string;
}

export function WhatsAppButton({
  label = "WhatsApp Enquiry",
  message = DEFAULT_WHATSAPP_MESSAGE,
  variant = "whatsapp",
  size = "md",
  source = "cta",
  appliance,
  className = "",
}: WhatsAppButtonProps) {
  const whatsappHref = getWhatsAppHref(message);

  return (
    <a
      href={whatsappHref}
      target="_blank"
      rel="noopener noreferrer"
      onClick={() =>
        trackConversionEvent("whatsapp_click", {
          event_category: "lead",
          event_label: source,
          appliance,
          source,
        })
      }
      aria-label={`Enquire on WhatsApp with ${BUSINESS_CONFIG.name}`}
      className={getButtonClasses(variant, size, className)}
    >
      <MessageCircle className="h-4 w-4 shrink-0" aria-hidden="true" />
      <span>{label}</span>
    </a>
  );
}
