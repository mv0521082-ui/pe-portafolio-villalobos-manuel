function invertirColeccion<T>(elementos: readonly T[]): T[] {
  return [...elementos].reverse();
}

const codigosDespacho: string[] = ["DESP-001", "DESP-002", "DESP-003"];
const montosFacturas: number[] = [45.5, 120.0, 78.25];

const codigosInvertidos = invertirColeccion(codigosDespacho);
const montosInvertidos = invertirColeccion(montosFacturas);

console.log("Códigos originales (sin mutar):", codigosDespacho);
console.log("Códigos invertidos para cierre:", codigosInvertidos);

console.log("Montos originales (sin mutar):", montosFacturas);
console.log("Montos invertidos para cierre:", montosInvertidos);