import type { Metadata } from "next";
import { Container } from "@/components/ui/container";
import { PageHero } from "@/components/ui/page-hero";
import { PublicListControls, ContentUnavailable } from "@/components/content/public-list-controls";
import { PublishedProjectCard } from "@/components/content/public-content-grid";
import { ProjectFilter } from "@/components/projects/project-filter";
import { projectShowcases } from "@/data/public-content";
import { getPublicListOptions, listPublishedContent } from "@/lib/public-content";

export const metadata: Metadata = { title: "Projects & Portfolio", description: "Explore MRH delivery capabilities and published project information.", alternates: { canonical: "/projects" } };
type Props = { searchParams: Promise<Record<string, string | string[] | undefined>> };
export default async function ProjectsPage({ searchParams }: Props) {
  const options = getPublicListOptions(await searchParams);
  const page = await listPublishedContent("project", options);
  return <><PageHero breadcrumbSize="large" eyebrow="Projects" image="/media/construction-site-hero-v2.avif" imageAlt="Construction team reviewing work on an active site" imageTreatment="light" showDetails={false} showEyebrow={false} spacing="roomy" title="Work presented with context." titleSize="compact"/><section className="relative overflow-hidden bg-carbon py-12 text-paper md:py-16"><div aria-hidden="true" className="blueprint-grid-dark absolute inset-0 opacity-70"/><Container className="relative"><ProjectFilter projects={projectShowcases}/>{page.error ? <div className="mt-10"><ContentUnavailable message={page.error}/></div> : page.items.length ? <div className="mt-12"><PublicListControls action="/projects" search={options.search} category={options.category} categories={page.categories} sortBy={options.sortBy} direction={options.direction} pageSize={options.pageSize} pagination={page.pagination}/><div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">{page.items.map((entry) => <PublishedProjectCard entry={entry} key={entry.id}/>)}</div></div> : <p className="mt-8 text-sm text-steel">Admin published projects will appear here.</p>}</Container></section></>;
}
