import { dbConnect } from "@/lib/dbConnect";
import { connection } from "next/server";
import { escapeSearchTerm } from "@/lib/admin-pagination";
import { ContentEntry, type ContentType } from "@/models/ContentEntry";

export type PublicContentType = Exclude<ContentType, "contact">;
export type PublicContentEntry = {
  id: string;
  type: PublicContentType;
  slug: string;
  title: string;
  subtitle: string;
  description: string;
  features: string[];
  images: string[];
  mediaUrl: string;
  productType: string;
  category: string;
  subcategory: string;
  companyName: string;
  author: string;
  status: "published";
  publishedAt: string;
  createdAt: string;
  updatedAt: string;
};

export type PublicContentOptions = {
  page?: number;
  pageSize?: number;
  search?: string;
  category?: string;
  sortBy?: string;
  direction?: "asc" | "desc";
};

export type PublicContentPage = {
  items: PublicContentEntry[];
  categories: string[];
  pagination: { page: number; pageSize: number; total: number; totalPages: number };
  error?: string;
};

const allowedSorts = new Set(["publishedAt", "title", "createdAt", "updatedAt"]);

function slugify(value: string) {
  return value
    .normalize("NFKD")
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
}

function categoryField(type: PublicContentType) {
  if (type === "product") return "productType";
  if (type === "gallery") return "subcategory";
  return "category";
}

export async function listPublishedContent(
  type: PublicContentType,
  options: PublicContentOptions = {},
): Promise<PublicContentPage> {
  const page = Math.max(1, Math.floor(options.page ?? 1));
  const pageSize = Math.min(24, Math.max(1, Math.floor(options.pageSize ?? 9)));
  const search = (options.search ?? "").trim().slice(0, 100);
  const sortBy = allowedSorts.has(options.sortBy ?? "") ? options.sortBy! : "publishedAt";
  const direction: 1 | -1 = options.direction === "asc" ? 1 : -1;
  const query: Record<string, unknown> = { type, status: "published" };
  const entryCategoryField = categoryField(type);

  if (search) {
    const term = escapeSearchTerm(search);
    query.$or = [
      { title: { $regex: term, $options: "i" } },
      { subtitle: { $regex: term, $options: "i" } },
      { description: { $regex: term, $options: "i" } },
      { category: { $regex: term, $options: "i" } },
      { subcategory: { $regex: term, $options: "i" } },
      { companyName: { $regex: term, $options: "i" } },
      { productType: { $regex: term, $options: "i" } },
    ];
  }
  if (options.category) query[entryCategoryField] = options.category;

  await connection();
  try {
    await dbConnect();
    const [total, categoryValues, entries] = await Promise.all([
      ContentEntry.countDocuments(query),
      ContentEntry.distinct(entryCategoryField, { type, status: "published" }),
      ContentEntry.find(query)
        .sort({ [sortBy]: direction, createdAt: -1 })
        .skip((page - 1) * pageSize)
        .limit(pageSize)
        .lean(),
    ]);
    const items = entries.map((entry) => {
      const title = entry.title || entry.companyName || "Untitled";
      const slug = entry.slug || slugify(title) || entry._id.toString();
      const createdAt = entry.createdAt?.toISOString?.() ?? "";
      return {
        id: entry._id.toString(),
        type,
        slug,
        title,
        subtitle: entry.subtitle || "",
        description: entry.description || "",
        features: Array.isArray(entry.features) ? entry.features : [],
        images: Array.isArray(entry.images) ? entry.images : [],
        mediaUrl: entry.mediaUrl || "",
        productType: entry.productType || "other",
        category: entry.category || "",
        subcategory: entry.subcategory || "",
        companyName: entry.companyName || "",
        author: entry.author || "",
        status: "published" as const,
        publishedAt: entry.publishedAt?.toISOString?.() ?? createdAt,
        createdAt,
        updatedAt: entry.updatedAt?.toISOString?.() ?? createdAt,
      };
    });
    return {
      items,
      categories: categoryValues.filter((value): value is string => Boolean(value)).sort((a, b) => a.localeCompare(b)),
      pagination: { page, pageSize, total, totalPages: Math.ceil(total / pageSize) },
    };
  } catch (error) {
    console.error(`Public ${type} content query failed:`, error);
    return {
      items: [],
      categories: [],
      pagination: { page, pageSize, total: 0, totalPages: 0 },
      error: "Content is temporarily unavailable. Please try again later.",
    };
  }
}

export async function getPublishedContentBySlug(type: PublicContentType, slug: string) {
  await connection();
  await dbConnect();
  const entry = await ContentEntry.findOne({ type, status: "published", slug }).lean();
  if (!entry) return null;
  const title = entry.title || entry.companyName || "Untitled";
  const createdAt = entry.createdAt?.toISOString?.() ?? "";
  return {
    id: entry._id.toString(), type, slug: entry.slug || slug, title,
    subtitle: entry.subtitle || "", description: entry.description || "",
    features: Array.isArray(entry.features) ? entry.features : [],
    images: Array.isArray(entry.images) ? entry.images : [], mediaUrl: entry.mediaUrl || "",
    productType: entry.productType || "other", category: entry.category || "",
    subcategory: entry.subcategory || "", companyName: entry.companyName || "",
    author: entry.author || "", status: "published" as const,
    publishedAt: entry.publishedAt?.toISOString?.() ?? createdAt,
    createdAt, updatedAt: entry.updatedAt?.toISOString?.() ?? createdAt,
  } satisfies PublicContentEntry;
}

export function getPublicListOptions(searchParams: Record<string, string | string[] | undefined>) {
  const value = (key: string) => {
    const raw = searchParams[key];
    return Array.isArray(raw) ? raw[0] : raw;
  };
  const page = Number.parseInt(value("page") ?? "1", 10);
  const pageSize = Number.parseInt(value("pageSize") ?? "9", 10);
  const direction = value("direction") === "asc" ? "asc" : "desc";
  return {
    page: Number.isFinite(page) ? Math.max(1, page) : 1,
    pageSize: Number.isFinite(pageSize) ? Math.min(24, Math.max(1, pageSize)) : 9,
    search: value("search") ?? "",
    category: value("category") ?? "",
    sortBy: value("sortBy") ?? "publishedAt",
    direction,
  } as const;
}
