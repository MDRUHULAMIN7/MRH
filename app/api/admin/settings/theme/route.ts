import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { dbConnect } from "@/lib/dbConnect";
import { getCurrentUser } from "@/lib/auth";
import { DEFAULT_SITE_THEME } from "@/lib/site-theme";
import { SiteTheme } from "@/models/SiteTheme";

const themeSchema = z.object({
  darkStart: z.string().regex(/^#[\da-f]{6}$/i, "Use a six-digit hex color."),
  darkEnd: z.string().regex(/^#[\da-f]{6}$/i, "Use a six-digit hex color."),
  lightSurface: z.string().regex(/^#[\da-f]{6}$/i, "Use a six-digit hex color."),
});

export async function GET() {
  const user = await getCurrentUser();
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  return NextResponse.json({ theme: await readTheme() });
}

export async function PUT(request: NextRequest) {
  const user = await getCurrentUser();
  if (!user) return NextResponse.json({ error: "Unauthorized" }, { status: 401 });

  try {
    const result = themeSchema.safeParse(await request.json());
    if (!result.success) {
      return NextResponse.json({ error: result.error.issues[0]?.message || "Invalid theme values." }, { status: 400 });
    }
    await dbConnect();
    const theme = await SiteTheme.findOneAndUpdate(
      { key: "global" },
      { $set: result.data, $setOnInsert: { key: "global" } },
      { new: true, upsert: true, runValidators: true, setDefaultsOnInsert: true },
    ).lean();
    return NextResponse.json({ theme: {
      darkStart: theme.darkStart,
      darkEnd: theme.darkEnd,
      lightSurface: theme.lightSurface,
    } });
  } catch (error) {
    console.error("Save site theme error:", error);
    return NextResponse.json({ error: "Could not save site theme." }, { status: 500 });
  }
}

async function readTheme() {
  try {
    await dbConnect();
    const theme = await SiteTheme.findOne({ key: "global" }).lean();
    return theme ? {
      darkStart: theme.darkStart,
      darkEnd: theme.darkEnd,
      lightSurface: theme.lightSurface,
    } : DEFAULT_SITE_THEME;
  } catch {
    return DEFAULT_SITE_THEME;
  }
}
