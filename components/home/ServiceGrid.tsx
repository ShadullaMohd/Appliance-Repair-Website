import { SectionHeading } from "@/components/common/SectionHeading";
import { ServiceCard } from "@/components/services/ServiceCard";
import { MotionWrapper } from "@/components/common/MotionWrapper";
import { REPAIR_SERVICES } from "@/lib/services";

export function ServiceGrid() {
  return (
    <section
      id="services"
      className="bg-[#F8FAFC] py-14 sm:py-18 border-b border-slate-200"
    >
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="Our Core Services"
          title="Four Essential Home Appliances We Repair in Hyderabad"
          description="Select an appliance category below to review common faults, supported machine types, and request a doorstep inspection."
          align="center"
        />

        <MotionWrapper className="mt-10 grid grid-cols-1 gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {REPAIR_SERVICES.map((service) => (
            <ServiceCard key={service.slug} service={service} />
          ))}
        </MotionWrapper>
      </div>
    </section>
  );
}
