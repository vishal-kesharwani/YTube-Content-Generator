import { Request, Response } from "express";
import bcrypt from "bcryptjs";
import crypto from "crypto";
import prisma from "../prisma/client";
import {
  signAccessToken,
  signRefreshToken,
  verifyRefreshToken,
} from "../utils/jwt";
import {
  setRefreshTokenCookie,
  clearRefreshTokenCookie,
} from "../utils/cookie";

const REFRESH_EXPIRES_MS = (() => {
  const v = process.env.REFRESH_TOKEN_EXPIRES_IN || "7d";
  // basic conversion for cookie maxAge (days/hours/minutes)
  if (v.endsWith("d")) return parseInt(v) * 24 * 60 * 60 * 1000;
  if (v.endsWith("h")) return parseInt(v) * 60 * 60 * 1000;
  if (v.endsWith("m")) return parseInt(v) * 60 * 1000;
  return 7 * 24 * 60 * 60 * 1000; // default 7 days
})();

function hashToken(token: string) {
  return crypto.createHash("sha256").update(token).digest("hex");
}

export const register = async (req: Request, res: Response) => {
  try {
    const { email, password } = req.body;
    if (!email || !password)
      return res.status(400).json({ message: "Email and password required" });

    const existing = await prisma.user.findUnique({ where: { email } });
    if (existing)
      return res.status(400).json({ message: "User already exists" });

    const hashedPassword = await bcrypt.hash(password, 12);

    const user = await prisma.user.create({
      data: { email, password: hashedPassword },
      select: { id: true, email: true },
    });

    // optionally auto-login: create tokens
    const accessToken = signAccessToken({ userId: user.id });
    const refreshToken = signRefreshToken({ userId: user.id });

    // store hashed refresh token in DB
    await prisma.user.update({
      where: { id: user.id },
      data: {
        hashedRefreshToken: hashToken(refreshToken),
        refreshTokenExpiry: new Date(Date.now() + REFRESH_EXPIRES_MS),
      },
    });

    setRefreshTokenCookie(res, refreshToken, REFRESH_EXPIRES_MS);

    return res.status(201).json({ message: "User created", user, accessToken });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: "Server error" });
  }
};

export const login = async (req: Request, res: Response) => {
  try {
    const { email, password } = req.body;
    if (!email || !password)
      return res.status(400).json({ message: "Email and password required" });

    const user = await prisma.user.findUnique({ where: { email } });
    if (!user) return res.status(401).json({ message: "Invalid credentials" });

    const valid = await bcrypt.compare(password, user.password);
    if (!valid) return res.status(401).json({ message: "Invalid credentials" });

    const accessToken = signAccessToken({ userId: user.id });
    const refreshToken = signRefreshToken({ userId: user.id });

    await prisma.user.update({
      where: { id: user.id },
      data: {
        hashedRefreshToken: hashToken(refreshToken),
        refreshTokenExpiry: new Date(Date.now() + REFRESH_EXPIRES_MS),
      },
    });

    setRefreshTokenCookie(res, refreshToken, REFRESH_EXPIRES_MS);

    return res.status(200).json({
      message: "Login successful",
      user: { id: user.id, email: user.email },
      accessToken,
    });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: "Server error" });
  }
};

/**
 * Refresh endpoint — reads refreshToken cookie, verifies, rotates tokens.
 * Path: POST /api/auth/refresh
 */
export const refreshToken = async (req: Request, res: Response) => {
  console.log("Cookies received:", req.cookies);
  try {
    const token = req.cookies?.refreshToken;
    if (!token) return res.status(401).json({ message: "No refresh token" });

    let payload: any;
    try {
      payload = verifyRefreshToken(token) as {
        userId: number;
        iat?: number;
        exp?: number;
      };
    } catch (err) {
      // invalid/expired token
      clearRefreshTokenCookie(res);
      return res.status(401).json({ message: "Invalid refresh token" });
    }

    const user = await prisma.user.findUnique({
      where: { id: payload.userId },
    });
    if (!user || !user.hashedRefreshToken) {
      clearRefreshTokenCookie(res);
      return res.status(401).json({ message: "Invalid refresh token" });
    }

    const tokenHash = hashToken(token);
    if (tokenHash !== user.hashedRefreshToken) {
      // token mismatch — possible reuse / compromise
      // revoke stored token
      await prisma.user.update({
        where: { id: user.id },
        data: { hashedRefreshToken: null, refreshTokenExpiry: null },
      });
      clearRefreshTokenCookie(res);
      return res.status(401).json({ message: "Refresh token invalidated" });
    }

    // rotate: issue new refresh + access tokens
    const newAccess = signAccessToken({ userId: user.id });
    const newRefresh = signRefreshToken({ userId: user.id });

    await prisma.user.update({
      where: { id: user.id },
      data: {
        hashedRefreshToken: hashToken(newRefresh),
        refreshTokenExpiry: new Date(Date.now() + REFRESH_EXPIRES_MS),
      },
    });

    setRefreshTokenCookie(res, newRefresh, REFRESH_EXPIRES_MS);

    return res.status(200).json({ accessToken: newAccess });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: "Server error" });
  }
};

export const logout = async (req: Request, res: Response) => {
  try {
    // logout should clear cookie and remove hashed token from DB if user is known
    const token = req.cookies?.refreshToken;
    if (token) {
      try {
        const payload = verifyRefreshToken(token) as { userId: number };
        await prisma.user.update({
          where: { id: payload.userId },
          data: { hashedRefreshToken: null, refreshTokenExpiry: null },
        });
      } catch (err) {
        // ignore verification errors — still clear cookie
      }
    }

    clearRefreshTokenCookie(res);
    return res.status(200).json({ message: "Logged out" });
  } catch (err) {
    console.error(err);
    return res.status(500).json({ message: "Server error" });
  }
};
