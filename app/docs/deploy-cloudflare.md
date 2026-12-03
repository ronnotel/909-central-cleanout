# Deploy 909 Central Cleanout to Cloudflare

Production hostname: **https://909cleanout.baakkonen.org**  
Auth: **Cloudflare Access (Zero Trust)** — signed-in helpers only, not public anonymous.

## Already prepared

- Worker name: `909-central-cleanout`
- D1 database: `cleanout-db` (`16caabdf-50ec-4b17-b40b-9b83142130e0`) with schema + real catalog seed
- Zone `baakkonen.org` is active on Cloudflare; custom domain attached to the Worker
- App verifies Cloudflare Access JWT (`Cf-Access-Jwt-Assertion`) and Cursor publish identity; optional `ACCESS_CODE` session remains a fallback. Do not trust spoofable Access email headers alone.

## Deploy the Worker

From `app/`:

```bash
npm install
npm run deploy:vinext
```

Requires Cloudflare auth (`npx cf auth login` or `CLOUDFLARE_API_TOKEN` + `CLOUDFLARE_ACCOUNT_ID=c854bd71397634ea60e1d7d07b45d2a5`).

## Seed the real catalog into D1

```bash
cd app
node scripts/seed-d1-catalog.mjs
```

Uses `household-catalog.seed.json` (~119 lots). Re-run after catalog changes.

## Disposition migration (`keep/conveys` → `convey`)

Legacy `keep/conveys` means stays with the house → **`convey`**. **`keep`** is separate (seller moves to storage) and is not invented by the migration.

After merging code that splits these values:

```bash
cd app
# 1) Rewrite existing D1 lot_state / catalog_items rows
node scripts/migrate-keep-convey-d1.mjs
# 2) Redeploy Worker so the UI accepts keep | convey
npm run deploy:vinext
# 3) Refresh catalog seed (meta + seed_disposition)
node scripts/seed-d1-catalog.mjs
```

Cursor publish Postgres: `npm run build` runs `scripts/migrate.mjs`, which applies `migrations/pg/003_split_keep_convey.sql`, then `seed-catalog.mjs`. Or run the same `UPDATE` statements against `DATABASE_URL` once.

## DNS

Prefer **Workers → 909-central-cleanout → Domains → Custom Domain** and add `909cleanout.baakkonen.org` (Cloudflare creates the DNS record). Or CNAME `909cleanout` → the Worker `workers.dev` hostname, **Proxied**.

## Cloudflare Access

Self-hosted app on `909cleanout.baakkonen.org` (team `optiongeek.cloudflareaccess.com`):

1. Zero Trust → Access → Applications → **909 Central Cleanout**
2. Policy **Helpers allow-list**: Include → Emails (Ron + helpers)
3. IdP: One-time PIN (and/or Google)
4. Session duration: 24h during cleanout week

Optional: also gate the `workers.dev` hostname so it is not an ungated preview.

## Secrets

Do not paste secrets in chat. Production prefers Access JWT. Optional Worker secret `ACCESS_CODE` only for non-Access fallbacks. D1 needs no connection string (`DB` binding).

## Cursor publish-app

Temporary private/team preview. Publish build migrates Postgres and runs `seed-catalog.mjs` so the private app shows the real household catalog. Production remains the custom domain + Access + D1 seed.
