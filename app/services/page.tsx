import type { Metadata } from "next";
import {
  Building2,
  Factory,
  Landmark,
  PackageCheck,
  Route,
  TentTree,
} from "lucide-react";
import { services } from "@/data/services";
import { PageHero } from "@/components/ui/page-hero";
import { Container } from "@/components/ui/container";
import { MediaFrame } from "@/components/ui/media-frame";
import { LinkButton } from "@/components/ui/button";
import { SectionHeading } from "@/components/ui/section-heading";
import { FinalCta } from "@/components/ui/final-cta";
import { ServiceIndex } from "@/components/services/service-index";

export const metadata: Metadata = {
  title: "Services",
  description:
    "Explore MRH construction, infrastructure, procurement, auctioneering, event support and CSR coordination capabilities in Bangladesh.",
  alternates: { canonical: "/services" },
};

const deliverySteps = [
  {
    number: "01",
    title: "Requirement Discussion",
    text: "Confirm the scope, expected outcome, location, timing and responsibilities.",
  },
  {
    number: "02",
    title: "Site Review & Planning",
    text: "Review site needs, resources, materials, timing and delivery risks.",
  },
  {
    number: "03",
    title: "Quotation & Approval",
    text: "Agree the commercial scope, delivery basis and required approvals.",
  },
  {
    number: "04",
    title: "Mobilization & Execution",
    text: "Coordinate suppliers, teams and field activity with regular checks and updates.",
  },
  {
    number: "05",
    title: "Inspection & Handover",
    text: "Review completed work, resolve outstanding items and support handover.",
  },
] as const;

const sectors = [
  {
    Icon: Landmark,
    title: "Government",
    text: "Public-sector and documentation-conscious requirements",
  },
  {
    Icon: Building2,
    title: "Institutional",
    text: "Education, health and organizational environments",
  },
  {
    Icon: Factory,
    title: "Commercial",
    text: "Business, industrial and property needs",
  },
  {
    Icon: Route,
    title: "Infrastructure",
    text: "Civil, access and site-development packages",
  },
  {
    Icon: TentTree,
    title: "Industrial",
    text: "Materials, equipment and asset-support requirements",
  },
  {
    Icon: PackageCheck,
    title: "Local Development",
    text: "Community, access and local improvement requirements",
  },
] as const;

const faqs = [
  {
    question: "What information helps MRH prepare an initial quote?",
    answer:
      "Share the required service, project or delivery location, expected scope, desired timeline and any available drawings, specifications or quantity schedules. If the brief is still forming, we can begin with a structured discovery conversation.",
  },
  {
    question: "Can MRH support one part of a larger institutional project?",
    answer:
      "Yes. Engagements can focus on a defined construction package, procurement requirement, event-support scope or coordination need. Responsibilities and interfaces should be agreed clearly before mobilization.",
  },
  {
    question: "How are material quality and specification alignment handled?",
    answer:
      "The delivery plan can include approved specifications, material submissions, supplier checks, receiving records and inspection points appropriate to the assignment. Final controls depend on the client’s contract and requirements.",
  },
  {
    question: "Does MRH work outside Dhaka?",
    answer:
      "Assignments outside Dhaka can be considered based on scope, location, mobilization and resource requirements. Share the project location so the team can assess it directly.",
  },
  {
    question: "How does an auction-support engagement begin?",
    answer:
      "It starts with the asset categories, site conditions, intended process, stakeholder responsibilities and required records. MRH can then define a suitable coordination and logistics scope without overstating statutory roles.",
  },
] as const;

export default function ServicesPage() {
  return (
    <>
      <PageHero
        coordinate="Service range / 01—06"
        description="Construction, infrastructure, supply, auction and project support for government, institutional and commercial clients across Bangladesh."
        eyebrow="What we do"
        image="/media/procurement-demo.avif"
        imageAlt="Procurement professionals checking materials in a warehouse"
        title="Practical Services for Every Requirement."
      />
      <ServiceIndex />

      <section className="bg-paper">
        <h2 className="sr-only">Detailed services</h2>
        {services.map((service, index) => (
          <article
            className="scroll-mt-36 border-b border-carbon/15 py-20 md:py-28 lg:py-32"
            id={service.id}
            key={service.id}
          >
            <Container>
              <div className="grid gap-10 lg:grid-cols-12 lg:items-start lg:gap-14">
                <div
                  className={`lg:col-span-6 ${index % 2 ? "lg:order-2" : ""}`}
                >
                  <MediaFrame
                    alt={service.imageAlt}
                    className="aspect-[4/3] md:min-h-[22rem] lg:aspect-[5/6] lg:max-h-[44rem]"
                    imageClassName="saturate-[.76]"
                    label={`${service.number} / ${service.shortTitle}`}
                    sizes="(max-width: 1024px) 100vw, 50vw"
                    src={service.image}
                  />
                </div>

                <div
                  className={`lg:col-span-6 lg:pt-3 ${index % 2 ? "lg:order-1" : ""}`}
                >
                  <div className="flex items-center justify-between border-b border-carbon/18 pb-6">
                    <service.Icon
                      aria-hidden="true"
                      className="size-8 stroke-[1.25] text-amber-deep"
                    />
                    <span
                      aria-hidden="true"
                      className="display-heading text-7xl leading-none text-carbon/50 md:text-9xl"
                    >
                      {service.number}
                    </span>
                  </div>
                  <h2 className="display-heading mt-8 text-[clamp(2.6rem,5.5vw,5.5rem)] leading-[0.92]">
                    {service.title}
                  </h2>
                  <p className="mt-6 font-heading text-xl font-semibold leading-8 tracking-[-0.03em] text-amber-deep md:text-2xl">
                    {service.outcome}
                  </p>
                  <p className="mt-6 max-w-2xl text-base leading-7 text-graphite/70">
                    {service.description}
                  </p>

                  <div className="mt-10 grid gap-8 border-y border-carbon/15 py-8 sm:grid-cols-2">
                    <div>
                      <h3 className="label-mono text-amber-deep">
                        Scope & Capabilities
                      </h3>
                      <ul className="mt-5 space-y-3">
                        {service.capabilities.map((item) => (
                          <li
                            className="flex gap-3 text-sm leading-6 text-graphite/72"
                            key={item}
                          >
                            <span
                              aria-hidden="true"
                              className="mt-2 size-1.5 shrink-0 bg-amber"
                            />{" "}
                            {item}
                          </li>
                        ))}
                      </ul>
                    </div>
                    <div>
                      <h3 className="label-mono text-amber-deep">
                        Typical Work
                      </h3>
                      <ul className="mt-5 space-y-3">
                        {service.deliverables.map((item) => (
                          <li
                            className="flex gap-3 text-sm leading-6 text-graphite/72"
                            key={item}
                          >
                            <span
                              aria-hidden="true"
                              className="mt-2 size-1.5 shrink-0 bg-amber"
                            />{" "}
                            {item}
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>

                  <div className="mt-7 flex flex-wrap items-center gap-2">
                    <span className="label-mono mr-2 text-graphite/70">
                      Sectors Served
                    </span>
                    {service.sectors.map((sector) => (
                      <span
                        className="border border-carbon/18 px-3 py-1.5 text-xs font-semibold text-graphite/70"
                        key={sector}
                      >
                        {sector}
                      </span>
                    ))}
                  </div>

                  <LinkButton
                    className="mt-9"
                    href={`/quotation?service=${service.id}`}
                  >
                    Discuss This Service
                  </LinkButton>
                </div>
              </div>
            </Container>
          </article>
        ))}
      </section>

      <section className="relative overflow-hidden bg-carbon py-20 text-paper md:py-28 lg:py-36">
        <div
          aria-hidden="true"
          className="blueprint-grid-dark absolute inset-0"
        />
        <Container className="relative">
          <SectionHeading
            align="split"
            description="Every assignment is different, but clear approvals, communication and inspection remain important throughout delivery."
            eyebrow="Our Process"
            theme="dark"
            title="How We Deliver"
          />
          <ol className="mt-16 grid gap-px bg-white/12 md:mt-20 md:grid-cols-5">
            {deliverySteps.map((step) => (
              <li
                className="group bg-carbon p-6 transition-colors hover:bg-graphite md:min-h-64 md:p-7"
                key={step.number}
              >
                <p className="label-mono text-amber">{step.number}</p>
                <h3 className="mt-12 font-heading text-2xl font-bold tracking-[-0.04em] md:mt-20">
                  {step.title}
                </h3>
                <p className="mt-4 text-sm leading-6 text-steel">{step.text}</p>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      <section className="bg-canvas py-20 md:py-28 lg:py-36">
        <Container>
          <SectionHeading
            align="split"
            description="Our services support public, private and local requirements across Bangladesh."
            eyebrow="Who We Serve"
            title="Sectors We Serve"
          />
          <div className="mt-14 grid gap-px bg-carbon/15 sm:grid-cols-2 lg:mt-20 lg:grid-cols-3">
            {sectors.map(({ Icon, title, text }) => (
              <article className="bg-canvas p-7 md:p-9" key={title}>
                <Icon
                  aria-hidden="true"
                  className="size-8 stroke-[1.25] text-amber-deep"
                />
                <h3 className="mt-10 font-heading text-2xl font-bold tracking-[-0.04em]">
                  {title}
                </h3>
                <p className="mt-3 max-w-xs text-sm leading-6 text-graphite/65">
                  {text}
                </p>
              </article>
            ))}
          </div>
        </Container>
      </section>

      <section className="bg-paper py-20 md:py-28 lg:py-36">
        <Container className="grid gap-12 lg:grid-cols-[0.72fr_1.28fr] lg:gap-20">
          <div>
            <p className="label-mono mb-5 flex items-center gap-3 text-amber-deep">
              <span className="h-px w-8 bg-current" /> Frequently asked
            </p>
            <h2 className="display-heading text-[clamp(2.7rem,5vw,5.3rem)] leading-[0.95]">
              Common questions before we begin.
            </h2>
            <p className="mt-6 max-w-md text-base leading-7 text-graphite/67">
              Need an answer specific to your requirement? Send the brief and
              preferred contact method.
            </p>
            <LinkButton className="mt-8" href="/quotation" variant="outline">
              Get a Quotation
            </LinkButton>
          </div>
          <div className="divide-y divide-carbon/18 border-y border-carbon/18">
            {faqs.map((faq, index) => (
              <details className="faq-item group" key={faq.question}>
                <summary className="flex min-h-20 cursor-pointer list-none items-center justify-between gap-6 py-5 font-heading text-lg font-bold tracking-[-0.025em] marker:hidden [&::-webkit-details-marker]:hidden">
                  <span className="flex gap-5">
                    <span className="label-mono mt-1 text-amber-deep">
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
                <div>
                  <p className="max-w-2xl pb-7 pl-10 pr-12 text-sm leading-7 text-graphite/68">
                    {faq.answer}
                  </p>
                </div>
              </details>
            ))}
          </div>
        </Container>
      </section>

      <FinalCta title="Get a quotation for the service you need." />
    </>
  );
}
