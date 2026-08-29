import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { ProcessLine } from "@/components/motion/process-line";

export function HowWeWork() {
  return (
    <section className="relative overflow-hidden bg-carbon py-16 text-paper md:py-20 lg:py-24">
      <div
        aria-hidden="true"
        className="blueprint-grid-dark absolute inset-0"
      />
      <Container className="relative">
        <SectionHeading
          align="split"
          description="A clear five-step process keeps responsibilities, approvals and delivery expectations visible from the first discussion to final handover."
          eyebrow="Our Process"
          theme="dark"
          title="How We Work"
        />
        <div className="mt-16 border-t border-white/12 pt-12 lg:mt-20">
          <ProcessLine />
        </div>
      </Container>
    </section>
  );
}
