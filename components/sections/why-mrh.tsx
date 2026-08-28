import {
  Check,
  Compass,
  MessageSquareText,
  ShieldCheck,
  TimerReset,
} from "lucide-react";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { ProcessLine } from "@/components/motion/process-line";

const strengths = [
  {
    Icon: Compass,
    title: "Disciplined planning",
    text: "Clear work fronts, resource needs and responsibilities before mobilization.",
  },
  {
    Icon: Check,
    title: "Dependable sourcing",
    text: "Specification-conscious procurement and coordinated delivery to the point of use.",
  },
  {
    Icon: MessageSquareText,
    title: "Transparent coordination",
    text: "Practical reporting and direct communication across owners, vendors and field teams.",
  },
  {
    Icon: ShieldCheck,
    title: "Safety & quality focus",
    text: "Controlled execution built around inspection, responsible work practices and close-out.",
  },
  {
    Icon: TimerReset,
    title: "On-time execution",
    text: "Decisions and resources aligned to maintain momentum against agreed priorities.",
  },
] as const;

export function WhyMrh() {
  return (
    <section className="relative overflow-hidden bg-carbon py-20 text-paper md:py-28 lg:py-36">
      <div
        aria-hidden="true"
        className="blueprint-grid-dark absolute inset-0"
      />
      <Container className="relative">
        <SectionHeading
          align="split"
          description="Capability matters. Control matters more. Our operating approach keeps the brief, supply chain and field execution connected."
          eyebrow="Why clients choose MRH"
          theme="dark"
          title="Momentum comes from disciplined execution."
        />

        <div className="mt-16 grid gap-px border border-white/12 bg-white/12 md:grid-cols-2 lg:mt-20 lg:grid-cols-5">
          {strengths.map(({ Icon, title, text }) => (
            <article
              className="bg-carbon p-6 transition-colors hover:bg-graphite md:p-7"
              key={title}
            >
              <Icon
                aria-hidden="true"
                className="size-7 stroke-[1.35] text-amber"
              />
              <h3 className="mt-8 font-heading text-xl font-bold tracking-[-0.035em]">
                {title}
              </h3>
              <p className="mt-4 text-sm leading-6 text-steel">{text}</p>
            </article>
          ))}
        </div>

        <div className="mt-16 border-t border-white/12 pt-12 lg:mt-24">
          <div className="mb-12 flex flex-col gap-3 md:flex-row md:items-end md:justify-between">
            <h3 className="font-heading text-2xl font-bold tracking-[-0.04em] md:text-3xl">
              One accountable delivery line.
            </h3>
            <p className="label-mono text-steel">MRH Method / 01—05</p>
          </div>
          <ProcessLine />
        </div>
      </Container>
    </section>
  );
}
