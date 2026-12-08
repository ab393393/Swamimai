import { defineConfig } from '@playwright/test';
const baseURL = 'http://127.0.0.1:8791';
const engine = process.env.WEB_ENGINE || 'chromium';
export default defineConfig({
  testDir: './tests',
  testMatch: '*.spec.ts',
  fullyParallel: false,
  workers: 1,
  timeout: 90000,
  reporter: 'list',
  use: {
    baseURL,
    browserName: engine as 'chromium' | 'firefox' | 'webkit',
    launchOptions:
      engine === 'chromium'
        ? {
            executablePath: process.env.CHROME_PATH || undefined,
            args: ['--no-sandbox', '--disable-dev-shm-usage'],
          }
        : {},
  },
  webServer: {
    command:
      'npm start -- --ip 127.0.0.1 --inspector-port 9321 --persist-to .artifacts/e2e-' +
      engine +
      '-' +
      Date.now(),
    url: baseURL,
    reuseExistingServer: false,
    timeout: 120000,
    env: { WRANGLER_SEND_METRICS: 'false' },
  },
});
