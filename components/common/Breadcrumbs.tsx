import Link from "next/link";
import { ChevronRight } from "lucide-react";
import type { BreadcrumbItem } from "@/lib/schema";

interface BreadcrumbsProps {
  items: BreadcrumbItem[];
  variant?: "light" | "dark";
}

export function Breadcrumbs({ items, variant = "light" }: BreadcrumbsProps) {
  const textColor =
    variant === "dark" ? "text-slate-300" : "text-slate-600";
  const activeColor =
    variant === "dark" ? "text-white font-semibold" : "text-slate-900 font-semibold";
  const hoverColor =
    variant === "dark" ? "hover:text-white" : "hover:text-[#0F2A4A]";

  return (
    <nav aria-label="Breadcrumb" className="mb-4">
      <ol className={`flex flex-wrap items-center gap-1.5 text-sm ${textColor}`}>
        {items.map((item, index) => {
          const isLast = index === items.length - 1;
          return (
            <li key={item.path} className="inline-flex items-center gap-1.5">
              {index > 0 ? (
                <ChevronRight
                  className="h-3.5 w-3.5 shrink-0 opacity-70"
                  aria-hidden="true"
                />
              ) : null}
              {isLast ? (
                <span aria-current="page" className={activeColor}>
                  {item.name}
                </span>
              ) : (
                <Link
                  href={item.path}
                  className={`transition-colors underline-offset-4 hover:underline ${hoverColor}`}
                >
                  {item.name}
                </Link>
              )}
            </li>
          );
        })}
      </ol>
    </nav>
  );
}
