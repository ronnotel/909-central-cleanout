# 909 Central Cleanout app

Shared board for helpers clearing the house before closing.

**Production target:** [https://909cleanout.baakkonen.org](https://909cleanout.baakkonen.org) behind Cloudflare Access.

Cursor publish-app is a **temporary private/team preview**. On publish/build it loads the household catalog into Postgres from `scripts/household-catalog.seed.json` (not from a public static URL). Local runs without `DATABASE_URL` still use a tiny anonymous demo catalog.

## Features

- Browse / filter / search lots
- Claim or assign work
- Log disposition, status, and resolution notes
- Progress toward closing

## Data model

- Day-to-day state: database (`lot_state`, `lot_events`)
- Catalog rows: database (`catalog_items`, `catalog_meta`, `closer_look`)
- Local (no `DATABASE_URL`): empty DB auto-fills a tiny **demo** catalog
- Published Postgres: catalog is seeded at build by `scripts/seed-catalog.mjs`
- Source of truth: repo-root `inventory.json` (outside the public static tree). Sync into the app pack with:

```bash
# from repo root — refreshes app/scripts/household-catalog.seed.json
node scripts/sync-household-catalog-seed.mjs

# optional one-off against any Postgres
cd app && DATABASE_URL=... node ../scripts/seed-catalog-to-postgres.mjs
```

## Auth

- Verified Cursor identity (private/team publish)
- And/or household `ACCESS_CODE` session (rate-limited)

## Local

```bash
cd app
npm install
env -u DATABASE_URL npm run dev
```

## Cloudflare deploy

See [../docs/deploy-cloudflare.md](../docs/deploy-cloudflare.md).
