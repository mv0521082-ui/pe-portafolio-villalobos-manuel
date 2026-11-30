function registrarEstudiante(
  nombre: string,
  carrera: string = "Ingeniería en Desarrollo de Software"
): string {
  return `Estudiante registrado: ${nombre} | Carrera: ${carrera}`;
}

console.log(registrarEstudiante("Diego Castro"));
console.log(registrarEstudiante("Camila Portillo", "Administración de Empresas"));