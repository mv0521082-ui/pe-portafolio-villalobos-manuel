function calcularAhorroDias(dias: number): number {
  if (!Number.isInteger(dias) || dias < 0) {
    throw new Error("La cantidad de días no puede ser negativa ni decimal.");
  }

  // Caso base: 0 días -> $0 ahorrados
  if (dias === 0) {
    return 0;
  }

  // Suma el ahorro del día actual más los días restantes
  return dias + calcularAhorroDias(dias - 1);
}

const totalDias = 5;
console.log(`Ahorro acumulado al finalizar ${totalDias} días: $${calcularAhorroDias(totalDias)}`);
console.log(`Ahorro acumulado en 0 días: $${calcularAhorroDias(0)}`);