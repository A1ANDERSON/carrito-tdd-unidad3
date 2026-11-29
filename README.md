# Carrito de compras con TDD

Proyecto de la Unidad 3 de Verificación y Validación de Software. El módulo permite agregar y eliminar productos, actualizar cantidades y calcular el subtotal y el total con descuento. Las pruebas se ejecutan con Vitest.

## Requisitos

- Git
- Node.js 26 y npm

## Instalación y ejecución

```sh
git clone https://github.com/A1ANDERSON/carrito-tdd-unidad3.git
cd carrito-tdd-unidad3
npm ci
npm test
npm run coverage
```

`npm ci` instala las dependencias según `package-lock.json`. `npm test` ejecuta las pruebas y `npm run coverage` ejecuta las pruebas y muestra el reporte de cobertura.

## Estructura

- `src/carrito.js` contiene las operaciones del carrito.
- `tests/carrito.test.js` contiene las pruebas de comportamiento y de validación.
- `.github/workflows/ci.yml` configura la integración continua.

## Integración continua

GitHub Actions instala las dependencias y ejecuta `npm run coverage` en cada `push` y `pull_request`. Los resultados se pueden consultar en la pestaña **Actions** del repositorio.

## Ejemplo de uso

Desde un archivo JavaScript en la raíz del proyecto:

```js
import { agregarProducto, calcularTotal } from "./src/carrito.js";

const carrito = agregarProducto([], {
  id: "P01",
  nombre: "Cuaderno",
  precio: 10,
  cantidad: 2,
});

console.log(calcularTotal(carrito, 10)); // 18
```

El subtotal es 20 y el descuento del 10 % deja un total de 18.
