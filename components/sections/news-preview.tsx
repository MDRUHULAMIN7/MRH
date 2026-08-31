import Image from "next/image";
import Link from "next/link";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { publications } from "@/data/public-content";

export function NewsPreview() {
  if (publications.length === 0) return null;
  return (
    <section className="bg-canvas py-16 md:py-20">
      <Container>
        <SectionHeading
          eyebrow="News & Events"
          title="Latest company updates."
        />
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {publications.slice(0, 3).map((item) => (
            <article className="border border-carbon/14 bg-paper" key={item.id}>
              <div className="relative aspect-[16/10]">
                <Image
                  alt={item.imageAlt}
                  className="object-cover"
                  fill
                  sizes="33vw"
                  src={item.image}
                />
              </div>
              <div className="p-6">
                <p className="section-label text-amber-deep">
                  {item.type} / {item.date}
                </p>
                <h3 className="mt-3 font-heading text-xl font-bold">
                  <Link href={`/news-events/${item.slug}`}>{item.title}</Link>
                </h3>
              </div>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}
