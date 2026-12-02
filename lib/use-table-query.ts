"use client";

import { useCallback, useMemo } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";

export function useTableQuery(defaultPageSize = 10, filterKey = "status") {
  const pathname = usePathname();
  const router = useRouter();
  const searchParams = useSearchParams();
  const query = searchParams.toString();
  const params = useMemo(() => new URLSearchParams(query), [query]);
  const page = Math.max(1, Number.parseInt(params.get("page") || "1", 10) || 1);
  const pageSize = Math.min(50, Math.max(1, Number.parseInt(params.get("pageSize") || String(defaultPageSize), 10) || defaultPageSize));
  const search = params.get("search") || "";
  const sortBy = params.get("sortBy") || "createdAt";
  const direction: "asc" | "desc" = params.get("direction") === "asc" ? "asc" : "desc";
  const filter = params.get(filterKey) || "";

  const update = useCallback((values: Record<string, string | number>, resetPage = true, replace = false) => {
    const next = new URLSearchParams(query);
    for (const [key, value] of Object.entries(values)) {
      const normalized = String(value);
      if (!normalized || (key === "pageSize" && normalized === String(defaultPageSize))) next.delete(key);
      else next.set(key, normalized);
    }
    if (resetPage && !("page" in values)) next.delete("page");
    const suffix = next.toString();
    const href = suffix ? `${pathname}?${suffix}` : pathname;
    if (replace) router.replace(href, { scroll: false });
    else router.push(href, { scroll: false });
  }, [defaultPageSize, pathname, query, router]);

  return {
    page, pageSize, search, sortBy, direction, filter,
    setPage: (value: number) => update({ page: value }, false),
    setPageSize: (value: number) => update({ pageSize: value }),
    setSearch: (value: string) => update({ search: value }, true, true),
    setSortBy: (value: string) => update({ sortBy: value }),
    setDirection: (value: "asc" | "desc") => update({ direction: value }),
    setFilter: (value: string) => update({ [filterKey]: value }),
  };
}
