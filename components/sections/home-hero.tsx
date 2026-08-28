import { ArrowDown, CheckCircle2 } from "lucide-react";
import { HeroVisual } from "@/components/three/hero-visual";
import { Container } from "@/components/ui/container";
import { LinkButton } from "@/components/ui/button";

const trustItems = [
  "Institutional focus",
  "End-to-end coordination",
  "Responsive delivery",
  "Quality commitment",
] as const;

export function HomeHero() {
  return (
    <section className="noise-overlay relative flex min-h-[min(58rem,100svh)] items-end overflow-hidden bg-carbon pb-10 pt-32 text-paper md:pb-12 lg:pt-40">
      <div
        aria-hidden="true"
        className="blueprint-grid-dark absolute inset-0"
      />
      <div
        aria-hidden="true"
        className="absolute inset-y-0 right-0 w-full bg-[radial-gradient(circle_at_75%_45%,rgb(231_165_43/.11),transparent_42%)] lg:w-[66%]"
      />
      <div className="absolute inset-y-0 right-0 w-full opacity-45 lg:w-[60%] lg:opacity-100">
        <HeroVisual />
      </div>

      <Container className="relative z-10">
        <div className="max-w-5xl lg:max-w-[58%]">
          <p className="label-mono mb-6 flex items-center gap-3 text-amber">
            <span className="h-px w-8 bg-current" /> Contractor • Supplier •
            Auctioneer
          </p>
          <h1 className="display-heading text-[clamp(3.45rem,9vw,8.4rem)] leading-[0.82] text-paper">
            We Build What <span className="text-amber">Progress</span> Depends
            On.
          </h1>
          <p className="mt-7 max-w-2xl text-pretty text-base leading-7 text-paper/72 sm:text-lg md:mt-9 md:text-xl md:leading-8">
            Reliable construction, infrastructure, procurement and auction
            solutions—delivered with discipline from planning to handover.
          </p>
          <div className="mt-8 flex flex-col gap-3 sm:flex-row md:mt-10">
            <LinkButton href="/contact">Request a Quote</LinkButton>
            <LinkButton href="/services" variant="outline">
              Explore Services
            </LinkButton>
          </div>
        </div>

        <div className="mt-14 grid border-y border-white/14 sm:grid-cols-2 lg:mt-20 lg:grid-cols-4">
          {trustItems.map((item) => (
            <div
              className="flex items-center gap-3 border-white/14 py-4 sm:odd:border-r lg:border-r lg:last:border-r-0 lg:px-5 lg:first:pl-0"
              key={item}
            >
              <CheckCircle2
                aria-hidden="true"
                className="size-4 shrink-0 text-amber"
              />
              <span className="text-xs font-semibold uppercase tracking-[0.08em] text-paper/75">
                {item}
              </span>
            </div>
          ))}
        </div>

        <a
          aria-label="Scroll to capability overview"
          className="absolute bottom-[6.5rem] right-0 hidden items-center gap-3 text-xs font-semibold uppercase tracking-[0.15em] text-steel transition-colors hover:text-amber xl:flex"
          href="#capabilities"
        >
          Explore <ArrowDown aria-hidden="true" className="size-4" />
        </a>
      </Container>
    </section>
  );
}
