import { test, expect } from '../fixtures/base';
import { epic, feature, story, severity } from 'allure-js-commons';
import { LoginPage } from '../../pages/LoginPage';

const VALID_EMAIL = process.env.LOGIN_EMAIL ?? 'auto_test_user@yopmail.com';
const VALID_PASSWORD = process.env.LOGIN_PASSWORD ?? 'Testing12345*';

test.describe('Login — Automation Exercise', () => {
  let loginPage: LoginPage;

  test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page);
  });

  test('Login exitoso con credenciales válidas', async ({ page }) => {
    await epic('Autenticación');
    await feature('Login');
    await story('El usuario puede iniciar sesión con credenciales correctas');
    await severity('blocker');

    await loginPage.navegarALogin();
    await loginPage.ingresarEmail(VALID_EMAIL);
    await loginPage.ingresarPassword(VALID_PASSWORD);
    await loginPage.clickBotonLogin();
    expect(await loginPage.verificarLoginExitoso()).toBeTruthy();
  });

  test('Login fallido con credenciales inválidas', async ({ page }) => {
    await epic('Autenticación');
    await feature('Login');
    await story('El usuario ve un error al ingresar credenciales incorrectas');
    await severity('critical');

    await loginPage.navegarALogin();
    await loginPage.ingresarEmail('usuario_invalido@test.com');
    await loginPage.ingresarPassword('ContraseñaWrong999');
    await loginPage.clickBotonLogin();
    expect(await loginPage.verificarMensajeErrorVisible()).toBeTruthy();
  });

});
