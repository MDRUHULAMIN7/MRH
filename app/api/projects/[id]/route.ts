import { NextRequest, NextResponse } from "next/server";
import mongoose from "mongoose";
import { z } from "zod";
import { dbConnect } from "@/lib/dbConnect";
import { Project } from "@/models/Project";
import { getCurrentUser } from "@/lib/auth";
import { migrateProjectStatusFields } from "@/lib/migrate-project-status";
import { invalidatePublicContentCache } from "@/lib/public-content";
import { sanitizeRichText } from "@/lib/sanitizeRichText";

const updateProjectSchema = z.object({
  title: z.string().min(1, "Title cannot be empty").trim().optional(),
  slug: z.string().trim().optional(),
  description: z.string().optional(),
  coverImage: z.string().optional(),
  images: z.array(z.string()).optional(),
  status: z.enum(["ONGOING", "COMPLETED", "UPCOMING"]).optional(),
  publicationStatus: z.enum(["draft", "published"]).optional(),
  order: z.coerce.number().optional(),
});

function slugify(text: string): string {
  return text
    .toLowerCase()
    .trim()
    .replace(/[^\w\s-]/g, "")
    .replace(/[\s_-]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export async function GET(
  _request: NextRequest,
  { params }: { params: Promise<{ id: string }> },
) {
  try {
    const { id } = await params;
    await dbConnect();
    await migrateProjectStatusFields();

    let project = null;
    if (mongoose.isValidObjectId(id)) {
      project = await Project.findById(id);
    }

    if (!project) {
      project = await Project.findOne({ slug: id });
    }

    if (!project) {
      return NextResponse.json({ error: "Project not found" }, { status: 404 });
    }

    return NextResponse.json({ project }, { status: 200 });
  } catch (err: unknown) {
    console.error("Get project error:", err);
    return NextResponse.json(
      { error: "Failed to fetch project" },
      { status: 500 },
    );
  }
}

export async function PATCH(
  request: NextRequest,
  { params }: { params: Promise<{ id: string }> },
) {
  try {
    const currentUser = await getCurrentUser();
    if (!currentUser) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { id } = await params;
    const body = await request.json();
    const result = updateProjectSchema.safeParse(body);

    if (!result.success) {
      const firstError = result.error.issues[0]?.message || "Invalid input data";
      return NextResponse.json({ error: firstError }, { status: 400 });
    }

    await dbConnect();
    await migrateProjectStatusFields();
    const existing = await Project.findById(id);
    if (!existing) {
      return NextResponse.json({ error: "Project not found" }, { status: 404 });
    }

    const data = { ...result.data, ...(result.data.description !== undefined ? { description: sanitizeRichText(result.data.description) } : {}) };
    if (data.slug && data.slug !== existing.slug) {
      const sanitizedSlug = slugify(data.slug);
      const duplicate = await Project.findOne({
        slug: sanitizedSlug,
        _id: { $ne: id },
      });
      if (duplicate) {
        return NextResponse.json(
          { error: "A project with this slug already exists" },
          { status: 400 },
        );
      }
      data.slug = sanitizedSlug;
    }

    const updatedProject = await Project.findByIdAndUpdate(
      id,
      { $set: data },
      { new: true, runValidators: true },
    );
    invalidatePublicContentCache();

    return NextResponse.json({ project: updatedProject }, { status: 200 });
  } catch (err: unknown) {
    console.error("Update project error:", err);
    return NextResponse.json(
      { error: "Failed to update project" },
      { status: 500 },
    );
  }
}

export async function DELETE(
  _request: NextRequest,
  { params }: { params: Promise<{ id: string }> },
) {
  try {
    const currentUser = await getCurrentUser();
    if (!currentUser) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const { id } = await params;
    await dbConnect();
    await migrateProjectStatusFields();

    const deleted = await Project.findByIdAndDelete(id);
    if (!deleted) {
      return NextResponse.json({ error: "Project not found" }, { status: 404 });
    }
    invalidatePublicContentCache();

    return NextResponse.json({ success: true }, { status: 200 });
  } catch (err: unknown) {
    console.error("Delete project error:", err);
    return NextResponse.json(
      { error: "Failed to delete project" },
      { status: 500 },
    );
  }
}
