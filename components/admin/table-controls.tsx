"use client";

import { useEffect, useState } from "react";
import { ChevronLeft, ChevronRight, Search } from "lucide-react";

export type TableOption = { value: string; label: string };
const controlClass = "min-h-10 w-full border border-graphite/20 bg-surface px-3 text-sm text-carbon outline-none transition-colors sm:w-auto";

export function TableControls({
  search, onSearch, sortBy, onSortBy, sortOptions, direction, onDirection,
  filter, onFilter, filterOptions, extraFilter, onExtraFilter, extraFilterOptions,
}: {
  search: string; onSearch: (value: string) => void;
  sortBy: string; onSortBy: (value: string) => void; sortOptions: TableOption[];
  direction: "asc" | "desc"; onDirection: (value: "asc" | "desc") => void;
  filter: string; onFilter: (value: string) => void; filterOptions?: TableOption[];
  extraFilter?: string; onExtraFilter?: (value: string) => void; extraFilterOptions?: TableOption[];
}) {
  return <div className="grid gap-2 border border-graphite/12 bg-surface p-3 sm:grid-cols-2 sm:p-4 lg:flex lg:flex-wrap">
    <SearchField key={search} search={search} onSearch={onSearch}/>
    {filterOptions?.length ? <select aria-label="Filter records" className={controlClass} onChange={(event) => onFilter(event.target.value)} value={filter}>{filterOptions.map((option) => <option key={option.value} value={option.value}>{option.label}</option>)}</select> : null}
    {extraFilterOptions?.length && onExtraFilter ? <select aria-label="Filter by project status" className={controlClass} onChange={(event) => onExtraFilter(event.target.value)} value={extraFilter ?? ""}>{extraFilterOptions.map((option) => <option key={option.value} value={option.value}>{option.label}</option>)}</select> : null}
    <select aria-label="Sort records by" className={controlClass} onChange={(event) => onSortBy(event.target.value)} value={sortBy}>{sortOptions.map((option) => <option key={option.value} value={option.value}>Sort: {option.label}</option>)}</select>
    <select aria-label="Sort direction" className={controlClass} onChange={(event) => onDirection(event.target.value as "asc" | "desc")} value={direction}><option value="desc">Descending</option><option value="asc">Ascending</option></select>
  </div>;
}

function SearchField({ search, onSearch }: { search: string; onSearch: (value: string) => void }) {
  const [draft, setDraft] = useState(search);
  useEffect(() => {
    if (draft === search) return;
    const timeout = window.setTimeout(() => onSearch(draft), 300);
    return () => window.clearTimeout(timeout);
  }, [draft, onSearch, search]);
  return <label className="relative min-w-0 sm:col-span-2 lg:min-w-56 lg:flex-1"><Search aria-hidden="true" className="absolute left-3 top-1/2 size-4 -translate-y-1/2 text-carbon/40"/><input aria-label="Search records" className={`${controlClass} pl-9`} onChange={(event) => setDraft(event.target.value)} placeholder="Search records" value={draft}/></label>;
}

export function TablePagination({ page, totalPages, total, onPage, pageSize, onPageSize }: {
  page: number; totalPages: number; total: number; onPage: (page: number) => void;
  pageSize: number; onPageSize: (value: number) => void;
}) {
  return <div className="flex flex-col gap-3 border border-graphite/12 bg-surface p-3 text-xs text-carbon/65 sm:flex-row sm:items-center sm:justify-between sm:p-4">
    <span>{total === 0 ? "No records" : `Showing ${(page - 1) * pageSize + 1}–${Math.min(page * pageSize, total)} of ${total}`}</span>
    <div className="flex flex-wrap items-center gap-2 sm:justify-end">
      <label className="flex items-center gap-2">Rows per page<select aria-label="Rows per page" className={controlClass} onChange={(event) => onPageSize(Number(event.target.value))} value={pageSize}>{[10, 25, 50].map((size) => <option key={size} value={size}>{size}</option>)}</select></label>
      <button aria-label="Previous page" className="inline-flex min-h-9 cursor-pointer items-center gap-1 border border-graphite/20 px-3 font-semibold text-carbon transition-colors hover:border-amber disabled:cursor-not-allowed disabled:opacity-40" disabled={page <= 1} onClick={() => onPage(page - 1)} type="button"><ChevronLeft aria-hidden="true" className="size-4"/>Previous</button>
      <span className="min-w-16 text-center">Page {page} / {Math.max(totalPages, 1)}</span>
      <button aria-label="Next page" className="inline-flex min-h-9 cursor-pointer items-center gap-1 border border-graphite/20 px-3 font-semibold text-carbon transition-colors hover:border-amber disabled:cursor-not-allowed disabled:opacity-40" disabled={page >= totalPages} onClick={() => onPage(page + 1)} type="button">Next<ChevronRight aria-hidden="true" className="size-4"/></button>
    </div>
  </div>;
}
