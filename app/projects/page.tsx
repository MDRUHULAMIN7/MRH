import type { Metadata } from "next";
import { Container } from "@/components/ui/container";
import { PageHero } from "@/components/ui/page-hero";
import { ContentUnavailable, PublicListControls, PublicPagination } from "@/components/content/public-list-controls";
import { PublishedProjectCard } from "@/components/content/public-content-grid";
import { ProjectFilterSidebar } from "@/components/projects/project-filter-sidebar";
import { getPublicListOptions, listPublishedContent } from "@/lib/public-content";

export const metadata: Metadata = { title: "Projects & Portfolio", description: "Explore MRH's published project portfolio.", alternates: { canonical: "/projects" } };
type Props = { searchParams: Promise<Record<string, string | string[] | undefined>> };
export default async function ProjectsPage({ searchParams }: Props) {
  const options = getPublicListOptions(await searchParams);
  const page = await listPublishedContent("project", options);
  return <><PageHero breadcrumbSize="large" eyebrow="Projects" image="/media/construction-site-hero-v2.avif" imageAlt="Construction team reviewing work on an active site" imageTreatment="light" showDetails={false} showEyebrow={false} spacing="roomy" title="Work presented with context." titleSize="compact"/><section aria-labelledby="project-list-heading" className="relative overflow-hidden bg-brand-dark py-12 text-paper md:py-16"><h2 className="sr-only" id="project-list-heading">Project portfolio</h2><div aria-hidden="true" className="blueprint-grid-dark absolute inset-0 opacity-70"/><Container className="relative"><div className="grid gap-5"><PublicListControls action="/projects" search={options.search} category={options.category} categories={[]} sortBy={options.sortBy} direction={options.direction} pageSize={options.pageSize} projectStatus={options.projectStatus} tone="dark"/><div className="grid gap-8 lg:grid-cols-[16rem_minmax(0,1fr)]"><ProjectFilterSidebar action="/projects" category={options.category} categories={page.categories} status={options.projectStatus} search={options.search} sortBy={options.sortBy} direction={options.direction} pageSize={options.pageSize}/><div>{page.items.length ? <div className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">{page.items.map((entry) => <PublishedProjectCard entry={entry} key={entry.id}/>)}</div> : <ContentUnavailable/>}<PublicPagination action="/projects" search={options.search} category={options.category} projectStatus={options.projectStatus} sortBy={options.sortBy} direction={options.direction} pagination={page.pagination} pageSize={options.pageSize} tone="dark"/></div></div></div></Container></section></>;
}
