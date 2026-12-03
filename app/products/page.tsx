import type { Metadata } from "next";
import { Container } from "@/components/ui/container";
import { PageHero } from "@/components/ui/page-hero";
import { PublicListControls, ContentUnavailable, PublicPagination } from "@/components/content/public-list-controls";
import { PublicContentGrid } from "@/components/content/public-content-grid";
import { getPublicListOptions, listPublishedContent } from "@/lib/public-content";
export const metadata: Metadata = { title: "Products & Supply", description: "Published products and supply categories from MRH." };
type Props = { searchParams: Promise<Record<string, string | string[] | undefined>> };
export default async function ProductsPage({ searchParams }: Props) {
 const options = getPublicListOptions(await searchParams); const page = await listPublishedContent("product", options);
 return <><PageHero breadcrumbSize="large" eyebrow="Products" image="/media/procurement-demo.avif" imageAlt="Supply and procurement" imageTreatment="light" showDetails={false} showEyebrow={false} spacing="roomy" title="Products and supply solutions." titleSize="compact"/><section className="bg-surface py-16 md:py-24"><Container>{page.error ? <ContentUnavailable message={page.error}/> : <><PublicListControls action="/products" search={options.search} category={options.category} categories={page.categories} sortBy={options.sortBy} direction={options.direction} pageSize={options.pageSize}/>{page.items.length ? <PublicContentGrid items={page.items} kind="product"/> : <ContentUnavailable/>}<PublicPagination action="/products" search={options.search} category={options.category} sortBy={options.sortBy} direction={options.direction} pagination={page.pagination} pageSize={options.pageSize}/></>}</Container></section></>;
}
