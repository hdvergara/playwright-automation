import { Locator, Page, expect } from '@playwright/test';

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

  /**
   * Navega al carrito y elimina todos los productos existentes.
   * Necesario cuando la sesión persiste entre ejecuciones y el carrito tiene ítems residuales.
   *
   * @returns Una Promise que se resuelve cuando el carrito está vacío.
   * @throws Error si falla la navegación o la eliminación de ítems.
   */
  async limpiarCarrito(): Promise<void> {
    try {
      await this.page.goto('/view_cart');
      let count = await this.deleteItemBtns.count();
      while (count > 0) {
        await this.deleteItemBtns.first().click();
        await this.page.waitForTimeout(500);
        count = await this.deleteItemBtns.count();
      }
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'error desconocido';
      throw new Error(`Error al limpiar el carrito: ${errorMessage}`);
    }
  }

  /**
   * Hace click en el botón 'Proceed To Checkout'.
   *
   * @returns Una Promise que se resuelve cuando navega al checkout.
   * @throws Error si el botón no está disponible.
   */
  async clickProcederAlCheckout(): Promise<void> {
    try {
      await expect(this.procederAlCheckoutBtn).toBeVisible({ timeout: 10000 });
      await this.procederAlCheckoutBtn.click();
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'error desconocido';
      throw new Error(`Error al hacer click en Proceed To Checkout: ${errorMessage}`);
    }
  }

  /**
   * Verifica que la cantidad de productos en el carrito es la esperada.
   *
   * @param expectedCount - Número de productos esperados en el carrito.
   * @returns Una Promise que se resuelve a `true` si el conteo coincide.
   * @throws Error si el número de productos no coincide con el esperado.
   */
  async verificarCantidadDeProductosEnCarrito(expectedCount: number): Promise<boolean> {
    try {
      await expect(this.cartRows.first()).toBeVisible({ timeout: 10000 });
      const count = await this.cartRows.count();
      return count === expectedCount;
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'error desconocido';
      throw new Error(`Error al verificar la cantidad de productos en el carrito: ${errorMessage}`);
    }
  }

  /**
   * Verifica que todos los productos tienen precio visible y no vacío.
   *
   * @returns Una Promise que se resuelve a `true` si todos los precios son visibles.
   * @throws Error si algún precio no está visible.
   */
  async verificarPreciosVisibles(): Promise<boolean> {
    try {
      const count = await this.productPrices.count();
      for (let i = 0; i < count; i++) {
        await expect(this.productPrices.nth(i)).toBeVisible({ timeout: 10000 });
      }
      return true;
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'error desconocido';
      throw new Error(`Error al verificar precios en el carrito: ${errorMessage}`);
    }
  }

  /**
   * Verifica que todos los productos tienen cantidad igual a 1.
   *
   * @returns Una Promise que se resuelve a `true` si todas las cantidades son 1.
   * @throws Error si alguna cantidad no es 1 o no está visible.
   */
  async verificarCantidadesEnUno(): Promise<boolean> {
    try {
      const count = await this.productQuantities.count();
      for (let i = 0; i < count; i++) {
        await expect(this.productQuantities.nth(i)).toHaveText('1', { timeout: 10000 });
      }
      return true;
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'error desconocido';
      throw new Error(`Error al verificar cantidades en el carrito: ${errorMessage}`);
    }
  }

  /**
   * Verifica que todos los productos tienen un total visible y no vacío.
   *
   * @returns Una Promise que se resuelve a `true` si todos los totales son visibles.
   * @throws Error si algún total no está visible.
   */
  async verificarTotalesVisibles(): Promise<boolean> {
    try {
      const count = await this.productTotals.count();
      for (let i = 0; i < count; i++) {
        await expect(this.productTotals.nth(i)).toBeVisible({ timeout: 10000 });
      }
      return true;
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'error desconocido';
      throw new Error(`Error al verificar totales en el carrito: ${errorMessage}`);
    }
  }
}
