# 909 Central Cleanout app

Web app for helpers clearing **909 Central Ave, Wilmette** before the **January 4, 2027** closing.

**Production target:** [https://909cleanout.baakkonen.org](https://909cleanout.baakkonen.org) behind **Cloudflare Access** (signed-in only).

## Features

- Browse / filter / search catalog lots (room, category, section, disposition, assignee)
- Claim or assign a lot (name + optional due note)
- Log disposition, status (`open` / `in progress` / `done`), and a resolution note
- Progress toward closing (counts by disposition and status)
- Photo numbers link out to the [public Google Photos album](https://photos.app.goo.gl/79kGnbZpB2TvTss19)

## Stack

- Next.js App Router (vinext on Cloudflare Workers for production)
- Catalog seed: `data/inventory.json`
- Durable state: **Cloudflare D1** (`DB` binding) in production; local PGlite / optional Postgres for Node preview
- Auth: **Cloudflare Access** in production (`Cf-Access-Authenticated-User-Email`); local household code fallback (`ACCESS_CODE`, preview default `cleanout`)

## Local (Node / Cursor preview)

```bash
cd app
npm install
env -u DATABASE_URL npm run dev
```

Open http://127.0.0.1:3000 — access code `cleanout`.

## Local (Workers / vinext)

```bash
npm run dev:vinext
```

## Deploy

```bash
npm run deploy:vinext
```

Then attach custom domain + Cloudflare Access. Full checklist: [docs/deploy-cloudflare.md](docs/deploy-cloudflare.md).
