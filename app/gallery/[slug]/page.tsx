import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, FolderOpen } from "lucide-react";
import { Container } from "@/components/ui/container";
import { PageHero } from "@/components/ui/page-hero";
import { getPublishedContentBySlug } from "@/lib/public-content";
import { ImageSlider } from "@/components/ui/image-slider";
import { MediaGallery } from "@/components/gallery/media-gallery";

type Props = { params: Promise<{ slug: string }> };

function youtubeEmbed(url: string) {
  try {
    const parsed = new URL(url);
    const id = parsed.hostname.includes("youtu.be")
      ? parsed.pathname.slice(1)
      : parsed.searchParams.get("v") || parsed.pathname.split("/").filter(Boolean).at(-1);
    return id && /^[\w-]+$/.test(id) ? `https://www.youtube-nocookie.com/embed/${id}` : null;
  } catch {
    return null;
  }
}

function excerpt(value: string) {
  return value.replace(/<[^>]*>/g, " ").replace(/\s+/g, " ").trim().slice(0, 160);
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const media = await getPublishedContentBySlug("gallery", slug);
  return media
    ? { title: media.title, description: media.subtitle || excerpt(media.description), alternates: { canonical: `/gallery/${slug}` } }
    : { title: "Gallery Item Not Found" };
}

export default async function GalleryDetailsPage({ params }: Props) {
  const { slug } = await params;
  const media = await getPublishedContentBySlug("gallery", slug);
  if (!media) notFound();

  const isVideo = media.category === "Video";
  const image = media.images[0];
  const embedUrl = isVideo ? youtubeEmbed(media.mediaUrl) : null;
  const folderName = media.subcategory || media.title;
  const folderPhotos = media.images.map((src, index) => ({
    id: `${media.id}-${index}`,
    type: "photo" as const,
    title: `${media.title} — Photo ${index + 1}`,
    alt: `${media.title} photo ${index + 1}`,
    src,
    isPresentationAsset: false,
  }));

  return (
    <>
      <PageHero
        breadcrumbs={[
          { label: "Gallery", href: "/gallery" },
          ...(folderName !== media.title ? [{ label: folderName, href: `/gallery?category=${encodeURIComponent(folderName)}` }] : []),
          { label: media.title },
        ]}
        description={media.subtitle || excerpt(media.description)}
        eyebrow={folderName}
        image={!isVideo ? image || "/media/infrastructure-demo.avif" : undefined}
        video={isVideo ? media.mediaUrl : undefined}
        imageAlt={media.title}
        imageTreatment="light"
        showDetails={Boolean(media.subtitle || excerpt(media.description))}
        showEyebrow={false}
        spacing="roomy"
        title={media.title}
        titleSize="compact"
      />
      <section className="bg-surface py-12 md:py-20">
        <Container className="max-w-5xl">
          <div className="mb-8 flex flex-wrap items-center justify-between gap-4 border-b border-carbon/12 pb-4">
            <div className="flex flex-wrap items-center gap-3 text-xs font-bold uppercase tracking-wider text-carbon/70">
              <span className="inline-flex items-center gap-1.5 border border-carbon/15 bg-paper px-3 py-1.5 text-carbon">
                <FolderOpen aria-hidden="true" className="size-4 text-amber-deep" />
                Project Folder: {folderName}
              </span>
              {!isVideo && (
                <span className="border border-amber-deep/25 bg-amber/15 px-3 py-1.5 text-carbon">
                  {media.images.length} {media.images.length === 1 ? "Photo" : "Photos"}
                </span>
              )}
            </div>
            <Link
              href="/gallery"
              className="inline-flex items-center gap-2 text-sm font-bold text-carbon transition-colors hover:text-amber-deep"
            >
              <ArrowLeft aria-hidden="true" className="size-4" />
              Back to Gallery
            </Link>
          </div>

          {isVideo && media.mediaUrl ? (
            embedUrl ? (
              <div className="aspect-video overflow-hidden bg-brand-dark">
                <iframe
                  className="size-full"
                  src={embedUrl}
                  title={media.title}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
                  referrerPolicy="strict-origin-when-cross-origin"
                  allowFullScreen
                />
              </div>
            ) : (
              <video className="aspect-video w-full bg-brand-dark" controls poster={image} src={media.mediaUrl} />
            )
          ) : media.images.length ? (
            <ImageSlider images={media.images} title={media.title} />
          ) : null}

          <h2 className="mt-8 font-heading text-2xl font-bold">{media.title}</h2>
          {media.subtitle ? <p className="mt-2 text-base leading-7 text-graphite/75">{media.subtitle}</p> : null}
          {media.description ? <div className="prose mt-6 max-w-none text-graphite/75" dangerouslySetInnerHTML={{ __html: media.description }} /> : null}

          {!isVideo && folderPhotos.length > 1 ? (
            <div className="mt-12 border-t border-carbon/12 pt-10">
              <h3 className="font-heading text-xl font-bold text-carbon">
                All Photos in This Folder ({folderPhotos.length})
              </h3>
              <MediaGallery items={folderPhotos} />
            </div>
          ) : null}
        </Container>
      </section>
    </>
  );
}
