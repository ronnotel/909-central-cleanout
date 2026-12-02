import { bindings, defineConfig, defineWorker } from "cf/config";

export default defineConfig({
  accountId: "c854bd71397634ea60e1d7d07b45d2a5",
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
    },
  }),
});
