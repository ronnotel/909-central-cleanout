/**
 * One-shot: rewrite keep/conveys → convey on remote D1 (cleanout-db).
 * Safe to re-run. Does not invent keep rows.
 *
 * Usage (from app/):
 *   node scripts/migrate-keep-convey-d1.mjs
 *
 * After this, redeploy if needed and re-seed catalog:
 *   npm run deploy:vinext
 *   node scripts/seed-d1-catalog.mjs
 */
import { readFile, unlink, writeFile } from "node:fs/promises";
import path from "node:path";
import { fileURLToPath } from "node:url";
import { spawnSync } from "node:child_process";

const here = path.dirname(fileURLToPath(import.meta.url));
const appRoot = path.resolve(here, "..");
const dbId = "16caabdf-50ec-4b17-b40b-9b83142130e0";
const sqlPath = path.join(appRoot, "migrations", "003_split_keep_convey.sql");
const batchPath = path.join(appRoot, ".tmp-d1-migrate-keep-convey.json");

const sql = await readFile(sqlPath, "utf8");
const statements = sql
  .split(";")
  .map((s) =>
    s
      .split("\n")
      .filter((line) => !line.trim().startsWith("--"))
      .join("\n")
      .trim(),
  )
  .filter(Boolean);

const batch = statements.map((statement) => ({ sql: statement }));
await writeFile(batchPath, JSON.stringify(batch));

console.log(
  `migrate-keep-convey-d1: applying ${batch.length} statements to ${dbId}`,
);

const result = spawnSync(
  "npx",
  ["cf", "d1", "query", dbId, "--batch", `@${batchPath}`],
  { cwd: appRoot, encoding: "utf8", stdio: "inherit" },
);

try {
  await unlink(batchPath);
} catch {
  /* ignore */
}

if (result.status !== 0) {
  process.exit(result.status ?? 1);
}

console.log(
  "migrate-keep-convey-d1: done. Re-seed catalog next: node scripts/seed-d1-catalog.mjs",
);
