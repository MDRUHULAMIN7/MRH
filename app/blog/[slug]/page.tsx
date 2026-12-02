import type { Metadata } from "next";
import Image from "next/image";
import { notFound } from "next/navigation";
import { Container } from "@/components/ui/container";
import { PageHero } from "@/components/ui/page-hero";
import { getPublishedContentBySlug } from "@/lib/public-content";

type Props = { params: Promise<{ slug: string }> };
function excerpt(value: string) { return value.replace(/<[^>]*>/g, " ").replace(/\s+/g, " ").trim().slice(0, 160); }
export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { slug } = await params;
  const post = await getPublishedContentBySlug("blog", slug);
  return post ? { title: post.title, description: post.subtitle || excerpt(post.description), alternates: { canonical: `/blog/${slug}` } } : { title: "Article Not Found" };
}
export default async function BlogPostPage({ params }: Props) {
  const { slug } = await params;
  const post = await getPublishedContentBySlug("blog", slug);
  if (!post) notFound();
  const image = post.mediaUrl || post.images[0] || "/media/procurement-warehouse-hero-v2.avif";
  return <><PageHero breadcrumbs={[{ label: "Blog", href: "/blog" }, { label: post.title }]} coordinate={`${post.author || "MRH"} / ${post.publishedAt.slice(0, 10)}`} description={post.subtitle || excerpt(post.description)} eyebrow={post.category || "Insight"} image={image} imageAlt={post.title} title={post.title}/><article className="bg-paper py-16 md:py-24"><Container className="max-w-4xl">{post.mediaUrl || post.images[0] ? <div className="relative aspect-[16/9] overflow-hidden"><Image alt={post.title} className="object-cover" fill priority sizes="100vw" src={image}/></div> : null}<div className="prose prose-lg mt-10 max-w-none text-graphite/75" dangerouslySetInnerHTML={{ __html: post.description }}/></Container></article></>;
}
