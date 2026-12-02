import { NextResponse } from "next/server";
import { isAuthed } from "@/lib/auth";
import { getCloserLook, getProgress, getAlbumUrl } from "@/lib/inventory";

export async function GET() {
  if (!(await isAuthed())) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const [progress, closerLook] = await Promise.all([
    getProgress(),
    getCloserLook(),
  ]);
  return NextResponse.json({
    progress,
    closerLook,
    albumUrl: getAlbumUrl(),
  });
}
