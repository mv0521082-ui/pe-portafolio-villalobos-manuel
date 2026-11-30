// Tupla de dos números: [latitud, longitud]
type Coordenada = [number, number];

const parqueCentralSanMiguel: Coordenada = [13.4833, -88.1833];
console.log("Coordenadas Parque Central de San Miguel:", parqueCentralSanMiguel);

// Pruebas de error en tiempo de compilación (dejar comentadas para que compile):
// 1. Intentar asignar un tercer valor:
// const coordInvalidaLongitud: Coordenada = [13.4833, -88.1833, 120];
// Error TS2322: Type '[number, number, number]' is not assignable to type '[number, number]'. Source has 3 element(s) but target allows only 2.

// 2. Invertir el orden o usar texto en lugar de número:
// const coordOrdenIncorrecto: Coordenada = ["-88.1833", 13.4833];
// Error TS2322: Type 'string' is not assignable to type 'number'.