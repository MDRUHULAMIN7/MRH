import type { Metadata } from "next";
import {
  ArrowRight,
  Award,
  ClipboardCheck,
  HandHeart,
  Leaf,
  ShieldCheck,
  Users,
} from "lucide-react";
import { LinkButton } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { FinalCta } from "@/components/ui/final-cta";
import { PageHero } from "@/components/ui/page-hero";
import { SectionHeading } from "@/components/ui/section-heading";

export const metadata: Metadata = {
  title: "CSR & Achievements",
  description:
    "MRH approach to responsible delivery, community participation and documented achievement.",
  alternates: { canonical: "/csr-achievements" },
};

const commitments = [
  {
    Icon: HandHeart,
    title: "Community-responsive action",
    text: "We shape support around practical local needs, with clear coordination and respect for the people involved.",
  },
  {
    Icon: ShieldCheck,
    title: "Safe, respectful worksites",
    text: "Responsible conduct, site awareness and accountable supervision guide how our teams work around communities.",
  },
  {
    Icon: Leaf,
    title: "Resource-conscious delivery",
    text: "Planning focuses on efficient material use, orderly handling and reducing avoidable waste across each assignment.",
  },
  {
    Icon: Users,
    title: "Local participation",
    text: "Where the scope allows, we coordinate with local stakeholders and capable suppliers to strengthen project outcomes.",
  },
] as const;

const impactSteps = [
  {
    number: "01",
    title: "Listen",
    text: "Understand the need, the stakeholders and the practical outcome expected.",
  },
  {
    number: "02",
    title: "Plan",
    text: "Define responsibility, resources, safeguards and a clear delivery path.",
  },
  {
    number: "03",
    title: "Act",
    text: "Coordinate the initiative with discipline, transparency and respect.",
  },
  {
    number: "04",
    title: "Document",
    text: "Record the work, review the result and carry lessons into future action.",
  },
] as const;

export default function CsrAchievementsPage() {
  return (
    <>
      <PageHero
        breadcrumbSize="large"
        eyebrow="CSR & Achievements"
        image="/media/infrastructure-demo.avif"
        imageAlt="Infrastructure serving a local river community"
        imageTreatment="light"
        showDetails={false}
        showEyebrow={false}
        spacing="roomy"
        title="Responsibility beyond delivery."
        titleSize="compact"
      />

      <section className="bg-paper py-16 md:py-24">
        <Container>
          <SectionHeading
            eyebrow="Our Commitment"
            title="Better outcomes start with responsible choices."
          />
          <div className="mt-12 grid gap-px bg-carbon/14 sm:grid-cols-2 lg:grid-cols-4">
            {commitments.map(({ Icon, title, text }, index) => (
              <article className="group bg-white/75 p-7 md:p-8" key={title}>
                <div className="flex items-center justify-between">
                  <span className="grid size-12 place-items-center bg-carbon text-amber transition-colors group-hover:bg-amber group-hover:text-carbon">
                    <Icon aria-hidden="true" className="size-6" />
                  </span>
                  <span className="section-label text-carbon/35">
                    0{index + 1}
                  </span>
                </div>
                <h2 className="mt-8 font-heading text-2xl font-bold tracking-[-0.04em]">
                  {title}
                </h2>
                <p className="mt-4 text-sm leading-7 text-graphite/70">
                  {text}
                </p>
              </article>
            ))}
          </div>
        </Container>
      </section>

      <section className="relative overflow-hidden bg-carbon py-16 text-paper md:py-24">
        <div
          aria-hidden="true"
          className="blueprint-grid-dark absolute inset-0 opacity-55"
        />
        <Container className="relative">
          <div className="grid gap-12 lg:grid-cols-[0.7fr_1.3fr] lg:gap-16">
            <div>
              <p className="section-label flex items-center gap-3 text-amber">
                <span aria-hidden="true" className="h-px w-9 bg-current" />
                Impact Framework
              </p>
              <h2 className="display-heading mt-5 text-[clamp(2.5rem,5vw,4.8rem)] leading-[0.98]">
                From good intention to accountable action.
              </h2>
              <p className="mt-6 max-w-xl text-base leading-7 text-steel">
                A simple four-stage framework keeps community and responsibility
                initiatives focused, practical and reviewable.
              </p>
            </div>
            <ol className="grid gap-px bg-white/14 sm:grid-cols-2">
              {impactSteps.map((step) => (
                <li className="bg-carbon/95 p-7" key={step.number}>
                  <div className="flex items-center justify-between">
                    <span className="section-label text-amber">
                      {step.number}
                    </span>
                    <ArrowRight
                      aria-hidden="true"
                      className="size-5 text-white/35"
                    />
                  </div>
                  <h3 className="mt-8 font-heading text-2xl font-bold">
                    {step.title}
                  </h3>
                  <p className="mt-3 text-sm leading-7 text-steel">
                    {step.text}
                  </p>
                </li>
              ))}
            </ol>
          </div>
        </Container>
      </section>

      <section className="bg-canvas py-16 md:py-24">
        <Container className="grid gap-10 lg:grid-cols-[1fr_0.95fr] lg:items-center">
          <div>
            <p className="section-label flex items-center gap-3 text-amber-deep">
              <Award aria-hidden="true" className="size-5" />
              Achievements & Credentials
            </p>
            <h2 className="display-heading mt-5 max-w-3xl text-[clamp(2.5rem,5vw,4.8rem)] leading-[0.98]">
              Recognition backed by records.
            </h2>
            <p className="mt-6 max-w-2xl text-base leading-7 text-graphite/70">
              Registrations, contractor enlistments, compliance documents and
              awards belong in a clear, review-ready record. Our credential
              library is structured so approved documents can be added and
              updated without changing the presentation.
            </p>
            <LinkButton className="mt-8" href="/certificates" variant="outline">
              View Credentials
            </LinkButton>
          </div>
          <div className="border border-carbon/14 bg-paper p-7 md:p-9">
            <ClipboardCheck
              aria-hidden="true"
              className="size-10 text-amber-deep"
            />
            <h3 className="mt-7 font-heading text-3xl font-bold tracking-[-0.05em]">
              Documentation standards
            </h3>
            <ul className="mt-7 space-y-4 text-sm leading-6 text-graphite/72">
              {[
                "Clear document title and issuing authority",
                "Visible validity or issue information",
                "High-quality image or downloadable PDF",
                "Consistent review and replacement workflow",
              ].map((item) => (
                <li className="flex gap-3" key={item}>
                  <span
                    aria-hidden="true"
                    className="mt-2 size-1.5 shrink-0 bg-amber-deep"
                  />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </Container>
      </section>

      <FinalCta title="Build responsible value into your next requirement." />
    </>
  );
}
