import "server-only";

import demoCatalog from "./demo-catalog";
import { sql } from "./db";
import type {
  CatalogItem,
  InventoryFile,
  InventoryMeta,
  LotStateRow,
  LotStatus,
  LotView,
  ProgressStats,
} from "./types";
import { DISPOSITIONS, STATUSES } from "./types";

const FALLBACK_CLOSING = "2027-01-04";
const FALLBACK_ALBUM = "https://photos.app.goo.gl/79kGnbZpB2TvTss19";

let cachedInventory: InventoryFile | null = null;
let seeded = false;

type CatalogRow = {
  id: string;
  section: string;
  name: string;
  category: string;
  room: string;
  description: string;
  photos: string;
  seed_disposition: string;
  notes: string;
};

async function writeInventoryToDb(inventory: InventoryFile): Promise<void> {
  for (const item of inventory.items) {
    await sql(
      `insert into catalog_items
        (id, section, name, category, room, description, photos, seed_disposition, notes)
       values ($1,$2,$3,$4,$5,$6,$7,$8,$9)
       on conflict (id) do update set
         section = excluded.section,
         name = excluded.name,
         category = excluded.category,
         room = excluded.room,
         description = excluded.description,
         photos = excluded.photos,
         seed_disposition = excluded.seed_disposition,
         notes = excluded.notes`,
      [
        item.id,
        item.section,
        item.name,
        item.category,
        item.room,
        item.description,
        item.photos,
        item.disposition || "TBD",
        item.notes,
      ],
    );
  }

  const metaPairs: [string, string][] = [
    ["meta_json", JSON.stringify(inventory.meta)],
    ["album_url", inventory.meta.album_url || FALLBACK_ALBUM],
    ["closing_date", FALLBACK_CLOSING],
  ];
  for (const [key, value] of metaPairs) {
    await sql(
      `insert into catalog_meta (key, value) values ($1, $2)
       on conflict (key) do update set value = excluded.value`,
      [key, value],
    );
  }

  await sql(`delete from closer_look`);
  for (const row of inventory.needs_closer_look ?? []) {
    await sql(
      `insert into closer_look (topic, detail, photos) values ($1, $2, $3)`,
      [row.topic, row.detail, row.photos || ""],
    );
  }
}

async function readInventoryFromDb(): Promise<InventoryFile | null> {
  const items = await sql<CatalogRow>(
    `select id, section, name, category, room, description, photos, seed_disposition, notes
     from catalog_items order by id`,
  );
  if (items.length === 0) return null;

  const metaRows = await sql<{ key: string; value: string }>(
    `select key, value from catalog_meta`,
  );
  const metaMap = Object.fromEntries(metaRows.map((r) => [r.key, r.value]));
  let meta: InventoryMeta;
  try {
    meta = JSON.parse(metaMap.meta_json || "{}") as InventoryMeta;
  } catch {
    meta = demoCatalog.meta;
  }
  if (!meta.album_url) meta.album_url = metaMap.album_url || FALLBACK_ALBUM;

  const closer = await sql<{ topic: string; detail: string; photos: string }>(
    `select topic, detail, photos from closer_look order by id`,
  );

  return {
    meta,
    items: items.map((row) => ({
      id: row.id,
      section: row.section,
      name: row.name,
      category: row.category,
      room: row.room,
      description: row.description,
      photos: row.photos,
      disposition: row.seed_disposition,
      notes: row.notes,
    })),
    needs_closer_look: closer,
  };
}

function hasDurableDatabase(): boolean {
  return Boolean(process.env.DATABASE_URL?.trim());
}

async function ensureCatalog(): Promise<InventoryFile> {
  if (cachedInventory) return cachedInventory;
  let inventory = await readInventoryFromDb();
  if (!inventory) {
    // Demo seed is local/fallback only. Published Postgres is filled at build
    // by scripts/seed-catalog.mjs from household-catalog.seed.json.
    if (!hasDurableDatabase()) {
      await writeInventoryToDb(demoCatalog);
      inventory = demoCatalog;
    } else {
      inventory = {
        ...demoCatalog,
        meta: {
          ...demoCatalog.meta,
          title: "Catalog not seeded",
          property: "Awaiting catalog seed",
          purpose:
            "Database is empty. Re-publish/build so seed-catalog.mjs can load the household catalog, or run the repo-root seed script against DATABASE_URL.",
          photos_in_album: 0,
        },
        items: [],
        needs_closer_look: [],
      };
    }
  }
  cachedInventory = inventory;
  return inventory;
}

export function getAlbumUrl(): string {
  return cachedInventory?.meta.album_url || FALLBACK_ALBUM;
}

export function getClosingDate(): string {
  return FALLBACK_CLOSING;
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

async function ensureLotState(inventory: InventoryFile): Promise<void> {
  if (seeded) return;
  for (const item of inventory.items) {
    const status =
      (item.disposition === "convey" || item.disposition === "keep/conveys") &&
      item.section.includes("fixture")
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
}): Promise<{
  lots: LotView[];
  meta: InventoryFile["meta"];
  rooms: string[];
  categories: string[];
  sections: string[];
  assignees: string[];
}> {
  const inventory = await ensureCatalog();
  await ensureLotState(inventory);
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
  return {
    lots,
    meta: inventory.meta,
    rooms: [...new Set(allMerged.map((l) => l.room))].sort(),
    categories: [...new Set(allMerged.map((l) => l.category))].sort(),
    sections: [...new Set(allMerged.map((l) => l.section))].sort(),
    assignees: [
      ...new Set(allMerged.map((l) => l.assignee).filter(Boolean)),
    ].sort(),
  };
}

export async function getLot(id: string): Promise<LotView | null> {
  const inventory = await ensureCatalog();
  await ensureLotState(inventory);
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
  const updatedAt = new Date().toISOString();

  await sql(
    `insert into lot_state
      (item_id, disposition, status, assignee, due_note, resolution_note, updated_at, updated_by)
     values ($1, $2, $3, $4, $5, $6, $7, $8)
     on conflict (item_id) do update set
       disposition = excluded.disposition,
       status = excluded.status,
       assignee = excluded.assignee,
       due_note = excluded.due_note,
       resolution_note = excluded.resolution_note,
       updated_at = excluded.updated_at,
       updated_by = excluded.updated_by`,
    [
      id,
      disposition,
      status,
      assignee,
      dueNote,
      resolutionNote,
      updatedAt,
      actor,
    ],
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
      `insert into lot_events (item_id, event_type, detail, actor, created_at)
       values ($1, $2, $3, $4, $5)`,
      [id, "update", changes.join("; "), actor, updatedAt],
    );
  }

  return getLot(id);
}

export async function getProgress(): Promise<ProgressStats> {
  const inventory = await ensureCatalog();
  await ensureLotState(inventory);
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

  const closing = new Date(`${FALLBACK_CLOSING}T23:59:59-06:00`);
  const daysRemaining = Math.max(
    0,
    Math.ceil((closing.getTime() - Date.now()) / (1000 * 60 * 60 * 24)),
  );

  return {
    total: lots.length,
    byStatus,
    byDisposition,
    assigned,
    closingDate: FALLBACK_CLOSING,
    daysRemaining,
  };
}

export async function getCloserLook() {
  const inventory = await ensureCatalog();
  return inventory.needs_closer_look ?? [];
}
