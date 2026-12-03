import type { Metadata } from "next";
import { Container } from "@/components/ui/container";
import { PageHero } from "@/components/ui/page-hero";
import { SectionHeading } from "@/components/ui/section-heading";
import { ContentUnavailable, PublicListControls, PublicPagination } from "@/components/content/public-list-controls";
import { getPublicListOptions, listPublishedContent } from "@/lib/public-content";
import { MediaGallery } from "@/components/gallery/media-gallery";

export const metadata: Metadata = { title: "Certificates", description: "MRH certificates, registrations and credential documents.", alternates: { canonical: "/certificates" } };
type Props = { searchParams: Promise<Record<string, string | string[] | undefined>> };
export default async function CertificatesPage({ searchParams }: Props) {
  const options = getPublicListOptions(await searchParams);
  const page = await listPublishedContent("certificate", options);
  const images = page.items.flatMap((entry) => {
    const image = entry.images.find((url) => !/\.pdf(?:$|\?|#)/i.test(url));
    return image ? [{ id: entry.id, type: "photo" as const, title: entry.title, alt: entry.title, src: image, isPresentationAsset: false }] : [];
  });
  const documents = page.items.flatMap((entry) => {
    const document = entry.mediaUrl.match(/\.pdf(?:$|\?|#)/i) ? entry.mediaUrl : entry.images.find((url) => /\.pdf(?:$|\?|#)/i.test(url));
    return document ? [{ id: entry.id, title: entry.title, document }] : [];
  });
  return <><PageHero breadcrumbSize="large" eyebrow="Certificates" image="/media/procurement-demo.avif" imageAlt="Organized document-conscious procurement workflow" imageTreatment="light" showDetails={false} showEyebrow={false} spacing="roomy" title="Credentials presented clearly." titleSize="compact"/><section className="bg-surface py-16 md:py-24"><Container><SectionHeading eyebrow="Company Credentials" title="Documentation built for confident review."/><div className="mt-10">{page.error ? <ContentUnavailable message={page.error}/> : <><PublicListControls action="/certificates" search={options.search} category={options.category} categories={page.categories} sortBy={options.sortBy} direction={options.direction} pageSize={options.pageSize}/>{images.length ? <MediaGallery items={images}/> : null}{documents.length ? <div className="mt-8 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">{documents.map((item) => <article className="border border-carbon/14 bg-surface p-5" key={item.id}><h2 className="font-heading text-lg font-bold text-carbon">{item.title}</h2><a className="mt-4 inline-flex min-h-10 items-center border border-carbon px-4 text-sm font-bold text-carbon hover:border-amber-deep" href={item.document} rel="noreferrer" target="_blank">View certificate PDF</a></article>)}</div> : null}{!images.length && !documents.length ? <ContentUnavailable/> : null}<PublicPagination action="/certificates" search={options.search} category={options.category} sortBy={options.sortBy} direction={options.direction} pagination={page.pagination} pageSize={options.pageSize}/></>}</div></Container></section></>;
}
