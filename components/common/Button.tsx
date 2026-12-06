import Link from "next/link";
import type { ReactNode } from "react";

export type ButtonVariant =
  | "primary"
  | "navy"
  | "outline"
  | "whatsapp"
  | "light";

export type ButtonSize = "sm" | "md" | "lg";

const VARIANT_CLASSES: Record<ButtonVariant, string> = {
  primary:
    "bg-[#C2410C] text-white hover:bg-[#9A3412] shadow-sm border border-transparent",
  navy: "bg-[#0F2A4A] text-white hover:bg-[#163A63] shadow-sm border border-transparent",
  outline:
    "bg-white text-[#0F2A4A] border border-slate-300 hover:bg-slate-50 hover:border-[#0F2A4A]",
  whatsapp:
    "bg-[#15803D] text-white hover:bg-[#166534] shadow-sm border border-transparent",
  light:
    "bg-white text-[#0F2A4A] hover:bg-slate-100 shadow-sm border border-transparent",
};

const SIZE_CLASSES: Record<ButtonSize, string> = {
  sm: "px-4 py-2 text-sm min-h-[40px]",
  md: "px-5 py-3 text-base min-h-[46px]",
  lg: "px-6 py-3.5 text-base sm:text-lg min-h-[52px]",
};

export function getButtonClasses(
  variant: ButtonVariant = "primary",
  size: ButtonSize = "md",
  className: string = ""
): string {
  return [
    "inline-flex items-center justify-center gap-2 rounded-xl font-semibold text-center leading-snug transition-colors duration-150 cursor-pointer select-none focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-blue-600 disabled:opacity-60 disabled:cursor-not-allowed",
    VARIANT_CLASSES[variant],
    SIZE_CLASSES[size],
    className,
  ]
    .filter(Boolean)
    .join(" ");
}

interface ActionLinkButtonProps {
  href: string;
  children: ReactNode;
  variant?: ButtonVariant;
  size?: ButtonSize;
  className?: string;
  onClick?: () => void;
  ariaLabel?: string;
}

export function ActionLinkButton({
  href,
  children,
  variant = "primary",
  size = "md",
  className = "",
  onClick,
  ariaLabel,
}: ActionLinkButtonProps) {
  return (
    <Link
      href={href}
      onClick={onClick}
      aria-label={ariaLabel}
      className={getButtonClasses(variant, size, className)}
    >
      {children}
    </Link>
  );
}
