import { NextRequest, NextResponse } from "next/server";
import { z } from "zod";
import { dbConnect } from "@/lib/dbConnect";
import { User } from "@/models/User";
import { getCurrentUser, hashPassword } from "@/lib/auth";

const createUserSchema = z.object({
  name: z.string().min(1, "Name is required").trim(),
  email: z.string().email("Invalid email format").trim().toLowerCase(),
  password: z.string().min(6, "Password must be at least 6 characters"),
});

export async function GET() {
  try {
    const currentUser = await getCurrentUser();
    if (!currentUser) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    if (currentUser.role !== "super_admin") {
      return NextResponse.json({ error: "Forbidden: Super Admin only" }, { status: 403 });
    }

    await dbConnect();
    const admins = await User.find({ role: "admin" })
      .select("_id name email createdAt")
      .sort({ createdAt: -1 });

    const formattedAdmins = admins.map((admin) => ({
      id: admin._id.toString(),
      name: admin.name,
      email: admin.email,
      createdAt: admin.createdAt,
    }));

    return NextResponse.json({ admins: formattedAdmins }, { status: 200 });
  } catch (err: unknown) {
    console.error("Fetch admins error:", err);
    return NextResponse.json(
      { error: "Failed to fetch admin users" },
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

    if (currentUser.role !== "super_admin") {
      return NextResponse.json({ error: "Forbidden: Super Admin only" }, { status: 403 });
    }

    const body = await request.json();
    const result = createUserSchema.safeParse(body);

    if (!result.success) {
      const firstError = result.error.issues[0]?.message || "Invalid input data";
      return NextResponse.json({ error: firstError }, { status: 400 });
    }

    const { name, email, password } = result.data;

    await dbConnect();
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return NextResponse.json(
        { error: "A user with this email already exists" },
        { status: 400 },
      );
    }

    const passwordHash = await hashPassword(password);
    const newAdmin = await User.create({
      name,
      email,
      passwordHash,
      role: "admin",
      tokenVersion: 0,
    });

    return NextResponse.json(
      {
        user: {
          id: newAdmin._id.toString(),
          name: newAdmin.name,
          email: newAdmin.email,
          createdAt: newAdmin.createdAt,
        },
      },
      { status: 201 },
    );
  } catch (err: unknown) {
    console.error("Create admin error:", err);
    return NextResponse.json(
      { error: "Failed to create admin user" },
      { status: 500 },
    );
  }
}
