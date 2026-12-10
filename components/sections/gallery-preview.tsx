import { MediaGallery } from "@/components/gallery/media-gallery";
import { Container } from "@/components/ui/container";
import type { GalleryItem } from "@/data/public-content";
import type { PublicContentEntry } from "@/lib/public-content";

export function GalleryPreview({
  entries = [],
}: {
  entries?: PublicContentEntry[];
}) {
  const items: GalleryItem[] = entries
    .filter((entry) => entry.images[0] || entry.mediaUrl)
    .slice(0, 4)
    .map((entry) => {
      const isVideo = entry.category === "Video";
      return {
        id: entry.id,
        slug: entry.slug,
        type: isVideo ? "video" : "photo",
        category: entry.subcategory || entry.title,
        title: entry.title,
        photoCount: entry.images.length,
        images: isVideo ? undefined : entry.images,
        src: isVideo ? entry.mediaUrl : entry.images[0] || "",
        alt: entry.title,
        poster: entry.images[0],
        isPresentationAsset: false,
      };
    });
  if (!items.length) return null;
  return (
    <section className="bg-surface py-16 md:py-20 lg:py-24">
      <Container>
        <div>
          <p className="section-label mb-5 flex items-center gap-3 text-amber-deep">
            <span aria-hidden="true" className="h-px w-8 bg-current" />
            Our Work in Focus
          </p>
          <h2 className="display-heading max-w-4xl text-[clamp(2rem,4vw,3.5rem)] leading-tight text-carbon">
            Construction Sites, Supply Operations &amp; Asset Removal
          </h2>
        </div>
        <MediaGallery items={items} folderCards />
      </Container>
    </section>
  );
}
