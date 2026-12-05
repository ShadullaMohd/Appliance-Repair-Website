import Link from "next/link";
import Image from "next/image";
import { ArrowRight, Check } from "lucide-react";
import type { RepairServiceData } from "@/types";

interface ServiceCardProps {
  service: RepairServiceData;
}

export function ServiceCard({ service }: ServiceCardProps) {
  return (
    <article className="group flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm transition-all duration-200 hover:-translate-y-0.5 hover:border-blue-200 hover:shadow-md">
      <Link
        href={`/${service.slug}`}
        className="block overflow-hidden bg-slate-100"
        aria-label={`Explore ${service.shortTitle} services in Hyderabad`}
      >
        <Image
          src={service.image}
          alt={service.imageAlt}
          width={800}
          height={600}
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 25vw"
          className="aspect-[4/3] w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
        />
      </Link>

      <div className="flex flex-1 flex-col p-5 sm:p-6">
        <h3 className="text-lg font-bold text-[#0F2A4A] sm:text-xl">
          <Link
            href={`/${service.slug}`}
            className="hover:text-[#1D4ED8] transition-colors"
          >
            {service.shortTitle}
          </Link>
        </h3>

        <p className="mt-2.5 text-sm leading-relaxed text-slate-600">
          {service.cardDescription}
        </p>

        <ul className="mt-4 space-y-1.5 border-t border-slate-100 pt-4 text-xs sm:text-sm text-slate-700">
          {service.commonProblems.slice(0, 3).map((problem) => (
            <li key={problem.title} className="flex items-start gap-2">
              <Check
                className="mt-0.5 h-4 w-4 shrink-0 text-[#1D4ED8]"
                aria-hidden="true"
              />
              <span>{problem.title}</span>
            </li>
          ))}
        </ul>

        <div className="mt-auto pt-5">
          <Link
            href={`/${service.slug}`}
            className="inline-flex w-full items-center justify-between rounded-xl border border-slate-200 bg-[#F8FAFC] px-4 py-2.5 text-sm font-semibold text-[#0F2A4A] transition-colors group-hover:border-[#1D4ED8] group-hover:bg-[#EFF6FF] group-hover:text-[#1E40AF]"
          >
            <span>Explore {service.navLabel}</span>
            <ArrowRight
              className="h-4 w-4 shrink-0 transition-transform duration-150 group-hover:translate-x-0.5"
              aria-hidden="true"
            />
          </Link>
        </div>
      </div>
    </article>
  );
}
