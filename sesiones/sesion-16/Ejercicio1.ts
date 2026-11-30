function duplicarPrecio(precio: number): number {
  const precioDuplicado = precio * 2;
  return precioDuplicado;
}

let precioProducto: number = 15.0;

console.log("Antes de llamar a duplicarPrecio:", precioProducto);
const resultadoDuplicado = duplicarPrecio(precioProducto);
console.log("Valor retornado por la función:", resultadoDuplicado);
console.log("Después de llamar a duplicarPrecio:", precioProducto);