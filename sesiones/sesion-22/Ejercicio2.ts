// Tupla de solo lectura (inmutable): [nombre_completo, edad]
type RegistroMatricula = readonly [string, number];

const estudianteVentanilla: RegistroMatricula = ["Manuel de Jesus Villalobos Meza", 19];

// Si intentas mutar: estudianteVentanilla[1] = 20; -> Error TS2542: Cannot assign to '1' because it is a read-only property.
console.log(
  `Trámite de matrícula -> Estudiante: ${estudianteVentanilla[0]} | Edad: ${estudianteVentanilla[1]} años`
);