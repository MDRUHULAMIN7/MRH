import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Container } from "@/components/ui/container";
import { PageHero } from "@/components/ui/page-hero";
import { getPublishedContentBySlug, listPublishedContent } from "@/lib/public-content";
import { ImageSlider } from "@/components/ui/image-slider";
import Link from "next/link";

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
  const recent = await listPublishedContent("blog", { page: 1, pageSize: 6, search: "", category: "", sortBy: "publishedAt", direction: "desc" });
  const recentPosts = recent.items.filter((item) => item.id !== post.id).slice(0, 5);
  const images = [...new Set([post.mediaUrl, ...post.images].filter((src) => src && !/\.pdf(?:$|\?)/i.test(src)))];
  const publishedDate = new Date(post.publishedAt).toLocaleDateString(undefined, { year: "numeric", month: "long", day: "numeric" });
  return <><PageHero breadcrumbs={[{ label: "Blog", href: "/blog" }, { label: post.title }]} coordinate={publishedDate} eyebrow="" showEyebrow={false} image={image} imageAlt={post.title} title={post.title}/><article className="bg-paper py-12 md:py-20"><Container className="grid gap-12 lg:grid-cols-[minmax(0,7fr)_minmax(16rem,3fr)]"> <div>{images.length ? <ImageSlider images={images} title={post.title}/> : null}<h2 className="display-heading mt-8 text-3xl md:text-4xl">{post.title}</h2>{post.subtitle ? <p className="mt-3 text-base leading-7 text-graphite/75">{post.subtitle}</p> : null}<div className="prose prose-lg mt-8 max-w-none text-graphite/75" dangerouslySetInnerHTML={{ __html: post.description }}/></div><aside><h2 className="display-heading border-b border-carbon/20 pb-4 text-2xl">Recent Blogs</h2>{recentPosts.length ? <ul className="mt-5 space-y-3">{recentPosts.map((item) => <li key={item.id}><Link className="block border border-carbon/12 bg-white/65 p-4 transition-colors hover:border-amber-deep" href={`/blog/${item.slug}`}><span className="block text-xs font-semibold uppercase tracking-wider text-amber-deep">{item.category || "Insight"}</span><span className="mt-1 block font-semibold leading-snug">{item.title}</span></Link></li>)}</ul> : <p className="mt-5 border border-carbon/12 bg-white/65 p-4 text-sm text-graphite/65">No recent blogs are available.</p>}</aside></Container></article></>;
}
