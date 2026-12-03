import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { dbConnect } from "@/lib/dbConnect";
import { Project } from "@/models/Project";
import { getCurrentUser } from "@/lib/auth";
import { escapeSearchTerm, getPageParams, paginationResult } from "@/lib/admin-pagination";
import { migrateProjectStatusFields } from "@/lib/migrate-project-status";
import { invalidatePublicContentCache } from "@/lib/public-content";
import { sanitizeRichText } from "@/lib/sanitizeRichText";

function slugify(text: string): string {
  return text
    .toLowerCase()
    .trim()
    .replace(/[^\w\s-]/g, "")
    .replace(/[\s_-]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

const createProjectSchema = z.object({
  title: z.string().min(1, "Title is required").trim(),
  slug: z.string().trim().optional(),
  description: z.string().optional().default(""),
  coverImage: z.string().optional().default(""),
  images: z.array(z.string()).optional().default([]),
  status: z.enum(["ONGOING", "COMPLETED", "UPCOMING"]).optional().default("UPCOMING"),
  publicationStatus: z.enum(["draft", "published"]).optional().default("draft"),
  order: z.coerce.number().optional().default(0),
});

export async function GET(request: NextRequest) {
  try {
    const { searchParams } = new URL(request.url);
    const showAll = searchParams.get("all") === "true";
    const pagination = getPageParams(searchParams);

    await dbConnect();
    await migrateProjectStatusFields();

    let query: Record<string, unknown> = { publicationStatus: "published" };
    let canViewAll = false;

    if (showAll) {
      const currentUser = await getCurrentUser();
      if (currentUser) {
        canViewAll = true;
        query = {}; // Admin can see all (drafts and published)
      }
    }

    if (pagination.search) {
      const searchTerm = escapeSearchTerm(pagination.search);
      query.$or = [
        { title: { $regex: searchTerm, $options: "i" } },
        { slug: { $regex: searchTerm, $options: "i" } },
      ];
    }
    const publicationStatus = searchParams.get("publicationStatus");
    const projectStatus = searchParams.get("status");
    if (canViewAll && (publicationStatus === "draft" || publicationStatus === "published")) query.publicationStatus = publicationStatus;
    if (canViewAll && ["ONGOING", "COMPLETED", "UPCOMING"].includes(projectStatus ?? "")) query.status = projectStatus;
    const allowedSorts = new Set(["title", "status", "publicationStatus", "order", "createdAt", "updatedAt"]);
    const sortField = allowedSorts.has(pagination.sortBy) ? pagination.sortBy : "createdAt";
    const sort = { [sortField]: pagination.direction };
    const total = await Project.countDocuments(query);
    const projects = await Project.find(query)
      .sort(sort)
      .skip(pagination.skip)
      .limit(pagination.pageSize);

    return NextResponse.json(
      { projects, pagination: paginationResult(pagination.page, pagination.pageSize, total) },
      { status: 200 },
    );
  } catch (err: unknown) {
    console.error("Fetch projects error:", err);
    return NextResponse.json(
      { error: "Failed to fetch projects" },
      { status: 500 },
    );
  }
}

export async function POST(request: NextRequest) {
  try {
    const currentUser = await getCurrentUser();
    if (!currentUser) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const body = await request.json();
    const result = createProjectSchema.safeParse(body);

    if (!result.success) {
      const firstError = result.error.issues[0]?.message || "Invalid input data";
      return NextResponse.json({ error: firstError }, { status: 400 });
    }

    const data = { ...result.data, description: sanitizeRichText(result.data.description) };
    let finalSlug = data.slug ? slugify(data.slug) : slugify(data.title);
    if (!finalSlug) {
      finalSlug = `project-${Date.now()}`;
    }

    await dbConnect();
    await migrateProjectStatusFields();

    // Ensure unique slug
    let uniqueSlug = finalSlug;
    let counter = 1;
    while (await Project.findOne({ slug: uniqueSlug })) {
      uniqueSlug = `${finalSlug}-${counter}`;
      counter++;
    }

    const project = await Project.create({
      ...data,
      slug: uniqueSlug,
    });
    invalidatePublicContentCache();

    return NextResponse.json({ project }, { status: 201 });
  } catch (err: unknown) {
    console.error("Create project error:", err);
    return NextResponse.json(
      { error: "Failed to create project" },
      { status: 500 },
    );
  }
}
