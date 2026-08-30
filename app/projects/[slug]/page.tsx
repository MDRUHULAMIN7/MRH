import type { Metadata } from "next";
import Image from "next/image";
import { CheckCircle2, ShieldAlert } from "lucide-react";
import { notFound } from "next/navigation";
import { LinkButton } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { PageHero } from "@/components/ui/page-hero";
import { projectShowcases } from "@/data/public-content";

type Props = { readonly params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return projectShowcases.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = projectShowcases.find((item) => item.slug === slug);
  if (!project) return { title: "Project Not Found" };
  return {
    title: project.title,
    description: project.summary,
    alternates: { canonical: `/projects/${project.slug}` },
  };
}

export default async function ProjectDetailsPage({ params }: Props) {
  const { slug } = await params;
  const project = projectShowcases.find((item) => item.slug === slug);
  if (!project) notFound();
  return (
    <>
      <PageHero
        breadcrumbs={[
          { label: "Projects", href: "/projects" },
          { label: project.title },
        ]}
        coordinate={project.statusLabel}
        description={project.summary}
        eyebrow={project.category}
        image={project.image}
        imageAlt={project.imageAlt}
        title={project.title}
      />
      <section className="bg-paper py-16 md:py-24">
        <Container className="grid gap-12 lg:grid-cols-[1fr_0.9fr] lg:gap-20">
          <div>
            <div className="flex gap-4 border border-amber-deep/25 bg-amber/12 p-5">
              <ShieldAlert
                aria-hidden="true"
                className="mt-0.5 size-6 shrink-0 text-amber-deep"
              />
              <div>
                <h2 className="font-heading text-xl font-bold">
                  Capability presentation
                </h2>
                <p className="mt-2 text-sm leading-6 text-graphite/72">
                  This page demonstrates a service capability using presentation
                  imagery. It does not identify a completed, ongoing or upcoming
                  client project.
                </p>
              </div>
            </div>
            <h2 className="display-heading mt-10 text-[clamp(2.5rem,4.8vw,5rem)] leading-[0.97]">
              Scope MRH can coordinate.
            </h2>
            <ul className="mt-8 grid gap-4 sm:grid-cols-2">
              {project.scope.map((item) => (
                <li
                  className="flex gap-3 border border-carbon/14 bg-white/60 p-4 text-sm font-semibold"
                  key={item}
                >
                  <CheckCircle2
                    aria-hidden="true"
                    className="size-5 shrink-0 text-amber-deep"
                  />
                  {item}
                </li>
              ))}
            </ul>
            <div className="mt-9 flex flex-wrap gap-3">
              <LinkButton href={`/services/${project.serviceSlug}`}>
                Explore this service
              </LinkButton>
              <LinkButton
                href={`/quotation?service=${project.serviceSlug}`}
                variant="outline"
              >
                Request a Quotation
              </LinkButton>
            </div>
          </div>
          <div className="relative aspect-[4/3] overflow-hidden bg-graphite lg:aspect-[4/5]">
            <Image
              alt={project.imageAlt}
              className="object-cover saturate-[.78]"
              fill
              sizes="(max-width: 1024px) 100vw, 45vw"
              src={project.image}
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-linear-to-t from-carbon/60 via-transparent to-transparent"
            />
            <p className="section-label absolute bottom-5 left-5 border-l-2 border-amber pl-3 text-paper">
              Presentation imagery
            </p>
          </div>
        </Container>
      </section>
    </>
  );
}
