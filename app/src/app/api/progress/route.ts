import { NextResponse } from "next/server";
import { isAuthed } from "@/lib/auth";
import { getCloserLook, getProgress, getAlbumUrl } from "@/lib/inventory";

export async function GET(request: Request) {
  if (!(await isAuthed(request))) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const [progress, closerLook] = await Promise.all([
    getProgress(),
    getCloserLook(),
  ]);
  return NextResponse.json(
    {
      progress,
      closerLook,
      albumUrl: getAlbumUrl(),
    },
    { headers: { "cache-control": "private, no-store" } },
  );
}
