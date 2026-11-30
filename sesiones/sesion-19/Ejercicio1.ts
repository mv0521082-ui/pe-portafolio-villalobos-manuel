// 1. Parámetro opcional (?)
function saludarEstudiante(nombre: string, apellido?: string): string {
  return apellido ? `Hola, ${nombre} ${apellido}` : `Hola, ${nombre}`;
}
console.log("1. Parámetro opcional:", saludarEstudiante("Manuel"), "|", saludarEstudiante("Manuel", "Villalobos"));

// 2. Parámetro por defecto (=)
function calcularDescuento(precio: number, porcentaje: number = 10): number {
  return precio - precio * (porcentaje / 100);
}
console.log("2. Parámetro por defecto:", calcularDescuento(100), "|", calcularDescuento(100, 25));

// 3. Parámetros rest (...)
function sumarNotas(...notas: number[]): number {
  return notas.reduce((acumulador, nota) => acumulador + nota, 0);
}
console.log("3. Parámetros rest:", sumarNotas(8, 9, 10), "|", sumarNotas(7.5, 8.5));

// 4. Función de orden superior / callback
function aplicarOperacion(numero: number, operacion: (n: number) => number): number {
  return operacion(numero);
}
const duplicar = (n: number): number => n * 2;
console.log("4. Callback:", aplicarOperacion(6, duplicar));

// 5. Función genérica (<T>)
function conservarTipo<T>(dato: T): T {
  return dato;
}
console.log("5. Genérico:", conservarTipo("UNIVO"), "|", conservarTipo(2026));

// 6. Paso por referencia (mutación de objeto)
interface Estudiante {
  nombre: string;
  activo: boolean;
}

function desactivarEstudiante(est: Estudiante): void {
  est.activo = false; // Este cambio SÍ se observa fuera de la función
}

const alumno: Estudiante = { nombre: "Carlos", activo: true };
desactivarEstudiante(alumno);
console.log("6. Paso por referencia (objeto modificado):", alumno);

// 7. Recursividad (suma de los primeros N números)
function sumarHastaN(n: number): number {
  if (n <= 0) return 0; // Caso base
  return n + sumarHastaN(n - 1); // Llamada recursiva
}
console.log("7. Recursividad (suma hasta 5):", sumarHastaN(5));