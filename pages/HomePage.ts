import { Locator, Page, expect } from '@playwright/test';
import { gotoApp, waitForVerificationToFinish } from '../tests/helpers/site';

export class HomePage {
  private page: Page;
  private productsNavLink: Locator;
  private homeCarousel: Locator;

  constructor(page: Page) {
    this.page = page;
    this.productsNavLink = page.locator('ul.nav.navbar-nav a[href="/products"]');
    this.homeCarousel = page.locator('#slider-carousel');
  }

  async navegarAlHome(): Promise<void> {
    await gotoApp(this.page, '/');
    await expect(this.homeCarousel).toBeVisible({ timeout: 15000 });
  }

  async verificarHomePaginaVisible(): Promise<void> {
    await expect(this.homeCarousel).toBeVisible({ timeout: 15000 });
  }

  async clickEnProducts(): Promise<void> {
    await this.productsNavLink.click();
    try {
      await this.page.waitForURL(/\/products/, { timeout: 15_000 });
    } catch {
      await gotoApp(this.page, '/products');
      return;
    }
    await waitForVerificationToFinish(this.page);
  }
}
