import { NextRequest, NextResponse } from "next/server";
import { cookies } from "next/headers";
import { z } from "zod";
import { dbConnect } from "@/lib/dbConnect";
import { User } from "@/models/User";
import { comparePassword } from "@/lib/auth";
import { signAccessToken, signRefreshToken } from "@/lib/jwt";

const loginSchema = z.object({
  email: z.string().email("Invalid email format"),
  password: z.string().min(1, "Password is required"),
});

export async function POST(request: NextRequest) {
  try {
    const missingSettings = [
      ["MONGODB_URI", process.env.MONGODB_URI],
      ["JWT_ACCESS_SECRET", process.env.JWT_ACCESS_SECRET],
      ["JWT_REFRESH_SECRET", process.env.JWT_REFRESH_SECRET],
    ]
      .filter(([, value]) => !value)
      .map(([name]) => name);

    if (missingSettings.length > 0) {
      console.error("Login configuration error: missing", missingSettings.join(", "));
      return NextResponse.json(
        { error: "Login service is not configured. Check the required Vercel environment variables and redeploy." },
        { status: 503 },
      );
    }

    const body = await request.json();
    const result = loginSchema.safeParse(body);

    if (!result.success) {
      return NextResponse.json(
        { error: "Invalid email or password" },
        { status: 401 },
      );
    }

    const { email, password } = result.data;

    await dbConnect();
    const user = await User.findOne({ email: email.toLowerCase() });

    if (!user) {
      return NextResponse.json(
        { error: "Invalid email or password" },
        { status: 401 },
      );
    }

    const isMatch = await comparePassword(password, user.passwordHash);
    if (!isMatch) {
      return NextResponse.json(
        { error: "Invalid email or password" },
        { status: 401 },
      );
    }

    const payload = {
      userId: user._id.toString(),
      role: user.role,
      tokenVersion: user.tokenVersion ?? 0,
    };

    const accessToken = await signAccessToken(payload);
    const refreshToken = await signRefreshToken(payload);

    const isProduction = process.env.NODE_ENV === "production";
    const cookieStore = await cookies();

    cookieStore.set("access_token", accessToken, {
      httpOnly: true,
      secure: isProduction,
      sameSite: "lax",
      path: "/",
      maxAge: 15 * 60, // 15 minutes
    });

    cookieStore.set("refresh_token", refreshToken, {
      httpOnly: true,
      secure: isProduction,
      sameSite: "lax",
      path: "/",
      maxAge: 30 * 24 * 60 * 60, // 30 days
    });

    return NextResponse.json(
      {
        user: {
          id: user._id.toString(),
          name: user.name,
          email: user.email,
          role: user.role,
        },
      },
      { status: 200 },
    );
  } catch (err: unknown) {
    console.error("Login error:", err);
    return NextResponse.json(
      { error: "An unexpected error occurred during login" },
      { status: 500 },
    );
  }
}
