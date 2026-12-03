import Image from "next/image";
import Link from "next/link";
import { ArrowDownToLine, ArrowUpRight, FileCheck2 } from "lucide-react";
import type { PublicContentEntry } from "@/lib/public-content";

export type PublicCardKind = "blog" | "product" | "project" | "certificate" | "notice";

function plainText(value: string) {
  return value.replace(/<[^>]*>/g, " ").replace(/\s+/g, " ").trim();
}

function summary(entry: PublicContentEntry) {
  return plainText(entry.subtitle || entry.description).slice(0, 220);
}

export function PublicContentGrid({
  items,
  kind,
}: {
  items: PublicContentEntry[];
  kind: PublicCardKind;
}) {
  if (items.length === 0) return null;
  return (
    <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
      {items.map((entry) => {
        const documentUrl = kind === "notice" ? entry.mediaUrl : kind === "certificate" ? entry.mediaUrl || entry.images[0] : entry.images[0];
        const imageUrl = (kind === "blog" && entry.mediaUrl ? entry.mediaUrl : "") || entry.images.find((image) => !/\.pdf(?:$|\?)/i.test(image));
        const heading = entry.title || entry.companyName || "Untitled";
        const date = entry.publishedAt
          ? new Date(entry.publishedAt).toLocaleDateString(undefined, { year: "numeric", month: "short", day: "numeric" })
          : "Published";
        const detailHref = kind === "blog" ? `/blog/${entry.slug}` : kind === "project" ? `/projects/${entry.slug}` : kind === "product" ? `/products/${entry.slug}` : "";
        const card = (
          <article className="group flex h-full flex-col overflow-hidden border border-carbon/14 bg-surface/75 transition-[border-color,box-shadow,transform] duration-300 hover:-translate-y-0.5 hover:border-amber-deep/40 hover:shadow-hard" key={entry.id}>
            <div className={`relative overflow-hidden ${kind === "blog" ? "aspect-[1200/630] bg-surface" : "aspect-[16/10] bg-canvas"}`}>
              {imageUrl ? (
                <Image alt={heading} className={kind === "blog" ? "object-contain" : "object-cover transition-transform duration-500 group-hover:scale-[1.035]"} fill sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw" src={imageUrl} />
              ) : (
                <div className="grid h-full place-items-center"><FileCheck2 aria-hidden="true" className="size-12 stroke-[1.2] text-amber-deep" /></div>
              )}
              <span className="section-label absolute left-3 top-3 bg-brand-dark/90 px-2.5 py-1.5 text-paper">{kind === "product" ? entry.productType : entry.category || (kind === "notice" ? "Notice" : kind)}</span>
            </div>
            <div className="flex flex-1 flex-col p-5 sm:p-6">
              <p className="section-label text-amber-deep">{date}</p>
              <h2 className={`mt-3 font-heading font-bold leading-snug text-carbon ${kind === "blog" ? "blog-card-title" : "text-xl tracking-[-0.03em]"}`}>{detailHref ? <Link className="transition-colors hover:text-amber-deep" href={detailHref}>{heading}</Link> : heading}</h2>
              {summary(entry) ? <p className="mt-3 line-clamp-4 text-sm leading-6 text-graphite/72">{summary(entry)}</p> : null}
              {kind === "product" && entry.features.length > 0 ? <p className="mt-3 text-xs font-semibold text-graphite/65">{entry.features.slice(0, 3).join(" · ")}</p> : null}
              {kind === "certificate" && entry.companyName ? <p className="mt-3 text-sm text-graphite/65">{entry.companyName}</p> : null}
              {detailHref ? (
                <Link className="mt-auto inline-flex items-center gap-2 pt-5 text-sm font-bold text-amber-deep" href={detailHref}>{kind === "blog" ? "Read blog" : `View ${kind}`}<ArrowUpRight aria-hidden="true" className="size-4 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5" /></Link>
              ) : documentUrl ? (
                <a className="mt-auto inline-flex items-center gap-2 pt-5 text-sm font-bold text-amber-deep" href={documentUrl} rel="noreferrer" target="_blank">{kind === "notice" ? "Open attachment" : /\.pdf(?:$|\?)/i.test(documentUrl) ? "View PDF" : "View credential"}<ArrowDownToLine aria-hidden="true" className="size-4" /></a>
              ) : null}
            </div>
          </article>
        );
        return card;
      })}
    </div>
  );
}

export function PublishedProjectCard({ entry, tone = "dark" }: { entry: PublicContentEntry; tone?: "dark" | "light" }) {
  const light = tone === "light";
  const image = entry.images[0] || "/media/construction-demo.avif";
  return (
    <article className={`group relative h-full overflow-hidden border shadow-[0_20px_60px_rgb(11_13_15/.12)] ${light ? "border-carbon/14 bg-white text-carbon" : "border-white/14 bg-brand-dark text-paper"}`}>
      <div className="relative aspect-[4/3] overflow-hidden">
        <Image alt={entry.title} className="object-cover saturate-[.82] transition duration-700 group-hover:scale-[1.04]" fill sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw" src={image} />
        <div aria-hidden="true" className="absolute inset-0 bg-linear-to-t from-brand-deep via-brand-deep/10 to-transparent" />
        <span className="section-label absolute left-4 top-4 z-10 border border-amber/55 bg-brand-dark/86 px-3 py-2 text-amber">{entry.projectStatus}</span>
      </div>
      <div className="relative z-10 p-6">
        <h3 className="mt-3 font-heading text-2xl font-bold leading-tight tracking-[-0.045em]">{entry.title}</h3>
        <p className={`mt-4 line-clamp-4 text-sm leading-6 ${light ? "text-graphite/75" : "text-steel"}`}>{summary(entry)}</p>
        <Link className={`mt-6 inline-flex items-center gap-2 font-bold transition-colors hover:text-amber-deep ${light ? "text-carbon" : "text-paper hover:text-amber"}`} href={`/projects/${entry.slug}`}>View Project Details<ArrowUpRight aria-hidden="true" className="size-4" /></Link>
      </div>
    </article>
  );
}
