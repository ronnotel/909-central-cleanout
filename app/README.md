# 909 Central Cleanout app

Shared board for helpers clearing the house before closing.

**Production target:** [https://909cleanout.baakkonen.org](https://909cleanout.baakkonen.org) behind Cloudflare Access (signed-in only). Cursor publish-app is a temporary private/team preview only.

## Features

- Browse / filter / search catalog lots
- Claim or assign a lot (name + optional due note)
- Log disposition, status (`open` / `in progress` / `done`), and a resolution note
- Progress toward closing
- Photo numbers link out to the shared Google Photos album

## Stack

- Next.js App Router (vinext on Cloudflare Workers for production)
- Catalog seed: server-only module `src/lib/catalog-seed.ts` (not a public static file)
- Durable state: Cloudflare D1 in production; Postgres when `DATABASE_URL` is set; in-memory locally
- Auth: verified Cursor identity (private/team publish) and/or household `ACCESS_CODE` session

## Local

```bash
cd app
npm install
env -u DATABASE_URL npm run dev
```

## Deploy (Cloudflare)

```bash
npm run deploy:vinext
```

Checklist: [../docs/deploy-cloudflare.md](../docs/deploy-cloudflare.md)
