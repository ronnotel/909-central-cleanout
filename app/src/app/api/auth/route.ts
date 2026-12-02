import { NextResponse } from "next/server";
import {
  isAuthed,
  sessionCookieName,
  sessionCookieValue,
  usingSampleAccessCode,
  verifyAccessCode,
} from "@/lib/auth";

export async function GET() {
  const ok = await isAuthed();
  return NextResponse.json({
    authenticated: ok,
    sampleAccess: usingSampleAccessCode(),
  });
}

export async function POST(request: Request) {
  const body = (await request.json().catch(() => ({}))) as { code?: string };
  if (!body.code || !verifyAccessCode(body.code)) {
    return NextResponse.json({ error: "Invalid access code" }, { status: 401 });
  }
  const res = NextResponse.json({ ok: true });
  res.cookies.set(sessionCookieName(), sessionCookieValue(), {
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
