import { cookies, headers } from "next/headers";

const COOKIE = "cleanout_session";

function expectedCode(): string {
  const fromEnv = process.env.ACCESS_CODE?.trim();
  if (fromEnv) return fromEnv;
  // Local / unpublished preview fallback only — set ACCESS_CODE when not using CF Access.
  return "cleanout";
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
  if (code.trim().length !== expected.length) return false;
  let out = 0;
  for (let i = 0; i < expected.length; i += 1) {
    out |= code.trim().charCodeAt(i) ^ expected.charCodeAt(i);
  }
  return out === 0;
}

/** Cloudflare Access injects this after a successful Zero Trust login. */
export async function accessEmail(): Promise<string | null> {
  const h = await headers();
  const email =
    h.get("cf-access-authenticated-user-email") ||
    h.get("Cf-Access-Authenticated-User-Email");
  return email?.trim().toLowerCase() || null;
}

export async function isAuthed(): Promise<boolean> {
  if (await accessEmail()) return true;
  const jar = await cookies();
  const token = jar.get(COOKIE)?.value;
  if (!token) return false;
  const [payload, sig] = token.split(".");
  if (!payload || !sig) return false;
  const secret = process.env.ACCESS_CODE?.trim() || "local-dev-cleanout";
  const expected = await hmacHex(secret, payload);
  return timingSafeEqualHex(sig, expected);
}

export async function sessionCookieValue(): Promise<string> {
  const payload = toBase64Url(
    new TextEncoder().encode(`ok:${Date.now()}`),
  );
  const secret = process.env.ACCESS_CODE?.trim() || "local-dev-cleanout";
  return `${payload}.${await hmacHex(secret, payload)}`;
}

export function sessionCookieName(): string {
  return COOKIE;
}

export function usingSampleAccessCode(): boolean {
  return !process.env.ACCESS_CODE?.trim();
}

export async function currentActor(fallback?: string): Promise<string> {
  const email = await accessEmail();
  if (email) return email;
  return fallback?.trim() || "helper";
}
