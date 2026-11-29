export function agregarProducto(carrito, producto) {
  const carritoActualizado = carrito.slice();
  carritoActualizado.push(producto);
  return carritoActualizado;
}