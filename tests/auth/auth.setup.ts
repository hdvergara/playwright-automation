import { test as setup } from '@playwright/test';
import fs from 'fs';
import path from 'path';
import { LoginPage } from '../../pages/LoginPage';
import { getLoginCredentials } from '../config/env';
import { blockAds } from '../helpers/ads';

const SESSION_FILE = path.join('playwright', '.auth', 'session.json');
const SESSION_MAX_AGE_HOURS = 24;
const { email: EMAIL, password: PASSWORD } = getLoginCredentials();

setup('autenticar y guardar sesion', async ({ page }) => {
  fs.mkdirSync(path.dirname(SESSION_FILE), { recursive: true });

  if (fs.existsSync(SESSION_FILE)) {
    const ageHours = (Date.now() - fs.statSync(SESSION_FILE).mtimeMs) / (1000 * 60 * 60);
    if (ageHours < SESSION_MAX_AGE_HOURS) return;
  }

  const loginPage = new LoginPage(page);
  await blockAds(page);
  await loginPage.navegarALogin();
  await loginPage.ingresarEmail(EMAIL);
  await loginPage.ingresarPassword(PASSWORD);
  await loginPage.clickBotonLogin();
  await loginPage.verificarLoginExitoso();

  await page.context().storageState({ path: SESSION_FILE });
});
