#!/usr/bin/env node
/**
 * Copy repo-root inventory.json into the app pack as a build-time seed file.
 * The seed is applied into Postgres during `npm run build` (not served as a
 * public static asset). Keep inventory.json at the repo root as the source of truth.
 *
 * Usage (repo root): node scripts/sync-household-catalog-seed.mjs
 */
import { createHash } from "node:crypto";
import { readFile, writeFile, mkdir } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "..");
const src = path.join(root, "inventory.json");
const outDir = path.join(root, "app/scripts");
const out = path.join(outDir, "household-catalog.seed.json");

const raw = await readFile(src, "utf8");
const inventory = JSON.parse(raw);
if (!Array.isArray(inventory.items) || inventory.items.length === 0) {
  throw new Error("inventory.json has no items");
}

const fingerprint = createHash("sha256").update(raw).digest("hex").slice(0, 16);
const payload = {
  fingerprint,
  synced_at: new Date().toISOString(),
  inventory,
};

await mkdir(outDir, { recursive: true });
await writeFile(out, `${JSON.stringify(payload)}\n`, "utf8");
console.log(
  `Wrote ${out} (${inventory.items.length} items, fingerprint ${fingerprint})`,
);
