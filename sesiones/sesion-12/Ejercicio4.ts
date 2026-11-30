function calcularPrecioFinal(precioBase: number, porcentajeImpuesto?: number): string {
  const impuesto = porcentajeImpuesto !== undefined ? precioBase * (porcentajeImpuesto / 100) : 0;
  const precioFinal = precioBase + impuesto;
  return precioFinal.toFixed(2);
}

console.log(`Producto sin impuesto adicional: $${calcularPrecioFinal(18.5)}`);
console.log(`Producto con impuesto del 13%: $${calcularPrecioFinal(18.5, 13)}`);