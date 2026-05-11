import { test, expect } from '../fixtures/base';
import { epic, feature, story, severity } from 'allure-js-commons';
import { HomePage } from '../../pages/HomePage';
import { ProductsPage } from '../../pages/ProductsPage';

test.describe('TC9 — Search Product', () => {
  let homePage: HomePage;
  let productsPage: ProductsPage;

  test.beforeEach(async ({ page }) => {
    homePage = new HomePage(page);
    productsPage = new ProductsPage(page);
  });

  test('Buscar un producto por nombre y verificar los resultados', async ({ page }) => {
    await epic('Productos');
    await feature('Búsqueda de Productos');
    await story('El usuario puede buscar un producto y ver los resultados relacionados');
    await severity('normal');

    await homePage.navegarAlHome();
    expect(await homePage.verificarHomePaginaVisible()).toBeTruthy();

    await homePage.clickEnProducts();
    expect(await productsPage.verificarPaginaAllProductsVisible()).toBeTruthy();

    await productsPage.ingresarProductoEnBuscador('top');
    await productsPage.clickBotonBuscar();

    expect(await productsPage.verificarSeccionSearchedProductsVisible()).toBeTruthy();
    expect(await productsPage.verificarProductosEnResultados()).toBeTruthy();
  });

});
