import { Locator, Page, expect } from '@playwright/test';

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

  /**
   * Navega a la página de login.
   *
   * @returns Una Promise que se resuelve cuando la página carga completamente.
   * @throws Error si la navegación falla.
   */
  async navegarALogin(): Promise<void> {
    try {
      await this.page.goto('/login');
      await expect(this.emailInput).toBeVisible({ timeout: 10000 });
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'error desconocido';
      throw new Error(`Error al navegar a la página de login: ${errorMessage}`);
    }
  }

  /**
   * Ingresa el correo electrónico en el campo de email.
   *
   * @param email - Dirección de correo a ingresar.
   * @returns Una Promise que se resuelve cuando el texto ha sido ingresado.
   * @throws Error si el campo de email no está disponible.
   */
  async ingresarEmail(email: string): Promise<void> {
    try {
      await expect(this.emailInput).toBeVisible({ timeout: 10000 });
      await this.emailInput.fill(email);
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'error desconocido';
      throw new Error(`Error al ingresar el email: ${errorMessage}`);
    }
  }

  /**
   * Ingresa la contraseña en el campo de password.
   *
   * @param password - Contraseña a ingresar.
   * @returns Una Promise que se resuelve cuando el texto ha sido ingresado.
   * @throws Error si el campo de contraseña no está disponible.
   */
  async ingresarPassword(password: string): Promise<void> {
    try {
      await expect(this.passwordInput).toBeVisible({ timeout: 10000 });
      await this.passwordInput.fill(password);
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'error desconocido';
      throw new Error(`Error al ingresar la contraseña: ${errorMessage}`);
    }
  }

  /**
   * Hace click en el botón de Login.
   *
   * @returns Una Promise que se resuelve cuando el click ha sido ejecutado.
   * @throws Error si el botón de login no está disponible.
   */
  async clickBotonLogin(): Promise<void> {
    try {
      await expect(this.loginButton).toBeVisible({ timeout: 10000 });
      await this.loginButton.click();
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'error desconocido';
      throw new Error(`Error al hacer click en el botón de login: ${errorMessage}`);
    }
  }

  /**
   * Verifica si el mensaje de error de credenciales inválidas es visible.
   *
   * @returns Una Promise que se resuelve a `true` si el mensaje es visible.
   * @throws Error si hay un problema al verificar la visibilidad del mensaje.
   */
  async verificarMensajeErrorVisible(): Promise<boolean> {
    try {
      await expect(this.errorMessage).toBeVisible({ timeout: 10000 });
      return await this.errorMessage.isVisible();
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'error desconocido';
      throw new Error(`Error al verificar mensaje de credenciales inválidas: ${errorMessage}`);
    }
  }

  /**
   * Verifica si el usuario fue redirigido al home tras un login exitoso.
   *
   * @returns Una Promise que se resuelve a `true` si el enlace de Logout es visible.
   * @throws Error si hay un problema al verificar el estado de sesión.
   */
  async verificarLoginExitoso(): Promise<boolean> {
    try {
      await expect(this.loggedInLabel).toBeVisible({ timeout: 10000 });
      return await this.loggedInLabel.isVisible();
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'error desconocido';
      throw new Error(`Error al verificar el login exitoso: ${errorMessage}`);
    }
  }
}
