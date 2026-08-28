import type { Page } from '@playwright/test';

/** Ads on automationexercise.com overlay the UI and swallow clicks in CI (Linux headless). */
const AD_RESOURCE_PATTERN =
  /doubleclick\.net|googlesyndication\.com|googleadservices\.com|adservice\.google|pagead2\.googlesyndication|adsystem\.com/;

export async function blockAds(page: Page): Promise<void> {
  await page.context().route(AD_RESOURCE_PATTERN, (route) => route.abort());
}
