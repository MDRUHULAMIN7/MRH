import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { dbConnect } from "@/lib/dbConnect";
import { getCurrentUser } from "@/lib/auth";
import { ContentEntry, contentTypes, type ContentType } from "@/models/ContentEntry";
import { sanitizeRichText } from "@/lib/sanitizeRichText";

const entrySchema = z.object({
  title: z.string().max(180).optional().default(""),
  subtitle: z.string().max(300).optional().default(""),
  description: z.string().max(100_000).optional().default(""),
  features: z.array(z.string().max(300)).max(30).optional().default([]),
  images: z.array(z.string().url()).max(5).optional().default([]),
  mediaUrl: z.string().max(2048).optional().default(""),
  productType: z.enum(["equipment", "materials", "safety", "electrical", "other"]).optional().default("other"),
  category: z.string().max(80).optional().default(""),
  subcategory: z.string().max(100).optional().default(""),
  companyName: z.string().max(180).optional().default(""),
  author: z.string().max(120).optional().default(""),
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

export async function GET(_request: NextRequest, { params }: { params: Promise<{ type: string }> }) {
  if (!(await authorized())) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  const { type } = await params;
  if (!contentTypes.includes(type as ContentType)) return NextResponse.json({ error: "Unknown content section" }, { status: 404 });
  const contentType = type as ContentType;
  try {
    await dbConnect();
    const entries = await ContentEntry.find({ type: contentType }).sort({ createdAt: -1 }).lean();
    return NextResponse.json({ entries });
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
    if (type === "certificate" && data.images.length > 1) return NextResponse.json({ error: "Certificates can have one image" }, { status: 400 });
    if (type === "client" && data.images.length > 1) return NextResponse.json({ error: "Clients can have one logo" }, { status: 400 });
    if (type === "certificate" && data.images.length !== 1) return NextResponse.json({ error: "Upload one certificate image" }, { status: 400 });
    if (type === "client" && data.images.length !== 1) return NextResponse.json({ error: "Upload one client logo" }, { status: 400 });
    if (type === "tender" && !data.mediaUrl) return NextResponse.json({ error: "Upload a notice or tender attachment" }, { status: 400 });
    if (type === "gallery" && !["Photos", "Video"].includes(data.category)) return NextResponse.json({ error: "Gallery type must be Photos or Video" }, { status: 400 });
    if (type === "gallery" && data.category === "Video" && !/^https?:\/\/(www\.)?(youtube\.com|youtu\.be)\//i.test(data.mediaUrl)) return NextResponse.json({ error: "Enter a valid YouTube video URL" }, { status: 400 });
    if (type === "tender" && data.mediaUrl && !/\.(pdf|png|jpe?g)(\?|#|$)/i.test(data.mediaUrl)) return NextResponse.json({ error: "Notices accept PDF, PNG, or JPEG files" }, { status: 400 });
    if (type === "project" || type === "product") {
      if (data.images.length > 5) return NextResponse.json({ error: "Use up to 5 images" }, { status: 400 });
    }
    await dbConnect();
    const entry = await ContentEntry.create({ ...data, type: contentType });
    return NextResponse.json({ entry }, { status: 201 });
  } catch (error) {
    console.error("Content create error:", error);
    return NextResponse.json({ error: "Failed to save content" }, { status: 500 });
  }
}
