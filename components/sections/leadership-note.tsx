import { Quote } from "lucide-react";
import { BlueprintMark } from "@/components/ui/blueprint-mark";
import { Container } from "@/components/ui/container";
import { LinkButton } from "@/components/ui/button";

export function LeadershipNote() {
  return (
    <section className="overflow-hidden bg-surface py-16 md:py-20 lg:py-24">
      <Container>
        <div className="grid gap-10 lg:grid-cols-[0.72fr_1.28fr] lg:items-center lg:gap-20">
          <div className="clip-angle-reverse blueprint-grid relative aspect-[4/5] overflow-hidden bg-brand-deep text-amber">
            <BlueprintMark className="absolute -right-12 -top-12 w-[90%] opacity-30" />
            <div className="absolute inset-0 grid place-items-center">
              <div className="grid size-40 place-items-center border border-amber/60 font-heading text-6xl font-black tracking-[-0.08em] text-paper md:size-52 md:text-8xl">
                RH
              </div>
            </div>
            <div className="absolute inset-x-6 bottom-6 border-t border-white/20 pt-4">
              <p className="label-mono text-steel">Founder / Leadership</p>
              <p className="mt-2 text-xs text-paper/70">M/s Md. Rakib Hasan</p>
            </div>
          </div>

          <div>
            <p className="label-mono mb-6 flex items-center gap-3 text-amber-deep">
              <span className="h-px w-8 bg-current" /> Founder&apos;s Message
            </p>
            <Quote aria-hidden="true" className="size-10 stroke-1 text-amber" />
            <blockquote className="display-heading mt-6 max-w-4xl text-[clamp(2rem,4.4vw,4.6rem)] leading-[1.02]">
              We believe long-term business relationships are built through
              responsibility, clear communication and keeping our commitments
              from the first discussion to final delivery.
            </blockquote>
            <div className="mt-9 border-l-2 border-amber pl-5">
              <p className="font-heading text-lg font-bold">Rakib Hasan</p>
              <p className="mt-1 text-sm text-graphite/62">
                Founder, M/s Md. Rakib Hasan
              </p>
            </div>
            <LinkButton className="mt-9" href="/about" variant="outline">
              About MRH
            </LinkButton>
          </div>
        </div>
      </Container>
    </section>
  );
}
