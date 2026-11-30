function obtenerPrimero<T>(elementos: T[]): T | undefined {
  return elementos[0];
}

const colaUsuarios: string[] = ["Carlos Mejía", "Elena Rivas", "Mario Gómez"];
const ticketsEspera: number[] = [101, 102, 103, 104];

const primerUsuario = obtenerPrimero(colaUsuarios);
const primerTicket = obtenerPrimero(ticketsEspera);

console.log("Primer usuario en espera:", primerUsuario);
console.log("Primer ticket correlativo:", primerTicket);