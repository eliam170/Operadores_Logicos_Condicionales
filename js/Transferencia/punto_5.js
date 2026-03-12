let nota = parseFloat(prompt("ingrese la nota del estudiante:"));
let asistencia = parseFloat(prompt("ingrese el numero de clases asistidas:"));
let totalClases = parseInt(prompt("ingrese el numero total de clases:"));
let porcentajeAsistencia = (asistencia / totalClases) * 100;
if ((nota >= 60) && (porcentajeAsistencia >= 80)) {
    console.log("el estudiante aprueba la materia")
} else {
    console.log("reprobado")
}

