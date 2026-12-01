import { handleUpload } from "@vercel/blob/client";
import { NextRequest, NextResponse } from "next/server";
import { getCurrentUser } from "@/lib/auth";

const MAX_FILE_SIZE = 10 * 1024 * 1024;
const ALLOWED_TYPES = ["image/png", "image/jpeg", "application/pdf"];

export async function POST(request: NextRequest) {
  try {
    if (!(await getCurrentUser())) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const body = await request.json();
    const result = await handleUpload({
      request,
      body,
      onBeforeGenerateToken: async (pathname) => {
        const extension = pathname.split(".").pop()?.toLowerCase();
        const allowedExtensions = new Set(["png", "jpg", "jpeg", "pdf"]);
        if (!extension || !allowedExtensions.has(extension)) {
          throw new Error("Only PNG, JPEG, and PDF files are supported.");
        }

        return {
          allowedContentTypes: ALLOWED_TYPES,
          maximumSizeInBytes: MAX_FILE_SIZE,
          addRandomSuffix: true,
          tokenPayload: "admin-content-upload",
        };
      },
    });

    return NextResponse.json(result);
  } catch (error) {
    console.error("Client upload authorization error:", error);
    return NextResponse.json(
      { error: error instanceof Error ? error.message : "Failed to authorize upload" },
      { status: 400 },
    );
  }
}
