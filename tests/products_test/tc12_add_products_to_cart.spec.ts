import { test } from '../fixtures/base';
import { epic, feature, story, severity } from 'allure-js-commons';
import { HomePage } from '../../pages/HomePage';
import { ProductsPage } from '../../pages/ProductsPage';
import { CartPage } from '../../pages/CartPage';
import { CheckoutPage } from '../../pages/CheckoutPage';
import { PaymentPage } from '../../pages/PaymentPage';

test.describe('TC12 — Add Products in Cart and Purchase', () => {
  let homePage: HomePage;
  let productsPage: ProductsPage;
  let cartPage: CartPage;
  let checkoutPage: CheckoutPage;
  let paymentPage: PaymentPage;

  test.beforeEach(async ({ page }) => {
    homePage = new HomePage(page);
    productsPage = new ProductsPage(page);
    cartPage = new CartPage(page);
    checkoutPage = new CheckoutPage(page);
    paymentPage = new PaymentPage(page);
    await cartPage.limpiarCarrito();
  });

  test('Agregar dos productos al carrito, proceder al checkout y confirmar la compra', async () => {
    await epic('Productos');
    await feature('Carrito de Compras');
    await story('El usuario puede agregar productos al carrito, verificarlos y completar la compra');
    await severity('critical');

    await homePage.navegarAlHome();
    await homePage.verificarHomePaginaVisible();

    await homePage.clickEnProducts();
    await productsPage.verificarPaginaAllProductsVisible();

    await productsPage.hoverYAgregarAlCarrito(0);
    await productsPage.clickContinuarComprando();

    await productsPage.hoverYAgregarAlCarrito(1);
    await productsPage.clickVerCarrito();

    await cartPage.verificarCantidadDeProductosEnCarrito(2);
    await cartPage.verificarPreciosVisibles();
    await cartPage.verificarCantidadesEnUno();
    await cartPage.verificarTotalesVisibles();

    await cartPage.clickProcederAlCheckout();
    await checkoutPage.verificarDireccionEntregaVisible();
    await checkoutPage.verificarDireccionFacturacionVisible();

    await checkoutPage.ingresarComentarioPedido('Pedido de prueba automatizado');
    await checkoutPage.clickRealizarPedido();

    await paymentPage.ingresarNombreTarjeta('Test Automation');
    await paymentPage.ingresarNumeroTarjeta('4111111111111111');
    await paymentPage.ingresarCVC('123');
    await paymentPage.ingresarMesExpiracion('12');
    await paymentPage.ingresarAnioExpiracion('2027');
    await paymentPage.clickPagarYConfirmar();

    await paymentPage.verificarOrdenConfirmada();
  });

});
