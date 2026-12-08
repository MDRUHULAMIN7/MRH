import { NextRequest, NextResponse } from "next/server";
import mongoose from "mongoose";
import { dbConnect } from "@/lib/dbConnect";
import { getCurrentUser } from "@/lib/auth";
import { ContentEntry, contentTypes, type ContentType } from "@/models/ContentEntry";
import { z } from "zod";
import { sanitizeRichText } from "@/lib/sanitizeRichText";
import { invalidatePublicContentCache } from "@/lib/public-content";

function isGalleryImageUrl(value: string) {
  try { const url = new URL(value); return /\.(avif|jpe?g|png|webp)$/i.test(url.pathname) || /\/image\/upload\//i.test(url.pathname); } catch { return false; }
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

const updateSchema = z.object({
  title: z.string().max(180).optional(), slug: z.string().max(180).optional(), subtitle: z.string().max(300).optional(), description: z.string().max(100_000).optional(),
  features: z.array(z.string().max(300)).max(30).optional(), images: z.array(z.string().url()).max(500).optional(),
  mediaUrl: z.string().max(2048).optional(), productType: z.enum(["equipment", "materials", "safety", "electrical", "other"]).optional(), category: z.string().max(80).optional(),
  subcategory: z.string().max(100).optional(), companyName: z.string().max(180).optional(), author: z.string().max(120).optional(),
  projectStatus: z.enum(["ONGOING", "COMPLETED", "UPCOMING"]).optional(),
  status: z.enum(["draft", "published"]).optional(), publishedAt: z.coerce.date().optional(), name: z.string().max(120).optional(),
  email: z.string().email().max(254).optional().or(z.literal("")), phone: z.string().max(40).optional(), subject: z.string().max(180).optional(),
  message: z.string().max(200).optional(), readStatus: z.enum(["unread", "read"]).optional(),
});

async function check(type: string) {
  if (!(await getCurrentUser())) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  if (!contentTypes.includes(type as ContentType)) return NextResponse.json({ error: "Unknown content section" }, { status: 404 });
  return null;
}

export async function PATCH(request: NextRequest, { params }: { params: Promise<{ type: string; id: string }> }) {
  const { type, id } = await params;
  const denied = await check(type);
  if (denied) return denied;
  const contentType = type as ContentType;
  if (!mongoose.isValidObjectId(id)) return NextResponse.json({ error: "Invalid content ID" }, { status: 400 });
  try {
    const parsed = updateSchema.safeParse(await request.json());
    if (!parsed.success) return NextResponse.json({ error: parsed.error.issues[0]?.message ?? "Invalid content" }, { status: 400 });
    if (type === "blog" && (parsed.data.images?.length ?? 0) > 4) return NextResponse.json({ error: "Blog entries can have up to 4 additional photos" }, { status: 400 });
    if ((type === "certificate" || type === "client") && (parsed.data.images?.length ?? 0) > 1) return NextResponse.json({ error: "This section accepts one image" }, { status: 400 });
    if (type === "certificate" && parsed.data.mediaUrl && !/\.pdf(?:\?|#|$)/i.test(parsed.data.mediaUrl)) return NextResponse.json({ error: "Certificate attachments must be PDF documents" }, { status: 400 });
    if ((type === "project" || type === "product") && (parsed.data.images?.length ?? 0) > 5) return NextResponse.json({ error: "Use up to 5 images" }, { status: 400 });
    await dbConnect();
    if (type === "gallery") {
      const current = await ContentEntry.findOne({ _id: id, type }).lean();
      if (!current) return NextResponse.json({ error: "Content not found" }, { status: 404 });
      const category = parsed.data.category ?? current.category ?? "Photos";
      if (!["Photos", "Video"].includes(category)) return NextResponse.json({ error: "Gallery type must be Photos or Video" }, { status: 400 });
      const images = parsed.data.images ?? current.images ?? [];
      const mediaUrl = parsed.data.mediaUrl ?? current.mediaUrl ?? "";
      const title = parsed.data.title ?? current.title ?? "";
      const subcategory = parsed.data.subcategory ?? current.subcategory ?? title;
      const subtitle = parsed.data.subtitle ?? current.subtitle ?? "";
      const description = parsed.data.description ?? current.description ?? "";
      if (title.length > 120 || subcategory.trim().length > 60 || subtitle.length > 160) return NextResponse.json({ error: "Gallery title, folder name, or subtitle is too long" }, { status: 400 });
      if (galleryDescriptionLength(description) > 500) return NextResponse.json({ error: "Gallery description must be 500 characters or fewer" }, { status: 400 });
      if (category === "Photos" && (!images.length || mediaUrl || !images.every(isGalleryImageUrl))) return NextResponse.json({ error: "Photo folders need one or more image files and cannot include video" }, { status: 400 });
      if (category === "Video" && (!isGalleryVideoUrl(mediaUrl) || images.length > 0)) return NextResponse.json({ error: "Video posts need one video URL and cannot include photos" }, { status: 400 });
    }
    const updates = { ...parsed.data, ...(parsed.data.description !== undefined ? { description: sanitizeRichText(parsed.data.description) } : {}) };
    if (type === "gallery" && updates.subcategory !== undefined) {
      updates.subcategory = updates.subcategory.trim() || updates.title?.trim() || "";
    }
    if (type === "certificate") updates.subtitle = "";
    if (updates.slug !== undefined) updates.slug = updates.slug.normalize("NFKD").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 180);
    if (contentType !== "contact" && updates.status === "published" && !updates.slug) {
      const current = await ContentEntry.findOne({ _id: id, type: contentType }).select("title companyName slug").lean();
      const base = (updates.title || current?.title || current?.companyName || "").normalize("NFKD").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "").slice(0, 180);
      if (base) updates.slug = await ContentEntry.exists({ type: contentType, slug: base, _id: { $ne: id } }) ? `${base}-${Date.now().toString(36)}` : base;
    }
    const entry = await ContentEntry.findOneAndUpdate({ _id: id, type: contentType }, { $set: updates }, { new: true, runValidators: true });
    if (!entry) return NextResponse.json({ error: "Content not found" }, { status: 404 });
    invalidatePublicContentCache();
    return NextResponse.json({ entry });
  } catch (error) {
    console.error("Content update error:", error);
    return NextResponse.json({ error: "Failed to update content" }, { status: 500 });
  }
}

export async function DELETE(_request: NextRequest, { params }: { params: Promise<{ type: string; id: string }> }) {
  const { type, id } = await params;
  const denied = await check(type);
  if (denied) return denied;
  const contentType = type as ContentType;
  if (!mongoose.isValidObjectId(id)) return NextResponse.json({ error: "Invalid content ID" }, { status: 400 });
  try {
    await dbConnect();
    const result = await ContentEntry.findOneAndDelete({ _id: id, type: contentType });
    if (!result) return NextResponse.json({ error: "Content not found" }, { status: 404 });
    invalidatePublicContentCache();
    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("Content delete error:", error);
    return NextResponse.json({ error: "Failed to delete content" }, { status: 500 });
  }
}
