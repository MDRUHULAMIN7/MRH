import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Container } from "@/components/ui/container";
import type { PublicContentEntry } from "@/lib/public-content";

export function GalleryPreview({ entries = [] }: { entries?: PublicContentEntry[] }) {
  const items = entries.filter((entry) => entry.images[0] || entry.mediaUrl).slice(0, 4);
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
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {items.map((entry) => {
            const isVideo = entry.category === "Video";
            const cover = entry.images[0] || "/media/construction-demo.avif";
            return (
              <Link
                className="group relative aspect-[4/3] overflow-hidden bg-brand-deep"
                href={entry.slug ? `/gallery/${entry.slug}` : "/gallery"}
                key={entry.id}
              >
                <Image
                  alt={entry.title}
                  className="object-cover transition duration-500 group-hover:scale-105"
                  fill
                  sizes="(max-width: 640px) 100vw, 25vw"
                  src={cover}
                />
                <div aria-hidden="true" className="absolute inset-0 bg-linear-to-t from-brand-deep/85 via-transparent to-transparent" />
                <span className="absolute right-3 top-3 bg-surface/90 px-2 py-1 text-[10px] font-bold uppercase tracking-wider text-carbon">
                  {isVideo ? "Video" : entry.images.length > 1 ? `${entry.images.length} Photos` : "Photo"}
                </span>
                <span className="absolute inset-x-4 bottom-4 flex items-end justify-between gap-3 text-white">
                  <span>
                    <span className="section-label text-amber">{entry.subcategory || entry.category}</span>
                    <span className="mt-2 block font-heading text-lg font-bold">{entry.title}</span>
                  </span>
                  <ArrowUpRight aria-hidden="true" className="size-5 shrink-0" />
                </span>
              </Link>
            );
          })}
        </div>
      </Container>
    </section>
  );
}
