import Link from "next/link";
import { AlertTriangle, ArrowRight } from "lucide-react";
import { SectionHeading } from "@/components/common/SectionHeading";
import { MotionWrapper } from "@/components/common/MotionWrapper";
import { HOMEPAGE_COMMON_PROBLEMS } from "@/lib/constants";

export function CommonApplianceProblems() {
  return (
    <section className="bg-white py-14 sm:py-18 border-b border-slate-200">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Troubleshooting Overview"
          title="Common Appliance Problems We Help Resolve"
          description="Notice one of these symptoms at home? Select your appliance below to read detailed fault causes and request a doorstep inspection."
        />

        <MotionWrapper className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2">
          {HOMEPAGE_COMMON_PROBLEMS.map((item) => (
            <div
              key={item.appliance}
              className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-[#F8FAFC] p-6"
            >
              <div>
                <div className="flex items-center justify-between gap-2">
                  <h3 className="text-xl font-bold text-[#0F2A4A]">
                    {item.appliance} Issues
                  </h3>
                  <AlertTriangle
                    className="h-5 w-5 shrink-0 text-[#C2410C]"
                    aria-hidden="true"
                  />
                </div>
                <ul className="mt-4 space-y-2.5 text-sm text-slate-700">
                  {item.problems.map((problem) => (
                    <li key={problem} className="flex items-start gap-2.5">
                      <span
                        className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#1D4ED8]"
                        aria-hidden="true"
                      />
                      <span>{problem}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 pt-4 border-t border-slate-200">
                <Link
                  href={item.href}
                  className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#1E40AF] hover:text-[#0F2A4A] hover:underline underline-offset-4"
                >
                  <span>Read {item.appliance} Repair Details</span>
                  <ArrowRight className="h-4 w-4 shrink-0" aria-hidden="true" />
                </Link>
              </div>
            </div>
          ))}
        </MotionWrapper>
      </div>
    </section>
  );
}
