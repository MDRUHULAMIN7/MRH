import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Container } from "@/components/ui/container";
import { PageHero } from "@/components/ui/page-hero";
import { getPublishedContentBySlug } from "@/lib/public-content";
import { ImageSlider } from "@/components/ui/image-slider";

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
  return (
    <>
      <PageHero
        breadcrumbs={[{ label: "Gallery", href: "/gallery" }, { label: media.title }]}
        description={media.subtitle || excerpt(media.description)}
        eyebrow={media.subcategory || "Gallery"}
        image={image || "/media/infrastructure-demo.avif"}
        imageAlt={media.title}
        imageTreatment="light"
        showDetails={false}
        showEyebrow={false}
        spacing="roomy"
        title={media.title}
        titleSize="compact"
      />
      <section className="bg-surface py-12 md:py-20">
        <Container className="max-w-5xl">
          {isVideo && media.mediaUrl ? (
            embedUrl ? (
              <div className="aspect-video overflow-hidden bg-brand-dark">
                <iframe className="size-full" src={embedUrl} title={media.title} allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowFullScreen />
              </div>
            ) : (
              <video className="aspect-video w-full bg-brand-dark" controls poster={image} src={media.mediaUrl} />
            )
          ) : media.images.length ? (
            <ImageSlider images={media.images} title={media.title} />
          ) : null}
          <h2 className="mt-8 font-heading text-2xl font-bold">{media.title}</h2>
          {media.subtitle ? <p className="mt-2 text-base leading-7 text-graphite/75">{media.subtitle}</p> : null}
          {media.description ? <div className="prose mt-8 max-w-none text-graphite/75" dangerouslySetInnerHTML={{ __html: media.description }} /> : null}
        </Container>
      </section>
    </>
  );
}
