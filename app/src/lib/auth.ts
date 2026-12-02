import { cookies } from "next/headers";
import { createHmac, timingSafeEqual } from "node:crypto";

const COOKIE = "cleanout_session";

function expectedCode(): string {
  const fromEnv = process.env.ACCESS_CODE?.trim();
  if (fromEnv) return fromEnv;
  // Local / unpublished preview fallback only — set ACCESS_CODE for production.
  return "cleanout";
}

function sign(value: string): string {
  const secret = process.env.ACCESS_CODE?.trim() || "local-dev-cleanout";
  return createHmac("sha256", secret).update(value).digest("hex");
}

export function verifyAccessCode(code: string): boolean {
  const expected = expectedCode();
  const a = Buffer.from(code.trim());
  const b = Buffer.from(expected);
  if (a.length !== b.length) return false;
  return timingSafeEqual(a, b);
}

export async function isAuthed(): Promise<boolean> {
  const jar = await cookies();
  const token = jar.get(COOKIE)?.value;
  if (!token) return false;
  const [payload, sig] = token.split(".");
  if (!payload || !sig) return false;
  const expected = sign(payload);
  try {
    return timingSafeEqual(Buffer.from(sig), Buffer.from(expected));
  } catch {
    return false;
  }
}

export function sessionCookieValue(): string {
  const payload = Buffer.from(`ok:${Date.now()}`).toString("base64url");
  return `${payload}.${sign(payload)}`;
}

export function sessionCookieName(): string {
  return COOKIE;
}

export function usingSampleAccessCode(): boolean {
  return !process.env.ACCESS_CODE?.trim();
}
