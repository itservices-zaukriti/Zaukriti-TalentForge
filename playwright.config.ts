import { defineConfig, devices } from '@playwright/test'

const liveURL = process.env.ZAUKRITI_TEST_BASE_URL
const baseURL = liveURL || 'http://127.0.0.1:4173'
const run = liveURL ? new URL(liveURL).hostname.replace(/[^a-z0-9.-]/gi, '-') : 'preview'
const channel = process.env.PLAYWRIGHT_BROWSER_CHANNEL

export default defineConfig({
  testDir: './tests',
  outputDir: `verification/${run}/screenshots`,
  reporter: [
    ['list'],
    ['json', { outputFile: `verification/${run}/results.json` }],
    ['html', { outputFolder: `verification/${run}/report`, open: 'never' }],
  ],
  workers: 2,
  use: { baseURL, trace: 'retain-on-failure', screenshot: 'only-on-failure', ...(channel ? { channel } : {}) },
  projects: [
    { name: 'desktop', use: { ...devices['Desktop Chrome'], viewport: { width: 1440, height: 900 } } },
    { name: 'mobile', use: { ...devices['Pixel 7'], viewport: { width: 400, height: 790 } } },
  ],
  webServer: liveURL ? undefined : {
    command: 'node scripts/serve-export.cjs',
    url: baseURL,
    reuseExistingServer: false,
  },
})
