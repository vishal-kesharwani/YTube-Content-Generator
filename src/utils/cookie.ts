import { Response } from "express";

const isProd = process.env.NODE_ENV === "production";

export function setRefreshTokenCookie(
  res: Response,
  token: string,
  maxAgeMs: number
) {
  const cookieOptions = {
    httpOnly: true,
    secure: isProd, // true in production (requires HTTPS)
    sameSite: isProd ? ("none" as const) : ("lax" as const),
    domain: process.env.COOKIE_DOMAIN || undefined,
    maxAge: maxAgeMs,
    path: "/api/auth/refresh", // limit cookie to refresh endpoint
  };

  res.cookie("refreshToken", token, cookieOptions);
}

export function clearRefreshTokenCookie(res: Response) {
  res.clearCookie("refreshToken", {
    httpOnly: true,
    secure: isProd,
    sameSite: isProd ? "none" : "lax",
    domain: process.env.COOKIE_DOMAIN || undefined,
    path: "/api/auth/refresh",
  });
}
