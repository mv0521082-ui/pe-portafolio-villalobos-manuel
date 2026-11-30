interface ReporteColeccion {
  totalElementos: number;
  confirmacion: string;
}

function reportarColeccion<T>(elementos: T[]): ReporteColeccion {
  return {
    totalElementos: elementos.length,
    confirmacion: `Lote procesado correctamente con ${elementos.length} elemento(s).`,
  };
}

const codigosBarras: string[] = ["741000112233", "741000112240"];
const descripciones: string[] = ["Agua embotellada", "Galletas", "Café instantáneo"];
const existencias: boolean[] = [true, true, false, true];

console.log(reportarColeccion(codigosBarras));
console.log(reportarColeccion(descripciones));
console.log(reportarColeccion(existencias));