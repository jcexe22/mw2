import { defineConfig } from '@playwright/test'

const baseURL = 'http://127.0.0.1:4173'

export default defineConfig({
  testDir: './tests',
  workers: 1,
  retries: 0,
  timeout: process.env.SHIFTLINE_FULL_ROUND === '1' ? 1_800_000 : 600_000,
  expect: { timeout: 30_000 },
  reporter: 'list',
  use: {
    baseURL,
    browserName: 'chromium',
    headless: true,
    viewport: { width: 1280, height: 720 },
    deviceScaleFactor: 1,
    screenshot: 'only-on-failure',
    navigationTimeout: 120_000,
    actionTimeout: 45_000,
    launchOptions: {
      args: [
        '--use-gl=angle', '--use-angle=swiftshader',
        '--enable-unsafe-swiftshader', '--enable-precise-memory-info',
        '--disable-dev-shm-usage',
      ],
    },
  },
  webServer: {
    command: 'npm run preview -- --host 127.0.0.1 --port 4173 --strictPort',
    url: baseURL,
    timeout: 90_000,
    reuseExistingServer: !process.env.CI,
  },
})
