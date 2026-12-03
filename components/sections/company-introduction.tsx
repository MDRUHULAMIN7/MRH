import Image from "next/image";
import { Container } from "@/components/ui/container";
import { LinkButton } from "@/components/ui/button";
import { Reveal } from "@/components/motion/reveal";

const principles = [
  {
    label: "Our Vision",
    text: "To become one of Bangladesh’s most trusted diversified contracting firms, recognized for professionalism across construction, supply, and auction-related work.",
  },
  {
    label: "Our Mission",
    text: "To deliver quality products and dependable services, meet our clients’ requirements, create employment opportunities, and contribute to Bangladesh’s economic development.",
  },
  {
    label: "Our Philosophy",
    quote: "“One Man, One Goal — Together We Grow.”",
    text: "We believe that mutual trust and cooperation create lasting business relationships and shared opportunities for growth.",
  },
] as const;

export function CompanyIntroduction() {
  return (
    <section className="overflow-hidden bg-surface pb-10 pt-16 md:pb-12 md:pt-20 lg:pb-14 lg:pt-24">
      <Container>
        <div className="grid items-stretch gap-10 lg:grid-cols-12 lg:gap-16">
          <Reveal className="flex h-full flex-col lg:col-span-5">
            <p
              className="section-label flex items-center gap-3 text-amber-deep"
              style={{ fontSize: "clamp(1.05rem, 1.35vw, 1.15rem)" }}
            >
              <span aria-hidden="true" className="h-px w-8 bg-current" />
              About the Company
            </p>
            <h2 className="display-heading mt-6 text-[clamp(2.25rem,4.2vw,4rem)] leading-[0.96]">
              A Dependable Partner for Construction, Supply &amp; Auctions
            </h2>
            <p className="mt-7 max-w-xl text-base leading-7 text-graphite/72 md:text-lg md:leading-8">
              M/S Md. Rakib Hasan began operations in Jashore in 2015 and was
              established in 2016. Today, we operate from our office in
              Mohakhali DOHS, Dhaka, serving government and private
              organizations across Bangladesh.
            </p>
            <p className="mt-4 max-w-xl text-sm leading-6 text-graphite/64 md:text-base md:leading-7">
              Our work includes supplying uniforms for village police personnel
              and furniture for educational institutions, carrying out road works
              for district councils, and removing old structures and scrap
              materials from industrial and power-sector facilities.
            </p>
            <div className="mt-8 lg:mt-auto lg:pt-8">
              <LinkButton href="/about" variant="outline">
                Learn More About Us
              </LinkButton>
            </div>
          </Reveal>

          <Reveal className="lg:col-span-7" delay={0.12}>
            <div className="clip-angle relative aspect-4/3 overflow-hidden bg-brand-deep sm:aspect-16/10 lg:h-full lg:aspect-auto">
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

        <div className="mt-12 grid gap-px border border-carbon/14 bg-brand-dark/14 md:grid-cols-3 lg:mt-16">
          {principles.map((item) => (
            <article className="bg-canvas p-6 md:p-7" key={item.label}>
              <p className="section-label text-amber-deep">{item.label}</p>
              {"quote" in item && item.quote ? (
                <p className="mt-4 font-heading text-lg font-bold tracking-[-0.03em] text-carbon">
                  {item.quote}
                </p>
              ) : null}
              <p className="mt-3 text-sm leading-6 text-graphite/72">
                {item.text}
              </p>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}
