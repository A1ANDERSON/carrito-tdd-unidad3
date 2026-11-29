import { expect, it } from "vitest";
import {
  agregarProducto,
  calcularSubtotal,
  calcularTotal,
  actualizarCantidad,
  eliminarProducto,
} from "../src/carrito.js";

it("agrega un producto a un carrito vacio", () => {
  //Arrange: Se prepara los datos
  const carrito = [];
  const producto = { id: "P01", nombre: "Cuaderno", precio: 10, cantidad: 2 };

  //Act: Se ejecuta la función a probar
  const resultado = agregarProducto(carrito, producto);

  //Assert: Se verifica el resultado esperado
  expect(resultado).toEqual([producto]);
});

it("calcula el subtotal de un carrito con varios productos", () => {
  const carrito = [
    { id: "P01", nombre: "Cuaderno", precio: 10, cantidad: 2 },
    { id: "P02", nombre: "Lápiz", precio: 5, cantidad: 1 },
  ];

  const subtotal = calcularSubtotal(carrito);

  expect(subtotal).toBe(25);
});

it("calcula el total con un descuento del 10 %", () => {
  const carrito = [
    { id: "P01", nombre: "Cuaderno", precio: 10, cantidad: 2 },
    { id: "P02", nombre: "Lápiz", precio: 5, cantidad: 1 },
  ];

  const total = calcularTotal(carrito, 10);

  expect(total).toBeCloseTo(22.5, 2);
});

const carritoParaDescuentos = [
  { id: "P01", nombre: "Cuaderno", precio: 10, cantidad: 2 },
];

it.each([
  [0, 20],
  [100, 0],
])(
  "con un descuento del %i por ciento el total es %i",
  (descuento, esperado) => {
    expect(calcularTotal(carritoParaDescuentos, descuento)).toBe(esperado);
  },
);

it.each([-1, 101])("rechaza el descuento de %i por ciento", (descuento) => {
  expect(() => calcularTotal(carritoParaDescuentos, descuento)).toThrow(
    /entre 0 y 100/,
  );
});

it("actualiza la cantidad de un producto por su ID", () => {
  const producto = { id: "P01", nombre: "Cuaderno", precio: 10, cantidad: 2 };
  const carrito = [producto];

  const resultado = actualizarCantidad(carrito, "P01", 3);

  expect(resultado).toEqual([{ ...producto, cantidad: 3 }]);
  expect(carrito[0].cantidad).toBe(2);
});

it("elimina solo el producto con el ID indicado", () => {
  const cuaderno = { id: "P01", nombre: "Cuaderno", precio: 10, cantidad: 2 };
  const lapiz = { id: "P02", nombre: "Lápiz", precio: 5, cantidad: 1 };
  const carrito = [cuaderno, lapiz];

  const resultado = eliminarProducto(carrito, "P01");

  expect(resultado).toEqual([lapiz]);
  expect(carrito).toEqual([cuaderno, lapiz]);
});

const productoParaValidar = {
  id: "P01",
  nombre: "Cuaderno",
  precio: 10,
  cantidad: 2,
};

it("rechaza un producto con precio negativo", () => {
  const producto = { ...productoParaValidar, precio: -1 };

  expect(() => agregarProducto([], producto)).toThrow(
    /precio.*mayor o igual a 0/i,
  );
});

it.each([0, -1, 1.5])(
  "rechaza agregar un producto con cantidad %s",
  (cantidad) => {
    const producto = { ...productoParaValidar, cantidad };

    expect(() => agregarProducto([], producto)).toThrow(
      /cantidad.*entero positivo/i,
    );
  },
);

it.each([0, -1, 1.5])(
  "rechaza actualizar un producto a cantidad %s",
  (cantidad) => {
    const carrito = [productoParaValidar];

    expect(() => actualizarCantidad(carrito, "P01", cantidad)).toThrow(
      /cantidad.*entero positivo/i,
    );
  },
);

it("conserva los otros productos al actualizar una cantidad", () => {
  const cuaderno = { id: "P01", nombre: "Cuaderno", precio: 10, cantidad: 2 };
  const lapiz = { id: "P02", nombre: "Lápiz", precio: 5, cantidad: 1 };

  const resultado = actualizarCantidad([cuaderno, lapiz], "P01", 3);

  expect(resultado).toEqual([{ ...cuaderno, cantidad: 3 }, lapiz]);
});
