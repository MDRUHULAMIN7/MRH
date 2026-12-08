import { dbConnect } from "@/lib/dbConnect";
import { connection } from "next/server";
import { revalidateTag, unstable_cache } from "next/cache";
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
  projectStatus: "ONGOING" | "COMPLETED" | "UPCOMING";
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
  projectStatus?: "ONGOING" | "COMPLETED" | "UPCOMING" | "";
  mediaType?: "Photos" | "Video" | "";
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
export const PUBLIC_CONTENT_CACHE_TAG = "mrh-public-content";

const galleryDemoEntries: PublicContentEntry[] = [
  {
    id: "demo-gallery-external-photo-folder",
    type: "gallery",
    slug: "demo-construction-photo-folder",
    title: "Demo — External Construction Photo Folder",
    subtitle: "",
    description: "",
    features: [],
    images: [
      "https://images.unsplash.com/photo-1609867271967-a82f85c48531?auto=format&fit=crop&fm=jpg&w=1600&q=82",
      "https://images.unsplash.com/photo-1776840724505-e659660bfefa?auto=format&fit=crop&fm=jpg&w=1600&q=82",
      "https://images.unsplash.com/photo-1693974435376-4301ed942301?auto=format&fit=crop&fm=jpg&w=1600&q=82",
    ],
    mediaUrl: "",
    productType: "other",
    category: "Photos",
    subcategory: "External Demo Folder",
    companyName: "",
    author: "",
    projectStatus: "UPCOMING",
    status: "published",
    publishedAt: "2026-12-08T00:00:00.000Z",
    createdAt: "2026-12-08T00:00:00.000Z",
    updatedAt: "2026-12-08T00:00:00.000Z",
  },
  {
    id: "demo-gallery-external-video",
    type: "gallery",
    slug: "demo-construction-timelapse-video",
    title: "Demo — External Construction Timelapse",
    subtitle: "",
    description: "",
    features: [],
    images: [],
    mediaUrl: "https://www.youtube.com/watch?v=yr7LpYN3xhE",
    productType: "other",
    category: "Video",
    subcategory: "External Demo Folder",
    companyName: "",
    author: "",
    projectStatus: "UPCOMING",
    status: "published",
    publishedAt: "2026-12-08T00:00:00.000Z",
    createdAt: "2026-12-08T00:00:00.000Z",
    updatedAt: "2026-12-08T00:00:00.000Z",
  },
];

export function invalidatePublicContentCache() {
  revalidateTag(PUBLIC_CONTENT_CACHE_TAG, { expire: 0 });
}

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

async function queryPublishedContent(type: PublicContentType, queryJson: string, categoryKey: string, offset: number, pageSize: number, sortBy: string, direction: 1 | -1) {
  await dbConnect();
  const query = JSON.parse(queryJson) as Record<string, unknown>;
  const [total, categoryValues, entries] = await Promise.all([
    ContentEntry.countDocuments(query),
    ContentEntry.distinct(categoryKey, { type, status: "published" }),
    ContentEntry.find(query).sort({ [sortBy]: direction, createdAt: -1 }).skip(offset).limit(pageSize).lean(),
  ]);
  const items = entries.map((entry) => {
    const title = entry.title || entry.companyName || "Untitled";
    const slug = entry.slug || slugify(title) || entry._id.toString();
    const createdAt = entry.createdAt?.toISOString?.() ?? "";
    return {
      id: entry._id.toString(), type, slug, title, subtitle: type === "certificate" || type === "gallery" ? "" : entry.subtitle || "",
      description: type === "gallery" ? "" : entry.description || "", features: Array.isArray(entry.features) ? entry.features : [],
      images: Array.isArray(entry.images) ? entry.images : [], mediaUrl: entry.mediaUrl || "",
      productType: entry.productType || "other", category: entry.category || "", subcategory: entry.subcategory || "",
      companyName: entry.companyName || "", author: entry.author || "", projectStatus: entry.projectStatus || "UPCOMING",
      status: "published" as const, publishedAt: entry.publishedAt?.toISOString?.() ?? createdAt,
      createdAt, updatedAt: entry.updatedAt?.toISOString?.() ?? createdAt,
    };
  });
  const categories = Array.from(categoryValues as Iterable<unknown>)
    .reduce<string[]>((values, value) => {
      if (typeof value === "string" && value) values.push(value);
      return values;
    }, [])
    .sort((a, b) => a.localeCompare(b));
  return { items, categories, pagination: { page: Math.ceil(offset / pageSize) + 1, pageSize, total, totalPages: Math.ceil(total / pageSize) } };
}
const cachedPublishedContent = unstable_cache(queryPublishedContent, ["mrh-cms-public-v4"], { tags: [PUBLIC_CONTENT_CACHE_TAG], revalidate: 300 });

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
  if (type === "gallery" && options.mediaType) query.category = options.mediaType;
  if (type === "gallery") {
    query.$and = [
      ...(Array.isArray(query.$and) ? (query.$and as Record<string, unknown>[]) : []),
      { $or: [{ "images.0": { $exists: true } }, { mediaUrl: { $ne: "" } }] },
    ];
  }
  if (type === "project" && options.projectStatus) query.projectStatus = options.projectStatus;

  const demoEntries = type === "gallery" ? galleryDemoEntries.filter((entry) => {
    if (options.category && entry.subcategory !== options.category) return false;
    if (options.mediaType && entry.category !== options.mediaType) return false;
    if (search) {
      const term = search.toLocaleLowerCase();
      return [entry.title, entry.category, entry.subcategory].some((value) => value.toLocaleLowerCase().includes(term));
    }
    return true;
  }) : [];
  const demoOffset = (page - 1) * pageSize;
  const databaseOffset = Math.max(0, demoOffset - demoEntries.length);

  await connection();
  try {
    const result = await cachedPublishedContent(type, JSON.stringify(query), entryCategoryField, databaseOffset, pageSize, sortBy, direction);
    const items = [...result.items, ...demoEntries].sort((left, right) => {
      const leftValue = left[sortBy as keyof PublicContentEntry];
      const rightValue = right[sortBy as keyof PublicContentEntry];
      const comparison = String(leftValue ?? "").localeCompare(String(rightValue ?? ""), undefined, { numeric: true, sensitivity: "base" });
      return (comparison || right.createdAt.localeCompare(left.createdAt) || left.id.localeCompare(right.id)) * direction;
    }).slice(0, pageSize);
    const categories = Array.from(new Set([...result.categories, ...demoEntries.map((entry) => entry.subcategory).filter(Boolean)])).sort((a, b) => a.localeCompare(b));
    const total = result.pagination.total + demoEntries.length;
    return { ...result, items, categories, pagination: { page, pageSize, total, totalPages: Math.ceil(total / pageSize) } };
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

async function queryPublishedBySlug(type: PublicContentType, slug: string) {
  const demoEntry = type === "gallery" ? galleryDemoEntries.find((entry) => entry.slug === slug) : undefined;
  if (demoEntry) return demoEntry;
  await dbConnect();
  let entry = await ContentEntry.findOne({ type, status: "published", slug }).lean();
  // Older entries can have an empty stored slug even though list pages expose
  // a title-derived slug. Resolve those records the same way as the list query.
  if (!entry) {
    const legacyEntries = await ContentEntry.find({ type, status: "published", $or: [{ slug: "" }, { slug: { $exists: false } }] })
      .sort({ createdAt: -1 })
      .lean();
    entry = legacyEntries.find((candidate) => {
      const title = candidate.title || candidate.companyName || "Untitled";
      return (slugify(title) || candidate._id.toString()) === slug;
    }) ?? null;
  }
  if (!entry) return null;
  const title = entry.title || entry.companyName || "Untitled";
  const createdAt = entry.createdAt?.toISOString?.() ?? "";
  return {
    id: entry._id.toString(), type, slug: entry.slug || slug, title,
    subtitle: type === "certificate" || type === "gallery" ? "" : entry.subtitle || "", description: type === "gallery" ? "" : entry.description || "",
    features: Array.isArray(entry.features) ? entry.features : [],
    images: Array.isArray(entry.images) ? entry.images : [], mediaUrl: entry.mediaUrl || "",
    productType: entry.productType || "other", category: entry.category || "",
    subcategory: entry.subcategory || "", companyName: entry.companyName || "",
    author: entry.author || "", projectStatus: entry.projectStatus || "UPCOMING", status: "published" as const,
    publishedAt: entry.publishedAt?.toISOString?.() ?? createdAt,
    createdAt, updatedAt: entry.updatedAt?.toISOString?.() ?? createdAt,
  } satisfies PublicContentEntry;
}
const cachedPublishedBySlug = unstable_cache(queryPublishedBySlug, ["mrh-cms-detail-v4"], { tags: [PUBLIC_CONTENT_CACHE_TAG], revalidate: 300 });
export async function getPublishedContentBySlug(type: PublicContentType, slug: string) {
  await connection();
  return cachedPublishedBySlug(type, slug);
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
    projectStatus: ["ONGOING", "COMPLETED", "UPCOMING"].includes(value("projectStatus") ?? "") ? value("projectStatus") as "ONGOING" | "COMPLETED" | "UPCOMING" : "",
    mediaType: ["Photos", "Video"].includes(value("mediaType") ?? "") ? value("mediaType") as "Photos" | "Video" : "",
    sortBy: value("sortBy") ?? "publishedAt",
    direction,
  } as const;
}
