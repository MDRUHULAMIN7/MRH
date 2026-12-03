import type { Metadata } from "next";
import { Container } from "@/components/ui/container";
import { PageHero } from "@/components/ui/page-hero";
import { PublicListControls, ContentUnavailable, PublicPagination } from "@/components/content/public-list-controls";
import { PublicContentGrid } from "@/components/content/public-content-grid";
import { getPublicListOptions, listPublishedContent } from "@/lib/public-content";
export const metadata: Metadata = { title: "Notices & Tenders", description: "Published notices and tender documents from MRH." };
type Props = { searchParams: Promise<Record<string, string | string[] | undefined>> };
export default async function NoticesPage({ searchParams }: Props) {
 const options = getPublicListOptions(await searchParams); const page = await listPublishedContent("tender", options);
 return <><PageHero breadcrumbSize="large" eyebrow="Notices & Tenders" image="/media/procurement-demo.avif" imageAlt="Procurement documents" imageTreatment="light" showDetails={false} showEyebrow={false} spacing="roomy" title="Notices and tender information." titleSize="compact"/><section className="bg-surface py-16 md:py-24"><Container>{page.error ? <ContentUnavailable message={page.error}/> : <><PublicListControls action="/notices" search={options.search} category={options.category} categories={page.categories} sortBy={options.sortBy} direction={options.direction} pageSize={options.pageSize}/>{page.items.length ? <PublicContentGrid items={page.items} kind="notice"/> : <ContentUnavailable/>}<PublicPagination action="/notices" search={options.search} category={options.category} sortBy={options.sortBy} direction={options.direction} pagination={page.pagination} pageSize={options.pageSize}/></>}</Container></section></>;
}
