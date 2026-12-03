import { NextResponse } from "next/server";
import { isAuthed } from "@/lib/auth";
import { listLots } from "@/lib/inventory";

export async function GET(request: Request) {
  if (!(await isAuthed(request))) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const { searchParams } = new URL(request.url);
  const data = await listLots({
    q: searchParams.get("q") ?? undefined,
    room: searchParams.get("room") ?? undefined,
    category: searchParams.get("category") ?? undefined,
    section: searchParams.get("section") ?? undefined,
    disposition: searchParams.get("disposition") ?? undefined,
    status: searchParams.get("status") ?? undefined,
    assignee: searchParams.get("assignee") ?? undefined,
  });
  return NextResponse.json(data, {
    headers: { "cache-control": "private, no-store" },
  });
}
