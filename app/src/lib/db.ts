import type pg from "pg";

type SqlResult<T> = T[];

type D1Like = {
  prepare: (query: string) => {
    bind: (...values: unknown[]) => {
      all: <T>() => Promise<{ results: T[] }>;
      run: () => Promise<unknown>;
    };
  };
};

type MemoryRow = Record<string, unknown>;

const memory = {
  lot_state: new Map<string, MemoryRow>(),
  lot_events: [] as MemoryRow[],
  catalog_items: new Map<string, MemoryRow>(),
  catalog_meta: new Map<string, string>(),
  closer_look: [] as MemoryRow[],
  eventSeq: 1,
  closerSeq: 1,
};

let pgPool: pg.Pool | undefined;
let localMigrated = false;

function toSqlite(text: string): string {
  return text.replace(/\bnow\(\)/gi, "datetime('now')");
}

async function getD1(): Promise<D1Like | null> {
  try {
    const mod = await import("cloudflare:workers");
    const env = (mod as { env?: { DB?: D1Like } }).env;
    return env?.DB ?? null;
  } catch {
    return null;
  }
}

async function getPgPool(): Promise<pg.Pool | null> {
  const databaseUrl = process.env.DATABASE_URL?.trim() ?? "";
  if (!databaseUrl) return null;
  if (!pgPool) {
    const pgMod = await import("pg");
    pgPool = new pgMod.default.Pool({ connectionString: databaseUrl, max: 5 });
  }
  return pgPool;
}

function memorySelect(text: string, params: unknown[]): MemoryRow[] {
  const lower = text.toLowerCase();
  if (lower.includes("from catalog_items")) {
    const rows = [...memory.catalog_items.values()];
    return lower.includes("order by id")
      ? rows.sort((a, b) => String(a.id).localeCompare(String(b.id)))
      : rows;
  }
  if (lower.includes("from catalog_meta")) {
    return [...memory.catalog_meta.entries()].map(([key, value]) => ({
      key,
      value,
    }));
  }
  if (lower.includes("from closer_look")) {
    return [...memory.closer_look];
  }
  if (lower.includes("from lot_state")) {
    const rows = [...memory.lot_state.values()];
    if (/where item_id\s*=\s*\$1/i.test(text)) {
      const row = memory.lot_state.get(String(params[0]));
      return row ? [row] : [];
    }
    if (/limit 1/i.test(text)) return rows.slice(0, 1);
    return rows;
  }
  return [];
}

function memoryExec(text: string, params: unknown[]): void {
  const lower = text.toLowerCase();
  if (lower.includes("delete from closer_look")) {
    memory.closer_look = [];
    return;
  }
  if (lower.includes("delete from catalog_items")) {
    memory.catalog_items.clear();
    return;
  }
  if (lower.includes("insert into catalog_items")) {
    const [
      id,
      section,
      name,
      category,
      room,
      description,
      photos,
      seed_disposition,
      notes,
    ] = params.map(String);
    memory.catalog_items.set(id, {
      id,
      section,
      name,
      category,
      room,
      description,
      photos,
      seed_disposition,
      notes,
    });
    return;
  }
  if (lower.includes("insert into catalog_meta")) {
    memory.catalog_meta.set(String(params[0]), String(params[1]));
    return;
  }
  if (lower.includes("insert into closer_look")) {
    memory.closer_look.push({
      id: memory.closerSeq++,
      topic: String(params[0]),
      detail: String(params[1] ?? ""),
      photos: String(params[2] ?? ""),
    });
    return;
  }
  if (lower.includes("insert into lot_state")) {
    const [
      item_id,
      disposition,
      status,
      assignee,
      due_note,
      resolution_note,
      updated_at_or_by,
      maybe_by,
    ] = params.map(String);
    const hasExplicitUpdatedAt = params.length >= 8;
    const next: MemoryRow = {
      item_id,
      disposition,
      status,
      assignee,
      due_note,
      resolution_note,
      updated_at: hasExplicitUpdatedAt
        ? updated_at_or_by
        : new Date().toISOString(),
      updated_by: hasExplicitUpdatedAt ? maybe_by : updated_at_or_by,
    };
    const existing = memory.lot_state.get(item_id);
    if (lower.includes("on conflict")) {
      if (existing && lower.includes("do nothing")) return;
      memory.lot_state.set(item_id, { ...existing, ...next, item_id });
      return;
    }
    memory.lot_state.set(item_id, next);
    return;
  }
  if (lower.includes("insert into lot_events")) {
    memory.lot_events.push({
      id: memory.eventSeq++,
      item_id: String(params[0]),
      event_type: String(params[1]),
      detail: String(params[2] ?? ""),
      actor: String(params[3] ?? ""),
      created_at: String(params[4] ?? new Date().toISOString()),
    });
  }
}

export async function sql<T = Record<string, unknown>>(
  text: string,
  params: unknown[] = [],
): Promise<SqlResult<T>> {
  const d1 = await getD1();
  if (d1) {
    const stmt = d1.prepare(toSqlite(text)).bind(...params);
    if (/^\s*(select|with)\b/i.test(text)) {
      const result = await stmt.all<T>();
      return result.results ?? [];
    }
    await stmt.run();
    return [] as T[];
  }

  const pool = await getPgPool();
  if (pool) {
    return (await pool.query(text, params)).rows as T[];
  }

  // Local Node preview without DATABASE_URL / D1 — in-memory tables.
  localMigrated = true;
  void localMigrated;
  if (/^\s*(select|with)\b/i.test(text)) {
    return memorySelect(text, params) as T[];
  }
  memoryExec(text, params);
  return [] as T[];
}
