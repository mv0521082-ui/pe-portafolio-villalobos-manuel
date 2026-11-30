// --- Bloque 2: Modificación y detección de errores ---

// 2.1 Actualización de precios
const preciosEscolares: number[] = [3.5, 12.0, 2.25, 6.75];
console.log("Precios originales:", preciosEscolares);

// Corregimos el segundo precio (índice 1)
preciosEscolares[1] = 10.5;
console.log("Precios actualizados:", preciosEscolares);

// 2.2 Acceso fuera de rango
const departamentos: string[] = ["San Miguel", "La Unión", "Morazán"];
console.log("\nAcceso fuera de rango departamentos[3]:", departamentos[3]);

// Acceso correcto al último elemento usando length
console.log("Último departamento (corregido):", departamentos[departamentos.length - 1]);