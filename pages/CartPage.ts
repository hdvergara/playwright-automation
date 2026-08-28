import { Locator, Page, expect } from '@playwright/test';
import { gotoApp } from '../tests/helpers/site';

export class CartPage {
  private page: Page;
  private cartRows: Locator;
  private productNames: Locator;
  private productPrices: Locator;
  private productQuantities: Locator;
  private productTotals: Locator;
  private procederAlCheckoutBtn: Locator;
  private deleteItemBtns: Locator;

  constructor(page: Page) {
    this.page = page;
    this.cartRows = page.locator('#cart_info_table tbody tr');
    this.productNames = page.locator('#cart_info_table .cart_description h4 a');
    this.productPrices = page.locator('#cart_info_table .cart_price p');
    this.productQuantities = page.locator('#cart_info_table .cart_quantity button');
    this.productTotals = page.locator('#cart_info_table .cart_total_price');
    this.procederAlCheckoutBtn = page.locator('a.btn.btn-default.check_out');
    this.deleteItemBtns = page.locator('a.cart_quantity_delete');
  }

  /** Vacía el carrito persistido en la sesión para que TC12 parta de cero. */
  async limpiarCarrito(): Promise<void> {
    await gotoApp(this.page, '/view_cart');
    let count = await this.deleteItemBtns.count();
    while (count > 0) {
      await this.deleteItemBtns.first().click();
      await this.page.waitForTimeout(500);
      count = await this.deleteItemBtns.count();
    }
  }

  async clickProcederAlCheckout(): Promise<void> {
    await this.procederAlCheckoutBtn.click();
  }

  async verificarCantidadDeProductosEnCarrito(expectedCount: number): Promise<void> {
    await expect(this.cartRows).toHaveCount(expectedCount, { timeout: 10000 });
  }

  async verificarPreciosVisibles(): Promise<void> {
    await expect(this.productPrices.first()).toBeVisible({ timeout: 10000 });
    for (const price of await this.productPrices.all()) {
      await expect(price).toHaveText(/Rs\./);
    }
  }

  async verificarCantidadesEnUno(): Promise<void> {
    await expect(this.productQuantities.first()).toBeVisible({ timeout: 10000 });
    const count = await this.productQuantities.count();
    await expect(this.productQuantities).toHaveText(Array(count).fill('1'));
  }

  async verificarTotalesVisibles(): Promise<void> {
    await expect(this.productTotals.first()).toBeVisible({ timeout: 10000 });
    for (const total of await this.productTotals.all()) {
      await expect(total).toHaveText(/Rs\./);
    }
  }
}
