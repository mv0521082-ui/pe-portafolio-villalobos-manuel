// --- Escenario problemático: arreglo de unión (string | number)[] ---
let respuestaInsegura: (string | number)[] = [200, "OK"];

// Permite agregar un tercer elemento sin queja del compilador:
respuestaInsegura.push("Dato extra inesperado");

// Permite alterar el orden esperado [estado, mensaje]:
respuestaInsegura = ["OK", 200];

console.log("Respuesta insegura con (string | number)[]:", respuestaInsegura);

// --- Solución blindada: tupla estricta [number, string] ---
type RespuestaServidor = [number, string];

const respuestaSegura: RespuestaServidor = [200, "OK"];
console.log("Respuesta segura con tupla [number, string]:", respuestaSegura);

// Con RespuestaServidor, hacer `respuestaSegura = ["OK", 200]` marca error TS2322.