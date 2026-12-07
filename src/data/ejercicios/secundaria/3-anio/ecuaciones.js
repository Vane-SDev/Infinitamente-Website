// Ecuaciones de 3° año. Método de Vane: equilibrar la ecuación (la misma
// operación en los dos miembros). Nunca "pasa restando".
const CONTEXTO_DOS = 'Encontrá todas las soluciones. Escribilas separadas por "y", como "3 y −3".';

const ecuaciones = {
  slug: "ecuaciones",
  nombre: "Ecuaciones",
  descripcion:
    "Denominadores, ecuaciones con potencias y raíces, sistemas de dos ecuaciones y problemas.",
  ejercicios: [
    {
      id: "ecuaciones-3-anio-cuadrado",
      nivel: "secundaria",
      tema: "Ecuaciones",
      contexto: CONTEXTO_DOS,
      operacion: "x² = 49",
      tipoRespuesta: "variasSoluciones",
      respuesta: ["7", "-7"],
      pistas: [
        "¿Qué número multiplicado por sí mismo da 49? Hay dos.",
        "7 · 7 = 49, pero también (−7) · (−7) = 49.",
      ],
      resolucion: ["x = √49 o x = −√49", "x = 7 o x = −7"],
    },
    {
      id: "ecuaciones-3-anio-parentesis-cuadrado",
      nivel: "secundaria",
      tema: "Ecuaciones",
      contexto: CONTEXTO_DOS,
      operacion: "(x − 1)² = 16",
      tipoRespuesta: "variasSoluciones",
      respuesta: ["5", "-3"],
      erroresFrecuentes: {
        "-5 y 5": "El ± va en el paréntesis: x − 1 = 4 o x − 1 = −4.",
      },
      pistas: [
        "Lo que está dentro del paréntesis, elevado al cuadrado, da 16. ¿Cuánto puede valer el paréntesis?",
        "x − 1 = 4 o x − 1 = −4.",
      ],
      resolucion: [
        "x − 1 = 4 o x − 1 = −4",
        "Sumamos 1 en los dos miembros de cada una: x = 5 o x = −3",
      ],
    },
    {
      id: "ecuaciones-3-anio-sistema-sustitucion",
      nivel: "secundaria",
      tema: "Ecuaciones",
      contexto: "Resolvé el sistema: ¿cuánto valen x e y?",
      sistema: ["y = 2x − 1", "3x + y = 14"],
      tipoRespuesta: "sistema",
      respuesta: ["3", "5"],
      pistas: [
        "La y ya está sola: reemplazala en la segunda ecuación.",
        "3x + (2x − 1) = 14 → 5x − 1 = 14.",
      ],
      resolucion: [
        "3x + (2x − 1) = 14 → 5x − 1 = 14",
        "Sumamos 1 y dividimos por 5 en los dos miembros: x = 3",
        "y = 2 · 3 − 1 = 5. Verificamos: 3 · 3 + 5 = 14. ✓",
      ],
    },
    {
      id: "ecuaciones-3-anio-problema-cine",
      nivel: "secundaria",
      tema: "Ecuaciones",
      contexto:
        "En el cine, 2 entradas de adulto y 3 de menor cuestan $9000, y 1 de adulto y 2 de menor cuestan $5000. ¿Cuánto cuesta cada entrada? Usá a para la de adulto y m para la de menor.",
      tipoRespuesta: "plantearEcuacion",
      tipoResultado: "sistema",
      incognitas: ["a", "m"],
      planteo: ["2a + 3m = 9000", "a + 2m = 5000"],
      respuesta: ["3000", "1000"],
      pistasPlanteo: [
        "Llamá a al precio de adulto y m al de menor.",
        "Cada compra es una ecuación: 2 de adulto y 3 de menor son 2a + 3m.",
      ],
      pistas: [
        "En la segunda, dejá la a sola: a = 5000 − 2m.",
        "Reemplazá en la primera: 2(5000 − 2m) + 3m = 9000.",
      ],
      resolucion: [
        "a = 5000 − 2m",
        "2(5000 − 2m) + 3m = 9000 → 10000 − m = 9000 → m = 1000",
        "a = 5000 − 2000 = 3000. Verificamos: 2 · 3000 + 3 · 1000 = 9000. ✓",
      ],
    },
    {
      id: "ecuaciones-3-anio-problema-cuadrado",
      nivel: "secundaria",
      tema: "Ecuaciones",
      contexto: "El cuadrado de un número, menos 11, da 25. ¿Qué números cumplen?",
      tipoRespuesta: "plantearEcuacion",
      tipoResultado: "variasSoluciones",
      planteo: ["x² − 11 = 25"],
      respuesta: ["6", "-6"],
      pistasPlanteo: ['"El cuadrado de un número" es x².', '"Menos 11, da 25": − 11 = 25.'],
      pistas: ["Sumá 11 en los dos miembros: x² = 36.", "Acordate de que hay dos números."],
      resolucion: ["x² − 11 + 11 = 25 + 11 → x² = 36", "x = 6 o x = −6"],
    },
  ],
};

export default ecuaciones;
