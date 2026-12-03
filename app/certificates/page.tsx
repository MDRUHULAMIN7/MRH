import type { Metadata } from "next";
import { Container } from "@/components/ui/container";
import { PageHero } from "@/components/ui/page-hero";
import { SectionHeading } from "@/components/ui/section-heading";
import { ContentUnavailable, PublicListControls, PublicPagination } from "@/components/content/public-list-controls";
import { PublicContentGrid } from "@/components/content/public-content-grid";
import { getPublicListOptions, listPublishedContent } from "@/lib/public-content";

export const metadata: Metadata = { title: "Certificates", description: "MRH certificates, registrations and credential documents.", alternates: { canonical: "/certificates" } };
type Props = { searchParams: Promise<Record<string, string | string[] | undefined>> };
export default async function CertificatesPage({ searchParams }: Props) {
  const options = getPublicListOptions(await searchParams);
  const page = await listPublishedContent("certificate", options);
  return <><PageHero breadcrumbSize="large" eyebrow="Certificates" image="/media/procurement-demo.avif" imageAlt="Organized document-conscious procurement workflow" imageTreatment="light" showDetails={false} showEyebrow={false} spacing="roomy" title="Credentials presented clearly." titleSize="compact"/><section className="bg-surface py-16 md:py-24"><Container><SectionHeading eyebrow="Company Credentials" title="Documentation built for confident review."/><div className="mt-10">{page.error ? <ContentUnavailable message={page.error}/> : <><PublicListControls action="/certificates" search={options.search} category={options.category} categories={page.categories} sortBy={options.sortBy} direction={options.direction} pageSize={options.pageSize}/>{page.items.length ? <PublicContentGrid items={page.items} kind="certificate"/> : <ContentUnavailable/>}<PublicPagination action="/certificates" search={options.search} category={options.category} sortBy={options.sortBy} direction={options.direction} pagination={page.pagination} pageSize={options.pageSize}/></>}</div></Container></section></>;
}
