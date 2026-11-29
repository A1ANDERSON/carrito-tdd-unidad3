export function agregarProducto(carrito, producto) {
  if (!Number.isFinite(producto.precio) || producto.precio < 0) {
    throw new RangeError("El precio debe ser un número mayor o igual a 0.");
  }

  validarCantidad(producto.cantidad);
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
  validarCantidad(cantidad);

  return carrito.map((producto) => {
    const coincideId = producto.id === id;
    return coincideId ? { ...producto, cantidad } : producto;
  });
}

export function eliminarProducto(carrito, id) {
  return carrito.filter((producto) => producto.id !== id);
}

function validarCantidad(cantidad) {
  if (!Number.isInteger(cantidad) || cantidad <= 0) {
    throw new RangeError("La cantidad debe ser un entero positivo.");
  }
}
