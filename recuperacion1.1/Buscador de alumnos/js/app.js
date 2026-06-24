let alumnos = [{nombre: "Juan", nota: 5}, {nombre: "María", nota: 9}, {nombre: "Pedro", nota: 7}];
let primerAprobado = alumnos.find(alumno => alumno.nota >= 6);
console.log(primerAprobado);