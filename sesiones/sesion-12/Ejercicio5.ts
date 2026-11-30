function configurarBusqueda(textoBusqueda: string, maxResultados: number = 5): void {
  console.log(
    `Buscando "${textoBusqueda}" — se mostrarán hasta ${maxResultados} resultado(s).`
  );
}

configurarBusqueda("Programación Web");
configurarBusqueda("Base de Datos", 10);