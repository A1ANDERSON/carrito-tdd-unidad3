export function agregarProducto(carrito, producto) {
  return [...carrito, producto];
}

export function calcularSubtotal(carrito) {
  return carrito.reduce((subtotal, producto) => {
    return subtotal + producto.precio * producto.cantidad;
  }, 0);
}

export function calcularTotal(carrito, descuento) {
  return calcularSubtotal(carrito);
}