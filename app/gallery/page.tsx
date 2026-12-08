import type { Metadata } from "next";
import Link from "next/link";
import { FolderOpen } from "lucide-react";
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

              {page.categories.length > 0 && (
                <div
                  className="mb-6 flex flex-wrap items-center gap-2"
                  aria-label="Project folders"
                >
                  <span className="mr-1 inline-flex items-center gap-1.5 text-xs font-bold uppercase tracking-wider text-carbon/60">
                    <FolderOpen
                      aria-hidden="true"
                      className="size-4 text-amber-deep"
                    />
                    Project Folders:
                  </span>
                  <Link
                    href={
                      options.mediaType
                        ? `/gallery?mediaType=${encodeURIComponent(options.mediaType)}`
                        : "/gallery"
                    }
                    className={`inline-flex min-h-9 items-center border px-3 text-xs font-bold transition-colors ${!options.category ? "border-carbon bg-carbon text-paper" : "border-carbon/18 bg-surface text-carbon hover:border-amber-deep"}`}
                  >
                    All Folders
                  </Link>
                  {page.categories.map((folder) => {
                    const params = new URLSearchParams();
                    params.set("category", folder);
                    if (options.mediaType) {
                      params.set("mediaType", options.mediaType);
                    }
                    const active = options.category === folder;
                    return (
                      <Link
                        key={folder}
                        href={`/gallery?${params.toString()}`}
                        className={`inline-flex min-h-9 items-center gap-1.5 border px-3 text-xs font-bold transition-colors ${active ? "border-amber-deep bg-amber text-carbon" : "border-carbon/18 bg-surface text-carbon hover:border-amber-deep"}`}
                      >
                        <FolderOpen aria-hidden="true" className="size-3.5" />
                        {folder}
                      </Link>
                    );
                  })}
                </div>
              )}

              {items.length ? <MediaGallery items={items} /> : <ContentUnavailable />}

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
