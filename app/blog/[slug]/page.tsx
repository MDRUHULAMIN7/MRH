import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { Container } from "@/components/ui/container";
import { PageHero } from "@/components/ui/page-hero";
import { blogPosts } from "@/data/public-content";
import { getPublishedContentBySlug } from "@/lib/public-content";

type Props = { readonly params: Promise<{ slug: string }> };
export function generateStaticParams() {
  return blogPosts.map((post) => ({ slug: post.slug }));
}
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const managed = await getPublishedContentBySlug("blog", slug);
  if (managed) return { title: managed.title, description: managed.subtitle || managed.description.replace(/<[^>]*>/g, " ").slice(0, 160), alternates: { canonical: `/blog/${slug}` } };
  const post = blogPosts.find((item) => item.slug === slug);
  return post
    ? {
        title: post.metaTitle,
        description: post.metaDescription,
        alternates: { canonical: `/blog/${post.slug}` },
      }
    : { title: "Article Not Found" };
}
export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params;
  const managed = await getPublishedContentBySlug("blog", slug);
  if (managed) return <><PageHero breadcrumbs={[{ label: "Blog", href: "/blog" }, { label: managed.title }]} coordinate={`${managed.author || "MRH"} / ${managed.publishedAt.slice(0, 10)}`} description={managed.subtitle} eyebrow={managed.category || "Insight"} image={managed.images[0] || "/media/procurement-warehouse-hero-v2.avif"} imageAlt={managed.title} title={managed.title}/><article className="bg-paper py-16 md:py-24"><Container className="max-w-4xl">{managed.images[0] ? <div className="relative aspect-[16/9] overflow-hidden"><Image alt={managed.title} className="object-cover" fill priority sizes="100vw" src={managed.images[0]}/></div> : null}<div className="prose prose-lg mt-10 max-w-none text-graphite/75" dangerouslySetInnerHTML={{ __html: managed.description }}/></Container></article></>;
  const post = blogPosts.find((item) => item.slug === slug);
  if (!post) notFound();
  return (
    <>
      <PageHero
        breadcrumbs={[{ label: "Blog", href: "/blog" }, { label: post.title }]}
        coordinate={`${post.author} / ${post.publishedDate}`}
        description={post.summary}
        eyebrow={post.category}
        image={post.image}
        imageAlt={post.title}
        title={post.title}
      />
      <article className="bg-paper py-16 md:py-24">
        <Container className="max-w-4xl">
          <div className="relative aspect-[16/9] overflow-hidden">
            <Image
              alt={post.title}
              className="object-cover"
              fill
              priority
              sizes="100vw"
              src={post.image}
            />
          </div>
          <div className="mt-10 space-y-6 text-lg leading-8 text-graphite/75">
            {post.body.map((paragraph, index) => (
              <p key={`${post.id}-${index}`}>{paragraph}</p>
            ))}
          </div>
        </Container>
      </article>
    </>
  );
}
