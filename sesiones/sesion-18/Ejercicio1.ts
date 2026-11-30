function calcularFactorial(n: number): number {
  if (!Number.isInteger(n) || n < 0) {
    throw new Error("El número debe ser un entero mayor o igual a 0.");
  }

  // Caso base
  if (n === 0 || n === 1) {
    return 1;
  }

  // Llamada recursiva reduciendo n
  return n * calcularFactorial(n - 1);
}

console.log("Formas de organizar 4 paquetes (4!):", calcularFactorial(4));
console.log("Formas de organizar 5 paquetes (5!):", calcularFactorial(5));