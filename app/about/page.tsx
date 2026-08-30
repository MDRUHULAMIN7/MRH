import type { Metadata } from "next";
import {
  ArrowDownRight,
  CheckCircle2,
  ClipboardList,
  Handshake,
  Leaf,
  PackageSearch,
  Radio,
  ShieldCheck,
} from "lucide-react";
import { PageHero } from "@/components/ui/page-hero";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { MediaFrame } from "@/components/ui/media-frame";
import { BlueprintMark } from "@/components/ui/blueprint-mark";
import { LinkButton } from "@/components/ui/button";
import { FinalCta } from "@/components/ui/final-cta";
import { Reveal } from "@/components/motion/reveal";
import { ClientLogoSlider } from "@/components/clients/client-logo-slider";
import { clientLogos } from "@/data/public-content";

export const metadata: Metadata = {
  title: "About",
  description:
    "Learn how M/s Md. Rakib Hasan approaches contracting, procurement and auction support with discipline, responsibility and clear coordination.",
  alternates: { canonical: "/about" },
};

const principles = [
  {
    label: "Mission",
    number: "01",
    title: "Deliver every requirement responsibly.",
    text: "Coordinate people, materials and field activity clearly so clients receive a dependable result.",
  },
  {
    label: "Vision",
    number: "02",
    title: "Be a trusted delivery partner in Bangladesh.",
    text: "Grow through consistent work, responsible conduct and long-term client relationships.",
  },
  {
    label: "Values",
    number: "03",
    title: "Discipline. Transparency. Responsibility.",
    text: "Listen carefully, plan honestly, communicate clearly and take responsibility through completion.",
  },
] as const;

const journey = [
  {
    phase: "Foundation",
    title: "A service-first enterprise takes shape",
    text: "Built around practical contracting, sourcing and coordination needs.",
  },
  {
    phase: "Capability growth",
    title: "A broader delivery network",
    text: "Expanded coordination across construction, infrastructure, supply and support services.",
  },
  {
    phase: "Today",
    title: "One connected operating approach",
    text: "Bringing planning, procurement, field execution and communication into one accountable line.",
  },
  {
    phase: "Next",
    title: "Deeper institutional readiness",
    text: "Continuing to strengthen systems, documentation and delivery partnerships.",
  },
] as const;

const workflow = [
  {
    Icon: ClipboardList,
    title: "Planning",
    text: "Translate the brief into priorities, work fronts, resources and decision points.",
  },
  {
    Icon: PackageSearch,
    title: "Sourcing",
    text: "Align suppliers and materials to specification, timing and receiving needs.",
  },
  {
    Icon: ArrowDownRight,
    title: "Field execution",
    text: "Mobilize teams and coordinate daily delivery around the agreed plan.",
  },
  {
    Icon: ShieldCheck,
    title: "Compliance",
    text: "Maintain an inspection-minded, documentation-ready approach.",
  },
  {
    Icon: Radio,
    title: "Communication",
    text: "Keep stakeholders informed with direct, useful coordination.",
  },
  {
    Icon: Handshake,
    title: "Handover",
    text: "Close the work responsibly and support a smooth transition.",
  },
] as const;

export default function AboutPage() {
  return (
    <>
      <PageHero
        coordinate="23.8103° N / 90.4125° E"
        description="A Bangladesh-based contractor, supplier and auctioneer serving government, institutional and commercial requirements."
        eyebrow="About MRH"
        image="/media/construction-demo.avif"
        imageAlt="Construction engineers coordinating at an active project site"
        title="Responsible Work. Dependable Delivery."
      />

      <section className="bg-paper py-20 md:py-28 lg:py-36">
        <Container>
          <div className="grid gap-12 lg:grid-cols-[0.82fr_1.18fr] lg:gap-20">
            <div className="lg:sticky lg:top-32 lg:self-start">
              <p className="label-mono mb-5 flex items-center gap-3 text-amber-deep">
                <span className="h-px w-8 bg-current" /> About MRH
              </p>
              <h2 className="display-heading text-[clamp(2.5rem,5.2vw,5.4rem)] leading-[0.96]">
                A practical partner from requirement to handover.
              </h2>
            </div>
            <div className="max-w-3xl">
              <p className="text-pretty font-heading text-2xl font-semibold leading-[1.35] tracking-[-0.035em] md:text-3xl">
                M/s Md. Rakib Hasan brings construction, infrastructure,
                procurement, auctioneering and project support into a single
                responsible delivery team.
              </p>
              <div className="mt-9 grid gap-6 border-t border-carbon/18 pt-9 text-base leading-7 text-graphite/72 sm:grid-cols-2">
                <p>
                  We understand the requirement, organize the right resources,
                  coordinate the work and keep clients informed through
                  completion.
                </p>
                <p>
                  We support government, institutional and commercial clients
                  who value reliable communication, responsible execution and
                  clear accountability.
                </p>
              </div>
              <dl className="mt-12 grid gap-px bg-carbon/15 sm:grid-cols-3">
                {["Contracting", "Procurement", "Auction support"].map(
                  (item, index) => (
                    <div className="bg-paper p-5" key={item}>
                      <dt className="label-mono text-amber-deep">
                        0{index + 1}
                      </dt>
                      <dd className="mt-3 font-heading text-lg font-bold">
                        {item}
                      </dd>
                    </div>
                  ),
                )}
              </dl>
            </div>
          </div>
        </Container>
      </section>

      <section className="relative overflow-hidden bg-canvas py-20 md:py-28">
        <div
          aria-hidden="true"
          className="blueprint-grid absolute inset-0 opacity-60"
        />
        <Container className="relative">
          <div className="grid gap-10 lg:grid-cols-[0.72fr_1.28fr] lg:items-center lg:gap-20">
            <div className="relative aspect-[4/5] overflow-hidden bg-graphite text-amber">
              <BlueprintMark className="absolute -bottom-20 -right-20 w-[110%] opacity-30" />
              <div className="absolute inset-0 grid place-items-center">
                <span className="font-heading text-[clamp(6rem,15vw,12rem)] font-black tracking-[-0.1em] text-paper">
                  RH
                </span>
              </div>
              <p className="label-mono absolute bottom-6 left-6 border-l border-amber pl-4 text-steel">
                Founder / M/s Md. Rakib Hasan
              </p>
            </div>
            <div>
              <p className="label-mono mb-6 text-amber-deep">
                Founder&apos;s Message
              </p>
              <h2 className="display-heading text-[clamp(2.5rem,5vw,5rem)] leading-[0.97]">
                Our commitment is clear from the start.
              </h2>
              <blockquote className="mt-8 border-l-2 border-amber pl-6 text-pretty text-xl leading-8 text-graphite/76 md:text-2xl md:leading-9">
                “We believe long-term business relationships are built through
                responsibility, clear communication and keeping our commitments
                from the first discussion to final delivery.”
              </blockquote>
              <p className="mt-7 font-heading text-lg font-bold">Rakib Hasan</p>
              <p className="mt-1 text-sm text-graphite/60">
                Founder, M/s Md. Rakib Hasan
              </p>
            </div>
          </div>
        </Container>
      </section>

      <section className="bg-carbon py-20 text-paper md:py-28 lg:py-36">
        <Container>
          <SectionHeading
            description="Our mission, vision and values guide how we plan, communicate and deliver every requirement."
            eyebrow="Our Direction"
            theme="dark"
            title="Mission, Vision & Values"
          />
          <div className="mt-14 divide-y divide-white/14 border-y border-white/14 md:mt-20">
            {principles.map((principle) => (
              <article
                className="grid gap-5 py-9 md:grid-cols-[5rem_0.65fr_1.35fr] md:items-start md:gap-10 md:py-12"
                key={principle.label}
              >
                <p className="label-mono text-amber">{principle.number}</p>
                <h3 className="font-heading text-2xl font-bold tracking-[-0.04em]">
                  {principle.label}
                </h3>
                <div>
                  <p className="font-heading text-2xl font-semibold tracking-[-0.035em] md:text-3xl">
                    {principle.title}
                  </p>
                  <p className="mt-5 max-w-2xl text-base leading-7 text-steel">
                    {principle.text}
                  </p>
                </div>
              </article>
            ))}
          </div>
        </Container>
      </section>

      <section className="bg-paper py-20 md:py-28 lg:py-36">
        <Container>
          <SectionHeading
            align="split"
            description="Our business has grown by strengthening practical capabilities, delivery systems and trusted working relationships."
            eyebrow="Our Journey"
            title="Growing through responsible service."
          />
          <ol className="relative mt-16 border-l border-carbon/20 md:mt-20 md:grid md:grid-cols-4 md:border-l-0 md:border-t">
            {journey.map((item, index) => (
              <li
                className="relative pb-12 pl-8 last:pb-0 md:px-5 md:pb-0 md:pt-10"
                key={item.phase}
              >
                <span className="absolute -left-[0.44rem] top-0 size-3.5 border-2 border-paper bg-amber md:-top-[0.48rem] md:left-5" />
                <p className="label-mono text-amber-deep">{item.phase}</p>
                <h3 className="mt-4 font-heading text-xl font-bold tracking-[-0.035em]">
                  {item.title}
                </h3>
                <p className="mt-4 text-sm leading-6 text-graphite/65">
                  {item.text}
                </p>
                <p className="label-mono mt-6 text-graphite/70">
                  Phase 0{index + 1}
                </p>
              </li>
            ))}
          </ol>
        </Container>
      </section>

      <section className="bg-canvas py-20 md:py-28 lg:py-36">
        <Container>
          <SectionHeading
            align="split"
            description="Six connected disciplines keep decisions and delivery aligned throughout an assignment."
            eyebrow="How We Work"
            title="Clear coordination from planning to handover."
          />
          <div className="mt-14 grid gap-px bg-carbon/15 md:grid-cols-2 lg:mt-20 lg:grid-cols-3">
            {workflow.map(({ Icon, title, text }, index) => (
              <Reveal className="h-full" delay={index * 0.035} key={title}>
                <article className="h-full bg-canvas p-7 md:p-9">
                  <div className="flex items-center justify-between">
                    <Icon
                      aria-hidden="true"
                      className="size-7 stroke-[1.35] text-amber-deep"
                    />
                    <span className="label-mono text-graphite/40">
                      0{index + 1}
                    </span>
                  </div>
                  <h3 className="mt-10 font-heading text-2xl font-bold tracking-[-0.04em]">
                    {title}
                  </h3>
                  <p className="mt-4 text-sm leading-6 text-graphite/67">
                    {text}
                  </p>
                </article>
              </Reveal>
            ))}
          </div>
        </Container>
      </section>

      <section className="bg-paper py-20 md:py-28">
        <Container>
          <div className="grid gap-12 lg:grid-cols-2 lg:gap-20">
            <MediaFrame
              alt="Bridge infrastructure crossing a river landscape"
              className="aspect-[16/11] md:min-h-80"
              imageClassName="saturate-[.72]"
              label="Responsibility / field standard"
              sizes="(max-width: 1024px) 100vw, 50vw"
              src="/media/infrastructure-demo.avif"
            />
            <div>
              <p className="label-mono text-amber-deep">
                Quality & Responsibility
              </p>
              <h2 className="display-heading mt-5 text-[clamp(2.4rem,4.5vw,4.7rem)] leading-[0.98]">
                Quality and safety guide our daily work.
              </h2>
              <ul className="mt-9 divide-y divide-carbon/15 border-y border-carbon/15">
                {[
                  "Plan work with safety and access in mind.",
                  "Inspect materials and field outputs at useful decision points.",
                  "Coordinate changes directly and document what matters.",
                  "Respect communities, sites and the people who use the outcome.",
                ].map((item) => (
                  <li
                    className="flex gap-4 py-4 text-sm leading-6 text-graphite/72"
                    key={item}
                  >
                    <CheckCircle2
                      aria-hidden="true"
                      className="mt-0.5 size-5 shrink-0 text-amber-deep"
                    />{" "}
                    {item}
                  </li>
                ))}
              </ul>
              <div className="mt-9 border-l-2 border-amber bg-canvas p-6">
                <p className="font-heading text-lg font-bold">
                  Business Credentials
                </p>
                <p className="mt-3 text-sm leading-6 text-graphite/67">
                  MRH supports documentation-conscious and schedule-driven
                  government, institutional and corporate requirements. Verified
                  credentials can be provided as applicable to an inquiry.
                </p>
              </div>
              <div className="mt-8 flex flex-wrap gap-3">
                <LinkButton href="/services">Explore Services</LinkButton>
                <LinkButton href="/contact" variant="outline">
                  Contact MRH
                </LinkButton>
              </div>
            </div>
          </div>
        </Container>
      </section>

      <section className="border-y border-carbon/15 bg-canvas py-12">
        <Container className="grid gap-7 md:grid-cols-[auto_1fr] md:items-center">
          <Leaf
            aria-hidden="true"
            className="size-10 stroke-1 text-amber-deep"
          />
          <p className="max-w-4xl text-pretty font-heading text-2xl font-semibold tracking-[-0.035em]">
            Responsible growth means strengthening capability while keeping
            safety, quality and community impact visible.
          </p>
        </Container>
      </section>

      <ClientLogoSlider logos={clientLogos} />
      <FinalCta title="Discuss your next requirement with MRH." />
    </>
  );
}
