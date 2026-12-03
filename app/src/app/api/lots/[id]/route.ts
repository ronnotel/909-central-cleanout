import { NextResponse } from "next/server";
import { currentActor, isAuthed } from "@/lib/auth";
import { getLot, updateLot } from "@/lib/inventory";

type Ctx = { params: Promise<{ id: string }> };

export async function GET(request: Request, ctx: Ctx) {
  if (!(await isAuthed(request))) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const { id } = await ctx.params;
  const lot = await getLot(id);
  if (!lot) return NextResponse.json({ error: "Not found" }, { status: 404 });
  return NextResponse.json(lot, {
    headers: { "cache-control": "private, no-store" },
  });
}

export async function PATCH(request: Request, ctx: Ctx) {
  if (!(await isAuthed(request))) {
    return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
  }
  const { id } = await ctx.params;
  const body = (await request.json().catch(() => ({}))) as {
    disposition?: string;
    status?: string;
    assignee?: string;
    dueNote?: string;
    resolutionNote?: string;
    actor?: string;
  };
  const actor = await currentActor(request, body.actor);
  if (!body.actor?.trim() && actor === "helper") {
    return NextResponse.json(
      { error: "Your name is required to save changes" },
      { status: 400 },
    );
  }
  try {
    const lot = await updateLot(id, {
      disposition: body.disposition,
      status: body.status,
      assignee: body.assignee,
      dueNote: body.dueNote,
      resolutionNote: body.resolutionNote,
      actor: body.actor?.trim() || actor,
    });
    if (!lot) return NextResponse.json({ error: "Not found" }, { status: 404 });
    return NextResponse.json(lot, {
      headers: { "cache-control": "private, no-store" },
    });
  } catch (error) {
    const message = error instanceof Error ? error.message : "Update failed";
    return NextResponse.json({ error: message }, { status: 400 });
  }
}
