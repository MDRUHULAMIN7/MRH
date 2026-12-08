import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { dbConnect } from "@/lib/dbConnect";
import { getCurrentUser } from "@/lib/auth";
import { ContentEntry, contentTypes, type ContentType } from "@/models/ContentEntry";
import { sanitizeRichText } from "@/lib/sanitizeRichText";
import { escapeSearchTerm, getPageParams, paginationResult } from "@/lib/admin-pagination";
import { invalidatePublicContentCache } from "@/lib/public-content";

const entrySchema = z.object({
  title: z.string().max(180).optional().default(""),
  slug: z.string().max(180).optional().default(""),
  subtitle: z.string().max(300).optional().default(""),
  description: z.string().max(100_000).optional().default(""),
  features: z.array(z.string().max(300)).max(30).optional().default([]),
  images: z.array(z.string().url()).max(500).optional().default([]),
  mediaUrl: z.string().max(2048).optional().default(""),
  productType: z.enum(["equipment", "materials", "safety", "electrical", "other"]).optional().default("other"),
  category: z.string().max(80).optional().default(""),
  subcategory: z.string().max(100).optional().default(""),
  companyName: z.string().max(180).optional().default(""),
  author: z.string().max(120).optional().default(""),
  projectStatus: z.enum(["ONGOING", "COMPLETED", "UPCOMING"]).optional().default("UPCOMING"),
  status: z.enum(["draft", "published"]).optional().default("draft"),
  publishedAt: z.coerce.date().optional(),
  name: z.string().max(120).optional().default(""),
  email: z.string().email().max(254).optional().or(z.literal("")).default(""),
  phone: z.string().max(40).optional().default(""),
  subject: z.string().max(180).optional().default(""),
  message: z.string().max(200).optional().default(""),
  readStatus: z.enum(["unread", "read"]).optional().default("unread"),
});

async function authorized() {
  return Boolean(await getCurrentUser());
}

function toSlug(value: string) {
  return value.normalize("NFKD").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 180);
}

function isGalleryImageUrl(value: string) {
  try {
    const url = new URL(value);
    return /\.(avif|jpe?g|png|webp)$/i.test(url.pathname) || /\/image\/upload\//i.test(url.pathname);
  } catch { return false; }
}

function isGalleryVideoUrl(value: string) {
  try {
    const url = new URL(value);
    return /(^|\.)youtu\.be$/i.test(url.hostname) || /(^|\.)youtube\.com$/i.test(url.hostname) || /\.(mp4|webm|mov)$/i.test(url.pathname) || (/cloudinary\.com$/i.test(url.hostname) && /\/video\/upload\//i.test(url.pathname));
  } catch { return false; }
}

function galleryDescriptionLength(value: string) {
  return value.replace(/<[^>]*>/g, " ").replace(/&nbsp;|&#160;/gi, " ").replace(/\s+/g, " ").trim().length;
}

export async function GET(request: NextRequest, { params }: { params: Promise<{ type: string }> }) {
  if (!(await authorized())) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const { type } = await params;
  if (!contentTypes.includes(type as ContentType)) return NextResponse.json({ error: "Unknown content section" }, { status: 404 });
  const contentType = type as ContentType;
  try {
    const searchParams = new URL(request.url).searchParams;
    const pagination = getPageParams(searchParams);
    const query: Record<string, unknown> = { type: contentType };
    if (pagination.search) {
      const searchTerm = escapeSearchTerm(pagination.search);
      query.$or = [
        { title: { $regex: searchTerm, $options: "i" } },
        { companyName: { $regex: searchTerm, $options: "i" } },
        { subject: { $regex: searchTerm, $options: "i" } },
        { name: { $regex: searchTerm, $options: "i" } },
        { email: { $regex: searchTerm, $options: "i" } },
      ];
    }
    const status = searchParams.get("status");
    if (type === "contact" && (status === "read" || status === "unread")) query.readStatus = status;
    if (type !== "contact" && (status === "draft" || status === "published")) query.status = status;
    const projectStatus = searchParams.get("projectStatus");
    if (type === "project" && ["ONGOING", "COMPLETED", "UPCOMING"].includes(projectStatus ?? "")) query.projectStatus = projectStatus;
    const allowedSorts = new Set(["title", "companyName", "status", "projectStatus", "createdAt", "updatedAt"]);
    const sortField = allowedSorts.has(pagination.sortBy) ? pagination.sortBy : "createdAt";
    const databaseSortField = type === "contact" && sortField === "status" ? "readStatus" : sortField;
    await dbConnect();
    const total = await ContentEntry.countDocuments(query);
    const entries = await ContentEntry.find(query)
      .sort({ [databaseSortField]: pagination.direction })
      .skip(pagination.skip)
      .limit(pagination.pageSize)
      .lean();
    return NextResponse.json({ entries, pagination: paginationResult(pagination.page, pagination.pageSize, total) });
  } catch (error) {
    console.error("Content list error:", error);
    return NextResponse.json({ error: "Failed to load content" }, { status: 500 });
  }
}

export async function POST(request: NextRequest, { params }: { params: Promise<{ type: string }> }) {
  if (!(await authorized())) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const { type } = await params;
  if (!(contentTypes.includes(type as ContentType)) || type === "contact") return NextResponse.json({ error: "Unknown content section" }, { status: 404 });
  const contentType = type as ContentType;
  try {
    const parsed = entrySchema.safeParse(await request.json());
    if (!parsed.success) return NextResponse.json({ error: parsed.error.issues[0]?.message ?? "Invalid content" }, { status: 400 });
    const data = { ...parsed.data, description: sanitizeRichText(parsed.data.description) };
    if (["certificate", "project", "product", "gallery", "client", "tender", "blog"].includes(type) && !data.title && !data.companyName) return NextResponse.json({ error: "Title is required" }, { status: 400 });
    if (type === "blog" && data.images.length > 4) return NextResponse.json({ error: "Blog entries can have up to 4 additional photos" }, { status: 400 });
    if (type === "certificate" && data.images.length > 1) return NextResponse.json({ error: "Upload one certificate image or one PDF document" }, { status: 400 });
    if (type === "client" && data.images.length > 1) return NextResponse.json({ error: "Clients can have one logo" }, { status: 400 });
    if (type === "certificate" && data.mediaUrl && !/\.pdf(?:\?|#|$)/i.test(data.mediaUrl)) return NextResponse.json({ error: "Certificate attachments must be PDF documents" }, { status: 400 });
    if (type === "certificate" && data.images.length !== 1 && !data.mediaUrl) return NextResponse.json({ error: "Upload one certificate image or PDF" }, { status: 400 });
    if (type === "client" && data.images.length !== 1) return NextResponse.json({ error: "Upload one client logo" }, { status: 400 });
    if (type === "tender" && !data.mediaUrl) return NextResponse.json({ error: "Upload a notice or tender attachment" }, { status: 400 });
    if (type === "gallery") {
      const mediaType = data.category || "Photos";
      if (!["Photos", "Video"].includes(mediaType)) return NextResponse.json({ error: "Gallery type must be Photos or Video" }, { status: 400 });
      data.category = mediaType;
      data.subcategory = data.subcategory.trim() || data.title.trim();
      if (data.title.length > 120 || data.subcategory.length > 60 || data.subtitle.length > 160) return NextResponse.json({ error: "Gallery title, folder name, or subtitle is too long" }, { status: 400 });
      if (galleryDescriptionLength(data.description) > 500) return NextResponse.json({ error: "Gallery description must be 500 characters or fewer" }, { status: 400 });
      if (mediaType === "Photos" && (!data.images.length || data.mediaUrl || !data.images.every(isGalleryImageUrl))) return NextResponse.json({ error: "Photo folders need one or more image files and cannot include video" }, { status: 400 });
      if (mediaType === "Video" && (!isGalleryVideoUrl(data.mediaUrl) || data.images.length > 0)) return NextResponse.json({ error: "Video posts need one video URL and cannot include photos" }, { status: 400 });
    }
    if (type === "tender" && data.mediaUrl && !/\.(pdf|png|jpe?g)(\?|#|$)/i.test(data.mediaUrl)) return NextResponse.json({ error: "Notices accept PDF, PNG, or JPEG files" }, { status: 400 });
    if (type === "project" || type === "product") {
      if (data.images.length > 5) return NextResponse.json({ error: "Use up to 5 images" }, { status: 400 });
    }
    await dbConnect();
    if (type === "certificate") data.subtitle = "";
    if (contentType !== "contact") {
      const slugBase = toSlug(data.slug || data.title || data.companyName);
      data.slug = slugBase;
      if (slugBase && await ContentEntry.exists({ type: contentType, slug: slugBase })) {
        data.slug = `${slugBase}-${Date.now().toString(36)}`;
      }
    }
    const entry = await ContentEntry.create({ ...data, type: contentType });
    invalidatePublicContentCache();
    return NextResponse.json({ entry }, { status: 201 });
  } catch (error) {
    console.error("Content create error:", error);
    return NextResponse.json({ error: "Failed to save content" }, { status: 500 });
  }
}
