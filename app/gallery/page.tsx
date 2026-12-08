import type { Metadata } from "next";
import { MediaGallery } from "@/components/gallery/media-gallery";
import { Container } from "@/components/ui/container";
import { PageHero } from "@/components/ui/page-hero";
import {
  ContentUnavailable,
  PublicListControls,
  PublicPagination,
} from "@/components/content/public-list-controls";
import { getPublicListOptions, listPublishedContent } from "@/lib/public-content";

export const metadata: Metadata = {
  title: "Gallery",
  description:
    "Browse MRH project photo folders and video posts across construction, infrastructure, and procurement.",
  alternates: { canonical: "/gallery" },
};

type Props = {
  searchParams: Promise<Record<string, string | string[] | undefined>>;
};

export default async function GalleryPage({ searchParams }: Props) {
  const options = getPublicListOptions(await searchParams);
  const page = await listPublishedContent("gallery", options);
  const banner = page.items.find((entry) => entry.category === "Video" ? Boolean(entry.mediaUrl) : Boolean(entry.images[0]));
  const bannerIsVideo = banner?.category === "Video";
  const items = page.items
    .map((entry) => {
      const isVideo = entry.category === "Video";
      const src = isVideo ? entry.mediaUrl : entry.images[0] || "";
      return {
        id: entry.id,
        slug: entry.slug,
        type: isVideo ? ("video" as const) : ("photo" as const),
        category: entry.subcategory || entry.title,
        title: entry.title,
        photoCount: entry.images.length,
        images: isVideo ? undefined : entry.images,
        alt: entry.title,
        src,
        poster: entry.images[0],
        isPresentationAsset: false,
      };
    })
    .filter((item) => item.src);

  return (
    <>
      <PageHero
        breadcrumbSize="large"
        eyebrow="Gallery"
        image={!bannerIsVideo ? banner?.images[0] || "/media/infrastructure-demo.avif" : undefined}
        video={bannerIsVideo ? banner?.mediaUrl : undefined}
        imageAlt="Bangladesh infrastructure landscape"
        imageTreatment="light"
        showDetails={false}
        showEyebrow={false}
        spacing="roomy"
        title="A closer look at our capabilities."
        titleSize="compact"
      />
      <section className="bg-surface py-12 md:py-16">
        <Container>
          {page.error ? (
            <ContentUnavailable message={page.error} />
          ) : (
            <>
              <PublicListControls
                action="/gallery"
                search={options.search}
                category={options.category}
                categories={page.categories}
                sortBy={options.sortBy}
                direction={options.direction}
                pageSize={options.pageSize}
                mediaType={options.mediaType}
              />

              {items.length ? <MediaGallery items={items} folderCards /> : <ContentUnavailable />}

              <PublicPagination
                action="/gallery"
                search={options.search}
                category={options.category}
                sortBy={options.sortBy}
                direction={options.direction}
                mediaType={options.mediaType}
                pagination={page.pagination}
                pageSize={options.pageSize}
              />
            </>
          )}
        </Container>
      </section>
    </>
  );
}
