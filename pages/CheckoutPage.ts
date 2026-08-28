import { Locator, Page, expect } from '@playwright/test';

export class CheckoutPage {
  private page: Page;
  private deliveryAddress: Locator;
  private billingAddress: Locator;
  private commentTextarea: Locator;
  private placeOrderBtn: Locator;

  constructor(page: Page) {
    this.page = page;
    this.deliveryAddress = page.locator('#address_delivery');
    this.billingAddress = page.locator('#address_invoice');
    this.commentTextarea = page.locator('textarea.form-control');
    this.placeOrderBtn = page.locator('a.btn.btn-default:has-text("Place Order")');
  }

  async verificarDireccionEntregaVisible(): Promise<void> {
    await expect(this.deliveryAddress).toBeVisible({ timeout: 10000 });
  }

  async verificarDireccionFacturacionVisible(): Promise<void> {
    await expect(this.billingAddress).toBeVisible({ timeout: 10000 });
  }

  async ingresarComentarioPedido(comment: string): Promise<void> {
    await this.commentTextarea.fill(comment);
  }

  async clickRealizarPedido(): Promise<void> {
    await this.placeOrderBtn.click();
  }
}
