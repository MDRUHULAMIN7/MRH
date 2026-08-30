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
        breadcrumbSize="large"
        eyebrow="Gallery"
        image="/media/infrastructure-demo.avif"
        imageAlt="Bangladesh infrastructure landscape"
        imageTreatment="light"
        showDetails={false}
        showEyebrow={false}
        spacing="roomy"
        title="A closer look at our capabilities."
        titleSize="compact"
      />
      <section className="bg-paper py-12 md:py-16">
        <Container>
          <MediaGallery items={galleryItems} />
        </Container>
      </section>
    </>
  );
}
