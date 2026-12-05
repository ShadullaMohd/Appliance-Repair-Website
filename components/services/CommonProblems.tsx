import { AlertCircle, CheckCircle2 } from "lucide-react";
import { SectionHeading } from "@/components/common/SectionHeading";
import { MotionWrapper } from "@/components/common/MotionWrapper";
import type { ServiceProblemItem } from "@/types";

interface CommonProblemsProps {
  heading: string;
  problems: ServiceProblemItem[];
  safetyNote?: string;
}

export function CommonProblems({
  heading,
  problems,
  safetyNote,
}: CommonProblemsProps) {
  return (
    <section className="bg-white py-14 sm:py-18 border-b border-slate-200">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Diagnostics & Fault Coverage"
          title={heading}
          description="Review typical appliance symptoms, likely technical causes, and safe first steps before our technician inspects the unit."
        />

        {safetyNote ? (
          <div className="mt-6 flex items-start gap-3 rounded-2xl border border-amber-200 bg-amber-50 p-4 text-sm font-medium text-amber-950">
            <AlertCircle
              className="mt-0.5 h-5 w-5 shrink-0 text-amber-700"
              aria-hidden="true"
            />
            <p>{safetyNote}</p>
          </div>
        ) : null}

        <MotionWrapper className="mt-10 grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
          {problems.map((problem) => (
            <article
              key={problem.title}
              className="flex flex-col justify-between rounded-2xl border border-slate-200 bg-[#F8FAFC] p-6"
            >
              <div>
                <h3 className="text-lg font-bold text-[#0F2A4A]">
                  {problem.title}
                </h3>
                <p className="mt-1.5 text-xs font-semibold uppercase tracking-wide text-[#C2410C]">
                  Symptom: {problem.symptom}
                </p>
                <p className="mt-3 text-sm leading-relaxed text-slate-700">
                  {problem.description}
                </p>
              </div>
              <div className="mt-4 flex items-start gap-2 border-t border-slate-200 pt-3.5 text-xs leading-relaxed text-slate-600">
                <CheckCircle2
                  className="mt-0.5 h-4 w-4 shrink-0 text-[#1D4ED8]"
                  aria-hidden="true"
                />
                <span>{problem.recommendedAction}</span>
              </div>
            </article>
          ))}
        </MotionWrapper>
      </div>
    </section>
  );
}
