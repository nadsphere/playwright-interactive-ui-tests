import { defineConfig } from '@playwright/test';

export default defineConfig({
  testDir: './tests',

  timeout: 600000, // 10 minutes — allows time for slow iframe demos to load

  use: {
    headless: false,
    viewport: { width: 1280, height: 720 },
    actionTimeout: 5000,
    screenshot: 'only-on-failure',
    video: 'retain-on-failure',
    trace: 'on-first-retry'
  },

  reporter: [
    ['html', { open: 'never' }]
  ]
});