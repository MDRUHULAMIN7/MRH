import Image from "next/image";
import { Container } from "@/components/ui/container";
import { LinkButton } from "@/components/ui/button";
import { Reveal } from "@/components/motion/reveal";

export function CompanyIntroduction() {
  return (
    <section className="overflow-hidden bg-paper pb-8 pt-16 md:pb-8 md:pt-20 lg:pb-8 lg:pt-24">
      <Container>
        <div className="grid items-stretch gap-10 lg:grid-cols-12 lg:gap-16">
          <Reveal className="flex h-full flex-col lg:col-span-5">
            <p
              className="section-label flex items-center gap-3 text-amber-deep"
              style={{ fontSize: "clamp(1.05rem, 1.35vw, 1.15rem)" }}
            >
              <span aria-hidden="true" className="h-px w-8 bg-current" />
              About MRH
            </p>
            <h2 className="display-heading mt-6 text-[clamp(2.5rem,4.8vw,4.6rem)] leading-[0.94]">
              A dependable partner for delivery.
            </h2>
            <p className="mt-7 max-w-xl text-base leading-7 text-graphite/72 md:text-lg md:leading-8">
              MRH coordinates contracting, sourcing and delivery for government,
              institutional and commercial requirements.
            </p>
            <p className="mt-4 max-w-xl text-sm leading-6 text-graphite/64 md:text-base md:leading-7">
              We bring contracting, supply and auction support together through
              one accountable delivery approach.
            </p>
            <div className="mt-8 lg:mt-auto lg:pt-8">
              <LinkButton href="/about" variant="outline">
                Learn About MRH
              </LinkButton>
            </div>
          </Reveal>

          <Reveal className="lg:col-span-7" delay={0.12}>
            <div className="clip-angle relative aspect-4/3 overflow-hidden bg-graphite sm:aspect-16/10 lg:h-full lg:aspect-auto">
              <Image
                alt="Civil infrastructure serving a local river community"
                className="object-cover saturate-[.82]"
                fill
                sizes="(max-width: 1024px) 100vw, 58vw"
                src="/media/infrastructure-demo.avif"
              />
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
