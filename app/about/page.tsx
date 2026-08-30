import type { Metadata } from "next";
import type { ReactNode } from "react";
import Image from "next/image";
import {
  Building2,
  Compass,
  Handshake,
  MessageSquareText,
  PackageSearch,
  ShieldCheck,
} from "lucide-react";
import { Container } from "@/components/ui/container";
import { FinalCta } from "@/components/ui/final-cta";
import { PageHero } from "@/components/ui/page-hero";

export const metadata: Metadata = {
  title: "About",
  description:
    "Learn how M/s Md. Rakib Hasan approaches contracting, procurement and auction support with discipline, responsibility and clear coordination.",
  alternates: { canonical: "/about" },
};

const companyHistory = [
  {
    marker: "2012",
    title: "Company foundation",
    text: "M/s Md. Rakib Hasan was established as a Bangladesh-based contracting, supply and auction enterprise.",
  },
  {
    marker: "Growth",
    title: "Broader delivery capability",
    text: "The business expanded its working scope across construction, infrastructure, procurement, auctioneering and project support.",
  },
  {
    marker: "Today",
    title: "Nationwide project readiness",
    text: "MRH continues to strengthen its systems, supplier coordination and field-delivery capability for requirements across Bangladesh.",
  },
] as const;

const strengths = [
  {
    Icon: Building2,
    title: "Government & institutional readiness",
    text: "A documentation-conscious approach suited to structured public and private-sector requirements.",
  },
  {
    Icon: PackageSearch,
    title: "Local sourcing coordination",
    text: "Supplier, material and delivery coordination aligned to specification, timing and receiving needs.",
  },
  {
    Icon: ShieldCheck,
    title: "Quality-conscious execution",
    text: "Inspection-minded planning and field coordination focused on dependable outcomes.",
  },
  {
    Icon: MessageSquareText,
    title: "Clear communication",
    text: "A direct point of contact and useful updates from the first discussion through completion.",
  },
  {
    Icon: Compass,
    title: "Connected service capability",
    text: "Construction, infrastructure, procurement, auction and project support coordinated through one team.",
  },
  {
    Icon: Handshake,
    title: "Accountable handover",
    text: "Close-out support that keeps responsibilities visible and the transition practical.",
  },
] as const;

function SectionKicker({
  children,
  dark = false,
}: {
  readonly children: ReactNode;
  readonly dark?: boolean;
}) {
  return (
    <p
      className={`section-label flex items-center gap-3 ${dark ? "text-amber" : "text-amber-deep"}`}
      style={{ fontSize: "clamp(1.05rem, 1.35vw, 1.15rem)" }}
    >
      <span aria-hidden="true" className="h-px w-8 bg-current" />
      {children}
    </p>
  );
}

export default function AboutPage() {
  return (
    <>
      <PageHero
        breadcrumbSize="large"
        eyebrow="About MRH"
        image="/media/construction-demo.avif"
        imageAlt="Construction engineers coordinating at an active project site"
        imageTreatment="light"
        showDetails={false}
        showEyebrow={false}
        spacing="roomy"
        title="Responsible Work. Dependable Delivery."
        titleSize="compact"
      />

      <section className="bg-paper py-16 md:py-20 lg:py-24">
        <Container>
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-5">
              <SectionKicker>Company Overview</SectionKicker>
              <h2 className="display-heading mt-6 text-[clamp(2.5rem,4.8vw,4.8rem)] leading-[0.96]">
                A practical partner from requirement to handover.
              </h2>
            </div>
            <div className="lg:col-span-7 lg:pt-12">
              <p className="max-w-3xl text-pretty font-heading text-2xl font-semibold leading-[1.32] tracking-[-0.035em] md:text-3xl">
                M/s Md. Rakib Hasan brings contracting, construction,
                procurement, auctioneering and project support into one
                responsible delivery approach.
              </p>
              <div className="mt-8 grid gap-6 border-t border-carbon/18 pt-8 text-base leading-7 text-graphite/72 sm:grid-cols-2">
                <p>
                  We translate each requirement into a clear working plan,
                  organize the right resources and coordinate delivery through
                  completion.
                </p>
                <p>
                  Our work supports government, institutional and commercial
                  clients who value dependable communication and visible
                  accountability.
                </p>
              </div>
            </div>
          </div>

          <dl className="mt-14 grid border-y border-carbon/18 sm:grid-cols-3">
            {[
              ["Established", "2012"],
              ["Business Profile", "Contractor / Supplier / Auctioneer"],
              ["Operating Coverage", "Bangladesh"],
            ].map(([label, value], index) => (
              <div
                className={`py-6 sm:px-7 ${index > 0 ? "border-t border-carbon/18 sm:border-l sm:border-t-0" : ""}`}
                key={label}
              >
                <dt className="section-label text-amber-deep">{label}</dt>
                <dd className="mt-3 font-heading text-xl font-bold tracking-[-0.035em]">
                  {value}
                </dd>
              </div>
            ))}
          </dl>
        </Container>
      </section>

      <section className="bg-canvas py-16 md:py-20 lg:py-24">
        <Container>
          <div className="grid gap-12 lg:grid-cols-12 lg:items-start lg:gap-16">
            <div className="lg:col-span-5">
              <SectionKicker>Company History</SectionKicker>
              <h2 className="display-heading mt-6 text-[clamp(2.4rem,4.5vw,4.5rem)] leading-[0.97]">
                Growing through responsible service.
              </h2>
              <div className="relative mt-9 aspect-[4/3] overflow-hidden bg-graphite">
                <Image
                  alt="Bridge and approach road representing infrastructure delivery in Bangladesh"
                  className="object-cover saturate-[.78]"
                  fill
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  src="/media/infrastructure-demo.avif"
                />
              </div>
            </div>

            <ol className="border-t border-carbon/20 lg:col-span-7 lg:mt-14">
              {companyHistory.map((item, index) => (
                <li
                  className="grid gap-4 border-b border-carbon/20 py-7 sm:grid-cols-[6rem_1fr] sm:gap-8 md:py-9"
                  key={item.marker}
                >
                  <p className="section-label text-amber-deep">{item.marker}</p>
                  <div>
                    <h3 className="font-heading text-2xl font-bold tracking-[-0.04em]">
                      {item.title}
                    </h3>
                    <p className="mt-4 max-w-2xl text-base leading-7 text-graphite/70">
                      {item.text}
                    </p>
                    <p className="section-label mt-5 text-graphite/45">
                      Phase {String(index + 1).padStart(2, "0")}
                    </p>
                  </div>
                </li>
              ))}
            </ol>
          </div>
        </Container>
      </section>

      <section className="relative overflow-hidden bg-carbon py-16 text-paper md:py-20 lg:py-24">
        <div
          aria-hidden="true"
          className="blueprint-grid-dark absolute inset-0 opacity-45"
        />
        <Container className="relative">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-center lg:gap-16">
            <div className="lg:col-span-7">
              <SectionKicker dark>Chairman&apos;s Message</SectionKicker>
              <h2 className="display-heading mt-6 max-w-3xl text-[clamp(2.5rem,4.8vw,4.8rem)] leading-[0.96]">
                Leadership grounded in accountability.
              </h2>
              <blockquote className="mt-8 max-w-3xl border-l-2 border-amber pl-6 text-pretty font-heading text-xl font-medium leading-8 text-paper/84 md:text-2xl md:leading-9">
                &ldquo;Long-term business relationships are built through
                responsibility, clear communication and keeping our commitments
                from the first discussion to final delivery.&rdquo;
              </blockquote>
              <div className="mt-8">
                <p className="font-heading text-xl font-bold">
                  M/s Md. Rakib Hasan
                </p>
                <p className="mt-1 text-sm text-steel">Chairman</p>
              </div>
            </div>
            <div className="lg:col-span-5">
              <div className="relative aspect-[4/3] overflow-hidden border border-white/14 bg-graphite">
                <Image
                  alt="Construction professionals reviewing a project plan"
                  className="object-cover saturate-[.68]"
                  fill
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  src="/media/construction-site-hero-v2.avif"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-linear-to-t from-carbon/62 via-transparent to-transparent"
                />
              </div>
            </div>
          </div>
        </Container>
      </section>

      <section className="bg-carbon py-16 text-paper md:py-20 lg:py-24">
        <Container>
          <SectionKicker dark>Company Strengths</SectionKicker>
          <div className="mt-8 border-y border-white/14">
            {strengths.map(({ Icon, title, text }, index) => (
              <article
                className="grid gap-4 border-b border-white/14 py-6 last:border-b-0 md:grid-cols-[4rem_2.5rem_0.8fr_1.2fr] md:items-center md:gap-7 md:py-7"
                key={title}
              >
                <p className="section-label text-amber">
                  {String(index + 1).padStart(2, "0")}
                </p>
                <Icon
                  aria-hidden="true"
                  className="size-6 stroke-[1.35] text-amber"
                />
                <h3 className="font-heading text-xl font-bold tracking-[-0.03em]">
                  {title}
                </h3>
                <p className="max-w-2xl text-sm leading-6 text-steel">{text}</p>
              </article>
            ))}
          </div>
        </Container>
      </section>

      <FinalCta title="Discuss your next requirement with MRH." />
    </>
  );
}
