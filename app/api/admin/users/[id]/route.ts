import { NextRequest, NextResponse } from "next/server";
import { dbConnect } from "@/lib/dbConnect";
import { User } from "@/models/User";
import { getCurrentUser } from "@/lib/auth";

export async function DELETE(
  _request: NextRequest,
  { params }: { params: Promise<{ id: string }> },
) {
  try {
    const currentUser = await getCurrentUser();
    if (!currentUser) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    if (currentUser.role !== "super_admin") {
      return NextResponse.json(
        { error: "Forbidden: Super Admin only" },
        { status: 403 },
      );
    }

    const { id } = await params;
    if (!id) {
      return NextResponse.json({ error: "User ID is required" }, { status: 400 });
    }

    await dbConnect();
    const targetUser = await User.findById(id);

    if (!targetUser) {
      return NextResponse.json({ error: "User not found" }, { status: 404 });
    }

    if (targetUser.role === "super_admin") {
      return NextResponse.json(
        { error: "Super admin accounts cannot be deleted" },
        { status: 400 },
      );
    }

    await User.findByIdAndDelete(id);

    return NextResponse.json({ success: true }, { status: 200 });
  } catch (err: unknown) {
    console.error("Delete admin error:", err);
    return NextResponse.json(
      { error: "Failed to delete admin user" },
      { status: 500 },
    );
  }
}
