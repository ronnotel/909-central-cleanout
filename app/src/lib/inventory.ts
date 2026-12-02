import { readFile } from "node:fs/promises";
import path from "node:path";
import { sql } from "./db";
import type {
  CatalogItem,
  InventoryFile,
  LotStateRow,
  LotStatus,
  LotView,
  ProgressStats,
} from "./types";
import { DISPOSITIONS, STATUSES } from "./types";

const CLOSING_DATE = "2027-01-04";
const ALBUM_URL = "https://photos.app.goo.gl/79kGnbZpB2TvTss19";

let cachedInventory: InventoryFile | null = null;
let seeded = false;

export function getAlbumUrl(): string {
  return ALBUM_URL;
}

export function getClosingDate(): string {
  return CLOSING_DATE;
}

async function loadInventory(): Promise<InventoryFile> {
  if (cachedInventory) return cachedInventory;
  const filePath = path.join(process.cwd(), "data", "inventory.json");
  const raw = await readFile(filePath, "utf8");
  cachedInventory = JSON.parse(raw) as InventoryFile;
  return cachedInventory;
}

function parsePhotos(photos: string): string[] {
  return photos
    .split(",")
    .map((p) => p.trim())
    .filter(Boolean);
}

function normalizeStatus(value: string): LotStatus {
  const v = value.toLowerCase().trim();
  if (v === "in progress" || v === "in_progress") return "in progress";
  if (v === "done") return "done";
  return "open";
}

async function ensureSeeded(): Promise<void> {
  if (seeded) return;
  const inventory = await loadInventory();
  const existing = await sql<{ item_id: string }>(
    "select item_id from lot_state limit 1",
  );
  if (existing.length === 0) {
    for (const item of inventory.items) {
      const status =
        item.disposition === "keep/conveys" && item.section.includes("fixture")
          ? "done"
          : "open";
      await sql(
        `insert into lot_state
          (item_id, disposition, status, assignee, due_note, resolution_note, updated_by)
         values ($1, $2, $3, '', '', '', 'seed')
         on conflict (item_id) do nothing`,
        [item.id, item.disposition || "TBD", status],
      );
    }
  } else {
    for (const item of inventory.items) {
      await sql(
        `insert into lot_state
          (item_id, disposition, status, assignee, due_note, resolution_note, updated_by)
         values ($1, $2, 'open', '', '', '', 'seed')
         on conflict (item_id) do nothing`,
        [item.id, item.disposition || "TBD"],
      );
    }
  }
  seeded = true;
}

function mergeLot(item: CatalogItem, state: LotStateRow | undefined): LotView {
  return {
    ...item,
    seedDisposition: item.disposition,
    disposition: state?.disposition ?? item.disposition,
    status: normalizeStatus(state?.status ?? "open"),
    assignee: state?.assignee ?? "",
    dueNote: state?.due_note ?? "",
    resolutionNote: state?.resolution_note ?? "",
    updatedAt: state?.updated_at ?? null,
    updatedBy: state?.updated_by ?? "",
    photoList: parsePhotos(item.photos),
  };
}

export async function listLots(filters: {
  q?: string;
  room?: string;
  category?: string;
  section?: string;
  disposition?: string;
  status?: string;
  assignee?: string;
}): Promise<{ lots: LotView[]; meta: InventoryFile["meta"]; rooms: string[]; categories: string[]; sections: string[]; assignees: string[] }> {
  await ensureSeeded();
  const inventory = await loadInventory();
  const states = await sql<LotStateRow>("select * from lot_state");
  const byId = new Map(states.map((s) => [s.item_id, s]));
  let lots = inventory.items.map((item) => mergeLot(item, byId.get(item.id)));

  const q = filters.q?.trim().toLowerCase();
  if (q) {
    lots = lots.filter((lot) => {
      const hay = [
        lot.id,
        lot.name,
        lot.description,
        lot.notes,
        lot.room,
        lot.category,
        lot.assignee,
        lot.resolutionNote,
      ]
        .join(" ")
        .toLowerCase();
      return hay.includes(q);
    });
  }
  if (filters.room) {
    lots = lots.filter((lot) =>
      lot.room.toLowerCase().includes(filters.room!.toLowerCase()),
    );
  }
  if (filters.category) {
    lots = lots.filter((lot) => lot.category === filters.category);
  }
  if (filters.section) {
    lots = lots.filter((lot) => lot.section === filters.section);
  }
  if (filters.disposition) {
    lots = lots.filter((lot) => lot.disposition === filters.disposition);
  }
  if (filters.status) {
    lots = lots.filter(
      (lot) => lot.status === normalizeStatus(filters.status!),
    );
  }
  if (filters.assignee) {
    const a = filters.assignee.toLowerCase();
    lots = lots.filter((lot) => lot.assignee.toLowerCase().includes(a));
  }

  const allMerged = inventory.items.map((item) =>
    mergeLot(item, byId.get(item.id)),
  );
  const rooms = [...new Set(allMerged.map((l) => l.room))].sort();
  const categories = [...new Set(allMerged.map((l) => l.category))].sort();
  const sections = [...new Set(allMerged.map((l) => l.section))].sort();
  const assignees = [
    ...new Set(allMerged.map((l) => l.assignee).filter(Boolean)),
  ].sort();

  return { lots, meta: inventory.meta, rooms, categories, sections, assignees };
}

export async function getLot(id: string): Promise<LotView | null> {
  await ensureSeeded();
  const inventory = await loadInventory();
  const item = inventory.items.find((i) => i.id === id);
  if (!item) return null;
  const rows = await sql<LotStateRow>(
    "select * from lot_state where item_id = $1",
    [id],
  );
  return mergeLot(item, rows[0]);
}

export async function updateLot(
  id: string,
  patch: {
    disposition?: string;
    status?: string;
    assignee?: string;
    dueNote?: string;
    resolutionNote?: string;
    actor: string;
  },
): Promise<LotView | null> {
  await ensureSeeded();
  const current = await getLot(id);
  if (!current) return null;

  const disposition =
    patch.disposition !== undefined
      ? DISPOSITIONS.includes(patch.disposition as (typeof DISPOSITIONS)[number])
        ? patch.disposition
        : current.disposition
      : current.disposition;
  const status =
    patch.status !== undefined
      ? normalizeStatus(patch.status)
      : current.status;
  if (!STATUSES.includes(status)) {
    throw new Error("Invalid status");
  }
  const assignee =
    patch.assignee !== undefined ? patch.assignee.trim() : current.assignee;
  const dueNote =
    patch.dueNote !== undefined ? patch.dueNote.trim() : current.dueNote;
  const resolutionNote =
    patch.resolutionNote !== undefined
      ? patch.resolutionNote.trim()
      : current.resolutionNote;
  const actor = patch.actor.trim() || "helper";

  await sql(
    `insert into lot_state
      (item_id, disposition, status, assignee, due_note, resolution_note, updated_at, updated_by)
     values ($1, $2, $3, $4, $5, $6, now(), $7)
     on conflict (item_id) do update set
       disposition = excluded.disposition,
       status = excluded.status,
       assignee = excluded.assignee,
       due_note = excluded.due_note,
       resolution_note = excluded.resolution_note,
       updated_at = now(),
       updated_by = excluded.updated_by`,
    [id, disposition, status, assignee, dueNote, resolutionNote, actor],
  );

  const changes: string[] = [];
  if (disposition !== current.disposition)
    changes.push(`disposition → ${disposition}`);
  if (status !== current.status) changes.push(`status → ${status}`);
  if (assignee !== current.assignee)
    changes.push(assignee ? `assigned to ${assignee}` : "unassigned");
  if (dueNote !== current.dueNote) changes.push("due note updated");
  if (resolutionNote !== current.resolutionNote)
    changes.push("resolution note updated");

  if (changes.length > 0) {
    await sql(
      `insert into lot_events (item_id, event_type, detail, actor)
       values ($1, $2, $3, $4)`,
      [id, "update", changes.join("; "), actor],
    );
  }

  return getLot(id);
}

export async function getProgress(): Promise<ProgressStats> {
  await ensureSeeded();
  const inventory = await loadInventory();
  const states = await sql<LotStateRow>("select * from lot_state");
  const byId = new Map(states.map((s) => [s.item_id, s]));
  const lots = inventory.items.map((item) => mergeLot(item, byId.get(item.id)));

  const byStatus: Record<string, number> = {
    open: 0,
    "in progress": 0,
    done: 0,
  };
  const byDisposition: Record<string, number> = Object.fromEntries(
    DISPOSITIONS.map((d) => [d, 0]),
  );
  let assigned = 0;
  for (const lot of lots) {
    byStatus[lot.status] = (byStatus[lot.status] ?? 0) + 1;
    byDisposition[lot.disposition] = (byDisposition[lot.disposition] ?? 0) + 1;
    if (lot.assignee) assigned += 1;
  }

  const closing = new Date(`${CLOSING_DATE}T23:59:59-06:00`);
  const now = new Date();
  const daysRemaining = Math.max(
    0,
    Math.ceil((closing.getTime() - now.getTime()) / (1000 * 60 * 60 * 24)),
  );

  return {
    total: lots.length,
    byStatus,
    byDisposition,
    assigned,
    closingDate: CLOSING_DATE,
    daysRemaining,
  };
}

export async function getCloserLook() {
  const inventory = await loadInventory();
  return inventory.needs_closer_look ?? [];
}
