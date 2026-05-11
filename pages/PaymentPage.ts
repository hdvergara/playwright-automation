import { Locator, Page, expect } from '@playwright/test';

export class PaymentPage {
  private page: Page;
  private nameOnCardInput: Locator;
  private cardNumberInput: Locator;
  private cvcInput: Locator;
  private expiryMonthInput: Locator;
  private expiryYearInput: Locator;
  private payAndConfirmBtn: Locator;
  private orderSuccessMessage: Locator;

  constructor(page: Page) {
    this.page = page;
    this.nameOnCardInput = page.locator('input[data-qa="name-on-card"]');
    this.cardNumberInput = page.locator('input[data-qa="card-number"]');
    this.cvcInput = page.locator('input[data-qa="cvc"]');
    this.expiryMonthInput = page.locator('input[data-qa="expiry-month"]');
    this.expiryYearInput = page.locator('input[data-qa="expiry-year"]');
    this.payAndConfirmBtn = page.locator('button[data-qa="pay-button"]');
    this.orderSuccessMessage = page.locator('h2.title.text-center');
  }

  /**
   * Ingresa el nombre del titular de la tarjeta.
   *
   * @param name - Nombre a ingresar en el campo.
   * @returns Una Promise que se resuelve cuando el texto ha sido ingresado.
   * @throws Error si el campo no está disponible.
   */
  async ingresarNombreTarjeta(name: string): Promise<void> {
    try {
      await expect(this.nameOnCardInput).toBeVisible({ timeout: 10000 });
      await this.nameOnCardInput.fill(name);
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'error desconocido';
      throw new Error(`Error al ingresar el nombre en la tarjeta: ${errorMessage}`);
    }
  }

  /**
   * Ingresa el número de la tarjeta de crédito.
   *
   * @param cardNumber - Número de tarjeta a ingresar.
   * @returns Una Promise que se resuelve cuando el texto ha sido ingresado.
   * @throws Error si el campo no está disponible.
   */
  async ingresarNumeroTarjeta(cardNumber: string): Promise<void> {
    try {
      await expect(this.cardNumberInput).toBeVisible({ timeout: 10000 });
      await this.cardNumberInput.fill(cardNumber);
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'error desconocido';
      throw new Error(`Error al ingresar el número de tarjeta: ${errorMessage}`);
    }
  }

  /**
   * Ingresa el código CVC de la tarjeta.
   *
   * @param cvc - Código CVC a ingresar.
   * @returns Una Promise que se resuelve cuando el texto ha sido ingresado.
   * @throws Error si el campo no está disponible.
   */
  async ingresarCVC(cvc: string): Promise<void> {
    try {
      await expect(this.cvcInput).toBeVisible({ timeout: 10000 });
      await this.cvcInput.fill(cvc);
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'error desconocido';
      throw new Error(`Error al ingresar el CVC: ${errorMessage}`);
    }
  }

  /**
   * Ingresa el mes de expiración de la tarjeta.
   *
   * @param month - Mes de expiración (ej. "12").
   * @returns Una Promise que se resuelve cuando el texto ha sido ingresado.
   * @throws Error si el campo no está disponible.
   */
  async ingresarMesExpiracion(month: string): Promise<void> {
    try {
      await expect(this.expiryMonthInput).toBeVisible({ timeout: 10000 });
      await this.expiryMonthInput.fill(month);
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'error desconocido';
      throw new Error(`Error al ingresar el mes de expiración: ${errorMessage}`);
    }
  }

  /**
   * Ingresa el año de expiración de la tarjeta.
   *
   * @param year - Año de expiración (ej. "2027").
   * @returns Una Promise que se resuelve cuando el texto ha sido ingresado.
   * @throws Error si el campo no está disponible.
   */
  async ingresarAnioExpiracion(year: string): Promise<void> {
    try {
      await expect(this.expiryYearInput).toBeVisible({ timeout: 10000 });
      await this.expiryYearInput.fill(year);
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'error desconocido';
      throw new Error(`Error al ingresar el año de expiración: ${errorMessage}`);
    }
  }

  /**
   * Hace click en el botón 'Pay and Confirm Order'.
   *
   * @returns Una Promise que se resuelve cuando el pago es procesado.
   * @throws Error si el botón no está disponible.
   */
  async clickPagarYConfirmar(): Promise<void> {
    try {
      await expect(this.payAndConfirmBtn).toBeVisible({ timeout: 10000 });
      await this.payAndConfirmBtn.click();
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'error desconocido';
      throw new Error(`Error al hacer click en Pay and Confirm Order: ${errorMessage}`);
    }
  }

  /**
   * Verifica que el mensaje de orden confirmada es visible.
   *
   * @returns Una Promise que se resuelve a `true` si el mensaje de éxito es visible.
   * @throws Error si el mensaje de confirmación no aparece.
   */
  async verificarOrdenConfirmada(): Promise<boolean> {
    try {
      await expect(this.orderSuccessMessage).toBeVisible({ timeout: 15000 });
      return await this.orderSuccessMessage.isVisible();
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'error desconocido';
      throw new Error(`Error al verificar la confirmación de la orden: ${errorMessage}`);
    }
  }
}
