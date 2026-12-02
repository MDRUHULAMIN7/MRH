export function getPageParams(searchParams: URLSearchParams) {
  const page = Math.max(1, Number.parseInt(searchParams.get("page") ?? "1", 10) || 1);
  const pageSize = Math.min(50, Math.max(1, Number.parseInt(searchParams.get("pageSize") ?? "10", 10) || 10));
  const search = (searchParams.get("search") ?? "").trim().slice(0, 120);
  const sortBy = (searchParams.get("sortBy") ?? "createdAt").slice(0, 30);
  const direction: 1 | -1 = searchParams.get("direction") === "asc" ? 1 : -1;
  return { page, pageSize, search, sortBy, direction, skip: (page - 1) * pageSize };
}

export function paginationResult(page: number, pageSize: number, total: number) {
  return { page, pageSize, total, totalPages: Math.ceil(total / pageSize) };
}

export function escapeSearchTerm(value: string) {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}
