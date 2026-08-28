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
    this.orderSuccessMessage = page.getByRole('heading', { name: 'Order Placed!' });
  }

  async ingresarNombreTarjeta(name: string): Promise<void> {
    await this.nameOnCardInput.fill(name);
  }

  async ingresarNumeroTarjeta(cardNumber: string): Promise<void> {
    await this.cardNumberInput.fill(cardNumber);
  }

  async ingresarCVC(cvc: string): Promise<void> {
    await this.cvcInput.fill(cvc);
  }

  async ingresarMesExpiracion(month: string): Promise<void> {
    await this.expiryMonthInput.fill(month);
  }

  async ingresarAnioExpiracion(year: string): Promise<void> {
    await this.expiryYearInput.fill(year);
  }

  async clickPagarYConfirmar(): Promise<void> {
    await this.payAndConfirmBtn.click();
  }

  async verificarOrdenConfirmada(): Promise<void> {
    await expect(this.orderSuccessMessage).toBeVisible({ timeout: 15000 });
  }
}
