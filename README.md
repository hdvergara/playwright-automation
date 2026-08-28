# Playwright Automation — Automation Exercise

![Playwright](https://img.shields.io/badge/Playwright-1.59.1-45ba4b?style=for-the-badge&logo=playwright&logoColor=white)
![TypeScript](https://img.shields.io/badge/TypeScript-5.x-3178c6?style=for-the-badge&logo=typescript&logoColor=white)
![Node.js](https://img.shields.io/badge/Node.js-18+-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)
![Allure](https://img.shields.io/badge/Allure-3.x-orange?style=for-the-badge&logo=data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHZpZXdCb3g9IjAgMCAyNCAyNCI+PHBhdGggZmlsbD0id2hpdGUiIGQ9Ik0xMiAyTDIgN2wxMCA1IDEwLTV6TTIgMTdsMTAgNSAxMC01TTIgMTJsMTAgNSAxMC01Ii8+PC9zdmc+)
![Pattern](https://img.shields.io/badge/Pattern-Page%20Object%20Model-blueviolet?style=for-the-badge)
![License](https://img.shields.io/badge/License-ISC-yellow?style=for-the-badge)

> Framework de automatización E2E para [Automation Exercise](https://automationexercise.com), construido con Playwright + TypeScript siguiendo el patrón **Page Object Model (POM)** con reportes **Allure**.

---

## Tabla de Contenidos

- [Características](#características)
- [Estructura del Proyecto](#estructura-del-proyecto)
- [Requisitos Previos](#requisitos-previos)
- [Instalación](#instalación)
- [Configuración](#configuración)
- [Ejecutar Tests](#ejecutar-tests)
- [Reportes Allure](#reportes-allure)
- [CI — GitHub Actions](#ci--github-actions)
- [Arquitectura](#arquitectura)
- [Test Cases](#test-cases)
- [Autenticación y Sesión](#autenticación-y-sesión)

---

## Características

- **Page Object Model** — Separación clara entre lógica de UI y lógica de tests
- **Autenticación con sesión persistente** — Login único guardado en `session.json`, válido por 24h
- **Reportes Allure** — Screenshots automáticos en éxito, screenshot + video en fallo
- **Variables de entorno** — URL y credenciales en `.env`; login y setup fallan si faltan las credenciales
- **Proyectos separados** — Tests con y sin autenticación corren en proyectos independientes
- **Fixture base** — Adjunta evidencia visual automáticamente al reporte sin código extra en los specs
- **CI** — GitHub Actions falla si un test falla; Allure se publica como artifact y, en `main`, en GitHub Pages

---

## Estructura del Proyecto

```
playwright-automation/
│
├── pages/                          # Page Objects — un archivo por pantalla
│   ├── HomePage.ts                 # Navegación al home, click en Products
│   ├── LoginPage.ts                # Login, credenciales, errores
│   ├── ProductsPage.ts             # Búsqueda, hover, agregar al carrito
│   ├── CartPage.ts                 # Verificación del carrito, checkout
│   ├── CheckoutPage.ts             # Dirección, comentario, Place Order
│   └── PaymentPage.ts             # Datos de tarjeta, confirmar compra
│
├── tests/
│   ├── auth/
│   │   └── auth.setup.ts           # Login vía LoginPage → genera session.json
│   ├── config/
│   │   └── env.ts                  # LOGIN_EMAIL / LOGIN_PASSWORD obligatorios
│   ├── fixtures/
│   │   └── base.ts                 # Fixture base: screenshot/video automático
│   ├── login_test/
│   │   └── login.spec.ts           # TC Login exitoso y fallido
│   └── products_test/
│       ├── tc9_search_product.spec.ts       # TC9: Búsqueda de productos
│       └── tc12_add_products_to_cart.spec.ts # TC12: Carrito + Checkout + Pago
│
├── playwright/.auth/
│   └── session.json                # Sesión guardada (generado, en .gitignore)
│
├── .github/workflows/
│   └── playwright.yml              # CI: tests + Allure + GitHub Pages
│
├── allure-results/                 # Resultados raw de Allure (generado)
├── allure-report/                  # Reporte HTML de Allure (generado)
│
├── .env                            # Variables de entorno (en .gitignore)
├── .env.example                    # Plantilla de variables de entorno
├── playwright.config.ts            # Configuración de Playwright
└── package.json
```

---

## Requisitos Previos

- [Node.js](https://nodejs.org/) v18 o superior
- [npm](https://npmjs.com/) v9 o superior

Allure CLI se instala con las dependencias del proyecto (`allure-commandline`). No hace falta una instalación global.

---

## Instalación

```bash
# 1. Clonar el repositorio
git clone <url-del-repositorio>
cd playwright-automation

# 2. Instalar dependencias
npm install

# 3. Instalar navegadores de Playwright
npx playwright install chromium
```

---

## Configuración

Copia el archivo de ejemplo y completa los valores:

```bash
cp .env.example .env
```

Edita `.env` con tus datos:

```env
BASE_URL=https://automationexercise.com
LOGIN_EMAIL=tu_email@ejemplo.com
LOGIN_PASSWORD=tu_contraseña_segura
```

`LOGIN_EMAIL` y `LOGIN_PASSWORD` son **obligatorios** para el login y para el setup de sesión (TC12). No hay valores por defecto en el código. Si faltan, el test falla al arrancar.

TC9 no usa credenciales si se ejecuta solo (`npm run test:tc9`).

> **Nota:** Es necesario tener una cuenta registrada en [automationexercise.com](https://automationexercise.com/login) para los tests que requieren autenticación.

---

## Ejecutar Tests

### Todos los tests

```bash
npm test
```

### Por proyecto

```bash
# Tests sin autenticación (Login + TC9)
npx playwright test --project=chromium

# Tests con autenticación (TC12)
npx playwright test --project=chromium-auth
```

### Un test específico

```bash
# TC9 — Búsqueda de productos
npm run test:tc9

# TC12 — Carrito, checkout y compra completa
npm run test:tc12
```

### Solo el setup de autenticación

```bash
npx playwright test --project=setup
```

---

## Reportes Allure

```bash
# 1. Ejecutar los tests (genera allure-results/)
npm test

# 2. Generar y abrir el reporte
npm run allure:report
```

El reporte incluye automáticamente por cada test:

| Resultado | Evidencia adjunta |
|-----------|------------------|
| ✅ Exitoso | Screenshot del estado final |
| ❌ Fallido | Screenshot del punto de fallo + Video de la ejecución |

---

## CI — GitHub Actions

El workflow [`.github/workflows/playwright.yml`](.github/workflows/playwright.yml) corre en push y pull request a `main`/`master`.

- Si un test falla, **el pipeline queda en rojo**
- El reporte Allure se sube como artifact (también en PRs, aunque los tests fallen)
- En push a `main`/`master` el reporte se publica en GitHub Pages

### Secrets del repositorio

| Variable | Obligatorio | Notas |
|----------|-------------|--------|
| `LOGIN_EMAIL` | Sí | Cuenta de prueba en Automation Exercise |
| `LOGIN_PASSWORD` | Sí | |
| `BASE_URL` | No | Por defecto `https://automationexercise.com` |

En GitHub: **Settings → Secrets and variables → Actions**.

Para Pages: **Settings → Pages → Source: GitHub Actions**.

---

## Arquitectura

### Proyectos de Playwright

| Proyecto | Tests que ejecuta | Autenticación |
|----------|------------------|---------------|
| `setup` | `auth.setup.ts` | Genera `session.json` usando `LoginPage` |
| `chromium` | Login tests + TC9 | No requerida |
| `chromium-auth` | TC12 | Depende de `setup` |

### Flujo de autenticación

```
¿Existe session.json?
    │
    ├── Sí y tiene < 24h → retorna inmediatamente (sin red)
    │
    └── No o expirado → login completo → guarda session.json
```

### Fixture base (`tests/fixtures/base.ts`)

Los specs importan `test` desde el fixture base en lugar de `@playwright/test`. Las aserciones viven en los page objects (`expect` de Playwright). El fixture adjunta evidencia visual sin código extra en los specs:

```typescript
import { test } from '../fixtures/base';
```

---

## Test Cases

### Login (`tests/login_test/login.spec.ts`)

| ID | Descripción | Severidad |
|----|-------------|-----------|
| TC-L1 | Login exitoso con credenciales válidas | `blocker` |
| TC-L2 | Login fallido con credenciales inválidas | `critical` |

### Products (`tests/products_test/`)

| ID | Descripción | Severidad | Auth |
|----|-------------|-----------|------|
| TC9 | Búsqueda de producto por nombre y verificación de resultados | `normal` | No |
| TC12 | Agregar 2 productos al carrito, proceder al checkout y completar la compra | `critical` | Sí |

#### Flujo completo TC12

```
Home → Products → Hover producto 1 → Add to Cart → Continue Shopping
                → Hover producto 2 → Add to Cart → View Cart
                → Verificar 2 productos (precio, cantidad, total)
                → Proceed to Checkout → Verificar direcciones
                → Place Order → Ingresar datos de tarjeta
                → Pay and Confirm → Verificar orden confirmada ✓
```

---

## Autenticación y Sesión

La sesión se almacena en `playwright/.auth/session.json` y es reutilizada automáticamente durante 24 horas. Después de ese tiempo, `auth.setup.ts` hace login con `LoginPage` y regenera el archivo.

```bash
# Forzar un nuevo login eliminando la sesión guardada
Remove-Item playwright/.auth/session.json
```

El archivo `session.json` está en `.gitignore`.
