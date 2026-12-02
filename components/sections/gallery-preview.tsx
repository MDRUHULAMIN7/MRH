import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Container } from "@/components/ui/container";
import { galleryItems } from "@/data/public-content";
import type { PublicContentEntry } from "@/lib/public-content";

export function GalleryPreview({ entries = [] }: { entries?: PublicContentEntry[] }) {
  if (entries.length) return <section className="bg-paper py-16 md:py-20 lg:py-24"><Container><div><p className="section-label mb-5 text-amber-deep">Our Work in Focus</p><h2 className="display-heading max-w-4xl text-[clamp(2rem,4vw,3.5rem)] leading-tight text-carbon">Construction Sites, Supply Operations &amp; Asset Removal</h2></div><div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">{entries.map((entry) => entry.images[0] ? <Link className="group relative aspect-[4/3] overflow-hidden bg-graphite" href="/gallery" key={entry.id}><Image alt={entry.title} className="object-cover transition duration-500 group-hover:scale-105" fill sizes="25vw" src={entry.images[0]}/><span className="absolute inset-x-4 bottom-4 font-heading text-lg font-bold text-white">{entry.title}</span></Link> : null)}</div></Container></section>;
  const items = galleryItems.slice(0, 4);
  if (items.length === 0) return null;
  return (
    <section className="bg-paper py-16 md:py-20 lg:py-24">
      <Container>
        <div>
          <p
            className="section-label mb-5 flex items-center gap-3 text-amber-deep"
            style={{ fontSize: "clamp(1.05rem, 1.35vw, 1.15rem)" }}
          >
            <span aria-hidden="true" className="h-px w-8 bg-current" />
            Our Work in Focus
          </p>
          <h2 className="display-heading max-w-4xl text-[clamp(2.15rem,5vw,4.8rem)] leading-[0.98] text-carbon">
            Construction Sites, Supply Operations &amp; Asset Removal
          </h2>
        </div>
        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-12">
          {items.map((item, index) => (
            <Link
              className={`group relative aspect-[4/3] overflow-hidden bg-graphite ${index === 0 || index === 3 ? "lg:col-span-7" : "lg:col-span-5"}`}
              href="/gallery"
              key={item.id}
            >
              <Image
                alt={item.alt}
                className="object-cover saturate-[.78] transition duration-500 group-hover:scale-105"
                fill
                loading="lazy"
                sizes="(max-width: 1024px) 100vw, 58vw"
                src={item.src}
              />
              <div
                aria-hidden="true"
                className="absolute inset-0 bg-linear-to-t from-carbon/82 via-transparent to-transparent"
              />
              <span className="absolute inset-x-5 bottom-5 flex items-end justify-between gap-4 text-paper">
                <span>
                  <span className="section-label text-amber">
                    {item.category}
                  </span>
                  <span className="mt-2 block font-heading text-xl font-bold">
                    {item.title}
                  </span>
                </span>
                <ArrowUpRight aria-hidden="true" className="size-5 shrink-0" />
              </span>
            </Link>
          ))}
        </div>
      </Container>
    </section>
  );
}
