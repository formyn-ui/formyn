import { defineConfig, devices } from "@playwright/test"

// Visual snapshots of every registry demo, in light and dark mode.
// Baselines are committed from CI (Linux). Locally, Playwright uses the installed Edge.
export default defineConfig({
  testDir: "tests",
  fullyParallel: true,
  reporter: process.env.CI ? "github" : "list",
  snapshotPathTemplate: "tests/__snapshots__/{platform}/{arg}{ext}",
  expect: { toHaveScreenshot: { maxDiffPixelRatio: 0.01, animations: "disabled" } },
  use: {
    baseURL: "http://localhost:4500",
    ...devices["Desktop Chrome"],
    ...(process.env.CI ? {} : { channel: "msedge" }),
  },
  webServer: {
    command: "pnpm build && pnpm preview",
    url: "http://localhost:4500",
    reuseExistingServer: !process.env.CI,
    timeout: 120_000,
  },
})
