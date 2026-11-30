function calcularConDescuento(precio: number, porcentajeDescuento: number = 10): number {
  const descuento = precio * (porcentajeDescuento / 100);
  return precio - descuento;
}

const promoNormal = calcularConDescuento(40);
const promoEspecial = calcularConDescuento(40, 25);

console.log(`Compra con descuento predeterminado (10%): $${promoNormal.toFixed(2)}`);
console.log(`Compra con descuento promocional (25%): $${promoEspecial.toFixed(2)}`);