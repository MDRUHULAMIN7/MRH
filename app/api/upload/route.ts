import { createHash } from "node:crypto";
import { NextRequest, NextResponse } from "next/server";
import { getCurrentUser } from "@/lib/auth";

export const runtime = "nodejs";

const MAX_FILE_SIZE = 10 * 1024 * 1024;
const MAX_VIDEO_SIZE = 50 * 1024 * 1024;
const ALLOWED_IMAGE_TYPES = new Set([
  "image/avif",
  "image/jpeg",
  "image/png",
  "image/webp",
]);
const ALLOWED_VIDEO_TYPES = new Set([
  "video/mp4",
  "video/webm",
  "video/quicktime",
]);

function safeFileName(fileName: string) {
  return fileName
    .normalize("NFKD")
    .replace(/[^a-zA-Z0-9._-]/g, "-")
    .replace(/-+/g, "-")
    .replace(/^[-.]+|[-.]+$/g, "")
    .slice(0, 100);
}

export async function POST(request: NextRequest) {
  try {
    if (!(await getCurrentUser())) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const cloudName = process.env.CLOUDINARY_CLOUD_NAME;
    const apiKey = process.env.CLOUDINARY_API_KEY;
    const apiSecret = process.env.CLOUDINARY_API_SECRET;
    if (!cloudName || !apiKey || !apiSecret) {
      return NextResponse.json(
        { error: "Cloudinary is not configured on the server." },
        { status: 503 },
      );
    }

    const formData = await request.formData();
    const file = formData.get("file");
    if (!(file instanceof File)) {
      return NextResponse.json({ error: "Choose a file to upload." }, { status: 400 });
    }

    const isPdf = file.type === "application/pdf";
    const isVideo = ALLOWED_VIDEO_TYPES.has(file.type);
    if (!isPdf && !isVideo && !ALLOWED_IMAGE_TYPES.has(file.type)) {
      return NextResponse.json(
        { error: "Upload a PNG, JPEG, WebP, AVIF, MP4/WebM/MOV video, or PDF file." },
        { status: 415 },
      );
    }

    const maxSize = isVideo ? MAX_VIDEO_SIZE : MAX_FILE_SIZE;
    if (file.size === 0 || file.size > maxSize) {
      return NextResponse.json(
        { error: isVideo ? "Video must be between 1 byte and 50 MB." : "File must be between 1 byte and 10 MB." },
        { status: 400 },
      );
    }

    const timestamp = Math.floor(Date.now() / 1000).toString();
    const folderInput = formData.get("folder");
    const folderName = typeof folderInput === "string" ? folderInput : "admin";
    const safeFolder = safeFileName(folderName) || "admin";
    const extension = isPdf ? "pdf" : file.name.split(".").pop()?.toLowerCase() || "jpg";
    const baseName = safeFileName(file.name.replace(/\.[^.]+$/, "")) || "upload";
    const publicId = `${Date.now()}-${baseName}${isPdf ? `.${extension}` : ""}`;
    const params = {
      folder: `mrh/${safeFolder}`,
      public_id: publicId,
      timestamp,
    };
    const signaturePayload =
      Object.entries(params)
        .sort(([left], [right]) => left.localeCompare(right))
        .map(([key, value]) => `${key}=${value}`)
        .join("&") + apiSecret;
    const signature = createHash("sha1").update(signaturePayload).digest("hex");

    const cloudinaryForm = new FormData();
    cloudinaryForm.set("file", file);
    cloudinaryForm.set("api_key", apiKey);
    cloudinaryForm.set("timestamp", timestamp);
    cloudinaryForm.set("folder", params.folder);
    cloudinaryForm.set("public_id", publicId);
    cloudinaryForm.set("signature", signature);

    const resourceType = isPdf ? "raw" : isVideo ? "video" : "image";
    const uploadResponse = await fetch(
      `https://api.cloudinary.com/v1_1/${encodeURIComponent(cloudName)}/${resourceType}/upload`,
      { method: "POST", body: cloudinaryForm },
    );
    const result = (await uploadResponse.json()) as {
      secure_url?: string;
      public_id?: string;
      error?: { message?: string };
    };
    if (!uploadResponse.ok || !result.secure_url) {
      console.error("Cloudinary upload failed:", result.error?.message ?? uploadResponse.statusText);
      return NextResponse.json(
        { error: "Cloudinary could not upload this file. Please try again." },
        { status: 502 },
      );
    }

    return NextResponse.json(
      { url: result.secure_url, secureUrl: result.secure_url, publicId: result.public_id },
      { status: 201 },
    );
  } catch (error) {
    console.error("Upload error:", error);
    return NextResponse.json({ error: "Failed to upload file." }, { status: 500 });
  }
}
