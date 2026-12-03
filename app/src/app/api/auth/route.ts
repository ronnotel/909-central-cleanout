import { NextResponse } from "next/server";
import {
  accessCodeConfigured,
  cursorViewer,
  isAuthed,
  sessionCookieName,
  sessionCookieValue,
  usingSampleAccessCode,
  verifyAccessCode,
} from "@/lib/auth";

export async function GET(request: Request) {
  const viewer = await cursorViewer(request);
  const ok = await isAuthed(request);
  return NextResponse.json({
    authenticated: ok,
    sampleAccess: usingSampleAccessCode(),
    codeConfigured: accessCodeConfigured(),
    mode: viewer.verified
      ? viewer.mode === "local-sim"
        ? "local-sim"
        : "cursor"
      : ok
        ? "code"
        : "none",
    email: viewer.email ?? null,
    name: viewer.name ?? null,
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
  if (!accessCodeConfigured()) {
    return NextResponse.json(
      { error: "Access code is not configured" },
      { status: 503 },
    );
  }
  const body = (await request.json().catch(() => ({}))) as { code?: string };
  if (!body.code || !verifyAccessCode(body.code)) {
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
