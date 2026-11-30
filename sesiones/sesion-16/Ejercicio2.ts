const presentes: string[] = ["Ana", "Carlos", "Mario"];

function agregarEstudiante(listaPresentes: string[], nuevoEstudiante: string): void {
  listaPresentes.push(nuevoEstudiante);
}

console.log("Antes de agregar:", presentes, "| Cantidad:", presentes.length);
agregarEstudiante(presentes, "Elena");
console.log("Después de agregar:", presentes, "| Cantidad:", presentes.length);