import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Container } from "@/components/ui/container";
import { SectionHeading } from "@/components/ui/section-heading";
import { blogPosts } from "@/data/public-content";
import type { PublicContentEntry } from "@/lib/public-content";
import { PublicContentGrid } from "@/components/content/public-content-grid";

export function NewsPreview({ entries = [] }: { entries?: PublicContentEntry[] }) {
  if (entries.length) return <section className="bg-canvas py-16 md:py-20"><Container><SectionHeading eyebrow="News & Insights" title="Insights from Our Work"/><div className="mt-10"><PublicContentGrid items={entries} kind="blog"/></div></Container></section>;
  if (blogPosts.length === 0) return null;
  return (
    <section className="bg-canvas py-16 md:py-20">
      <Container>
        <SectionHeading
          eyebrow="News & Insights"
          title="Insights from Our Work"
        />
        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {blogPosts.slice(0, 3).map((post) => (
            <article
              className="group flex flex-col border border-carbon/14 bg-paper"
              key={post.id}
            >
              <div className="relative aspect-[16/10]">
                <Image
                  alt={post.title}
                  className="object-cover"
                  fill
                  sizes="33vw"
                  src={post.image}
                />
              </div>
              <div className="flex flex-1 flex-col p-6">
                <p className="section-label text-amber-deep">{post.category}</p>
                <h3 className="mt-3 font-heading text-xl font-bold leading-snug">
                  <Link
                    className="transition-colors hover:text-amber-deep"
                    href={`/blog/${post.slug}`}
                  >
                    {post.title}
                  </Link>
                </h3>
                <p className="mt-3 text-sm leading-6 text-graphite/70">
                  {post.summary}
                </p>
                <Link
                  className="mt-auto inline-flex items-center gap-2 pt-5 text-sm font-bold text-amber-deep"
                  href={`/blog/${post.slug}`}
                >
                  Read Article
                  <ArrowUpRight
                    aria-hidden="true"
                    className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                  />
                </Link>
              </div>
            </article>
          ))}
        </div>
      </Container>
    </section>
  );
}
