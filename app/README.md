# 909 Central Cleanout app

Shared board for helpers clearing the house before closing.

**Production target:** [https://909cleanout.baakkonen.org](https://909cleanout.baakkonen.org) behind Cloudflare Access.

Cursor publish-app is a **temporary private/team preview** only and ships **anonymous demo lots** — not the real household catalog.

## Features

- Browse / filter / search lots
- Claim or assign work
- Log disposition, status, and resolution notes
- Progress toward closing

## Data model

- Day-to-day state: database (`lot_state`, `lot_events`)
- Catalog rows: database (`catalog_items`, `catalog_meta`, `closer_look`)
- Empty DB auto-fills a tiny **demo** catalog (no real address or personal lots)
- Real catalog: keep `inventory.json` at the **repo root** (outside `app/`) and seed with:

```bash
# from repo root, against Postgres
DATABASE_URL=... node scripts/seed-catalog-to-postgres.mjs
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
