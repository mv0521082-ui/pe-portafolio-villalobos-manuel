function crearSaludoUnivo(nombre: string): string {
  return `Hola, ${nombre}. ¡Te damos la bienvenida a la Universidad de Oriente!`;
}

const saludoUno = crearSaludoUnivo("Manuel Villalobos");
const saludoDos = crearSaludoUnivo("Valeria Rivas");

console.log(saludoUno);
console.log(saludoDos);
