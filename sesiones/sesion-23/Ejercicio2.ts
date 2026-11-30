interface Paciente {
  identificador: number;
  nombre: string;
  motivoConsulta: string;
}

const colaPacientes: Paciente[] = [
  { identificador: 1, nombre: "Ana Gómez", motivoConsulta: "Chequeo general" },
  { identificador: 2, nombre: "Carlos Pérez", motivoConsulta: "Dolor de garganta" },
  { identificador: 3, nombre: "Sofía Mendoza", motivoConsulta: "Examen de laboratorio" },
  { identificador: 4, nombre: "Luis Rivera", motivoConsulta: "Control de presión" },
];

// Agregar paciente regular al final (.push) y emergencia al inicio (.unshift)
colaPacientes.push({
  identificador: 5,
  nombre: "Elena Castro",
  motivoConsulta: "Renovación de receta",
});

colaPacientes.unshift({
  identificador: 6,
  nombre: "Marcos Zelaya",
  motivoConsulta: "Emergencia: fiebre alta y mareos",
});

// Llamado al consultorio (.shift) y cancelación de turno (.pop) con verificación
const atendido = colaPacientes.shift();
if (atendido) {
  console.log(`Llamado al consultorio (retirado al inicio): ${atendido.nombre}`);
}

const cancelado = colaPacientes.pop();
if (cancelado) {
  console.log(`Turno cancelado (retirado al final): ${cancelado.nombre}`);
}

// Insertar paciente de atención preferencial en el índice 1 sin eliminar (.splice)
colaPacientes.splice(1, 0, {
  identificador: 7,
  nombre: "Doña Teresa Mejía",
  motivoConsulta: "Atención preferencial adulto mayor",
});

// Retirar paciente del índice 2 por derivación a otro centro médico (.splice)
const [derivado] = colaPacientes.splice(2, 1);
if (derivado) {
  console.log(`Paciente derivado a otro centro (índice 2): ${derivado.nombre}`);
}

// Obtener los próximos dos pacientes sin mutar (.slice)
const proximosDos = colaPacientes.slice(0, 2);

console.log("\nPróximos 2 pacientes (con .slice):", proximosDos);
console.log("Cola completa actual (original intacto tras .slice):", colaPacientes);