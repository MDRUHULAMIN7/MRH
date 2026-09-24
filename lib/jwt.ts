import { SignJWT, jwtVerify, JWTPayload } from "jose";

export interface AuthTokenPayload extends JWTPayload {
  userId: string;
  role: "super_admin" | "admin";
  tokenVersion: number;
}

function getAccessSecretKey(): Uint8Array {
  const secret = process.env.JWT_ACCESS_SECRET;
  if (!secret) {
    throw new Error("JWT_ACCESS_SECRET environment variable is missing");
  }
  return new TextEncoder().encode(secret);
}

function getRefreshSecretKey(): Uint8Array {
  const secret = process.env.JWT_REFRESH_SECRET;
  if (!secret) {
    throw new Error("JWT_REFRESH_SECRET environment variable is missing");
  }
  return new TextEncoder().encode(secret);
}

export async function signAccessToken(payload: {
  userId: string;
  role: "super_admin" | "admin";
  tokenVersion: number;
}): Promise<string> {
  const expiry = process.env.JWT_ACCESS_EXPIRES || "15m";
  return new SignJWT({
    userId: payload.userId,
    role: payload.role,
    tokenVersion: payload.tokenVersion,
  })
    .setProtectedHeader({ alg: "HS256" })
    .setIssuedAt()
    .setExpirationTime(expiry)
    .sign(getAccessSecretKey());
}

export async function signRefreshToken(payload: {
  userId: string;
  role: "super_admin" | "admin";
  tokenVersion: number;
}): Promise<string> {
  const expiry = process.env.JWT_REFRESH_EXPIRES || "30d";
  return new SignJWT({
    userId: payload.userId,
    role: payload.role,
    tokenVersion: payload.tokenVersion,
  })
    .setProtectedHeader({ alg: "HS256" })
    .setIssuedAt()
    .setExpirationTime(expiry)
    .sign(getRefreshSecretKey());
}

export async function verifyAccessToken(
  token: string,
): Promise<AuthTokenPayload | null> {
  try {
    const { payload } = await jwtVerify(token, getAccessSecretKey());
    return payload as unknown as AuthTokenPayload;
  } catch {
    return null;
  }
}

export async function verifyRefreshToken(
  token: string,
): Promise<AuthTokenPayload | null> {
  try {
    const { payload } = await jwtVerify(token, getRefreshSecretKey());
    return payload as unknown as AuthTokenPayload;
  } catch {
    return null;
  }
}
