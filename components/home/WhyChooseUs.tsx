import {
  CheckCircle2,
  ClipboardCheck,
  Home,
  MessageSquare,
  ShieldCheck,
  Wrench,
} from "lucide-react";
import { SectionHeading } from "@/components/common/SectionHeading";
import { MotionWrapper } from "@/components/common/MotionWrapper";
import { WHY_CHOOSE_US_POINTS } from "@/lib/constants";

const ICONS = {
  home: Home,
  message: MessageSquare,
  clipboard: ClipboardCheck,
  wrench: Wrench,
  shield: ShieldCheck,
  check: CheckCircle2,
};

export function WhyChooseUs() {
  return (
    <section className="bg-white py-14 sm:py-18 border-b border-slate-200">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Why Contact Our Team"
          title="Practical, Transparent Appliance Repair Without Guesswork"
          description="We keep household appliance servicing straightforward—clear communication, structured doorstep troubleshooting, and honest explanations before repair work proceeds."
        />

        <MotionWrapper className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-3">
          {WHY_CHOOSE_US_POINTS.map((point) => {
            const Icon = ICONS[point.icon];
            return (
              <div
                key={point.title}
                className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition-shadow hover:shadow-md"
              >
                <div className="inline-flex h-11 w-11 items-center justify-center rounded-xl bg-[#EFF6FF] text-[#1E40AF]">
                  <Icon className="h-5 w-5" aria-hidden="true" />
                </div>
                <h3 className="mt-4 text-lg font-bold text-[#0F2A4A]">
                  {point.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">
                  {point.description}
                </p>
              </div>
            );
          })}
        </MotionWrapper>
      </div>
    </section>
  );
}
