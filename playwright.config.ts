import { defineConfig, devices } from '@playwright/test'

const PORT = 3100

export default defineConfig({
  testDir: 'tests/e2e',
  forbidOnly: !!process.env.CI,
  retries: process.env.CI ? 1 : 0,
  reporter: 'list',
  use: { baseURL: `http://localhost:${PORT}` },
  projects: [
    { name: 'chromium', use: { ...devices['Desktop Chrome'] } },
    { name: 'webkit', use: { ...devices['Desktop Safari'] } },
    { name: 'mobile', use: { ...devices['Pixel 7'] } },
  ],
  webServer: {
    command: `npm run build && npm run start -- -p ${PORT}`,
    url: `http://localhost:${PORT}`,
    reuseExistingServer: false,
    // A fake mail transport: tests never send real email. It cannot be switched on in Vercel.
    env: {
      CONTACT_TRANSPORT: 'fake',
      RESEND_API_KEY: 'test-key',
      CONTACT_TO_EMAIL: 'inbox@fixture.test',
      CONTACT_FROM_EMAIL: 'site@fixture.test',
    },
    timeout: 300_000,
  },
})
