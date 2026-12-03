/**
 * Seed household catalog into remote D1 via `cf d1 query --batch`.
 * Usage: node scripts/seed-d1-catalog.mjs
 */
import { createHash } from "node:crypto";
import { readFile, writeFile, unlink } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { spawnSync } from "node:child_process";

const here = path.dirname(fileURLToPath(import.meta.url));
const appRoot = path.resolve(here, "..");
const seedPath = path.join(here, "household-catalog.seed.json");
const dbId = "16caabdf-50ec-4b17-b40b-9b83142130e0";
const batchPath = path.join(appRoot, ".tmp-d1-seed-batch.json");

const payload = JSON.parse(await readFile(seedPath, "utf8"));
const inventory = payload.inventory;
if (!inventory?.items?.length) {
  console.error("seed-d1: no items in seed file");
  process.exit(1);
}

const fingerprint =
  payload.fingerprint ||
  createHash("sha256")
    .update(JSON.stringify(inventory))
    .digest("hex")
    .slice(0, 16);

const batch = [];
batch.push({ sql: "DELETE FROM lot_events WHERE item_id LIKE 'DEMO-%'" });
batch.push({ sql: "DELETE FROM lot_state WHERE item_id LIKE 'DEMO-%'" });
batch.push({ sql: "DELETE FROM closer_look" });
batch.push({ sql: "DELETE FROM catalog_items" });
batch.push({
  sql: "DELETE FROM catalog_meta WHERE key IN ('meta_json','album_url','closing_date','seed_fingerprint')",
});

for (const item of inventory.items) {
  batch.push({
    sql: `INSERT INTO catalog_items
      (id, section, name, category, room, description, photos, seed_disposition, notes)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?)`,
    params: [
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
  });
}

const metaPairs = [
  ["meta_json", JSON.stringify(inventory.meta || {})],
  ["album_url", inventory.meta?.album_url || ""],
  ["closing_date", "2027-01-04"],
  ["seed_fingerprint", fingerprint],
];
for (const [key, value] of metaPairs) {
  batch.push({
    sql: `INSERT INTO catalog_meta (key, value) VALUES (?, ?)
          ON CONFLICT(key) DO UPDATE SET value = excluded.value`,
    params: [key, value],
  });
}

for (const row of inventory.needs_closer_look || []) {
  batch.push({
    sql: "INSERT INTO closer_look (topic, detail, photos) VALUES (?, ?, ?)",
    params: [row.topic, row.detail, row.photos || ""],
  });
}

for (const item of inventory.items) {
  const status =
    (item.disposition === "convey" ||
      item.disposition === "keep/conveys") &&
    String(item.section).includes("fixture")
      ? "done"
      : "open";
  batch.push({
    sql: `INSERT INTO lot_state
      (item_id, disposition, status, assignee, due_note, resolution_note, updated_by)
      VALUES (?, ?, ?, '', '', '', 'seed')
      ON CONFLICT(item_id) DO NOTHING`,
    params: [item.id, item.disposition || "TBD", status],
  });
}

// D1 batch API has size limits — chunk into groups of 40.
const chunks = [];
for (let i = 0; i < batch.length; i += 40) {
  chunks.push(batch.slice(i, i + 40));
}

console.log(
  `seed-d1: ${inventory.items.length} items, fingerprint ${fingerprint}, ${chunks.length} batches`,
);

for (let i = 0; i < chunks.length; i++) {
  await writeFile(batchPath, JSON.stringify(chunks[i]));
  const result = spawnSync(
    "npx",
    ["cf", "d1", "query", dbId, "--batch", `@${batchPath}`],
    { cwd: appRoot, encoding: "utf8", shell: true },
  );
  if (result.status !== 0) {
    console.error(result.stdout);
    console.error(result.stderr);
    process.exit(result.status || 1);
  }
  console.log(`seed-d1: batch ${i + 1}/${chunks.length} ok`);
}

try {
  await unlink(batchPath);
} catch {
  /* ignore */
}

console.log(`seed-d1: seeded ${inventory.items.length} items`);
