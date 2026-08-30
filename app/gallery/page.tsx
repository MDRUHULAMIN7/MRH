import type { Metadata } from "next";
import { MediaGallery } from "@/components/gallery/media-gallery";
import { Container } from "@/components/ui/container";
import { PageHero } from "@/components/ui/page-hero";
import { galleryItems } from "@/data/public-content";

export const metadata: Metadata = {
  title: "Gallery",
  description:
    "Browse MRH construction, infrastructure, procurement and auction capability presentation media.",
  alternates: { canonical: "/gallery" },
};

export default function GalleryPage() {
  return (
    <>
      <PageHero
        coordinate="Photos / Videos / Categories"
        description="A responsive, accessible media collection with category filters and keyboard-friendly viewing."
        eyebrow="Gallery"
        image="/media/infrastructure-demo.avif"
        imageAlt="Bangladesh infrastructure landscape"
        title="A closer look at our capabilities."
      />
      <section className="bg-paper py-16 md:py-24">
        <Container>
          <div className="mb-10 grid gap-5 lg:grid-cols-[1fr_0.85fr] lg:items-end">
            <div>
              <p className="section-label text-amber-deep">Media Library</p>
              <h2 className="display-heading mt-4 text-[clamp(2.4rem,5vw,5rem)] leading-[0.97]">
                Photos and videos, clearly organized.
              </h2>
            </div>
            <p className="max-w-2xl text-sm leading-7 text-graphite/70">
              Current media files are presentation assets supplied with the
              website project. They are not labelled as completed MRH projects.
              Verified company media can replace them through the centralized
              gallery data.
            </p>
          </div>
          <MediaGallery items={galleryItems} />
        </Container>
      </section>
    </>
  );
}
