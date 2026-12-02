import Link from "next/link";
import { ChevronLeft, ChevronRight, Search } from "lucide-react";
import type { PublicContentPage } from "@/lib/public-content";

export function PublicListControls({
  action,
  search,
  category,
  categories,
  sortBy,
  direction,
  pagination,
  pageSize,
}: {
  action: string;
  search: string;
  category: string;
  categories: string[];
  sortBy: string;
  direction: "asc" | "desc";
  pagination: PublicContentPage["pagination"];
  pageSize: number;
}) {
  const fieldClass = "min-h-11 w-full border border-carbon/18 bg-white px-3 text-sm text-carbon outline-none focus:border-amber-deep sm:w-auto";
  const linkForPage = (nextPage: number) => {
    const params = new URLSearchParams();
    if (search) params.set("search", search);
    if (category) params.set("category", category);
    if (sortBy !== "publishedAt") params.set("sortBy", sortBy);
    if (direction !== "desc") params.set("direction", direction);
    if (pageSize !== 9) params.set("pageSize", String(pageSize));
    params.set("page", String(nextPage));
    return `${action}?${params.toString()}`;
  };

  return (
    <div className="mb-8 border border-carbon/12 bg-white/65 p-3 sm:p-4">
      <form action={action} className="grid gap-2 sm:grid-cols-2 lg:flex lg:flex-wrap">
        <label className="relative min-w-0 sm:col-span-2 lg:min-w-56 lg:flex-1">
          <span className="sr-only">Search content</span>
          <Search aria-hidden="true" className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-carbon/45" />
          <input className={`${fieldClass} pl-9`} defaultValue={search} name="search" placeholder="Search" />
        </label>
        {categories.length > 0 && (
          <select aria-label="Filter by category" className={fieldClass} defaultValue={category} name="category">
            <option value="">All categories</option>
            {categories.map((value) => <option key={value} value={value}>{value}</option>)}
          </select>
        )}
        <select aria-label="Sort content" className={fieldClass} defaultValue={sortBy} name="sortBy">
          <option value="publishedAt">Sort: Recently published</option>
          <option value="title">Sort: Title</option>
          <option value="createdAt">Sort: Recently added</option>
        </select>
        <select aria-label="Sort direction" className={fieldClass} defaultValue={direction} name="direction">
          <option value="desc">Newest first</option>
          <option value="asc">Oldest first</option>
        </select>
        <select aria-label="Items per page" className={fieldClass} defaultValue={pageSize} name="pageSize">
          {[6, 9, 12, 24].map((size) => <option key={size} value={size}>{size} per page</option>)}
        </select>
        <input name="page" type="hidden" value="1" />
        <button className="min-h-11 border border-amber bg-amber px-5 text-sm font-bold text-carbon transition-colors hover:border-carbon hover:bg-carbon hover:text-paper" type="submit">
          Apply
        </button>
      </form>
      <div className="mt-3 flex flex-col gap-3 border-t border-carbon/10 pt-3 text-xs text-carbon/60 sm:flex-row sm:items-center sm:justify-between">
        <span>{pagination.total === 0 ? "No results" : `Showing ${(pagination.page - 1) * pageSize + 1}–${Math.min(pagination.page * pageSize, pagination.total)} of ${pagination.total}`}</span>
        <nav aria-label="Content pages" className="flex items-center gap-2 sm:justify-end">
          {pagination.page > 1 ? (
            <Link className="inline-flex min-h-9 items-center gap-1 border border-carbon/18 px-3 font-semibold text-carbon hover:border-amber-deep" href={linkForPage(pagination.page - 1)}><ChevronLeft aria-hidden="true" className="size-4" />Previous</Link>
          ) : (
            <span className="inline-flex min-h-9 items-center gap-1 border border-carbon/10 px-3 text-carbon/35"><ChevronLeft aria-hidden="true" className="size-4" />Previous</span>
          )}
          <span className="min-w-16 text-center">Page {pagination.page} / {Math.max(1, pagination.totalPages)}</span>
          {pagination.page < pagination.totalPages ? (
            <Link className="inline-flex min-h-9 items-center gap-1 border border-carbon/18 px-3 font-semibold text-carbon hover:border-amber-deep" href={linkForPage(pagination.page + 1)}>Next<ChevronRight aria-hidden="true" className="size-4" /></Link>
          ) : (
            <span className="inline-flex min-h-9 items-center gap-1 border border-carbon/10 px-3 text-carbon/35">Next<ChevronRight aria-hidden="true" className="size-4" /></span>
          )}
        </nav>
      </div>
    </div>
  );
}

export function ContentUnavailable({ message }: { message?: string }) {
  return (
    <div role={message ? "alert" : undefined} className="border border-carbon/14 bg-white/60 px-5 py-12 text-center">
      <p className="font-heading text-xl font-bold text-carbon">{message ? "Content could not be loaded" : "Nothing published here yet"}</p>
      <p className="mx-auto mt-2 max-w-xl text-sm leading-6 text-graphite/65">{message ?? "New items appear here after an administrator publishes them."}</p>
    </div>
  );
}
