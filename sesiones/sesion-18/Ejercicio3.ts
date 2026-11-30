function fibonacci(posicion: number): number {
  if (!Number.isInteger(posicion) || posicion < 0) {
    throw new Error("La posición debe ser un entero mayor o igual a 0.");
  }

  if (posicion === 0) {
    return 0;
  }

  if (posicion === 1) {
    return 1;
  }

  return fibonacci(posicion - 1) + fibonacci(posicion - 2);
}

function mostrarSecuenciaFibonacci(cantidadTerminos: number): void {
  if (!Number.isInteger(cantidadTerminos) || cantidadTerminos <= 0) {
    throw new Error("La cantidad de términos a mostrar debe ser un entero positivo.");
  }

  const secuencia: number[] = [];
  for (let i = 0; i < cantidadTerminos; i++) {
    secuencia.push(fibonacci(i));
  }

  console.log(`Primeros ${cantidadTerminos} términos de Fibonacci:`, secuencia.join(", "));
  console.log("Valor en la posición 4:", fibonacci(4));
}

mostrarSecuenciaFibonacci(6);