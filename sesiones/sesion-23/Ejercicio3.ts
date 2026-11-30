interface Taller {
  id: number;
  nombre: string;
  costo: number;
  cuposDisponibles: number;
}

interface Inscripcion {
  tallerId: number;
  cantidadParticipantes: number;
}

// Catálogo inicial con 4 talleres (incluyendo uno sin cupos: cuposDisponibles === 0)
const talleres: Taller[] = [
  { id: 101, nombre: "TypeScript Práctico", costo: 15.0, cuposDisponibles: 12 },
  { id: 102, nombre: "Git y GitHub para Equipos", costo: 10.0, cuposDisponibles: 0 },
  { id: 103, nombre: "Bases de Datos con PostgreSQL", costo: 20.0, cuposDisponibles: 8 },
  { id: 104, nombre: "Introducción a Linux", costo: 12.0, cuposDisponibles: 6 },
];

// Agregar nuevo taller con .push()
talleres.push({
  id: 105,
  nombre: "Diseño de Interfaces Web",
  costo: 18.0,
  cuposDisponibles: 10,
});

// Filtrar talleres con cupos disponibles (.filter())
const talleresConCupo = talleres.filter((t) => t.cuposDisponibles > 0);
console.log(
  "Talleres con cupos disponibles:",
  talleresConCupo.map((t) => `${t.nombre} (${t.cuposDisponibles} cupos)`)
);

// Buscar taller por id con .find() verificando existencia
function buscarTallerPorId(lista: Taller[], id: number): Taller | undefined {
  const taller = lista.find((t) => t.id === id);
  if (!taller) {
    console.log(`No existe un taller con ID ${id}.`);
    return undefined;
  }
  return taller;
}

// Simular inscripción a dos talleres
const inscripciones: Inscripcion[] = [
  { tallerId: 101, cantidadParticipantes: 3 },
  { tallerId: 103, cantidadParticipantes: 2 },
];

// Resumen con .map()
const resumenInscripciones = inscripciones
  .map((ins) => {
    const taller = buscarTallerPorId(talleres, ins.tallerId);
    if (!taller) return null;
    return {
      taller: taller.nombre,
      participantes: ins.cantidadParticipantes,
      subtotal: taller.costo * ins.cantidadParticipantes,
    };
  })
  .filter((item): item is { taller: string; participantes: number; subtotal: number } => item !== null);

// Total en dólares con .reduce()
const totalInscripciones = resumenInscripciones.reduce((acc, item) => acc + item.subtotal, 0);

// Actualizar cupos con .forEach()
inscripciones.forEach((ins) => {
  const taller = buscarTallerPorId(talleres, ins.tallerId);
  if (taller && ins.cantidadParticipantes <= taller.cuposDisponibles) {
    taller.cuposDisponibles -= ins.cantidadParticipantes;
  }
});

// Mostrar resumen, total y cupos restantes
console.log("\n--- RESUMEN DE INSCRIPCIONES ---");
for (const item of resumenInscripciones) {
  console.log(
    `${item.taller} | Participantes: ${item.participantes} | Subtotal: $${item.subtotal.toFixed(2)}`
  );
}
console.log(`Total a pagar: $${totalInscripciones.toFixed(2)}`);

console.log("\n--- CUPOS RESTANTES POR TALLER ---");
for (const t of talleres) {
  console.log(`[${t.id}] ${t.nombre} -> Cupos restantes: ${t.cuposDisponibles}`);
}