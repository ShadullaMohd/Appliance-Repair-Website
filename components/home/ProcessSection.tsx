import { MotionWrapper } from "@/components/common/MotionWrapper";
import { REPAIR_PROCESS_STEPS } from "@/lib/constants";

interface ProcessSectionProps {
  title?: string;
  description?: string;
}

export function ProcessSection({
  title = "How Our Home Appliance Repair Process Works",
  description = "A clear, step-by-step approach from initial phone or online enquiry through doorstep inspection and functional testing.",
}: ProcessSectionProps) {
  return (
    <section className="bg-[#0B1F3A] py-14 sm:py-18 text-white">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-3xl">
          <p className="mb-2.5 inline-flex items-center rounded-full bg-white/10 px-3.5 py-1 text-xs font-semibold uppercase tracking-wider text-sky-300">
            Simple 4-Step Workflow
          </p>
          <h2 className="text-2xl font-bold tracking-tight text-white sm:text-3xl lg:text-4xl">
            {title}
          </h2>
          <p className="mt-3.5 text-base leading-relaxed text-slate-300 sm:text-lg">
            {description}
          </p>
        </div>

        <MotionWrapper className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {REPAIR_PROCESS_STEPS.map((step) => (
            <div
              key={step.stepNumber}
              className="relative rounded-2xl border border-slate-700/80 bg-[#122D50] p-6"
            >
              <div className="inline-flex h-10 w-10 items-center justify-center rounded-xl bg-[#C2410C] text-base font-extrabold text-white">
                {step.stepNumber}
              </div>
              <h3 className="mt-4 text-lg font-bold text-white">
                {step.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-slate-300">
                {step.description}
              </p>
            </div>
          ))}
        </MotionWrapper>
      </div>
    </section>
  );
}
