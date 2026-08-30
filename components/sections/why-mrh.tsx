import {
  Check,
  Compass,
  MessageSquareText,
  ShieldCheck,
  TimerReset,
  UserRoundCheck,
} from "lucide-react";
import { Container } from "@/components/ui/container";

const strengths = [
  {
    Icon: Compass,
    title: "Responsible planning",
    text: "Work scope, resources and responsibilities are reviewed before mobilization.",
  },
  {
    Icon: Check,
    title: "Dependable sourcing",
    text: "Materials are matched to specifications and coordinated to the point of use.",
  },
  {
    Icon: MessageSquareText,
    title: "Clear communication",
    text: "Owners, vendors and field teams receive practical updates throughout delivery.",
  },
  {
    Icon: ShieldCheck,
    title: "Quality and safety awareness",
    text: "Execution is guided by responsible work practices, inspection and careful close-out.",
  },
  {
    Icon: TimerReset,
    title: "Timely coordination",
    text: "Decisions, materials and field resources are aligned with agreed priorities.",
  },
  {
    Icon: UserRoundCheck,
    title: "One accountable contact",
    text: "Clients have a clear point of contact from the first discussion to handover.",
  },
] as const;

export function WhyMrh() {
  return (
    <section className="relative overflow-hidden bg-carbon py-16 text-paper md:py-20 lg:py-24">
      <div
        aria-hidden="true"
        className="blueprint-grid-dark absolute inset-0"
      />
      <Container className="relative">
        <div>
          <p
            className="section-label mb-5 flex items-center gap-3 text-amber"
            style={{ fontSize: "clamp(1.05rem, 1.35vw, 1.15rem)" }}
          >
            <span aria-hidden="true" className="h-px w-8 bg-current" />
            Client Benefits
          </p>
          <h2 className="display-heading max-w-4xl text-[clamp(2.15rem,5vw,4.8rem)] leading-[0.98] text-paper">
            Why Choose Us
          </h2>
        </div>

        <div className="mt-16 grid gap-px border border-white/12 bg-white/12 md:grid-cols-2 lg:mt-20 lg:grid-cols-3">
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
      </Container>
    </section>
  );
}
