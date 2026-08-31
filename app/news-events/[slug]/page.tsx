import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { Container } from "@/components/ui/container";
import { PageHero } from "@/components/ui/page-hero";
import { publications } from "@/data/public-content";

type Props = { readonly params: Promise<{ slug: string }> };
export function generateStaticParams() {
  return publications.map((item) => ({ slug: item.slug }));
}
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const item = publications.find((entry) => entry.slug === slug);
  return item
    ? {
        title: item.title,
        description: item.summary,
        alternates: { canonical: `/news-events/${item.slug}` },
      }
    : { title: "Update Not Found" };
}
export default async function PublicationPage({ params }: Props) {
  const { slug } = await params;
  const item = publications.find((entry) => entry.slug === slug);
  if (!item) notFound();
  return (
    <>
      <PageHero
        breadcrumbs={[
          { label: "News & Events", href: "/news-events" },
          { label: item.title },
        ]}
        coordinate={`${item.type} / ${item.date}`}
        description={item.summary}
        eyebrow={item.type}
        image={item.image}
        imageAlt={item.imageAlt}
        title={item.title}
      />
      <article className="bg-paper py-16 md:py-24">
        <Container className="max-w-4xl">
          <div className="relative aspect-[16/9] overflow-hidden">
            <Image
              alt={item.imageAlt}
              className="object-cover"
              fill
              priority
              sizes="100vw"
              src={item.image}
            />
          </div>
          <div className="mt-10 space-y-6 text-lg leading-8 text-graphite/72">
            {item.body.map((paragraph, index) => (
              <p key={`${item.id}-${index}`}>{paragraph}</p>
            ))}
          </div>
        </Container>
      </article>
    </>
  );
}
