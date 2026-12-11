import { defineConfig } from '@playwright/test';

export default defineConfig({
  testDir: './e2e',
  timeout: 30_000,
  use: { baseURL: 'http://127.0.0.1:4432', browserName: 'chromium' },
  webServer: {
    command: 'node e2e/server.mjs',
    url: 'http://127.0.0.1:4432/en/',
    reuseExistingServer: false,
  },
});
