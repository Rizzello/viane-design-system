import { defineConfig } from '@playwright/test';
const base = process.env.VIANE_BASE || '/';
const port = process.env.PORT || '4173';
export default defineConfig({
  testDir: './tests',
  testMatch: '**/*.spec.mjs',
  workers: 2,
  timeout: 40000,
  use: {
    baseURL: `http://127.0.0.1:${port}${base}`,
    headless: true,
    launchOptions: process.env.CHROMIUM_PATH
      ? { executablePath: process.env.CHROMIUM_PATH, args: ['--no-sandbox'] }
      : {},
  },
  webServer: {
    command: 'node scripts/serve.mjs',
    url: `http://127.0.0.1:${port}${base}`,
    reuseExistingServer: !process.env.CI,
    timeout: 10000,
  },
});
