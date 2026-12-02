import type { Metadata } from "next";
import { MediaGallery } from "@/components/gallery/media-gallery";
import { Container } from "@/components/ui/container";
import { PageHero } from "@/components/ui/page-hero";
import { ContentUnavailable, PublicListControls } from "@/components/content/public-list-controls";
import { galleryItems as staticItems } from "@/data/public-content";
import { getPublicListOptions, listPublishedContent } from "@/lib/public-content";

export const metadata: Metadata = { title: "Gallery", description: "Browse MRH construction, infrastructure, procurement and project media.", alternates: { canonical: "/gallery" } };
type Props = { searchParams: Promise<Record<string, string | string[] | undefined>> };
export default async function GalleryPage({ searchParams }: Props) {
  const options = getPublicListOptions(await searchParams);
  const page = await listPublishedContent("gallery", options);
  const items = page.items.map((entry) => {
    const isVideo = entry.category === "Video";
    const src = isVideo ? entry.mediaUrl : entry.images[0] || "";
    return { id: entry.id, type: isVideo ? "video" as const : "photo" as const, category: entry.subcategory || "General", title: entry.title, alt: entry.title, src, poster: entry.images[0], isPresentationAsset: false };
  }).filter((item) => item.src);
  const displayItems = page.items.length ? items : staticItems;
  return <><PageHero breadcrumbSize="large" eyebrow="Gallery" image="/media/infrastructure-demo.avif" imageAlt="Bangladesh infrastructure landscape" imageTreatment="light" showDetails={false} showEyebrow={false} spacing="roomy" title="A closer look at our capabilities." titleSize="compact"/><section className="bg-paper py-12 md:py-16"><Container>{page.error ? <ContentUnavailable message={page.error}/> : <>{page.items.length ? <PublicListControls action="/gallery" search={options.search} category={options.category} categories={page.categories} sortBy={options.sortBy} direction={options.direction} pageSize={options.pageSize} pagination={page.pagination}/> : null}<MediaGallery items={displayItems}/></>}</Container></section></>;
}
