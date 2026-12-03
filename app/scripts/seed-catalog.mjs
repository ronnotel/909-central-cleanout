/**
 * Upsert household catalog into Postgres from household-catalog.seed.json.
 * Runs after migrate during publish/build when DATABASE_URL is set.
 * Skips when fingerprint already matches catalog_meta.seed_fingerprint.
 */
import { createHash } from "node:crypto";
import { readFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import pg from "pg";

const url = process.env.DATABASE_URL?.trim() ?? "";
if (!url) {
  console.log("seed-catalog: no DATABASE_URL — skip");
  process.exit(0);
}

const here = path.dirname(fileURLToPath(import.meta.url));
const seedPath = path.join(here, "household-catalog.seed.json");

let payload;
try {
  payload = JSON.parse(await readFile(seedPath, "utf8"));
} catch (error) {
  console.log(`seed-catalog: no seed file (${seedPath}) — skip`);
  process.exit(0);
}

const inventory = payload.inventory;
if (!inventory?.items?.length) {
  console.error("seed-catalog: seed file has no items");
  process.exit(1);
}

const fingerprint =
  payload.fingerprint ||
  createHash("sha256")
    .update(JSON.stringify(inventory))
    .digest("hex")
    .slice(0, 16);

const client = new pg.Client({
  connectionString: process.env.DATABASE_URL_UNPOOLED?.trim() || url,
});
await client.connect();

try {
  const existing = await client.query(
    `select value from catalog_meta where key = 'seed_fingerprint'`,
  );
  if (existing.rows[0]?.value === fingerprint) {
    console.log(`seed-catalog: already at fingerprint ${fingerprint}`);
    process.exit(0);
  }

  await client.query("begin");

  // Drop demo rows left from an empty-DB preview boot.
  await client.query(`delete from lot_events where item_id like 'DEMO-%'`);
  await client.query(`delete from lot_state where item_id like 'DEMO-%'`);
  await client.query(`delete from closer_look`);
  await client.query(`delete from catalog_items`);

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
        item.photos || "",
        item.disposition || "TBD",
        item.notes || "",
      ],
    );
  }

  const metaPairs = [
    ["meta_json", JSON.stringify(inventory.meta || {})],
    ["album_url", inventory.meta?.album_url || ""],
    ["closing_date", "2027-01-04"],
    ["seed_fingerprint", fingerprint],
  ];
  for (const [key, value] of metaPairs) {
    await client.query(
      `insert into catalog_meta (key, value) values ($1, $2)
       on conflict (key) do update set value = excluded.value`,
      [key, value],
    );
  }

  for (const row of inventory.needs_closer_look || []) {
    await client.query(
      `insert into closer_look (topic, detail, photos) values ($1, $2, $3)`,
      [row.topic, row.detail, row.photos || ""],
    );
  }

  // Ensure assignment rows exist for new catalog ids without wiping helper work.
  for (const item of inventory.items) {
    const status =
      (item.disposition === "convey" ||
        item.disposition === "keep/conveys") &&
      String(item.section).includes("fixture")
        ? "done"
        : "open";
    await client.query(
      `insert into lot_state
        (item_id, disposition, status, assignee, due_note, resolution_note, updated_by)
       values ($1, $2, $3, '', '', '', 'seed')
       on conflict (item_id) do nothing`,
      [item.id, item.disposition || "TBD", status],
    );
  }

  await client.query("commit");
  console.log(
    `seed-catalog: seeded ${inventory.items.length} items (fingerprint ${fingerprint})`,
  );
} catch (error) {
  await client.query("rollback");
  throw error;
} finally {
  await client.end();
}
