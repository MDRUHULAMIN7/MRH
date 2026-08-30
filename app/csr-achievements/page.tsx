import type { Metadata } from "next";
import { Award, Flag, HandHeart, ShieldCheck } from "lucide-react";
import { Container } from "@/components/ui/container";
import { ContentEmptyState } from "@/components/ui/content-empty-state";
import { FinalCta } from "@/components/ui/final-cta";
import { PageHero } from "@/components/ui/page-hero";
import { SectionHeading } from "@/components/ui/section-heading";
import { certificates } from "@/data/public-content";

export const metadata: Metadata = {
  title: "CSR & Achievements",
  description:
    "MRH community-support approach and verified achievements, awards, milestones and certifications.",
  alternates: { canonical: "/csr-achievements" },
};

const pillars = [
  {
    Icon: HandHeart,
    title: "Responsible support",
    text: "Community initiatives are planned around practical needs and respectful local coordination.",
  },
  {
    Icon: ShieldCheck,
    title: "Accountable sourcing",
    text: "Materials and field support are organized with attention to responsibility and useful records.",
  },
  {
    Icon: Flag,
    title: "Local participation",
    text: "Programs can be coordinated with local stakeholders when a verified initiative is approved.",
  },
] as const;

export default function CsrAchievementsPage() {
  return (
    <>
      <PageHero
        coordinate="CSR / Awards / Milestones"
        description="A responsible home for verified community initiatives, achievements, awards, certifications and company milestones."
        eyebrow="CSR & Achievements"
        image="/media/infrastructure-demo.avif"
        imageAlt="Infrastructure serving a local river community"
        title="Responsibility beyond delivery."
      />
      <section className="bg-paper py-16 md:py-24">
        <Container>
          <SectionHeading
            align="split"
            description="CSR coordination is an available capability. Specific activities will be published only with approved facts and media."
            eyebrow="CSR Approach"
            title="Practical support, responsibly coordinated."
          />
          <div className="mt-12 grid gap-5 md:grid-cols-3">
            {pillars.map(({ Icon, title, text }) => (
              <article
                className="border border-carbon/14 bg-white/60 p-7"
                key={title}
              >
                <Icon aria-hidden="true" className="size-8 text-amber-deep" />
                <h2 className="mt-8 font-heading text-2xl font-bold">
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
      <section className="bg-canvas py-16 md:py-24">
        <Container>
          <div className="mb-10 flex items-center gap-4">
            <Award aria-hidden="true" className="size-8 text-amber-deep" />
            <div>
              <p className="section-label text-amber-deep">
                Achievements & Certifications
              </p>
              <h2 className="mt-2 font-heading text-3xl font-bold">
                Verified records only.
              </h2>
            </div>
          </div>
          {certificates.length === 0 ? (
            <ContentEmptyState
              ctaLabel="Contact for qualification details"
              description="No approved awards, milestones or certificate files were supplied. Nothing has been invented to fill this section; approved records can be added through the shared content modules."
              title="Achievement records are awaiting client approval."
            />
          ) : null}
        </Container>
      </section>
      <FinalCta title="Discuss a responsible community initiative with MRH." />
    </>
  );
}
