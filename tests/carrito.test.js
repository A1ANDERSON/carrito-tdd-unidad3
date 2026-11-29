import {expect, it} from "vitest";
import {agregarProducto} from "../src/carrito.js"; 

it("agrega un producto a un carrito vacio", () => {
    //Arrange: Se prepara los datos
    const carrito = [];
    const producto = { id: 'P01', nombre: 'Cuaderno', precio: 10, cantidad: 2 };

    //Act: Se ejecuta la función a probar
    const resultado = agregarProducto(carrito, producto);

    //Assert: Se verifica el resultado esperado
    expect(resultado).toEqual([producto]);
})