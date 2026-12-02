import Link from "next/link";
import { ChevronLeft, ChevronRight, Search } from "lucide-react";
import type { PublicContentPage } from "@/lib/public-content";

const lightFieldClass = "min-h-11 w-full border border-carbon/18 bg-white px-3 text-sm text-carbon outline-none sm:w-auto";
const darkFieldClass = "min-h-11 w-full border border-white/18 bg-carbon px-3 text-sm text-paper outline-none sm:w-auto";

export function PublicListControls({
  action, search, category, categories, sortBy, direction, pageSize,
  projectStatus = "", mediaType = "", tone = "light",
}: {
  action: string;
  search: string;
  category: string;
  categories: string[];
  sortBy: string;
  direction: "asc" | "desc";
  pageSize: number;
  projectStatus?: string;
  mediaType?: string;
  tone?: "light" | "dark";
}) {
  const dark = tone === "dark";
  const fieldClass = dark ? darkFieldClass : lightFieldClass;
  return (
    <form
      action={action}
      data-color-scheme={dark ? "dark" : undefined}
      className={`mb-6 grid gap-2 border p-3 sm:grid-cols-2 sm:p-4 lg:flex lg:flex-wrap ${dark ? "border-white/12 bg-graphite/70" : "border-carbon/12 bg-white/65"}`}
    >
      <input name="projectStatus" type="hidden" value={projectStatus} />
      {action !== "/gallery" && <input name="mediaType" type="hidden" value={mediaType} />}
      <input name="pageSize" type="hidden" value={pageSize} />
      {categories.length === 0 && category && <input name="category" type="hidden" value={category} />}
      <label className="relative min-w-0 sm:col-span-2 lg:min-w-56 lg:flex-1">
        <span className="sr-only">Search content</span>
        <Search aria-hidden="true" className={`absolute left-3 top-1/2 size-4 -translate-y-1/2 ${dark ? "text-paper/45" : "text-carbon/45"}`} />
        <input className={`${fieldClass} pl-9`} defaultValue={search} name="search" placeholder="Search" />
      </label>
      {categories.length > 0 && (
        <select aria-label="Filter by category" className={fieldClass} defaultValue={category} name="category">
          <option value="">All categories</option>
          {categories.map((value) => <option key={value} value={value}>{value}</option>)}
        </select>
      )}
      {action === "/gallery" && (
        <select aria-label="Filter gallery by media type" className={fieldClass} defaultValue={mediaType} name="mediaType">
          <option value="">All media</option><option value="Photos">Photos</option><option value="Video">Videos</option>
        </select>
      )}
      <select aria-label="Sort content" className={fieldClass} defaultValue={sortBy} name="sortBy">
        <option value="publishedAt">Sort: Recently published</option><option value="title">Sort: Title</option><option value="createdAt">Sort: Recently added</option>
      </select>
      <select aria-label="Sort direction" className={fieldClass} defaultValue={direction} name="direction">
        <option value="desc">Newest first</option><option value="asc">Oldest first</option>
      </select>
      <button className={`min-h-11 cursor-pointer border px-5 text-sm font-bold transition-colors ${dark ? "border-amber bg-amber text-carbon hover:border-white hover:bg-white" : "border-amber bg-amber text-carbon hover:border-carbon hover:bg-carbon hover:text-paper"}`} type="submit">
        Apply
      </button>
    </form>
  );
}

export function PublicPagination({
  action, search, category, sortBy, direction, projectStatus, mediaType, pagination, pageSize, tone = "light",
}: {
  action: string;
  search: string;
  category: string;
  sortBy: string;
  direction: "asc" | "desc";
  projectStatus?: string;
  mediaType?: string;
  pagination: PublicContentPage["pagination"];
  pageSize: number;
  tone?: "light" | "dark";
}) {
  const dark = tone === "dark";
  const fieldClass = dark ? darkFieldClass : lightFieldClass;
  const linkClass = `inline-flex min-h-9 items-center gap-1 border px-3 font-semibold transition-colors ${dark ? "border-white/20 text-paper hover:border-amber hover:text-amber" : "border-carbon/18 text-carbon hover:border-amber-deep"}`;
  const linkForPage = (nextPage: number) => {
    const params = new URLSearchParams();
    if (search) params.set("search", search);
    if (category) params.set("category", category);
    if (projectStatus) params.set("projectStatus", projectStatus);
    if (mediaType) params.set("mediaType", mediaType);
    if (sortBy !== "publishedAt") params.set("sortBy", sortBy);
    if (direction !== "desc") params.set("direction", direction);
    if (pageSize !== 9) params.set("pageSize", String(pageSize));
    params.set("page", String(nextPage));
    return `${action}?${params.toString()}`;
  };
  return (
    <div data-color-scheme={dark ? "dark" : undefined} className={`mt-8 flex flex-col gap-3 border p-3 text-xs sm:flex-row sm:items-center sm:justify-between sm:p-4 ${dark ? "border-white/12 bg-graphite/70 text-paper/70" : "border-carbon/12 bg-white/65 text-carbon/65"}`}>
      <span>{pagination.total === 0 ? "No results" : `Showing ${(pagination.page - 1) * pageSize + 1}–${Math.min(pagination.page * pageSize, pagination.total)} of ${pagination.total}`}</span>
      <div className="flex flex-wrap items-center gap-2 sm:justify-end">
        <form action={action} className="flex flex-wrap items-center gap-2">
          <input name="search" type="hidden" value={search} /><input name="category" type="hidden" value={category} />
          <input name="projectStatus" type="hidden" value={projectStatus || ""} /><input name="mediaType" type="hidden" value={mediaType || ""} />
          <input name="sortBy" type="hidden" value={sortBy} /><input name="direction" type="hidden" value={direction} /><input name="page" type="hidden" value="1" />
          <label className="flex items-center gap-2">Per page<select aria-label="Items per page" className={fieldClass} defaultValue={pageSize} name="pageSize">{[6, 9, 12, 24].map((size) => <option key={size} value={size}>{size}</option>)}</select></label>
          <button className={`min-h-10 cursor-pointer border px-3 font-semibold transition-colors ${dark ? "border-white/20 text-paper hover:border-amber hover:text-amber" : "border-carbon/18 text-carbon hover:border-amber-deep"}`} type="submit">Apply</button>
        </form>
        <nav aria-label="Content pages" className="flex items-center gap-2">
          {pagination.page > 1 ? <Link className={linkClass} href={linkForPage(pagination.page - 1)}><ChevronLeft aria-hidden="true" className="size-4" />Previous</Link> : <span className={`inline-flex min-h-9 items-center gap-1 border px-3 ${dark ? "border-white/10 text-paper/35" : "border-carbon/10 text-carbon/35"}`}><ChevronLeft aria-hidden="true" className="size-4" />Previous</span>}
          <span className={`min-w-16 text-center ${dark ? "text-paper/80" : "text-carbon/75"}`}>Page {pagination.page} / {Math.max(1, pagination.totalPages)}</span>
          {pagination.page < pagination.totalPages ? <Link className={linkClass} href={linkForPage(pagination.page + 1)}>Next<ChevronRight aria-hidden="true" className="size-4" /></Link> : <span className={`inline-flex min-h-9 items-center gap-1 border px-3 ${dark ? "border-white/10 text-paper/35" : "border-carbon/10 text-carbon/35"}`}>Next<ChevronRight aria-hidden="true" className="size-4" /></span>}
        </nav>
      </div>
    </div>
  );
}

export function ContentUnavailable({ message }: { message?: string }) {
  return <div role={message ? "alert" : undefined} className="border border-carbon/14 bg-white/60 px-5 py-12 text-center"><p className="font-heading text-xl font-bold text-carbon">{message ? "Content could not be loaded" : "Nothing published here yet"}</p><p className="mx-auto mt-2 max-w-xl text-sm leading-6 text-graphite/65">{message ?? "New items appear here after an administrator publishes them."}</p></div>;
}
