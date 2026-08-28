import type { Page } from '@playwright/test';

const VERIFICATION_GATE = 'Please wait while your request is being verified...';
const GATE_APPEAR_TIMEOUT_MS = process.env.CI ? 10_000 : 3_000;
const GATE_DISAPPEAR_TIMEOUT_MS = 30_000;

/**
 * El challenge anti-bot puede pintarse *después* del load.
 * waitFor({ state: 'hidden' }) con 0 matches resuelve al instante
 * (detached === hidden), así que primero hay que esperar a que aparezca.
 * Source: https://playwright.dev/docs/api/class-locator#locator-wait-for
 */
export async function waitForVerificationToFinish(page: Page): Promise<void> {
  const gate = page.getByText(VERIFICATION_GATE);
  const appeared = await gate
    .waitFor({ state: 'visible', timeout: GATE_APPEAR_TIMEOUT_MS })
    .then(() => true)
    .catch(() => false);

  if (!appeared) {
    return;
  }

  await gate.waitFor({ state: 'hidden', timeout: GATE_DISAPPEAR_TIMEOUT_MS });
}

export async function gotoApp(page: Page, path: string): Promise<void> {
  await page.goto(path);
  await waitForVerificationToFinish(page);
}
