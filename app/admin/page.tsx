"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import {
  ArrowUpRight, Award, Boxes, Building2, FileText,
  FolderKanban, Image as ImageIcon, LoaderCircle, Mail, Newspaper, Plus,
  ShieldCheck, Sparkles,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";
import { Button } from "@/components/ui/button";
import { DashboardAnalytics } from "@/components/admin/dashboard-analytics";
import { adminFetch } from "@/lib/admin-fetch";

type Metric = { total: number; published: number; draft: number };
type DashboardData = {
  userRole: "admin" | "super_admin";
  totals: {
    projects: Metric;
    gallery: Metric;
    products: Metric;
    certificates: Metric;
    notices: Metric;
    blog: Metric;
    publishedContent: number;
    draftContent: number;
    unreadMessages: number;
    adminsCount: number | null;
    projectStatus: { ONGOING: number; COMPLETED: number; UPCOMING: number };
  };
  publishingActivity: { key: string; label: string; count: number }[];
  contentMix: { type: string; count: number }[];
};

function MetricCard({ title, value, detail, icon: Icon, href, loading, accent = false }: {
  title: string;
  value: number | null;
  detail: string;
  icon: LucideIcon;
  href: string;
  loading: boolean;
  accent?: boolean;
}) {
  return (
    <article className={`group relative overflow-hidden border p-4 transition-[transform,border-color,box-shadow] duration-200 hover:-translate-y-0.5 hover:shadow-[0_12px_30px_rgb(11_13_15/.08)] sm:p-5 ${accent ? "border-amber/35 bg-brand-dark text-paper" : "border-carbon/12 bg-surface text-carbon"}`}>
      <div aria-hidden="true" className={`absolute inset-x-0 top-0 h-0.5 ${accent ? "bg-amber" : "bg-transparent transition-colors group-hover:bg-amber"}`} />
      <div className="flex items-start justify-between gap-3">
        <div className={`grid size-9 place-items-center border ${accent ? "border-amber/20 bg-amber/10 text-amber" : "border-carbon/8 bg-surface text-amber-deep"}`}><Icon aria-hidden="true" className="size-4.5" /></div>
        <ArrowUpRight aria-hidden="true" className={`size-4 ${accent ? "text-paper/35" : "text-carbon/30"}`} />
      </div>
      <p className={`mt-4 text-[11px] font-bold uppercase tracking-[.13em] ${accent ? "text-paper/60" : "text-carbon/55"}`}>{title}</p>
      <div className="mt-1.5 flex items-end justify-between gap-2">
        <span className={`font-heading text-3xl font-bold leading-none tracking-tight sm:text-4xl ${accent ? "text-paper" : "text-carbon"}`}>
          {loading ? <LoaderCircle aria-label="Loading" className="size-7 animate-spin text-amber" /> : value ?? "—"}
        </span>
        <span className={`text-right text-[11px] leading-4 ${accent ? "text-paper/55" : "text-carbon/50"}`}>{detail}</span>
      </div>
      <Link aria-label={`Manage ${title.toLowerCase()}`} className={`mt-4 inline-flex items-center gap-1.5 border-t pt-3 text-xs font-semibold transition-colors ${accent ? "border-white/10 text-paper/70 hover:text-amber" : "border-carbon/8 text-carbon/70 hover:text-amber-deep"}`} href={href}>
        Manage section <ArrowUpRight aria-hidden="true" className="size-3.5" />
      </Link>
    </article>
  );
}

export default function AdminDashboardPage() {
  const [data, setData] = useState<DashboardData | null>(null);
  const [loading, setLoading] = useState(true);
  const [loadError, setLoadError] = useState("");
  const [loadAttempt, setLoadAttempt] = useState(0);

  useEffect(() => {
    const controller = new AbortController();
    adminFetch("/api/admin/dashboard", { signal: controller.signal, cache: "no-store" })
      .then(async (response) => {
        const result = await response.json();
        if (!response.ok) throw new Error(result.error || "Could not load dashboard analytics.");
        return result as DashboardData;
      })
      .then((result) => { setData(result); setLoadError(""); })
      .catch((error: unknown) => {
        if (controller.signal.aborted) return;
        setLoadError(error instanceof Error ? error.message : "Could not load dashboard analytics.");
      })
      .finally(() => { if (!controller.signal.aborted) setLoading(false); });
    return () => controller.abort();
  }, [loadAttempt]);

  function retry() {
    setLoading(true);
    setLoadError("");
    setLoadAttempt((attempt) => attempt + 1);
  }

  const totals = data?.totals;
  const cards: { title: string; value: number | null; detail: string; icon: LucideIcon; href: string; accent?: boolean }[] = [
    { title: "Projects", value: totals?.projects.total ?? null, detail: `${totals?.projects.published ?? 0} published · ${totals?.projectStatus.ONGOING ?? 0} ongoing`, icon: FolderKanban, href: "/admin/content/project", accent: true },
    { title: "Gallery media", value: totals?.gallery.total ?? null, detail: `${totals?.gallery.published ?? 0} published assets`, icon: ImageIcon, href: "/admin/content/gallery" },
    { title: "Products", value: totals?.products.total ?? null, detail: `${totals?.products.published ?? 0} published`, icon: Boxes, href: "/admin/content/product" },
    { title: "Published content", value: totals?.publishedContent ?? null, detail: "Across all public sections", icon: Sparkles, href: "/admin/content/project" },
    { title: "Drafts", value: totals?.draftContent ?? null, detail: "Awaiting review or publishing", icon: FileText, href: "/admin/content/project" },
    { title: "Unread messages", value: totals?.unreadMessages ?? null, detail: "Contact enquiries to review", icon: Mail, href: "/admin/content/contact" },
  ];

  return (
    <div className="space-y-7 sm:space-y-8">
      <header className="flex flex-col gap-4 border-b border-carbon/10 pb-5 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="section-label text-amber-deep">MRH · Control center</p>
          <h1 className="mt-2 font-heading text-2xl font-bold uppercase tracking-tight text-carbon sm:text-3xl">System overview</h1>
          <p className="mt-1 text-sm text-carbon/60">Content performance and publishing health at a glance.</p>
        </div>
        <div className="flex flex-wrap gap-2">
          <Link href="/admin/content/project"><Button variant="primary" size="sm"><Plus aria-hidden="true" className="size-3.5" />New project</Button></Link>
          <Link href="/admin/content/gallery"><Button variant="outline" size="sm"><Plus aria-hidden="true" className="size-3.5" />Add media</Button></Link>
        </div>
      </header>

      {loadError && <div className="flex flex-col gap-3 border border-red-200 bg-red-50 p-4 text-sm text-red-700 sm:flex-row sm:items-center sm:justify-between" role="alert"><span>{loadError}</span><Button variant="outline" size="sm" onClick={retry}>Retry</Button></div>}

      <section aria-label="Content summary" className="grid gap-3 sm:grid-cols-2 xl:grid-cols-3">
        {cards.map((card) => <MetricCard {...card} key={card.title} loading={loading} />)}
        {data?.userRole === "super_admin" && <MetricCard title="Admin team" value={totals?.adminsCount ?? 0} detail="Active administrator accounts" icon={ShieldCheck} href="/admin/users" loading={loading} />}
      </section>

      {data ? <DashboardAnalytics activity={data.publishingActivity} contentMix={data.contentMix} /> : loading ? (
        <section aria-label="Loading analytics" className="grid gap-4 xl:grid-cols-[1.35fr_1fr]">
          {[0, 1].map((item) => <div aria-hidden="true" className="h-[21rem] animate-pulse border border-carbon/10 bg-surface/50" key={item} />)}
        </section>
      ) : null}

      <section className="grid gap-4 lg:grid-cols-[1.2fr_.8fr]">
        <div className="border border-carbon/12 bg-surface p-5 sm:p-6">
          <div className="flex items-center gap-2"><Sparkles aria-hidden="true" className="size-4 text-amber-deep" /><h2 className="font-heading text-sm font-bold uppercase tracking-wide text-carbon">Publishing workflow</h2></div>
          <ul className="mt-4 grid gap-3 text-sm leading-6 text-carbon/70 sm:grid-cols-2">
            <li><span className="font-semibold text-carbon">Draft</span> content stays in the admin portal until it is published.</li>
            <li>Project progress status is separate from its public or draft visibility.</li>
            <li>Uploaded images and documents are stored in Cloudinary.</li>
            <li>Review contact messages in the inbox card above.</li>
          </ul>
        </div>
        <div className="flex flex-col justify-between gap-4 border border-graphite bg-brand-dark p-5 text-paper sm:p-6">
          <div><p className="section-label text-amber">Quick access</p><h2 className="mt-2 font-heading text-lg font-bold">Keep your sections current.</h2></div>
          <div className="grid grid-cols-2 gap-2 text-sm">
            {[
              { label: "Certificates", href: "/admin/content/certificate", icon: Award },
              { label: "Notices", href: "/admin/content/tender", icon: FileText },
              { label: "Blog", href: "/admin/content/blog", icon: Newspaper },
              { label: "Admin team", href: "/admin/users", icon: Building2 },
            ].filter((item) => item.label !== "Admin team" || data?.userRole === "super_admin").map(({ label, href, icon: Icon }) => (
              <Link className="flex min-h-10 items-center gap-2 border border-white/12 px-3 text-paper/80 transition-colors hover:border-amber/60 hover:text-amber" href={href} key={label}><Icon aria-hidden="true" className="size-4" />{label}</Link>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
