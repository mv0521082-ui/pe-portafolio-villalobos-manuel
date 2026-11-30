// Tupla indivisible: [nombre_del_producto, precio_unitario, cantidad_ordenada]
type LineaOrdenPupuseria = [string, number, number];

function procesarCobroPupuseria(orden: LineaOrdenPupuseria): number {
  const [producto, precioUnitario, cantidad] = orden;
  const total = precioUnitario * cantidad;

  console.log("--- DETALLE DE ORDEN ---");
  console.log(`Producto: ${producto}`);
  console.log(`Precio unitario: $${precioUnitario.toFixed(2)}`);
  console.log(`Cantidad: ${cantidad}`);
  console.log(`Total a pagar: $${total.toFixed(2)}`);

  return total;
}

const ordenPupusas: LineaOrdenPupuseria = ["Pupusas revueltas", 0.75, 6];
procesarCobroPupuseria(ordenPupusas);