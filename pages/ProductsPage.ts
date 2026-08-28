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
    this.allProductsTitle = page.getByRole('heading', { name: 'All Products' });
    this.searchInput = page.locator('input#search_product');
    this.searchButton = page.locator('button#submit_search');
    this.searchedProductsTitle = page.getByRole('heading', { name: 'Searched Products' });
    this.productCards = page.locator('.features_items .productinfo');
    this.productContainers = page.locator('.features_items .col-sm-4');
    this.modalContinuarComprando = page.locator('#cartModal button.btn-success');
    this.modalVerCarrito = page.locator('#cartModal a[href="/view_cart"]');
  }

  async verificarPaginaAllProductsVisible(): Promise<void> {
    await expect(this.allProductsTitle).toBeVisible({ timeout: 10000 });
  }

  async ingresarProductoEnBuscador(productName: string): Promise<void> {
    await this.searchInput.fill(productName);
  }

  async clickBotonBuscar(): Promise<void> {
    await this.searchButton.click();
  }

  async verificarSeccionSearchedProductsVisible(): Promise<void> {
    await expect(this.searchedProductsTitle).toBeVisible({ timeout: 10000 });
  }

  async hoverYAgregarAlCarrito(index: number): Promise<void> {
    const producto = this.productContainers.nth(index);
    await producto.hover();
    await producto.locator('.overlay-content .add-to-cart').click();
  }

  async clickContinuarComprando(): Promise<void> {
    await this.modalContinuarComprando.click();
  }

  async clickVerCarrito(): Promise<void> {
    await this.modalVerCarrito.click();
  }

  async verificarProductosEnResultados(): Promise<void> {
    await expect(this.productCards.first()).toBeVisible({ timeout: 10000 });
  }
}
