import { Locator, Page, expect } from '@playwright/test';
import { gotoApp } from '../tests/helpers/site';

export class LoginPage {
  private page: Page;
  private emailInput: Locator;
  private passwordInput: Locator;
  private loginButton: Locator;
  private errorMessage: Locator;
  private loggedInLabel: Locator;

  constructor(page: Page) {
    this.page = page;
    this.emailInput = page.locator('input[data-qa="login-email"]');
    this.passwordInput = page.locator('input[data-qa="login-password"]');
    this.loginButton = page.locator('button[data-qa="login-button"]');
    this.errorMessage = page.locator('p:has-text("Your email or password is incorrect!")');
    this.loggedInLabel = page.locator('a[href="/logout"]');
  }

  async navegarALogin(): Promise<void> {
    await gotoApp(this.page, '/login');
    await expect(this.emailInput).toBeVisible({ timeout: 15000 });
  }

  async ingresarEmail(email: string): Promise<void> {
    await this.emailInput.fill(email);
  }

  async ingresarPassword(password: string): Promise<void> {
    await this.passwordInput.fill(password);
  }

  async clickBotonLogin(): Promise<void> {
    await this.loginButton.click();
  }

  async verificarMensajeErrorVisible(): Promise<void> {
    await expect(this.errorMessage).toBeVisible({ timeout: 10000 });
  }

  async verificarLoginExitoso(): Promise<void> {
    await expect(this.loggedInLabel).toBeVisible({ timeout: 10000 });
  }
}
