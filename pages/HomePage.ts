import { Locator, Page, expect } from '@playwright/test';

export class HomePage {
  private page: Page;
  private productsNavLink: Locator;
  private homeCarousel: Locator;

  constructor(page: Page) {
    this.page = page;
    this.productsNavLink = page.locator('a[href="/products"]');
    this.homeCarousel = page.locator('#slider-carousel');
  }

  /**
   * Navega a la página de inicio.
   *
   * @returns Una Promise que se resuelve cuando la página carga completamente.
   * @throws Error si la navegación falla.
   */
  async navegarAlHome(): Promise<void> {
    try {
      await this.page.goto('/');
      await expect(this.homeCarousel).toBeVisible({ timeout: 10000 });
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'error desconocido';
      throw new Error(`Error al navegar al home: ${errorMessage}`);
    }
  }

  /**
   * Verifica que la página de inicio está visible correctamente.
   *
   * @returns Una Promise que se resuelve a `true` si el carousel es visible.
   * @throws Error si hay un problema al verificar la visibilidad del home.
   */
  async verificarHomePaginaVisible(): Promise<boolean> {
    try {
      await expect(this.homeCarousel).toBeVisible({ timeout: 10000 });
      return await this.homeCarousel.isVisible();
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'error desconocido';
      throw new Error(`Error al verificar que el home está visible: ${errorMessage}`);
    }
  }

  /**
   * Hace click en el enlace 'Products' del menú de navegación.
   *
   * @returns Una Promise que se resuelve cuando el click ha sido ejecutado.
   * @throws Error si el enlace de Products no está disponible.
   */
  async clickEnProducts(): Promise<void> {
    try {
      await expect(this.productsNavLink).toBeVisible({ timeout: 10000 });
      await this.productsNavLink.click();
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'error desconocido';
      throw new Error(`Error al hacer click en Products: ${errorMessage}`);
    }
  }
}
