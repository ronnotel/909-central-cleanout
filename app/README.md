# 909 Central Cleanout app

Web app for helpers clearing **909 Central Ave, Wilmette** before the **January 4, 2027** closing.

## Features

- Browse / filter / search catalog lots (room, category, section, disposition, assignee)
- Claim or assign a lot (name + optional due note)
- Log disposition, status (`open` / `in progress` / `done`), and a resolution note
- Progress toward closing (counts by disposition and status)
- Photo numbers link out to the [public Google Photos album](https://photos.app.goo.gl/79kGnbZpB2TvTss19)

## Stack

- Next.js (App Router) + Tailwind
- Catalog seed: `data/inventory.json` (copied from repo root `inventory.json`)
- Durable state: Postgres when `DATABASE_URL` is set (Cursor publish-app), otherwise in-memory PGlite locally
- Access gate: household `ACCESS_CODE` (local preview default: `cleanout`)

## Local

```bash
cd app
npm install
env -u DATABASE_URL npm run dev
```

Open http://127.0.0.1:3000 and use access code `cleanout`.

## Publish

Declared in `cursor-app.json` (`database: postgres`). Bind secret `ACCESS_CODE` before publishing for production. Build runs migrations via `npm run build`.
