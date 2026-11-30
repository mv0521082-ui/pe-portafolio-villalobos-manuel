function conservaDatoAny(dato: any): any {
  return dato;
}

function conservaDatoGenerico<T>(dato: T): T {
  return dato;
}

// Llamadas con string, number y boolean
const textoAny = conservaDatoAny("UNIVO");
const numeroAny = conservaDatoAny(100);
const booleanoAny = conservaDatoAny(true);

const textoGen = conservaDatoGenerico("UNIVO");
const numeroGen = conservaDatoGenerico(100);
const booleanoGen = conservaDatoGenerico(true);

console.log("Resultados con any:", textoAny, numeroAny, booleanoAny);
console.log("Resultados con genérico:", textoGen, numeroGen, booleanoGen);

// Ejemplos de operaciones inválidas para el tipo:
// Con `any`, TypeScript NO marca error aquí y puede fallar en ejecución:
// console.log(numeroAny.toUpperCase());

// Con `<T>`, TypeScript SÍ detecta el error en tiempo de compilación:
// console.log(numeroGen.toUpperCase()); // Error: Property 'toUpperCase' does not exist on type 'number'.