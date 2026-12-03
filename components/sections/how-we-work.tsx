import { Container } from "@/components/ui/container";
import { ProcessLine } from "@/components/motion/process-line";

export function HowWeWork() {
  return (
    <section className="relative overflow-hidden bg-surface py-16 text-carbon md:py-20 lg:py-24">
      <div
        aria-hidden="true"
        className="blueprint-grid absolute inset-0 opacity-50"
      />
      <Container className="relative">
        <div>
          <p
            className="section-label mb-5 flex items-center gap-3 text-amber-deep"
            style={{ fontSize: "clamp(1.05rem, 1.35vw, 1.15rem)" }}
          >
            <span aria-hidden="true" className="h-px w-8 bg-current" />
            Our Process
          </p>
          <h2 className="display-heading max-w-4xl text-[clamp(2.15rem,5vw,4.8rem)] leading-[0.98] text-carbon">
            How We Work
          </h2>
        </div>
        <div className="mt-12 lg:mt-16">
          <ProcessLine />
        </div>
      </Container>
    </section>
  );
}
