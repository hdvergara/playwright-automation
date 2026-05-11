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

  /**
   * Verifica que la dirección de entrega es visible en el checkout.
   *
   * @returns Una Promise que se resuelve a `true` si la dirección de entrega es visible.
   * @throws Error si la sección de dirección no está disponible.
   */
  async verificarDireccionEntregaVisible(): Promise<boolean> {
    try {
      await expect(this.deliveryAddress).toBeVisible({ timeout: 10000 });
      return await this.deliveryAddress.isVisible();
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'error desconocido';
      throw new Error(`Error al verificar la dirección de entrega: ${errorMessage}`);
    }
  }

  /**
   * Verifica que la dirección de facturación es visible en el checkout.
   *
   * @returns Una Promise que se resuelve a `true` si la dirección de facturación es visible.
   * @throws Error si la sección de dirección no está disponible.
   */
  async verificarDireccionFacturacionVisible(): Promise<boolean> {
    try {
      await expect(this.billingAddress).toBeVisible({ timeout: 10000 });
      return await this.billingAddress.isVisible();
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'error desconocido';
      throw new Error(`Error al verificar la dirección de facturación: ${errorMessage}`);
    }
  }

  /**
   * Ingresa un comentario en el campo de observaciones del pedido.
   *
   * @param comment - Texto del comentario a ingresar.
   * @returns Una Promise que se resuelve cuando el texto ha sido ingresado.
   * @throws Error si el campo de comentario no está disponible.
   */
  async ingresarComentarioPedido(comment: string): Promise<void> {
    try {
      await expect(this.commentTextarea).toBeVisible({ timeout: 10000 });
      await this.commentTextarea.fill(comment);
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'error desconocido';
      throw new Error(`Error al ingresar el comentario del pedido: ${errorMessage}`);
    }
  }

  /**
   * Hace click en el botón 'Place Order' para ir a la página de pago.
   *
   * @returns Una Promise que se resuelve cuando navega a la página de pago.
   * @throws Error si el botón no está disponible.
   */
  async clickRealizarPedido(): Promise<void> {
    try {
      await expect(this.placeOrderBtn).toBeVisible({ timeout: 10000 });
      await this.placeOrderBtn.click();
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'error desconocido';
      throw new Error(`Error al hacer click en Place Order: ${errorMessage}`);
    }
  }
}
