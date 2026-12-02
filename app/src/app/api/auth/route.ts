import { NextResponse } from "next/server";
import {
  accessEmail,
  isAuthed,
  sessionCookieName,
  sessionCookieValue,
  usingSampleAccessCode,
  verifyAccessCode,
} from "@/lib/auth";

export async function GET() {
  const email = await accessEmail();
  const ok = await isAuthed();
  return NextResponse.json({
    authenticated: ok,
    sampleAccess: usingSampleAccessCode() && !email,
    mode: email ? "cloudflare-access" : ok ? "code" : "none",
    email,
  });
}

export async function POST(request: Request) {
  // Cloudflare Access already signed the user in — no household code needed.
  if (await accessEmail()) {
    return NextResponse.json({ ok: true, mode: "cloudflare-access" });
  }
  const body = (await request.json().catch(() => ({}))) as { code?: string };
  if (!body.code || !verifyAccessCode(body.code)) {
    return NextResponse.json({ error: "Invalid access code" }, { status: 401 });
  }
  const res = NextResponse.json({ ok: true, mode: "code" });
  res.cookies.set(sessionCookieName(), await sessionCookieValue(), {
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
