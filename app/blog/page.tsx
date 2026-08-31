import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";
import { Container } from "@/components/ui/container";
import { PageHero } from "@/components/ui/page-hero";
import { SectionHeading } from "@/components/ui/section-heading";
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
        breadcrumbSize="large"
        eyebrow="Blog"
        image="/media/procurement-warehouse-hero-v2.avif"
        imageAlt="Procurement and planning workflow"
        imageTreatment="light"
        showDetails={false}
        showEyebrow={false}
        spacing="roomy"
        title="Useful insight for practical work."
        titleSize="compact"
      />
      <section className="bg-paper py-16 md:py-24">
        <Container>
          <SectionHeading
            eyebrow="Insights & Guidance"
            title="Ideas built for real project work."
          />
          {categories.length > 0 ? (
            <ul
              className="mb-10 mt-10 flex flex-wrap gap-2"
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
                  className="group overflow-hidden border border-carbon/14 bg-white/70 transition-[border-color,box-shadow,transform] duration-300 hover:-translate-y-1 hover:border-amber-deep/45 hover:shadow-hard"
                  key={post.id}
                >
                  <div className="relative aspect-[16/10] overflow-hidden">
                    <Image
                      alt={post.title}
                      className="object-cover transition-transform duration-500 group-hover:scale-[1.035]"
                      fill
                      sizes="(max-width: 768px) 100vw, 33vw"
                      src={post.image}
                    />
                  </div>
                  <div className="p-6">
                    <p className="section-label text-amber-deep">
                      {post.category} / {post.publishedDate}
                    </p>
                    <h2 className="mt-3 font-heading text-2xl font-bold tracking-[-0.04em]">
                      <Link href={`/blog/${post.slug}`}>{post.title}</Link>
                    </h2>
                    <p className="mt-3 text-sm leading-6 text-graphite/68">
                      {post.summary}
                    </p>
                    <p className="mt-5 text-xs font-semibold text-graphite/55">
                      By {post.author}
                    </p>
                    <Link
                      className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-amber-deep"
                      href={`/blog/${post.slug}`}
                    >
                      Read article
                      <ArrowUpRight
                        aria-hidden="true"
                        className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                      />
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          ) : null}
        </Container>
      </section>
    </>
  );
}
