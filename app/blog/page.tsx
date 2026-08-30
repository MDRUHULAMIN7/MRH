import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { Container } from "@/components/ui/container";
import { ContentEmptyState } from "@/components/ui/content-empty-state";
import { PageHero } from "@/components/ui/page-hero";
import { blogPosts } from "@/data/public-content";

export const metadata: Metadata = {
  title: "Blog",
  description:
    "MRH articles and practical insights on construction, procurement, infrastructure and project coordination.",
  alternates: { canonical: "/blog" },
};

export default function BlogPage() {
  const categories = [...new Set(blogPosts.map((post) => post.category))];
  return (
    <>
      <PageHero
        coordinate="Insights / Articles"
        description="Approved company perspectives with authors, publication dates, categories and SEO-friendly detail pages."
        eyebrow="MRH Blog"
        image="/media/procurement-warehouse-hero-v2.avif"
        imageAlt="Procurement and planning workflow"
        title="Useful insight for practical work."
      />
      <section className="bg-paper py-16 md:py-24">
        <Container>
          {categories.length > 0 ? (
            <ul
              className="mb-10 flex flex-wrap gap-2"
              aria-label="Blog categories"
            >
              {categories.map((category) => (
                <li
                  className="border border-carbon/20 px-4 py-2 text-sm font-bold"
                  key={category}
                >
                  {category}
                </li>
              ))}
            </ul>
          ) : null}
          {blogPosts.length > 0 ? (
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {blogPosts.map((post) => (
                <article
                  className="border border-carbon/14 bg-white/60"
                  key={post.id}
                >
                  <div className="relative aspect-[16/10]">
                    <Image
                      alt=""
                      className="object-cover"
                      fill
                      sizes="(max-width: 768px) 100vw, 33vw"
                      src={post.image}
                    />
                  </div>
                  <div className="p-6">
                    <p className="section-label text-amber-deep">
                      {post.category} / {post.publishedDate}
                    </p>
                    <h2 className="mt-3 font-heading text-2xl font-bold">
                      <Link href={`/blog/${post.slug}`}>{post.title}</Link>
                    </h2>
                    <p className="mt-3 text-sm leading-6 text-graphite/68">
                      {post.summary}
                    </p>
                    <p className="mt-5 text-xs font-semibold text-graphite/55">
                      By {post.author}
                    </p>
                  </div>
                </article>
              ))}
            </div>
          ) : (
            <ContentEmptyState
              description="No client-approved articles, authors or publication dates have been supplied. The typed listing, metadata and SEO-friendly detail route are ready for verified content."
              title="No blog posts are published yet."
            />
          )}
        </Container>
      </section>
    </>
  );
}
