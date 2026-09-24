import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { dbConnect } from "@/lib/dbConnect";
import { Gallery } from "@/models/Gallery";
import { getCurrentUser } from "@/lib/auth";

const createGallerySchema = z.object({
  imageUrl: z.string().min(1, "Image URL is required").trim(),
  caption: z.string().optional().default(""),
  category: z.string().optional().default("General"),
  order: z.coerce.number().optional().default(0),
});

export async function GET() {
  try {
    await dbConnect();
    const items = await Gallery.find().sort({ order: 1, createdAt: -1 });
    return NextResponse.json({ items }, { status: 200 });
  } catch (err: unknown) {
    console.error("Fetch gallery items error:", err);
    return NextResponse.json(
      { error: "Failed to fetch gallery items" },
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
    const result = createGallerySchema.safeParse(body);

    if (!result.success) {
      const firstError = result.error.issues[0]?.message || "Invalid input data";
      return NextResponse.json({ error: firstError }, { status: 400 });
    }

    await dbConnect();
    const item = await Gallery.create(result.data);

    return NextResponse.json({ item }, { status: 201 });
  } catch (err: unknown) {
    console.error("Create gallery item error:", err);
    return NextResponse.json(
      { error: "Failed to create gallery item" },
      { status: 500 },
    );
  }
}
