interface Producto {
  id: number;
  nombre: string;
  precio: number;
  stock: number;
  categoria: string;
}

interface ItemCarrito {
  productoId: number;
  cantidad: number;
}

// 1. Catálogo inicial y .push()
const catalogo: Producto[] = [
  { id: 1, nombre: "Teclado mecánico", precio: 45.0, stock: 8, categoria: "Periféricos" },
  { id: 2, nombre: "Mouse inalámbrico", precio: 20.0, stock: 0, categoria: "Periféricos" },
  { id: 3, nombre: "Monitor 24 pulgadas", precio: 160.0, stock: 5, categoria: "Pantallas" },
  { id: 4, nombre: "Audífonos USB", precio: 30.0, stock: 12, categoria: "Audio" },
];

catalogo.push({
  id: 5,
  nombre: "Base refrigerante",
  precio: 25.0,
  stock: 6,
  categoria: "Accesorios",
});

// 2. Productos con existencias usando .filter()
const productosDisponibles = catalogo.filter((prod) => prod.stock > 0);
console.log(
  "Productos con existencias:",
  productosDisponibles.map((p) => `${p.nombre} (${p.stock})`)
);

// 3. Buscar por identificador usando .find() con verificación
function buscarProductoPorId(lista: Producto[], id: number): Producto | undefined {
  const encontrado = lista.find((prod) => prod.id === id);
  if (!encontrado) {
    console.log(`Aviso: No se encontró ningún producto con ID ${id}.`);
    return undefined;
  }
  return encontrado;
}

// 4. Simular carrito y generar detalle con .map()
const carrito: ItemCarrito[] = [
  { productoId: 1, cantidad: 2 },
  { productoId: 3, cantidad: 1 },
  { productoId: 5, cantidad: 3 },
];

const detallePedido = carrito
  .map((item) => {
    const producto = buscarProductoPorId(catalogo, item.productoId);
    if (!producto) return null;
    return {
      nombre: producto.nombre,
      cantidad: item.cantidad,
      subtotal: producto.precio * item.cantidad,
    };
  })
  .filter((linea): linea is { nombre: string; cantidad: number; subtotal: number } => linea !== null);

// 5. Calcular total con .reduce()
const totalPagar = detallePedido.reduce((acum, linea) => acum + linea.subtotal, 0);

// 6. Descontar unidades compradas con .forEach()
carrito.forEach((item) => {
  const producto = buscarProductoPorId(catalogo, item.productoId);
  if (producto && producto.stock >= item.cantidad) {
    producto.stock -= item.cantidad;
  }
});

// 7. Mostrar resultados en consola
console.log("\n--- DETALLE DEL PEDIDO ---");
for (const linea of detallePedido) {
  console.log(
    `${linea.nombre} | Cantidad: ${linea.cantidad} | Subtotal: $${linea.subtotal.toFixed(2)}`
  );
}
console.log(`Total a pagar: $${totalPagar.toFixed(2)}`);

console.log("\n--- INVENTARIO ACTUALIZADO ---");
for (const prod of catalogo) {
  console.log(`[ID ${prod.id}] ${prod.nombre} (${prod.categoria}) -> Stock: ${prod.stock}`);
}