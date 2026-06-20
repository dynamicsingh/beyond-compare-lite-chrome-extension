import { defineConfig } from "vitest/config";

// Standalone vitest config so the CRXJS plugin is NOT loaded during tests.
// The comparison engine is pure logic and runs in a plain Node environment.
export default defineConfig({
  test: {
    environment: "node",
    include: ["src/**/*.test.ts"],
  },
});
