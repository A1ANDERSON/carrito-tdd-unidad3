import {expect, it} from "vitest";
import { agregarProducto, calcularSubtotal, calcularTotal } from '../src/carrito.js';

it("agrega un producto a un carrito vacio", () => {
    //Arrange: Se prepara los datos
    const carrito = [];
    const producto = { id: 'P01', nombre: 'Cuaderno', precio: 10, cantidad: 2 };

    //Act: Se ejecuta la función a probar
    const resultado = agregarProducto(carrito, producto);

    //Assert: Se verifica el resultado esperado
    expect(resultado).toEqual([producto]);
})

it('calcula el subtotal de un carrito con varios productos', () => {
  const carrito = [
    { id: 'P01', nombre: 'Cuaderno', precio: 10, cantidad: 2 },
    { id: 'P02', nombre: 'Lápiz', precio: 5, cantidad: 1 },
  ];

  const subtotal = calcularSubtotal(carrito);

  expect(subtotal).toBe(25);
});

it('calcula el total con un descuento del 10 %', () => {
  const carrito = [
    { id: 'P01', nombre: 'Cuaderno', precio: 10, cantidad: 2 },
    { id: 'P02', nombre: 'Lápiz', precio: 5, cantidad: 1 },
  ];

  const total = calcularTotal(carrito, 10);

  expect(total).toBeCloseTo(22.5, 2);
});