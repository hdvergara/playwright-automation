import { test } from '../fixtures/base';
import { epic, feature, story, severity } from 'allure-js-commons';
import { LoginPage } from '../../pages/LoginPage';
import { getLoginCredentials } from '../config/env';

const { email: VALID_EMAIL, password: VALID_PASSWORD } = getLoginCredentials();

test.describe('Login — Automation Exercise', () => {
  let loginPage: LoginPage;

  test.beforeEach(async ({ page }) => {
    loginPage = new LoginPage(page);
  });

  test('Login exitoso con credenciales válidas', async () => {
    await epic('Autenticación');
    await feature('Login');
    await story('El usuario puede iniciar sesión con credenciales correctas');
    await severity('blocker');

    await loginPage.navegarALogin();
    await loginPage.ingresarEmail(VALID_EMAIL);
    await loginPage.ingresarPassword(VALID_PASSWORD);
    await loginPage.clickBotonLogin();
    await loginPage.verificarLoginExitoso();
  });

  test('Login fallido con credenciales inválidas', async () => {
    await epic('Autenticación');
    await feature('Login');
    await story('El usuario ve un error al ingresar credenciales incorrectas');
    await severity('critical');

    await loginPage.navegarALogin();
    await loginPage.ingresarEmail('usuario_invalido@test.com');
    await loginPage.ingresarPassword('ContraseñaWrong999');
    await loginPage.clickBotonLogin();
    await loginPage.verificarMensajeErrorVisible();
  });

});
