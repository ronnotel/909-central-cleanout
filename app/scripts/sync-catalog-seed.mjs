import { readFileSync, writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";
import path from "node:path";

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), "../..");
const data = JSON.parse(readFileSync(path.join(root, "inventory.json"), "utf8"));
const out = `import "server-only";\n\nimport type { InventoryFile } from "./types";\n\n/** Server-only catalog seed. Regenerated from repo-root inventory.json via scripts/sync-catalog-seed.mjs */\nconst catalogSeed: InventoryFile = ${JSON.stringify(data, null, 2)};\n\nexport default catalogSeed;\n`;
writeFileSync(path.join(root, "app/src/lib/catalog-seed.ts"), out);
console.log("synced catalog-seed.ts from inventory.json");
