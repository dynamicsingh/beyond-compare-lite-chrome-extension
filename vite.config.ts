import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import { crx } from "@crxjs/vite-plugin";
import manifest from "./manifest.json";

// CRXJS builds the MV3 extension from manifest.json. `app.html` is a standalone
// extension page (opened by the service worker via chrome.tabs.create) so it is
// added as an explicit Rollup input. It does NOT need web_accessible_resources —
// the extension can always open its own pages.
export default defineConfig({
  plugins: [react(), crx({ manifest })],
  // ES module workers are required so Monaco's workers can be bundled locally
  // (code-splitting in workers is unsupported with iife/umd output).
  worker: {
    format: "es",
  },
  build: {
    target: "esnext",
    rollupOptions: {
      input: {
        app: "app.html",
      },
    },
  },
});
