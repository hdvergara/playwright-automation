import { Locator, Page, expect } from '@playwright/test';

export class ProductsPage {
  private page: Page;
  private allProductsTitle: Locator;
  private searchInput: Locator;
  private searchButton: Locator;
  private searchedProductsTitle: Locator;
  private productCards: Locator;
  private productContainers: Locator;
  private modalContinuarComprando: Locator;
  private modalVerCarrito: Locator;

  constructor(page: Page) {
    this.page = page;
    this.allProductsTitle = page.locator('h2.title.text-center');
    this.searchInput = page.locator('input#search_product');
    this.searchButton = page.locator('button#submit_search');
    this.searchedProductsTitle = page.locator('h2.title.text-center');
    this.productCards = page.locator('.features_items .productinfo');
    this.productContainers = page.locator('.features_items .col-sm-4');
    this.modalContinuarComprando = page.locator('#cartModal button.btn-success');
    this.modalVerCarrito = page.locator('#cartModal a[href="/view_cart"]');
  }

  /**
   * Verifica que el usuario fue redirigido a la página ALL PRODUCTS.
   *
   * @returns Una Promise que se resuelve a `true` si el título 'All Products' es visible.
   * @throws Error si el título no está visible en el tiempo esperado.
   */
  async verificarPaginaAllProductsVisible(): Promise<boolean> {
    try {
      await expect(this.allProductsTitle).toBeVisible({ timeout: 10000 });
      return await this.allProductsTitle.isVisible();
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'error desconocido';
      throw new Error(`Error al verificar la página All Products: ${errorMessage}`);
    }
  }

  /**
   * Ingresa el nombre del producto en el campo de búsqueda.
   *
   * @param productName - Nombre del producto a buscar.
   * @returns Una Promise que se resuelve cuando el texto ha sido ingresado.
   * @throws Error si el campo de búsqueda no está disponible.
   */
  async ingresarProductoEnBuscador(productName: string): Promise<void> {
    try {
      await expect(this.searchInput).toBeVisible({ timeout: 10000 });
      await this.searchInput.fill(productName);
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'error desconocido';
      throw new Error(`Error al ingresar el producto en el buscador: ${errorMessage}`);
    }
  }

  /**
   * Hace click en el botón de búsqueda.
   *
   * @returns Una Promise que se resuelve cuando el click ha sido ejecutado.
   * @throws Error si el botón de búsqueda no está disponible.
   */
  async clickBotonBuscar(): Promise<void> {
    try {
      await expect(this.searchButton).toBeVisible({ timeout: 10000 });
      await this.searchButton.click();
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'error desconocido';
      throw new Error(`Error al hacer click en el botón de búsqueda: ${errorMessage}`);
    }
  }

  /**
   * Verifica que la sección 'SEARCHED PRODUCTS' es visible tras la búsqueda.
   *
   * @returns Una Promise que se resuelve a `true` si el título de resultados es visible.
   * @throws Error si la sección no aparece en el tiempo esperado.
   */
  async verificarSeccionSearchedProductsVisible(): Promise<boolean> {
    try {
      await expect(this.searchedProductsTitle).toBeVisible({ timeout: 10000 });
      return await this.searchedProductsTitle.isVisible();
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'error desconocido';
      throw new Error(`Error al verificar la sección Searched Products: ${errorMessage}`);
    }
  }

  /**
   * Hace hover sobre un producto y hace click en su botón 'Add to cart'.
   *
   * @param index - Índice base 0 del producto en la grilla.
   * @returns Una Promise que se resuelve cuando el producto fue agregado al carrito.
   * @throws Error si el producto no está disponible o la acción falla.
   */
  async hoverYAgregarAlCarrito(index: number): Promise<void> {
    try {
      const producto = this.productContainers.nth(index);
      await expect(producto).toBeVisible({ timeout: 10000 });
      await producto.hover();
      await producto.locator('.overlay-content .add-to-cart').click();
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'error desconocido';
      throw new Error(`Error al agregar el producto ${index + 1} al carrito: ${errorMessage}`);
    }
  }

  /**
   * Hace click en el botón 'Continue Shopping' del modal de confirmación.
   *
   * @returns Una Promise que se resuelve cuando el modal se cierra.
   * @throws Error si el botón no está disponible.
   */
  async clickContinuarComprando(): Promise<void> {
    try {
      await expect(this.modalContinuarComprando).toBeVisible({ timeout: 10000 });
      await this.modalContinuarComprando.click();
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'error desconocido';
      throw new Error(`Error al hacer click en Continue Shopping: ${errorMessage}`);
    }
  }

  /**
   * Hace click en el enlace 'View Cart' del modal de confirmación.
   *
   * @returns Una Promise que se resuelve cuando navega al carrito.
   * @throws Error si el enlace no está disponible.
   */
  async clickVerCarrito(): Promise<void> {
    try {
      await expect(this.modalVerCarrito).toBeVisible({ timeout: 10000 });
      await this.modalVerCarrito.click();
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'error desconocido';
      throw new Error(`Error al hacer click en View Cart: ${errorMessage}`);
    }
  }

  /**
   * Verifica que al menos un producto relacionado a la búsqueda es visible.
   *
   * @returns Una Promise que se resuelve a `true` si hay productos visibles en los resultados.
   * @throws Error si no se encuentran productos en los resultados.
   */
  async verificarProductosEnResultados(): Promise<boolean> {
    try {
      await expect(this.productCards.first()).toBeVisible({ timeout: 10000 });
      const count = await this.productCards.count();
      return count > 0;
    } catch (error) {
      const errorMessage = error instanceof Error ? error.message : 'error desconocido';
      throw new Error(`Error al verificar los productos en resultados: ${errorMessage}`);
    }
  }
}
