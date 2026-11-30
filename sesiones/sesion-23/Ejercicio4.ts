interface Solicitud {
  id: number;
  nombreEstudiante: string;
  problemaReportado: string;
}

const colaSoporte: Solicitud[] = [
  { id: 1, nombreEstudiante: "Kevin Martínez", problemaReportado: "No abre Visual Studio Code" },
  { id: 2, nombreEstudiante: "Andrea López", problemaReportado: "Error al clonar repositorio en Git" },
  { id: 3, nombreEstudiante: "José Hernández", problemaReportado: "Sin conexión a red local" },
  { id: 4, nombreEstudiante: "Paola Cruz", problemaReportado: "Problema con máquina virtual" },
];

// Agregar al final (.push) y urgente al inicio (.unshift)
colaSoporte.push({
  id: 5,
  nombreEstudiante: "Daniela Flores",
  problemaReportado: "Duda con extensión de TypeScript",
});

colaSoporte.unshift({
  id: 6,
  nombreEstudiante: "Óscar Guzmán",
  problemaReportado: "Urgente: equipo bloqueado antes de entrega",
});

// Atender la primera (.shift) y retirar la última resuelta (.pop)
const primeraAtendida = colaSoporte.shift();
if (primeraAtendida) {
  console.log(`Atendiendo primera solicitud: ${primeraAtendida.nombreEstudiante}`);
}

const ultimaResuelta = colaSoporte.pop();
if (ultimaResuelta) {
  console.log(`Retirada última solicitud (resuelta): ${ultimaResuelta.nombreEstudiante}`);
}

// Insertar prioritaria en índice 1 sin eliminar (.splice)
colaSoporte.splice(1, 0, {
  id: 7,
  nombreEstudiante: "Valeria Rivas",
  problemaReportado: "Prioritaria: error de compilación en laboratorio",
});

// Retirar solicitud del índice 3 para otro técnico (.splice)
const [reasignada] = colaSoporte.splice(3, 1);
if (reasignada) {
  console.log(`Solicitud reasignada a otro técnico (índice 3): ${reasignada.nombreEstudiante}`);
}

// Obtener próximas dos solicitudes sin modificar la fila (.slice)
const proximasSolicitudes = colaSoporte.slice(0, 2);

console.log("\nPróximas 2 solicitudes (.slice):", proximasSolicitudes);
console.log("Fila completa actual:", colaSoporte);
