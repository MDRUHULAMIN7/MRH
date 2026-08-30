import type { Metadata } from "next";
import Image from "next/image";
import { CheckCircle2 } from "lucide-react";
import { notFound } from "next/navigation";
import { ServiceCard } from "@/components/services/service-card";
import { LinkButton } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { FinalCta } from "@/components/ui/final-cta";
import { PageHero } from "@/components/ui/page-hero";
import { SectionHeading } from "@/components/ui/section-heading";
import { services } from "@/data/services";

type Props = { readonly params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return services.map((service) => ({ slug: service.id }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const service = services.find((item) => item.id === slug);
  if (!service) return { title: "Service Not Found" };
  return {
    title: service.title,
    description: service.description,
    alternates: { canonical: `/services/${service.id}` },
  };
}

export default async function ServiceDetailPage({ params }: Props) {
  const { slug } = await params;
  const service = services.find((item) => item.id === slug);
  if (!service) notFound();
  const related = services.filter((item) => item.id !== service.id).slice(0, 3);

  return (
    <>
      <PageHero
        breadcrumbs={[
          { label: "Services", href: "/services" },
          { label: service.shortTitle },
        ]}
        coordinate={`Service ${service.number} / Bangladesh`}
        description={service.outcome}
        eyebrow="Service Details"
        image={service.image}
        imageAlt={service.imageAlt}
        title={service.title}
      />
      <section className="bg-paper py-16 md:py-24">
        <Container className="grid gap-12 lg:grid-cols-[1.15fr_0.85fr] lg:gap-20">
          <div>
            <p className="section-label text-amber-deep">Service Overview</p>
            <h2 className="display-heading mt-5 text-[clamp(2.5rem,4.8vw,5rem)] leading-[0.97]">
              Useful scope. Clear coordination.
            </h2>
            <p className="mt-7 max-w-3xl text-lg leading-8 text-graphite/72">
              {service.description}
            </p>
            <div className="mt-10 grid gap-8 sm:grid-cols-2">
              <div>
                <h3 className="font-heading text-2xl font-bold">Core scope</h3>
                <ul className="mt-5 space-y-3">
                  {service.capabilities.map((item) => (
                    <li
                      className="flex gap-3 text-sm leading-6 text-graphite/72"
                      key={item}
                    >
                      <CheckCircle2
                        aria-hidden="true"
                        className="mt-0.5 size-5 shrink-0 text-amber-deep"
                      />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
              <div>
                <h3 className="font-heading text-2xl font-bold">
                  Typical deliverables
                </h3>
                <ul className="mt-5 space-y-3">
                  {service.deliverables.map((item) => (
                    <li
                      className="flex gap-3 text-sm leading-6 text-graphite/72"
                      key={item}
                    >
                      <CheckCircle2
                        aria-hidden="true"
                        className="mt-0.5 size-5 shrink-0 text-amber-deep"
                      />
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
            <div className="mt-10 flex flex-wrap gap-3">
              <LinkButton href={`/quotation?service=${service.id}`}>
                Request a Quotation
              </LinkButton>
              <LinkButton href="/contact" variant="outline">
                Ask a General Question
              </LinkButton>
            </div>
          </div>
          <aside>
            <div className="relative aspect-[4/5] overflow-hidden bg-graphite">
              <Image
                alt={service.imageAlt}
                className="object-cover saturate-[.78]"
                fill
                sizes="(max-width: 1024px) 100vw, 38vw"
                src={service.image}
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-linear-to-t from-carbon/72 via-transparent to-transparent"
              />
              <p className="section-label absolute bottom-5 left-5 border-l-2 border-amber pl-3 text-paper">
                {service.sectors.join(" / ")}
              </p>
            </div>
            <div className="border border-t-0 border-carbon/16 bg-canvas p-6">
              <p className="section-label text-amber-deep">
                Related Information
              </p>
              <p className="mt-3 text-sm leading-6 text-graphite/70">
                Final scope, specifications, inspections and documentation are
                agreed for each assignment. Share the location and available
                brief for a practical review.
              </p>
            </div>
          </aside>
        </Container>
      </section>
      <section className="bg-canvas py-16 md:py-24">
        <Container>
          <SectionHeading
            eyebrow="Related Services"
            title="Connected capabilities."
          />
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {related.map((item) => (
              <ServiceCard compact key={item.id} service={item} />
            ))}
          </div>
        </Container>
      </section>
      <FinalCta
        title={`Discuss ${service.shortTitle.toLowerCase()} with MRH.`}
      />
    </>
  );
}
