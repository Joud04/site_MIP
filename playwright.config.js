import { defineConfig, devices } from '@playwright/test'

// E2E for the showcase site. Two servers are started automatically:
//   - the public API (server/) on :8787
//   - a Vite dev server on :5199 with VITE_API_URL pointing at the API
// so the forms post for real and the specs can assert on the API responses.
//
// locale/timezone are pinned to France so region detection is deterministic
// (France → French UI + TTC prices).
export default defineConfig({
  testDir: './e2e',
  timeout: 30_000,
  expect: { timeout: 7_000 },
  fullyParallel: true,
  retries: 0,
  reporter: [['list']],
  use: {
    baseURL: 'http://localhost:5199',
    locale: 'fr-FR',
    timezoneId: 'Europe/Paris',
    trace: 'off',
  },
  projects: [{ name: 'chromium', use: { ...devices['Desktop Chrome'] } }],
  webServer: [
    {
      command: 'node server/index.js',
      port: 8787,
      env: { PORT: '8787' },
      reuseExistingServer: true,
      timeout: 30_000,
    },
    {
      command: 'npm run dev -- --port 5199 --strictPort',
      port: 5199,
      env: { VITE_API_URL: 'http://localhost:8787' },
      reuseExistingServer: true,
      timeout: 60_000,
    },
  ],
})
