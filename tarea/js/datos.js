export const curso = "Diseño de Interfaces";

export const estudiantes = [
    { nombre: "Ana", notas: [16, 18, 15] },
    { nombre: "Luis", notas: [12, 10, 14] },
    { nombre: "Rosa", notas: [19, 17, 20] }
];

// Spread de objeto y de arreglo
export const nuevo = { ...estudiantes[0], nombre: "Ana María" };
export const todos = [...estudiantes, nuevo];

// Exportación por defecto: permite importar el arreglo principal sin llaves
export default estudiantes;
