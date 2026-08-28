import { defineConfig, devices } from '@playwright/test';
import dotenv from 'dotenv';

dotenv.config();

export default defineConfig({
  testDir: './tests',
  fullyParallel: true,
  forbidOnly: !!process.env.CI,
  timeout: 90_000,
  retries: process.env.CI ? 2 : 0,
  workers: process.env.CI ? 1 : undefined,
  reporter: [
    ['line'],
    ['allure-playwright', { outputFolder: 'allure-results' }],
  ],
  use: {
    baseURL: process.env.BASE_URL,
    trace: 'on-first-retry',
  },

  projects: [
    // — Proyecto de autenticación: corre primero y genera session.json —
    {
      name: 'setup',
      testMatch: /auth\.setup\.ts/,
      use: { ...devices['Desktop Chrome'] },
    },

    // — Tests que NO requieren autenticación —
    {
      name: 'chromium',
      testMatch: ['**/login_test/**/*.spec.ts', '**/tc9_*.spec.ts'],
      use: {
        ...devices['Desktop Chrome'],
        video: 'retain-on-failure',
      },
    },

    // — Tests que SÍ requieren autenticación —
    {
      name: 'chromium-auth',
      testMatch: ['**/tc12_*.spec.ts'],
      dependencies: ['setup'],
      use: {
        ...devices['Desktop Chrome'],
        storageState: 'playwright/.auth/session.json',
        video: 'retain-on-failure',
      },
    },
  ],
});
