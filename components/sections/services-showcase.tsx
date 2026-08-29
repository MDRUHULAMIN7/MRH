import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { services } from "@/data/services";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { Reveal } from "@/components/motion/reveal";

export function ServicesShowcase() {
  return (
    <section className="bg-paper pb-16 pt-8 md:pb-20 md:pt-8 lg:pb-24 lg:pt-8">
      <Container>
        <SectionHeading
          align="split"
          description="From civil works and infrastructure to procurement, auctions and project support, our services are coordinated around your practical requirements."
          eyebrow="What We Do"
          title="Our Services"
        />

        <div className="mt-14 border-t border-carbon/20 md:mt-20">
          {services.map((service) => (
            <Reveal key={service.id}>
              <Link
                className="group grid gap-5 border-b border-carbon/20 py-7 transition-colors hover:bg-canvas/70 focus-visible:bg-canvas/70 md:grid-cols-[4rem_1fr_1.1fr_3rem] md:items-center md:gap-7 md:px-4 md:py-5"
                href={`/services#${service.id}`}
              >
                <span className="label-mono text-amber-deep">
                  {service.number}
                </span>
                <div className="flex items-center gap-4">
                  <service.Icon
                    aria-hidden="true"
                    className="size-6 shrink-0 stroke-[1.5] text-carbon/55 transition-colors group-hover:text-amber-deep"
                  />
                  <h3 className="font-heading text-[clamp(1.55rem,3vw,2.7rem)] font-bold leading-none tracking-[-0.05em]">
                    {service.title}
                  </h3>
                </div>
                <div className="grid items-center gap-5 sm:grid-cols-[7.5rem_1fr]">
                  <div className="relative hidden aspect-[4/3] overflow-hidden sm:block">
                    <Image
                      alt=""
                      className="object-cover grayscale transition duration-500 group-hover:scale-105 group-hover:grayscale-0"
                      fill
                      sizes="120px"
                      src={service.image}
                    />
                  </div>
                  <p className="max-w-md text-sm leading-6 text-graphite/68">
                    {service.outcome}
                  </p>
                </div>
                <ArrowUpRight
                  aria-hidden="true"
                  className="size-5 text-carbon/45 transition-transform duration-200 group-hover:translate-x-1 group-hover:-translate-y-1 group-hover:text-amber-deep"
                />
              </Link>
            </Reveal>
          ))}
        </div>
      </Container>
    </section>
  );
}
