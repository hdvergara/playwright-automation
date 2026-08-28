import type { Page } from '@playwright/test';

const VERIFICATION_GATE = 'Please wait while your request is being verified...';

/** automationexercise.com muestra un challenge anti-bot en CI; hay que esperar a que desaparezca. */
export async function waitForVerificationToFinish(page: Page): Promise<void> {
  await page.getByText(VERIFICATION_GATE).waitFor({ state: 'hidden', timeout: 30_000 });
}

export async function gotoApp(page: Page, path: string): Promise<void> {
  await page.goto(path);
  await waitForVerificationToFinish(page);
}
