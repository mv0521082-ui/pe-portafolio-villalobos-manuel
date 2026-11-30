// Alternativa A: muta directamente el arreglo recibido (efecto secundario)
function aumentarPreciosDirecto(precios: number[], aumento: number = 0.25): void {
  for (let i = 0; i < precios.length; i++) {
    precios[i] = precios[i] + aumento;
  }
}

// Alternativa B: genera un nuevo arreglo sin alterar el original
function obtenerPreciosAumentados(precios: readonly number[], aumento: number = 0.25): number[] {
  return precios.map((precio) => Number((precio + aumento).toFixed(2)));
}

// Prueba Alternativa A
const preciosTiendaA: number[] = [10.0, 20.5, 5.25];
console.log("Alternativa A - Original antes:", preciosTiendaA);
aumentarPreciosDirecto(preciosTiendaA, 0.25);
console.log("Alternativa A - Original después (mutado):", preciosTiendaA);

// Prueba Alternativa B
const preciosTiendaB: number[] = [10.0, 20.5, 5.25];
console.log("\nAlternativa B - Original antes:", preciosTiendaB);
const nuevosPrecios = obtenerPreciosAumentados(preciosTiendaB, 0.25);
console.log("Alternativa B - Nuevo arreglo:", nuevosPrecios);
console.log("Alternativa B - Original después (intacto):", preciosTiendaB);