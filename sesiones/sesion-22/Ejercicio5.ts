// [codigo_sku, nombre_herramienta, precio_dolares, stock_disponible]
type ItemFerreteria = [string, string, number, number];

const inventarioMostrador: ItemFerreteria[] = [
  ["FER-101", "Martillo de uña 16oz", 8.5, 14],
  ["FER-102", "Destornillador estrella #2", 3.25, 25],
  ["FER-103", "Cinta métrica 5m", 5.75, 10],
  ["FER-104", "Alicate universal 8\"", 7.4, 8],
];

let valorTotalRetenido = 0;

console.log("=== REPORTE DE INVENTARIO DE MOSTRADOR ===");
for (const [sku, herramienta, precio, stock] of inventarioMostrador) {
  const subtotalStock = precio * stock;
  valorTotalRetenido += subtotalStock;
  console.log(
    `[${sku}] ${herramienta} | Precio: $${precio.toFixed(2)} | Stock: ${stock} | Subtotal: $${subtotalStock.toFixed(2)}`
  );
}

console.log(`\nValor monetario total retenido en stock: $${valorTotalRetenido.toFixed(2)}`);