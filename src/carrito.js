export function agregarProducto(carrito, producto) {
  return [...carrito, producto];
}

export function calcularSubtotal(carrito) {
  return carrito.reduce((subtotal, producto) => {
    return subtotal + producto.precio * producto.cantidad;
  }, 0);
}

export function calcularTotal(carrito, descuento) {
  if (!Number.isFinite(descuento) || descuento < 0 || descuento > 100) {
    throw new RangeError("El descuento debe estar entre 0 y 100.");
  }
  const subtotal = calcularSubtotal(carrito);
  const montoDescuento = (subtotal * descuento) / 100;
  return subtotal - montoDescuento;
}

export function actualizarCantidad(carrito, id, cantidad) {
  return carrito.map((producto) => {
    if (producto.id === id) {
      return { ...producto, cantidad };
    }

    return producto;
  });
}

export function eliminarProducto(carrito, id) {
  return carrito.filter((producto) => producto.id !== id);
}
