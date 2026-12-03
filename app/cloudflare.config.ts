import { bindings, defineConfig, defineWorker } from "cf/config";

export default defineConfig({
  worker: defineWorker({
    name: "909-central-cleanout",
    entrypoint: "vinext/server/fetch-handler",
    compatibilityDate: "2026-12-02",
    compatibilityFlags: ["nodejs_compat"],
    assets: {
      htmlHandling: "none",
      notFoundHandling: "none",
      runWorkerFirst: ["/*", "!/_next/static/*", "!/*/_next/static/*"],
    },
    env: {
      ASSETS: bindings.assets(),
      DB: bindings.d1({ name: "cleanout-db" }),
      // Cloudflare Access JWT audience for 909cleanout.baakkonen.org
      CF_ACCESS_AUD: bindings.text(
        "6f54ecbf93ee4b24fc3e639c9613753f4ceda274ee07a91e0aaa84012956537b",
      ),
      CF_ACCESS_TEAM_DOMAIN: bindings.text(
        "https://optiongeek.cloudflareaccess.com",
      ),
    },
  }),
});
