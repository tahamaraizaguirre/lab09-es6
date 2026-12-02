export const promedio = (...notas) => {
    const suma = notas.reduce((total, nota) => total + nota, 0);
    return suma / notas.length;
};

// El parámetro por defecto establece 13 como nota mínima aprobatoria.
export const estado = (nota, minima = 13) =>
    nota >= minima ? "Aprobado" : "Desaprobado";

// La desestructuración obtiene las propiedades del estudiante.
const reporte = ({ nombre, notas }) => {
    const prom = promedio(...notas);
    return `${nombre}: ${prom.toFixed(1)} - ${estado(prom)}`;
};

export { reporte };
export default reporte;
