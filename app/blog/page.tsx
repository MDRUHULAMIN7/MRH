import type { Metadata } from "next";
import { Container } from "@/components/ui/container";
import { PageHero } from "@/components/ui/page-hero";
import { SectionHeading } from "@/components/ui/section-heading";
import { ContentUnavailable, PublicListControls, PublicPagination } from "@/components/content/public-list-controls";
import { PublicContentGrid } from "@/components/content/public-content-grid";
import { getPublicListOptions, listPublishedContent } from "@/lib/public-content";

export const metadata: Metadata = { title: "Blog", description: "MRH articles and practical insights on construction, procurement and infrastructure.", alternates: { canonical: "/blog" } };
type Props = { searchParams: Promise<Record<string, string | string[] | undefined>> };
export default async function BlogPage({ searchParams }: Props) {
  const options = getPublicListOptions(await searchParams);
  const page = await listPublishedContent("blog", options);
  return <><PageHero breadcrumbSize="large" eyebrow="Blog" image="/media/procurement-warehouse-hero-v2.avif" imageAlt="Procurement and planning workflow" imageTreatment="light" showDetails={false} showEyebrow={false} spacing="roomy" title="Useful insight for practical work." titleSize="compact"/><section className="bg-surface py-16 md:py-24"><Container><SectionHeading eyebrow="Insights & Guidance" title="Ideas built for real project work."/><div className="mt-10">{page.error ? <ContentUnavailable message={page.error}/> : <><PublicListControls action="/blog" search={options.search} category={options.category} categories={page.categories} sortBy={options.sortBy} direction={options.direction} pageSize={options.pageSize}/>{page.items.length ? <PublicContentGrid items={page.items} kind="blog"/> : <ContentUnavailable/>}<PublicPagination action="/blog" search={options.search} category={options.category} sortBy={options.sortBy} direction={options.direction} pagination={page.pagination} pageSize={options.pageSize}/></>}</div></Container></section></>;
}
