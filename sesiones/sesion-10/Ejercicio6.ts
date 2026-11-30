function mostrarEncabezado(): void {
  console.log("===============================");
  console.log("   SISTEMA DE REGISTRO DE VENTAS ");
  console.log("===============================");
}

function validarPrecio(precio: number): number {
  if (Number.isNaN(precio) || precio <= 0) {
    throw new Error("El precio debe ser un número mayor que cero.");
  }
  return precio;
}

function clasificarCliente(tipoCliente: string): number {
  const normalizado = tipoCliente.trim().toLowerCase();
  if (normalizado === "vip") return 0.15;
  if (normalizado === "frecuente") return 0.05;
  return 0;
}

function calcularTotalVenta(precio: number, cantidad: number, descuento: number): number {
  const subtotal = precio * cantidad;
  return subtotal - subtotal * descuento;
}

function mostrarResumenVenta(
  cliente: string,
  precioUnitario: number,
  cantidad: number,
  descuento: number,
  total: number
): void {
  console.log("\n--- RESUMEN DE VENTA ---");
  console.log(`Tipo de cliente: ${cliente}`);
  console.log(`Precio unitario: $${precioUnitario.toFixed(2)}`);
  console.log(`Cantidad: ${cantidad}`);
  console.log(`Descuento aplicado: ${(descuento * 100).toFixed(0)}%`);
  console.log(`Total a pagar: $${total.toFixed(2)}`);
}

// Prueba del flujo completo
mostrarEncabezado();
const precioValidado = validarPrecio(25.5);
const cantidadComprada = 2;
const tipo = "frecuente";
const tasaDescuento = clasificarCliente(tipo);
const totalFinal = calcularTotalVenta(precioValidado, cantidadComprada, tasaDescuento);

mostrarResumenVenta(tipo, precioValidado, cantidadComprada, tasaDescuento, totalFinal);