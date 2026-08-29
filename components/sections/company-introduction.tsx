import Image from "next/image";
import { ArrowUpRight } from "lucide-react";
import { Container } from "@/components/ui/container";
import { LinkButton } from "@/components/ui/button";
import { Reveal } from "@/components/motion/reveal";

export function CompanyIntroduction() {
  return (
    <section className="overflow-hidden bg-paper pb-8 pt-16 md:pb-8 md:pt-20 lg:pb-8 lg:pt-24">
      <Container>
        <div className="grid items-center gap-10 lg:grid-cols-12 lg:gap-16">
          <Reveal className="lg:col-span-5">
            <p className="label-mono flex items-center gap-3 text-amber-deep">
              <span aria-hidden="true" className="h-px w-8 bg-current" />
              About MRH
            </p>
            <h2 className="display-heading mt-6 text-[clamp(2.6rem,5.8vw,5.6rem)] leading-[0.94]">
              A dependable partner for every stage of delivery.
            </h2>
            <p className="mt-7 max-w-xl text-base leading-7 text-graphite/72 md:text-lg md:leading-8">
              M/s Md. Rakib Hasan is a Bangladesh-based contractor, supplier and
              auctioneer supporting government, institutional and commercial
              requirements through responsible planning, dependable sourcing and
              coordinated execution.
            </p>
            <LinkButton className="mt-8" href="/about" variant="outline">
              Learn About MRH
              <ArrowUpRight aria-hidden="true" className="size-4" />
            </LinkButton>
          </Reveal>

          <Reveal className="lg:col-span-7" delay={0.12}>
            <div className="clip-angle relative aspect-[4/3] overflow-hidden bg-graphite sm:aspect-[16/10]">
              <Image
                alt="Civil infrastructure serving a local river community"
                className="object-cover saturate-[.82]"
                fill
                sizes="(max-width: 1024px) 100vw, 58vw"
                src="/media/infrastructure-demo.avif"
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-gradient-to-t from-carbon/70 via-transparent to-transparent"
              />
              <p className="label-mono absolute bottom-5 left-5 border-l-2 border-amber pl-3 text-paper sm:bottom-7 sm:left-7">
                Bangladesh-based delivery
              </p>
            </div>
          </Reveal>
        </div>
      </Container>
    </section>
  );
}
