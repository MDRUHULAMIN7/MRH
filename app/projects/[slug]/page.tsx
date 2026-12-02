import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { CheckCircle2 } from "lucide-react";
import { Container } from "@/components/ui/container";
import { PageHero } from "@/components/ui/page-hero";
import { getPublishedContentBySlug } from "@/lib/public-content";

type Props = { params: Promise<{ slug: string }> };
function excerpt(value: string) { return value.replace(/<[^>]*>/g, " ").replace(/\s+/g, " ").trim().slice(0, 160); }
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const project = await getPublishedContentBySlug("project", slug);
  return project ? { title: project.title, description: project.subtitle || excerpt(project.description), alternates: { canonical: `/projects/${slug}` } } : { title: "Project Not Found" };
}
export default async function ProjectDetailsPage({ params }: Props) {
  const { slug } = await params;
  const project = await getPublishedContentBySlug("project", slug);
  if (!project) notFound();
  return <><PageHero breadcrumbSize="large" breadcrumbs={[{ label: "Projects", href: "/projects" }, { label: project.title }]} eyebrow={project.projectStatus} image={project.images[0] || "/media/construction-site-hero-v2.avif"} imageAlt={project.title} imageTreatment="light" showDetails={false} showEyebrow={false} spacing="roomy" title={project.title} titleSize="compact"/><section className="bg-paper py-16 md:py-24"><Container className="grid gap-12 lg:grid-cols-[1.15fr_0.85fr]"><div><p className="section-label text-amber-deep">{project.category || project.subcategory || "Project"}</p><h2 className="display-heading mt-5 text-4xl">Project overview</h2><div className="prose mt-7 max-w-none text-graphite/75" dangerouslySetInnerHTML={{ __html: project.description }}/>{project.features.length > 0 && <ul className="mt-8 grid gap-4 sm:grid-cols-2">{project.features.map((feature) => <li className="flex gap-3 border border-carbon/14 bg-white/60 p-4 text-sm font-semibold" key={feature}><CheckCircle2 aria-hidden="true" className="size-5 shrink-0 text-amber-deep"/>{feature}</li>)}</ul>}</div>{project.images[0] && <aside className="relative min-h-72 overflow-hidden"><Image alt={project.title} className="object-cover" fill sizes="(max-width: 1024px) 100vw, 38vw" src={project.images[0]}/></aside>}</Container></section></>;
}
