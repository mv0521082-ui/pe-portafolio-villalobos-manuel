function calcularAreaRectangulo(largo: number, ancho: number): number {
  return largo * ancho;
}

const areaSala = calcularAreaRectangulo(6.5, 4);
const areaPatio = calcularAreaRectangulo(8, 5.25);

console.log(`Espacio 1 (Sala): el área a cubrir con piso cerámico es de ${areaSala} m².`);
console.log(`Espacio 2 (Patio): el área a cubrir con piso cerámico es de ${areaPatio} m².`);