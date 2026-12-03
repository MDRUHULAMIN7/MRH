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
    Icon: ShieldCheck,
    title: "First-Class Contracting Firm",
    text: "We bring practical experience to public- and private-sector assignments across Bangladesh.",
  },
  {
    Icon: Compass,
    title: "Relevant Project Experience",
    text: "Our completed work spans road construction, institutional supply, auctions, and industrial site clearance.",
  },
  {
    Icon: Check,
    title: "Clear Scope and Quotations",
    text: "We review specifications, quantities, site conditions, and timelines before preparing a quotation.",
  },
  {
    Icon: TimerReset,
    title: "Coordinated Execution",
    text: "We arrange the people, equipment, materials, and transport needed for each assignment.",
  },
  {
    Icon: MessageSquareText,
    title: "Regular Communication",
    text: "We keep clients informed about progress, deliveries, and any changes that affect the schedule.",
  },
  {
    Icon: UserRoundCheck,
    title: "Completion and Handover",
    text: "We review the work or delivery against the agreed scope and provide the applicable handover records.",
  },
] as const;

export function WhyMrh() {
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
            Client Benefits
          </p>
          <h2 className="display-heading max-w-4xl text-[clamp(2.15rem,5vw,4.8rem)] leading-[0.98] text-carbon">
            Why Choose Us
          </h2>
        </div>

        <div className="mt-16 grid gap-px border border-carbon/12 bg-carbon/12 md:grid-cols-2 lg:mt-20 lg:grid-cols-3">
          {strengths.map(({ Icon, title, text }) => (
            <article
              className="bg-white p-6 text-carbon transition-colors hover:bg-surface md:p-7"
              key={title}
            >
              <Icon
                aria-hidden="true"
                className="size-7 stroke-[1.35] text-amber"
              />
              <h3 className="mt-8 font-heading text-xl font-bold tracking-[-0.035em]">
                {title}
              </h3>
              <p className="mt-4 text-sm leading-6 text-graphite/75">{text}</p>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}
