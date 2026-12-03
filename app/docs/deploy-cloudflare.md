# Deploy 909 Central Cleanout to Cloudflare

Production hostname: **https://909cleanout.baakkonen.org**  
Auth: **Cloudflare Access (Zero Trust)** — signed-in helpers only, not public anonymous.

## Already prepared in this repo / account

- Worker name: `909-central-cleanout`
- D1 database: `cleanout-db` (`16caabdf-50ec-4b17-b40b-9b83142130e0`) with schema applied
- Zone `baakkonen.org` is active on Cloudflare
- App reads `Cf-Access-Authenticated-User-Email` and skips the household code gate when Access has signed the visitor in

## Deploy the Worker

From `app/`:

```bash
npm install
npm run deploy:vinext
```

Requires Cloudflare auth (`npx cf auth login` or `CLOUDFLARE_API_TOKEN` + `CLOUDFLARE_ACCOUNT_ID=c854bd71397634ea60e1d7d07b45d2a5`).

## DNS (Ron)

In Cloudflare DNS for `baakkonen.org`:

1. Add a **CNAME** (or Workers custom domain):
   - Name: `909cleanout`
   - Target: `909-central-cleanout.<your-subdomain>.workers.dev`  
     (or use **Workers → 909-central-cleanout → Settings → Domains & Routes → Custom Domain** and add `909cleanout.baakkonen.org` — preferred; Cloudflare creates the DNS record)
2. Proxy status: **Proxied** (orange cloud)

## Cloudflare Access (Ron) — required for private access

This agent’s Cloudflare connection cannot create Access apps (missing Zero Trust scopes). In the Zero Trust dashboard:

1. Open **Zero Trust → Access → Applications → Add an application → Self-hosted**
2. Application domain: `909cleanout.baakkonen.org` (and optionally the `*.workers.dev` hostname if you want that gated too)
3. Policy example:
   - Action: **Allow**
   - Include: **Emails** — list helper emails (Ron, Susmitha, family/friends who will help)
   - Or **Emails ending in** `@baakkonen.org` if you use that domain for family
4. Identity providers: enable **One-time PIN** and/or Google if helpers use Gmail
5. Session duration: e.g. 24 hours for convenience during cleanout week

Until Access is attached, the Worker URL must not be treated as production — do not share it broadly.

## Secrets

Do **not** paste secrets in chat.

- Optional fallback for local / non-Access preview: Wrangler/dashboard secret `ACCESS_CODE`  
  (`npx wrangler secret put ACCESS_CODE` or Workers → Settings → Variables)
- Production relies on **Cloudflare Access**, not a shared household code
- D1 needs no connection string; it is bound as `DB`

## Cursor publish-app

Optional temporary preview only. Prefer private/team visibility there. Production remains `909cleanout.baakkonen.org` + Access.

## GCP alternative (only if Workers path is blocked)

1. Deploy the Next app to Cloud Run (or similar) with Identity-Aware Proxy
2. Point Cloudflare DNS CNAME `909cleanout` → the Cloud Run URL, proxied
3. Still put Cloudflare Access in front of the hostname if you want one family login UX

Prefer Workers + Access for this stack.
