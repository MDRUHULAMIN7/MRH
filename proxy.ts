import { NextRequest, NextResponse } from "next/server";
import { verifyAccessToken } from "@/lib/jwt";
import { verifyRefreshToken, signAccessToken } from "@/lib/jwt";
import { dbConnect } from "@/lib/dbConnect";
import { User } from "@/models/User";

export async function proxy(request: NextRequest) {
  const { pathname } = request.nextUrl;

  const isLoginPage = pathname === "/admin/login";
  const isAdminPage = pathname.startsWith("/admin");
  const isAdminApi = pathname.startsWith("/api/admin");

  // If not an admin page or admin API, let it pass through
  if (!isAdminPage && !isAdminApi) {
    return NextResponse.next();
  }

  const token = request.cookies.get("access_token")?.value;
  const payload = token ? await verifyAccessToken(token) : null;
  let isAuthenticated = !!payload;
  let refreshedToken: string | null = null;

  if (!isAuthenticated && !isAdminApi) {
    const refreshToken = request.cookies.get("refresh_token")?.value;
    const refreshPayload = refreshToken ? await verifyRefreshToken(refreshToken) : null;
    if (refreshPayload?.userId) {
      try {
        await dbConnect();
        const user = await User.findById(refreshPayload.userId).select("_id role tokenVersion");
        if (user && refreshPayload.tokenVersion === (user.tokenVersion ?? 0)) {
          refreshedToken = await signAccessToken({ userId: user._id.toString(), role: user.role, tokenVersion: user.tokenVersion ?? 0 });
          isAuthenticated = true;
        }
      } catch (error) {
        console.error("Session refresh failed:", error);
      }
    }
  }

  const continueWithRefreshedCookie = () => {
    const requestHeaders = new Headers(request.headers);
    if (refreshedToken) {
      const forwardedCookies = new Map(request.cookies.getAll().map(({ name, value }) => [name, value]));
      forwardedCookies.set("access_token", refreshedToken);
      requestHeaders.set("cookie", [...forwardedCookies].map(([name, value]) => `${name}=${value}`).join("; "));
    }
    const response = isLoginPage
      ? NextResponse.redirect(new URL("/admin", request.url))
      : NextResponse.next({ request: { headers: requestHeaders } });
    if (refreshedToken) response.cookies.set("access_token", refreshedToken, {
      httpOnly: true,
      secure: process.env.NODE_ENV === "production",
      sameSite: "lax",
      path: "/",
      maxAge: 15 * 60,
    });
    return response;
  };

  // If already authenticated and visiting login page, redirect to dashboard
  if (isLoginPage) {
    if (isAuthenticated) {
      return continueWithRefreshedCookie();
    }
    return NextResponse.next();
  }

  // If unauthenticated trying to access protected routes
  if (!isAuthenticated) {
    if (isAdminApi) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }
    if (isAdminPage) {
      const loginUrl = new URL("/admin/login", request.url);
      return NextResponse.redirect(loginUrl);
    }
  }

  return refreshedToken ? continueWithRefreshedCookie() : NextResponse.next();
}

export const config = {
  matcher: ["/admin/:path*", "/api/admin/:path*"],
};
