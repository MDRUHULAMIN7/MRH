import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { galleryItems } from "@/data/public-content";

export function GalleryPreview() {
  const items = galleryItems.slice(0, 4);
  if (items.length === 0) return null;
  return (
    <section className="bg-paper py-16 md:py-20 lg:py-24">
      <Container>
        <SectionHeading
          align="split"
          description="A visual preview of the supplied construction, infrastructure, procurement and auction presentation media."
          eyebrow="Gallery Preview"
          title="Work, process and capability."
        />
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
