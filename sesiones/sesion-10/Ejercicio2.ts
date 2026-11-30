const esNumeroPar = (numero: number): boolean => numero % 2 === 0;

const numerosPrueba = [1, 4, 7, 12, 15];

for (const num of numerosPrueba) {
  const estado = esNumeroPar(num) ? "PAR (Equipo par)" : "IMPAR (Equipo impar)";
  console.log(`Número de lista ${num}: ${estado}.`);
}