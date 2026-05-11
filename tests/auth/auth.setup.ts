import { test as setup } from '@playwright/test';
import fs from 'fs';
import path from 'path';

const SESSION_FILE = path.join('playwright', '.auth', 'session.json');
const SESSION_MAX_AGE_HOURS = 24;
const EMAIL = process.env.LOGIN_EMAIL ?? 'auto_test_user@yopmail.com';
const PASSWORD = process.env.LOGIN_PASSWORD ?? 'Testing12345*';

setup('autenticar y guardar sesion', async ({ page }) => {
  fs.mkdirSync(path.dirname(SESSION_FILE), { recursive: true });

  if (fs.existsSync(SESSION_FILE)) {
    const ageHours = (Date.now() - fs.statSync(SESSION_FILE).mtimeMs) / (1000 * 60 * 60);
    if (ageHours < SESSION_MAX_AGE_HOURS) return;
  }

  await page.goto('/login');
  await page.locator('input[data-qa="login-email"]').fill(EMAIL);
  await page.locator('input[data-qa="login-password"]').fill(PASSWORD);
  await page.locator('button[data-qa="login-button"]').click();
  await page.locator('a[href="/logout"]').waitFor({ timeout: 10000 });

  await page.context().storageState({ path: SESSION_FILE });
});
