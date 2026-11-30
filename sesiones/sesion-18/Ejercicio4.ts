function contarCaracteres(texto: string): number {
  // Caso base: cadena vacía
  if (texto === "") {
    return 0;
  }

  // Suma 1 por el primer carácter y envía el resto de la cadena
  return 1 + contarCaracteres(texto.slice(1));
}

const codigoBiblioteca = "UNIVO2026";
console.log(`Código: "${codigoBiblioteca}" | Total de caracteres: ${contarCaracteres(codigoBiblioteca)}`);
console.log(`Cadena vacía: ${contarCaracteres("")}`);