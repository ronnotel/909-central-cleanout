#!/usr/bin/env node
/**
 * Refresh static album stills under app/public/photos.
 * Photo NN = album order by capture time (interiors Nov 27, exteriors Dec 2).
 *
 * Usage: node scripts/download-album-photos.mjs
 */
import { mkdir, writeFile, readdir, unlink } from "node:fs/promises";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const ALBUM = "https://photos.app.goo.gl/79kGnbZpB2TvTss19";
const ROOT = join(dirname(fileURLToPath(import.meta.url)), "..");
const OUT = join(ROOT, "app/public/photos");
const EXPECTED = 37;

async function main() {
  const resolve = await fetch(ALBUM, { redirect: "follow" });
  const html = await resolve.text();
  const entries = [];
  const re =
    /"(https:\/\/lh3\.googleusercontent\.com\/pw\/(AP1Gcz[A-Za-z0-9_-]+))",(\d{3,5}),(\d{3,5})/g;
  let m;
  while ((m = re.exec(html))) {
    const tail = html.slice(m.index + m[0].length, m.index + m[0].length + 400);
    const ts = tail.match(/\b(1[79]\d{11})\b/);
    entries.push({ url: m[1], id: m[2], ts: ts ? Number(ts[1]) : 0 });
  }
  const seen = new Set();
  const uniq = [];
  for (const e of entries) {
    if (seen.has(e.id)) continue;
    seen.add(e.id);
    uniq.push(e);
  }
  uniq.sort((a, b) => a.ts - b.ts);
  if (uniq.length !== EXPECTED) {
    throw new Error(`Expected ${EXPECTED} photos, found ${uniq.length}`);
  }

  await mkdir(OUT, { recursive: true });
  for (const name of await readdir(OUT)) {
    if (name.startsWith("photo-") && name.endsWith(".jpg")) {
      await unlink(join(OUT, name));
    }
  }

  for (let i = 0; i < uniq.length; i++) {
    const n = String(i + 1).padStart(2, "0");
    const dest = join(OUT, `photo-${n}.jpg`);
    const res = await fetch(`${uniq[i].url}=w1600-h1600-no`);
    if (!res.ok) throw new Error(`Failed ${n}: ${res.status}`);
    const buf = Buffer.from(await res.arrayBuffer());
    if (buf.length < 10_000) throw new Error(`Too small ${n}: ${buf.length}`);
    await writeFile(dest, buf);
    console.log(`photo-${n}.jpg`, buf.length);
  }
  console.log(`Wrote ${EXPECTED} photos to ${OUT}`);
}

main().catch((err) => {
  console.error(err);
  process.exit(1);
});
