# Deploy 909 Central Cleanout to Cloudflare

Production hostname: **https://909cleanout.baakkonen.org**  
Auth: **Cloudflare Access (Zero Trust)** — signed-in helpers only, not public anonymous.

## Already prepared

- Worker name: `909-central-cleanout`
- D1 database: `cleanout-db` with schema applied
- Zone `baakkonen.org` is active on Cloudflare
- App auth for Cursor publish uses verified Cursor identity and/or `ACCESS_CODE` (does not trust spoofable Access email headers). On Workers, put Cloudflare Access in front of the hostname so only signed-in helpers reach the Worker.

## Deploy the Worker

From `app/`:

```bash
npm install
npm run deploy:vinext
```

Requires Cloudflare auth (`npx cf auth login` or `CLOUDFLARE_API_TOKEN` + account id).

## DNS (Ron)

Prefer **Workers → 909-central-cleanout → Domains → Custom Domain** and add `909cleanout.baakkonen.org` (Cloudflare creates the DNS record). Or CNAME `909cleanout` → the Worker `workers.dev` hostname, **Proxied**.

## Cloudflare Access (Ron)

In Zero Trust → Access → Applications → Self-hosted:

1. Domain: `909cleanout.baakkonen.org` (and the workers.dev hostname if used)
2. Allow policy: helper emails and/or OTP / Google
3. Session duration: e.g. 24 hours during cleanout week

Until Access is attached, do not share the Worker URL broadly.

## Secrets

Do not paste secrets in chat. Optional Worker secret `ACCESS_CODE` for non-Access fallbacks. D1 needs no connection string (`DB` binding).

## Seed the real catalog into D1

The Worker does **not** ship the real `inventory.json`. After the first deploy (or whenever the catalog changes), seed D1 from the repo root using Wrangler or a one-off script against `cleanout-db`. Until then the app shows anonymous demo lots only.

## Cursor publish-app

Temporary private/team preview. Publish build migrates Postgres and runs `seed-catalog.mjs` so the private app shows the real household catalog (from `app/scripts/household-catalog.seed.json`, synced from repo-root `inventory.json`). Production remains the custom domain + Access with a D1 seed of the real inventory.
