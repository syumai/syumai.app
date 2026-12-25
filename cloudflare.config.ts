import { defineConfig } from "cf/config";

export default defineConfig({
  worker: {
    name: "syumai-apps",
    compatibilityDate: "2026-05-15",
    workersDev: false,
    domains: ["syumai.app"],
  },
});
