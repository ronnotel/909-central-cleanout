import { cookies } from "next/headers";
import { createRemoteJWKSet, jwtVerify } from "jose";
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

async function workerEnv(): Promise<Record<string, unknown>> {
  try {
    const mod = await import("cloudflare:workers");
    return (mod as { env?: Record<string, unknown> }).env ?? {};
  } catch {
    return {};
  }
}

async function envText(name: string): Promise<string | null> {
  const fromProcess = process.env[name]?.trim();
  if (fromProcess) return fromProcess;
  const env = await workerEnv();
  const value = env[name];
  return typeof value === "string" && value.trim() ? value.trim() : null;
}

/** Household code from env only. Local non-production may use a sample. */
async function expectedCode(): Promise<string | null> {
  const fromEnv = await envText("ACCESS_CODE");
  if (fromEnv) return fromEnv;
  if (!isProductionRuntime()) return "cleanout";
  return null;
}

async function sessionSecret(): Promise<string | null> {
  const fromEnv = await envText("ACCESS_CODE");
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

export async function verifyAccessCode(code: string): Promise<boolean> {
  const expected = await expectedCode();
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

type AccessViewer = {
  verified: boolean;
  email?: string;
  name?: string;
};

let jwks: ReturnType<typeof createRemoteJWKSet> | null = null;
let jwksTeamDomain: string | null = null;

/**
 * Cryptographically verify Cloudflare Access JWT.
 * Do not trust spoofable Cf-Access-Authenticated-User-Email alone.
 */
export async function accessViewer(request: Request): Promise<AccessViewer> {
  const token = request.headers.get("cf-access-jwt-assertion")?.trim();
  if (!token) return { verified: false };

  const teamDomain = (
    (await envText("CF_ACCESS_TEAM_DOMAIN")) ||
    "https://optiongeek.cloudflareaccess.com"
  ).replace(/\/$/, "");
  const audience = await envText("CF_ACCESS_AUD");
  if (!audience) return { verified: false };

  try {
    if (!jwks || jwksTeamDomain !== teamDomain) {
      jwks = createRemoteJWKSet(
        new URL(`${teamDomain}/cdn-cgi/access/certs`),
      );
      jwksTeamDomain = teamDomain;
    }
    const { payload } = await jwtVerify(token, jwks, {
      issuer: teamDomain,
      audience,
    });
    const email =
      typeof payload.email === "string" ? payload.email : undefined;
    const name =
      typeof payload.name === "string"
        ? payload.name
        : email?.split("@")[0] || undefined;
    return { verified: true, email, name };
  } catch {
    return { verified: false };
  }
}

async function hasValidCodeSession(): Promise<boolean> {
  const secret = await sessionSecret();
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
 * 2) Verified Cloudflare Access JWT (production edge gate)
 * 3) Signed household ACCESS_CODE session cookie (optional fallback)
 */
export async function isAuthed(request: Request): Promise<boolean> {
  const viewer = await cursorViewer(request);
  if (viewer.verified) return true;
  const access = await accessViewer(request);
  if (access.verified) return true;
  return hasValidCodeSession();
}

export async function sessionCookieValue(): Promise<string | null> {
  const secret = await sessionSecret();
  if (!secret) return null;
  const payload = toBase64Url(new TextEncoder().encode(`ok:${Date.now()}`));
  return `${payload}.${await hmacHex(secret, payload)}`;
}

export function sessionCookieName(): string {
  return COOKIE;
}

/** True only for local sample code — never in published production. */
export async function usingSampleAccessCode(): Promise<boolean> {
  return !(await envText("ACCESS_CODE")) && !isProductionRuntime();
}

export async function accessCodeConfigured(): Promise<boolean> {
  return Boolean(await expectedCode());
}

export async function currentActor(
  request: Request,
  fallback?: string,
): Promise<string> {
  const viewer = await cursorViewer(request);
  if (viewer.verified) {
    return viewer.name || viewer.email || fallback?.trim() || "helper";
  }
  const access = await accessViewer(request);
  if (access.verified) {
    return access.name || access.email || fallback?.trim() || "helper";
  }
  return fallback?.trim() || "helper";
}
