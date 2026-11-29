export function agregarProducto(carrito, producto) {
  return [...carrito, producto];
}

export function calcularSubtotal(carrito) {
  let subtotal = 0;

  for (const producto of carrito) {
    subtotal += producto.precio * producto.cantidad;
  }

  return subtotal;
}