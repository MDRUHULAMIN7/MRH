import type { Metadata } from "next";
import Image from "next/image";
import { CheckCircle2 } from "lucide-react";
import { notFound } from "next/navigation";
import { LinkButton } from "@/components/ui/button";
import { Container } from "@/components/ui/container";
import { PageHero } from "@/components/ui/page-hero";
import { projectShowcases } from "@/data/public-content";
import { getPublishedContentBySlug } from "@/lib/public-content";

type Props = { readonly params: Promise<{ slug: string }> };

export function generateStaticParams() {
  return projectShowcases.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const managed = await getPublishedContentBySlug("project", slug);
  if (managed) return { title: managed.title, description: managed.subtitle || managed.description.replace(/<[^>]*>/g, " ").slice(0, 160), alternates: { canonical: `/projects/${slug}` } };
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
  const managed = await getPublishedContentBySlug("project", slug);
  if (managed) return <><PageHero breadcrumbSize="large" breadcrumbs={[{ label: "Projects", href: "/projects" }, { label: managed.title }]} eyebrow={managed.category || managed.subcategory || "Project"} image={managed.images[0] || "/media/construction-demo.avif"} imageAlt={managed.title} imageTreatment="light" showDetails={false} showEyebrow={false} spacing="roomy" title={managed.title} titleSize="compact"/><section className="bg-paper py-16 md:py-24"><Container className="grid gap-12 lg:grid-cols-[1.15fr_0.85fr]"><div><h2 className="display-heading text-4xl">Project overview</h2><div className="prose mt-7 max-w-none text-graphite/75" dangerouslySetInnerHTML={{ __html: managed.description }}/>{managed.features.length ? <ul className="mt-8 grid gap-3 sm:grid-cols-2">{managed.features.map((feature) => <li className="flex gap-3 border border-carbon/14 bg-white/60 p-4 text-sm font-semibold" key={feature}><CheckCircle2 className="size-5 shrink-0 text-amber-deep"/>{feature}</li>)}</ul> : null}</div>{managed.images[0] ? <div className="relative min-h-72 overflow-hidden"><Image alt={managed.title} className="object-cover" fill sizes="(max-width: 1024px) 100vw, 40vw" src={managed.images[0]}/></div> : null}</Container></section></>;
  const project = projectShowcases.find((item) => item.slug === slug);
  if (!project) notFound();
  return (
    <>
      <PageHero
        breadcrumbSize="large"
        breadcrumbs={[
          { label: "Projects", href: "/projects" },
          { label: project.title },
        ]}
        eyebrow={project.category}
        image={project.image}
        imageAlt={project.imageAlt}
        imageTreatment="light"
        showDetails={false}
        showEyebrow={false}
        spacing="roomy"
        title={project.title}
        titleSize="compact"
      />
      <section className="bg-paper py-16 md:py-24">
        <Container className="grid gap-12 lg:grid-cols-[1.15fr_0.85fr] lg:items-stretch lg:gap-20">
          <div>
            <p className="section-label text-amber-deep">Project Overview</p>
            <h2 className="display-heading mt-5 text-[clamp(2.5rem,4.8vw,5rem)] leading-[0.97]">
              Scope MRH can coordinate.
            </h2>
            <p className="mt-7 max-w-3xl text-lg leading-8 text-graphite/72">
              {project.summary}
            </p>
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
          <aside className="h-full">
            <div className="relative aspect-[4/5] overflow-hidden bg-graphite lg:h-full lg:aspect-auto">
              <Image
                alt={project.imageAlt}
                className="object-cover saturate-[.78]"
                fill
                sizes="(max-width: 1024px) 100vw, 38vw"
                src={project.image}
              />
            </div>
          </aside>
        </Container>
      </section>
    </>
  );
}
