// --- Bloque 3: Tipos y sintaxis ---

// 3.1 Asistencia semanal (Lunes a Viernes)
const asistenciaSemanal: boolean[] = [true, true, false, true, true];
console.log("Asistencia completa (Lun-Vie):", asistenciaSemanal);
console.log("Lunes:", asistenciaSemanal[0]);
console.log("Miércoles:", asistenciaSemanal[2]);
console.log("Viernes:", asistenciaSemanal[4]);
console.log("Cantidad de días registrados:", asistenciaSemanal.length);

// 3.2 Dos formas de declarar
const municipiosCorchetes: string[] = ["San Miguel", "Moncagua", "Chinameca"];
const municipiosGenerico: Array<string> = ["San Miguel", "Moncagua", "Chinameca"];

console.log("\nSegundo municipio (string[]):", municipiosCorchetes[1]);
console.log("Segundo municipio (Array<string>):", municipiosGenerico[1]);