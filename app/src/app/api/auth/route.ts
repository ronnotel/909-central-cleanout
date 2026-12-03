import { NextResponse } from "next/server";
import {
  accessCodeConfigured,
  accessViewer,
  cursorViewer,
  isAuthed,
  sessionCookieName,
  sessionCookieValue,
  usingSampleAccessCode,
  verifyAccessCode,
} from "@/lib/auth";
import { rateLimit } from "@/lib/rate-limit";

function clientKey(request: Request): string {
  return (
    request.headers.get("cf-connecting-ip") ||
    request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() ||
    "unknown"
  );
}

export async function GET(request: Request) {
  const viewer = await cursorViewer(request);
  const access = await accessViewer(request);
  const ok = await isAuthed(request);
  const mode = viewer.verified
    ? viewer.mode === "local-sim"
      ? "local-sim"
      : "cursor"
    : access.verified
      ? "access"
      : ok
        ? "code"
        : "none";
  return NextResponse.json({
    authenticated: ok,
    sampleAccess: await usingSampleAccessCode(),
    codeConfigured: await accessCodeConfigured(),
    mode,
    email: viewer.email ?? access.email ?? null,
    name: viewer.name ?? access.name ?? null,
  });
}

export async function POST(request: Request) {
  const viewer = await cursorViewer(request);
  if (viewer.verified) {
    return NextResponse.json({
      ok: true,
      mode: viewer.mode === "local-sim" ? "local-sim" : "cursor",
    });
  }
  const access = await accessViewer(request);
  if (access.verified) {
    return NextResponse.json({ ok: true, mode: "access" });
  }

  const limited = rateLimit(`auth:${clientKey(request)}`, {
    limit: 8,
    windowMs: 60_000,
  });
  if (!limited.ok) {
    return NextResponse.json(
      { error: "Too many attempts. Try again shortly." },
      {
        status: 429,
        headers: { "retry-after": String(limited.retryAfterSec) },
      },
    );
  }

  if (!(await accessCodeConfigured())) {
    return NextResponse.json(
      { error: "Access code is not configured" },
      { status: 503 },
    );
  }
  const body = (await request.json().catch(() => ({}))) as { code?: string };
  if (!body.code || !(await verifyAccessCode(body.code))) {
    return NextResponse.json({ error: "Invalid access code" }, { status: 401 });
  }
  const cookie = await sessionCookieValue();
  if (!cookie) {
    return NextResponse.json(
      { error: "Access code is not configured" },
      { status: 503 },
    );
  }
  const res = NextResponse.json({ ok: true, mode: "code" });
  res.cookies.set(sessionCookieName(), cookie, {
    httpOnly: true,
    sameSite: "lax",
    secure: process.env.NODE_ENV === "production",
    path: "/",
    maxAge: 60 * 60 * 24 * 30,
  });
  return res;
}

export async function DELETE() {
  const res = NextResponse.json({ ok: true });
  res.cookies.set(sessionCookieName(), "", {
    httpOnly: true,
    path: "/",
    maxAge: 0,
  });
  return res;
}
