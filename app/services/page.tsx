import type { Metadata } from "next";
import Image from "next/image";
import { services } from "@/data/services";
import { ServiceIndex } from "@/components/services/service-index";
import { LinkButton } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { PageHero } from "@/components/ui/page-hero";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Explore MRH construction, infrastructure, procurement, auctioneering, event support and CSR coordination capabilities in Bangladesh.",
  alternates: { canonical: "/services" },
};

const deliverySteps = [
  {
    number: "01",
    title: "Review the Requirement",
    text: "We confirm the scope, specifications, quantities, location, and expected timeline.",
  },
  {
    number: "02",
    title: "Prepare the Quotation",
    text: "We assess the resources and logistics required, then submit a quotation based on the agreed requirements.",
  },
  {
    number: "03",
    title: "Mobilize Resources",
    text: "We arrange the team, suppliers, equipment, and transport needed to begin.",
  },
  {
    number: "04",
    title: "Carry Out the Work",
    text: "We manage the work, delivery, or removal and keep the client informed of progress.",
  },
  {
    number: "05",
    title: "Complete the Handover",
    text: "We verify completion against the agreed requirements and submit the relevant records.",
  },
] as const;

const faqs = [
  {
    question: "What information helps MRH prepare an initial quote?",
    answer:
      "Share the service, location, expected scope, timeline and any available drawings, specifications or quantity schedules.",
  },
  {
    question: "Can MRH support one part of a larger project?",
    answer:
      "Yes. An engagement can focus on a defined construction, procurement, auction or project-support requirement.",
  },
  {
    question: "How are quality and specifications handled?",
    answer:
      "The delivery plan can include approved specifications, supplier checks, receiving records and inspection points appropriate to the assignment.",
  },
  {
    question: "Does MRH work outside Dhaka?",
    answer:
      "Requirements outside Dhaka can be considered based on location, scope, mobilization and available resources.",
  },
] as const;

export default function ServicesPage() {
  return (
    <>
      <PageHero
        breadcrumbSize="large"
        eyebrow="Services"
        image="/media/procurement-demo.avif"
        imageAlt="Procurement professionals checking materials in a warehouse"
        imageTreatment="light"
        showDetails={false}
        showEyebrow={false}
        spacing="roomy"
        title="Practical Services for Every Requirement."
        titleSize="compact"
      />
      <ServiceIndex />

      <section className="bg-surface py-16 md:py-20 lg:py-24">
        <Container>
          <h2 className="sr-only">MRH services</h2>
          <div className="grid gap-6 md:grid-cols-2">
            {services.map((service) => (
              <article
                className="scroll-mt-36 overflow-hidden border border-carbon/15 bg-surface"
                id={service.id}
                key={service.id}
              >
                <div className="group relative aspect-[16/9] overflow-hidden bg-brand-deep">
                  <Image
                    alt={service.imageAlt}
                    className="object-cover saturate-[.76] transition duration-500 group-hover:scale-[1.025]"
                    fill
                    loading="lazy"
                    sizes="(max-width: 767px) 100vw, 50vw"
                    src={service.image}
                  />
                  <span className="section-label absolute left-5 top-5 bg-brand-dark px-3 py-2 text-amber">
                    {service.number}
                  </span>
                </div>
                <div className="p-6 md:p-8">
                  <div>
                    <h2 className="font-heading text-[clamp(1.65rem,3vw,2.35rem)] font-bold leading-[1.02] tracking-[-0.045em]">
                      {service.title}
                    </h2>
                    <p className="mt-4 max-w-xl text-lg leading-8 text-graphite/68 md:text-xl">
                      {service.outcome}
                    </p>
                  </div>
                  <div className="mt-7 flex flex-wrap gap-3 border-t border-carbon/15 pt-6">
                    <LinkButton
                      href={`/services/${service.id}`}
                      variant="outline"
                    >
                      View Details
                    </LinkButton>
                    <LinkButton href={`/quotation?service=${service.id}`}>
                      Request a Quotation
                    </LinkButton>
                  </div>
                </div>
              </article>
            ))}
          </div>
        </Container>
      </section>

      <section className="relative overflow-hidden bg-brand-dark py-16 text-paper md:py-20 lg:py-24">
        <div
          aria-hidden="true"
          className="blueprint-grid-dark absolute inset-0 opacity-60"
        />
        <Container className="relative">
          <p
            className="section-label flex items-center gap-3 text-amber"
            style={{ fontSize: "clamp(1.05rem, 1.35vw, 1.15rem)" }}
          >
            <span aria-hidden="true" className="h-px w-8 bg-current" />
            Our Process
          </p>
          <h2 className="display-heading mt-6 max-w-3xl text-[clamp(2.5rem,4.8vw,4.8rem)] leading-[0.96]">
            A clear path from discussion to handover.
          </h2>
          <ol className="mt-12 grid border-y border-white/14 md:grid-cols-5">
            {deliverySteps.map((step, index) => (
              <li
                className={`py-6 md:px-6 md:py-8 ${index > 0 ? "border-t border-white/14 md:border-l md:border-t-0" : ""}`}
                key={step.number}
              >
                <p className="section-label text-amber">{step.number}</p>
                <h3 className="mt-6 font-heading text-xl font-bold tracking-[-0.035em]">
                  {step.title}
                </h3>
                <p className="mt-3 text-sm leading-6 text-steel">{step.text}</p>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      <section className="bg-surface py-16 md:py-20 lg:py-24">
        <Container className="grid gap-10 lg:grid-cols-[0.72fr_1.28fr] lg:gap-16">
          <div>
            <p
              className="section-label flex items-center gap-3 text-amber-deep"
              style={{ fontSize: "clamp(1.05rem, 1.35vw, 1.15rem)" }}
            >
              <span aria-hidden="true" className="h-px w-8 bg-current" />
              Frequently Asked
            </p>
            <h2 className="display-heading mt-6 text-[clamp(2.5rem,4.5vw,4.6rem)] leading-[0.96]">
              Common questions before we begin.
            </h2>
            <LinkButton className="mt-8" href="/quotation" variant="outline">
              Get a Quotation
            </LinkButton>
          </div>
          <div className="divide-y divide-carbon/18 border-y border-carbon/18">
            {faqs.map((faq, index) => (
              <details className="faq-item group" key={faq.question}>
                <summary className="flex min-h-20 cursor-pointer list-none items-center justify-between gap-6 py-5 font-heading text-lg font-bold tracking-[-0.025em] marker:hidden [&::-webkit-details-marker]:hidden">
                  <span className="flex gap-5">
                    <span className="section-label mt-1 text-amber-deep">
                      0{index + 1}
                    </span>
                    {faq.question}
                  </span>
                  <span
                    aria-hidden="true"
                    className="grid size-8 shrink-0 place-items-center border border-carbon/25 text-lg transition-transform group-open:rotate-45"
                  >
                    +
                  </span>
                </summary>
                <p className="max-w-2xl pb-7 pl-10 pr-12 text-sm leading-7 text-graphite/68">
                  {faq.answer}
                </p>
              </details>
            ))}
          </div>
        </Container>
      </section>
    </>
  );
}
