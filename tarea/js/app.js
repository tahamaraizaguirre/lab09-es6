import { curso, todos } from "./datos.js";
import reporte from "./calculos.js";

console.log(`Curso: ${curso}`);

const tituloCurso = document.querySelector("#curso");
const listaReportes = document.querySelector("#reportes");

tituloCurso.textContent = `Curso: ${curso}`;

todos.forEach(estudiante => {
    const elemento = document.createElement("li");
    elemento.textContent = reporte(estudiante);
    listaReportes.append(elemento);
    console.log(reporte(estudiante));
});
