import { defineConfig } from "@playwright/test";

const url = "http://127.0.0.1:32123";

export default defineConfig({
  testDir: "./tests",
  use: {
    baseURL: url,
    viewport: { width: 1280, height: 844 },
    reducedMotion: "reduce",
    trace: "retain-on-failure",
  },
  projects: [
    { name: "chromium", use: { browserName: "chromium" } },
    { name: "webkit", use: { browserName: "webkit" } },
  ],
  webServer: {
    command: "next start --hostname 127.0.0.1 --port 32123",
    url,
    reuseExistingServer: false,
  },
});
