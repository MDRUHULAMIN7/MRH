import { Reveal } from "@/components/motion/reveal";
import { ServiceCard } from "@/components/services/service-card";
import { Container } from "@/components/ui/container";
import { LinkButton } from "@/components/ui/button";
import { services } from "@/data/services";

export function ServicesShowcase() {
  return (
    <section className="bg-surface py-16 md:py-20 lg:py-24">
      <Container>
        <div className="grid gap-7 md:grid-cols-[minmax(0,1fr)_auto] md:items-end">
          <div>
            <p
              className="section-label mb-5 flex items-center gap-3 text-amber-deep"
              style={{ fontSize: "clamp(1.05rem, 1.35vw, 1.15rem)" }}
            >
              <span aria-hidden="true" className="h-px w-8 bg-current" />
              What We Do
            </p>
            <h2 className="display-heading max-w-4xl text-[clamp(2.15rem,5vw,4.8rem)] leading-[0.98] text-carbon">
              Construction, Supply &amp; Auction Services
            </h2>
          </div>
          <div className="md:justify-self-end">
            <LinkButton href="/services" variant="outline">
              View All Services
            </LinkButton>
          </div>
        </div>
        <div className="mt-12 grid gap-5 md:grid-cols-2 lg:mt-16 lg:grid-cols-3">
          {services.map((service, index) => (
            <Reveal className="h-full" delay={index * 0.035} key={service.id}>
              <ServiceCard service={service} />
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
