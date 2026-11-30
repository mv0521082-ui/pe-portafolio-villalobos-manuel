function identidad<T>(valor: T): T {
  return valor;
}

// Pruebas inferidas
const duiInferido = identidad("04829103-4");
const carnetInferido = identidad("u20260797");
const solventeInferido = identidad(true);

// Pruebas explícitas
const codigoNumericoExplicito = identidad<number>(202615);
const estadoExplicito = identidad<boolean>(false);

console.log({
  duiInferido,
  carnetInferido,
  solventeInferido,
  codigoNumericoExplicito,
  estadoExplicito,
});