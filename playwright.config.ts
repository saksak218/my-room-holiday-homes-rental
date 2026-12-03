import { defineConfig } from "@playwright/test";
import { config } from "dotenv";

config({ path: process.env.TEST_ENV_FILE ?? ".env.local", quiet: true });

export default defineConfig({
  testDir: "./tests",
  workers: 1,
  timeout: 55_000,
  use: {
    baseURL: process.env.TEST_BASE_URL ?? "http://localhost:4309",
    launchOptions: process.env.CHROMIUM_PATH ? { executablePath: process.env.CHROMIUM_PATH } : {},
    trace: "retain-on-failure",
  },
});
