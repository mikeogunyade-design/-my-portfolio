import { defineConfig } from "@playwright/test";
export default defineConfig({
  testDir: "tests/e2e",
  use: {
    channel: "msedge",
    baseURL: "http://127.0.0.1:3000",
    reducedMotion: "reduce",
  },
  workers: 2,
  webServer: {
    command: "npm run start -- --hostname 127.0.0.1",
    url: "http://127.0.0.1:3000",
    reuseExistingServer: true,
    timeout: 120000,
  },
});
