/**
 * Seed the real household catalog into Postgres from repo-root inventory.json.
 * Keep this OUTSIDE app/ so Cursor publish-app does not ship the real catalog.
 *
 * Usage (from repo root):
 *   DATABASE_URL=postgres://... node scripts/seed-catalog-to-postgres.mjs
 */
import { readFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import pg from "pg";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const url = process.env.DATABASE_URL?.trim();
if (!url) {
  console.error("DATABASE_URL is required");
  process.exit(1);
}

const inventory = JSON.parse(
  await readFile(path.join(root, "inventory.json"), "utf8"),
);
const client = new pg.Client({ connectionString: url });
await client.connect();
try {
  await client.query("begin");
  await client.query("delete from closer_look");
  await client.query("delete from catalog_items");
  for (const item of inventory.items) {
    await client.query(
      `insert into catalog_items
        (id, section, name, category, room, description, photos, seed_disposition, notes)
       values ($1,$2,$3,$4,$5,$6,$7,$8,$9)`,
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
  await client.query(
    `insert into catalog_meta (key, value) values ($1, $2)
     on conflict (key) do update set value = excluded.value`,
    ["meta_json", JSON.stringify(inventory.meta)],
  );
  await client.query(
    `insert into catalog_meta (key, value) values ($1, $2)
     on conflict (key) do update set value = excluded.value`,
    ["album_url", inventory.meta.album_url || ""],
  );
  for (const row of inventory.needs_closer_look || []) {
    await client.query(
      `insert into closer_look (topic, detail, photos) values ($1,$2,$3)`,
      [row.topic, row.detail, row.photos || ""],
    );
  }
  await client.query("commit");
  console.log(`seeded ${inventory.items.length} catalog items`);
} catch (error) {
  await client.query("rollback");
  throw error;
} finally {
  await client.end();
}
