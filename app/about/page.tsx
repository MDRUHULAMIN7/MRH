import type { Metadata } from "next";
import type { ReactNode } from "react";
import Image from "next/image";
import {
  Building2,
  Compass,
  Gavel,
  Handshake,
  MessageSquareText,
  PackageSearch,
} from "lucide-react";
import { Container } from "@/components/ui/container";
import { PageHero } from "@/components/ui/page-hero";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Established in 2016 after beginning operations in Jashore in 2015, M/S Md. Rakib Hasan is a first-class contracting firm serving government and private organizations across Bangladesh.",
  alternates: { canonical: "/about" },
};

const companyHistory = [
  {
    marker: "2015",
    title: "Business Operations Begin in Jashore",
    text: "M/S Md. Rakib Hasan began doing business in Jashore, laying the foundation for its contracting, supply, and auction activities.",
  },
  {
    marker: "2016",
    title: "Company Established",
    text: "The business was established as M/S Md. Rakib Hasan, bringing its contracting, supply, and auction-related services together under one firm.",
  },
  {
    marker: "Today",
    title: "Serving Public and Private Organizations",
    text: "From our office in Mohakhali DOHS, Dhaka, we serve clients across Bangladesh. Our experience includes road works for district councils, uniforms for village police personnel, furniture for educational institutions, and removal assignments at industrial and power-sector facilities.",
  },
] as const;

const principles = [
  {
    label: "Our Vision",
    text: "To become one of Bangladesh’s most trusted diversified contracting firms, recognized for dependable execution across construction, supply, and auction-related work.",
  },
  {
    label: "Our Mission",
    text: "To deliver quality products and reliable services, meet our clients’ requirements, create employment opportunities, and contribute to Bangladesh’s economic development through honest and professional work.",
  },
  {
    label: "Our Philosophy",
    quote: "“One Man, One Goal — Together We Grow.”",
    text: "We believe that mutual trust and cooperation create lasting business relationships. By bringing clients, business associates, and team members together around shared goals, we aim to create more opportunities for everyone involved in our work.",
  },
] as const;

const strengths = [
  {
    Icon: Building2,
    title: "Government & Institutional Experience",
    text: "We have supplied uniforms for village police personnel and furniture for educational institutions, and carried out road works for district councils.",
  },
  {
    Icon: PackageSearch,
    title: "Product Sourcing & Supply",
    text: "We source products against client specifications and coordinate quantities, transport, and delivery schedules.",
  },
  {
    Icon: Compass,
    title: "Civil & Infrastructure Works",
    text: "We coordinate labour, equipment, materials, and site activities to meet the agreed scope and schedule.",
  },
  {
    Icon: Gavel,
    title: "Auction & Industrial Site Clearance",
    text: "Our experience includes tree auctions conducted by district councils and the Forest Department, along with the removal of old structures and scrap materials from industrial and power-sector facilities.",
  },
  {
    Icon: Handshake,
    title: "Established Business Relationships",
    text: "Our business associates include Sena Kalyan Sangstha and Narayanganj Dockyard.",
  },
  {
    Icon: MessageSquareText,
    title: "Clear Communication & Handover",
    text: "We confirm requirements before work starts, keep clients informed as it progresses, and review the completed work against the agreed scope.",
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
        breadcrumbs={[{ label: "About Us" }]}
        description="Building Trust, Creating Opportunities & Driving Progress."
        eyebrow="About Us"
        image="/media/construction-demo.avif"
        imageAlt="Construction engineers coordinating at an active project site"
        imageTreatment="light"
        showEyebrow={false}
        spacing="roomy"
        title="About M/S Md. Rakib Hasan"
        titleSize="compact"
      />

      <section className="bg-surface py-16 md:py-20 lg:py-24">
        <Container>
          <div className="grid gap-10 lg:grid-cols-12 lg:gap-16">
            <div className="lg:col-span-5">
              <SectionKicker>Company Overview</SectionKicker>
              <h2 className="display-heading mt-6 text-[clamp(2.3rem,4.4vw,4.3rem)] leading-[0.96]">
                A Dependable Partner for Construction, Supply &amp; Auctions
              </h2>
            </div>
            <div className="lg:col-span-7 lg:pt-12">
              <p className="max-w-3xl text-pretty font-heading text-2xl font-semibold leading-[1.32] tracking-[-0.035em] md:text-3xl">
                M/S Md. Rakib Hasan is a first-class contracting firm serving
                government and private organizations across Bangladesh. We carry
                out civil and infrastructure works, supply essential goods and
                equipment, and undertake auction-related asset removal and site
                clearance.
              </p>
              <div className="mt-8 grid gap-6 border-t border-carbon/18 pt-8 text-base leading-7 text-graphite/72 sm:grid-cols-2">
                <p>
                  Our supply work covers uniforms and garments, furniture,
                  machinery, computers, and IT equipment. We also carry out
                  civil works, including road projects for district councils.
                </p>
                <p>
                  Our auction and industrial work includes timber auctions, the
                  purchase and removal of scrap materials, and the clearance of
                  old structures from industrial and power-sector facilities.
                </p>
              </div>
            </div>
          </div>

          <dl className="mt-14 grid border-y border-carbon/18 sm:grid-cols-3">
            {[
              ["Established", "2016"],
              [
                "Business Profile",
                "Contractor, Supplier & Auction Participant",
              ],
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
                From Jashore to Projects Across Bangladesh
              </h2>
              <div className="relative mt-9 aspect-[4/3] overflow-hidden bg-brand-deep">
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

      <section className="relative overflow-hidden bg-brand-dark py-16 text-paper md:py-20 lg:py-24">
        <div
          aria-hidden="true"
          className="blueprint-grid-dark absolute inset-0 opacity-45"
        />
        <Container className="relative">
          <div className="grid gap-10 lg:grid-cols-12 lg:items-center lg:gap-16">
            <div className="lg:col-span-7">
              <SectionKicker dark>Chairman&apos;s Message</SectionKicker>
              <h2 className="display-heading mt-6 max-w-3xl text-[clamp(2.5rem,4.8vw,4.8rem)] leading-[0.96]">
                Trust Begins with Keeping Our Commitments
              </h2>
              <blockquote className="mt-8 max-w-3xl space-y-5 border-l-2 border-amber pl-6 text-pretty font-heading text-lg font-medium leading-8 text-paper/84 md:text-xl md:leading-8">
                <p>
                  &ldquo;Since we began in Jashore in 2015, our work has grown
                  to include construction, supply, and industrial asset removal.
                  Through that growth, our responsibility to clients has stayed
                  the same. We take time to understand each requirement,
                  communicate clearly as work progresses, and follow through on
                  our commitments.
                </p>
                <p>
                  I thank our clients, business associates, and team members for
                  the trust they place in us. As we grow, we aim to create
                  employment opportunities and contribute to Bangladesh&apos;s
                  development through the work we do.&rdquo;
                </p>
              </blockquote>
              <div className="mt-8">
                <p className="font-heading text-xl font-bold">
                  Md. Rakib Hasan
                </p>
                <p className="mt-1 text-sm text-steel">
                  Chairman, M/S Md. Rakib Hasan
                </p>
              </div>
            </div>
            <div className="lg:col-span-5">
              <div className="relative aspect-[4/3] overflow-hidden border border-white/14 bg-brand-deep">
                <Image
                  alt="Construction professionals reviewing a project plan"
                  className="object-cover saturate-[.68]"
                  fill
                  sizes="(max-width: 1024px) 100vw, 42vw"
                  src="/media/construction-site-hero-v2.avif"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-linear-to-t from-brand-deep/62 via-transparent to-transparent"
                />
              </div>
            </div>
          </div>
        </Container>
      </section>

      <section className="bg-surface py-16 md:py-20 lg:py-24">
        <Container>
          <SectionKicker>Vision, Mission &amp; Philosophy</SectionKicker>
          <div className="mt-8 grid gap-px border border-carbon/16 bg-brand-dark/16 lg:grid-cols-3">
            {principles.map((item) => (
              <article className="bg-canvas p-7 md:p-8" key={item.label}>
                <h2 className="section-label text-amber-deep">{item.label}</h2>
                {"quote" in item && item.quote ? (
                  <p className="mt-5 font-heading text-xl font-bold leading-snug tracking-[-0.03em] text-carbon">
                    {item.quote}
                  </p>
                ) : null}
                <p className="mt-4 text-base leading-7 text-graphite/75">
                  {item.text}
                </p>
              </article>
            ))}
          </div>
        </Container>
      </section>

      <section className="bg-brand-dark py-16 text-paper md:py-20 lg:py-24">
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
    </>
  );
}
