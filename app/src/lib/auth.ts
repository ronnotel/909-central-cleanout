import { cookies } from "next/headers";
import { getIdentity } from "../../cursor/identity";

const COOKIE = "cleanout_session";

function isWorkersRuntime(): boolean {
  return (
    typeof navigator !== "undefined" &&
    (navigator as { userAgent?: string }).userAgent === "Cloudflare-Workers"
  );
}

function isProductionRuntime(): boolean {
  return (
    process.env.NODE_ENV === "production" ||
    Boolean(process.env.CURSOR_APP_ID?.trim()) ||
    Boolean(process.env.VERCEL) ||
    isWorkersRuntime()
  );
}

/** Household code from env only. Local non-production may use a sample. */
function expectedCode(): string | null {
  const fromEnv = process.env.ACCESS_CODE?.trim();
  if (fromEnv) return fromEnv;
  if (!isProductionRuntime()) return "cleanout";
  return null;
}

function sessionSecret(): string | null {
  const fromEnv = process.env.ACCESS_CODE?.trim();
  if (fromEnv) return fromEnv;
  if (!isProductionRuntime()) return "local-dev-cleanout";
  return null;
}

function toBase64Url(bytes: Uint8Array): string {
  let binary = "";
  for (const b of bytes) binary += String.fromCharCode(b);
  const b64 =
    typeof btoa === "function"
      ? btoa(binary)
      : Buffer.from(bytes).toString("base64");
  return b64.replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/g, "");
}

async function hmacHex(secret: string, value: string): Promise<string> {
  const key = await crypto.subtle.importKey(
    "raw",
    new TextEncoder().encode(secret),
    { name: "HMAC", hash: "SHA-256" },
    false,
    ["sign"],
  );
  const sig = await crypto.subtle.sign(
    "HMAC",
    key,
    new TextEncoder().encode(value),
  );
  return [...new Uint8Array(sig)]
    .map((b) => b.toString(16).padStart(2, "0"))
    .join("");
}

function timingSafeEqualHex(a: string, b: string): boolean {
  if (a.length !== b.length) return false;
  let out = 0;
  for (let i = 0; i < a.length; i += 1) {
    out |= a.charCodeAt(i) ^ b.charCodeAt(i);
  }
  return out === 0;
}

export function verifyAccessCode(code: string): boolean {
  const expected = expectedCode();
  if (!expected) return false;
  if (code.trim().length !== expected.length) return false;
  let out = 0;
  for (let i = 0; i < expected.length; i += 1) {
    out |= code.trim().charCodeAt(i) ^ expected.charCodeAt(i);
  }
  return out === 0;
}

export async function cursorViewer(request: Request): Promise<{
  verified: boolean;
  email?: string;
  name?: string;
  mode?: "cursor" | "local-sim";
}> {
  const identity = await getIdentity(request);
  if (!identity.verified) return { verified: false };
  // Simulated local viewer is never accepted in production / Workers / published apps.
  if (identity.simulated) {
    if (isProductionRuntime()) return { verified: false };
    return {
      verified: true,
      mode: "local-sim",
      email: identity.email || undefined,
      name: identity.name || undefined,
    };
  }
  if (identity.kind === "key") {
    return {
      verified: true,
      mode: "cursor",
      name: identity.name || "service",
    };
  }
  return {
    verified: true,
    mode: "cursor",
    email: identity.email || undefined,
    name: identity.name || undefined,
  };
}

async function hasValidCodeSession(): Promise<boolean> {
  const secret = sessionSecret();
  if (!secret) return false;
  const jar = await cookies();
  const token = jar.get(COOKIE)?.value;
  if (!token) return false;
  const [payload, sig] = token.split(".");
  if (!payload || !sig) return false;
  const expected = await hmacHex(secret, payload);
  return timingSafeEqualHex(sig, expected);
}

/**
 * Auth for data routes:
 * 1) Cryptographically verified Cursor identity (private/team publish)
 * 2) Signed household ACCESS_CODE session cookie
 *
 * Never trust spoofable Cloudflare Access email headers.
 */
export async function isAuthed(request: Request): Promise<boolean> {
  const viewer = await cursorViewer(request);
  if (viewer.verified) return true;
  return hasValidCodeSession();
}

export async function sessionCookieValue(): Promise<string | null> {
  const secret = sessionSecret();
  if (!secret) return null;
  const payload = toBase64Url(new TextEncoder().encode(`ok:${Date.now()}`));
  return `${payload}.${await hmacHex(secret, payload)}`;
}

export function sessionCookieName(): string {
  return COOKIE;
}

/** True only for local sample code — never in published production. */
export function usingSampleAccessCode(): boolean {
  return !process.env.ACCESS_CODE?.trim() && !isProductionRuntime();
}

export function accessCodeConfigured(): boolean {
  return Boolean(expectedCode());
}

export async function currentActor(
  request: Request,
  fallback?: string,
): Promise<string> {
  const viewer = await cursorViewer(request);
  if (viewer.verified) {
    return viewer.name || viewer.email || fallback?.trim() || "helper";
  }
  return fallback?.trim() || "helper";
}
