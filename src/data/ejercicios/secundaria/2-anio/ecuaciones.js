// Ecuaciones de 2° año. Método de Vane: equilibrar la ecuación (la misma
// operación en los dos miembros). Nunca "pasa restando".
const CONTEXTO = "¿Cuánto vale x? Si es negativo, poné el menos adelante.";

const ecuaciones = {
  slug: "ecuaciones",
  nombre: "Ecuaciones",
  descripcion:
    "Enteros y fracciones, x en los dos miembros, distributiva, denominadores, casos especiales y problemas.",
  ejercicios: [
    {
      id: "ecuaciones-2-anio-fraccion-igual-fraccion",
      nivel: "secundaria",
      tema: "Ecuaciones",
      contexto: CONTEXTO,
      operacion: "(x + 1)/4 = (x − 2)/3",
      tipoRespuesta: "solucion",
      respuesta: "11",
      pistas: [
        "Para sacar los denominadores, multiplicá los dos miembros por 12 (el mcm de 4 y 3).",
        "12 · (x + 1)/4 = 3(x + 1) y 12 · (x − 2)/3 = 4(x − 2). Queda 3x + 3 = 4x − 8.",
      ],
      resolucion: [
        "3(x + 1) = 4(x − 2) → 3x + 3 = 4x − 8",
        "Restamos 3x y sumamos 8 en los dos miembros: 11 = x",
        "Verificamos: 12/4 = 3 y 9/3 = 3. ✓",
      ],
    },
    {
      id: "ecuaciones-2-anio-decimales",
      nivel: "secundaria",
      tema: "Ecuaciones",
      contexto: CONTEXTO,
      operacion: "0,5x + 1,2 = 2,7",
      tipoRespuesta: "solucion",
      respuesta: "3",
      pistas: [
        "Igual que con enteros: restá 1,2 en los dos miembros.",
        "0,5x = 1,5. Pensá: ¿la mitad de qué número es 1,5?",
      ],
      resolucion: [
        "0,5x + 1,2 − 1,2 = 2,7 − 1,2 → 0,5x = 1,5",
        "Dividimos los dos miembros por 0,5: x = 3",
        "Verificamos: 0,5 · 3 + 1,2 = 2,7. ✓",
      ],
    },
    {
      id: "ecuaciones-2-anio-infinitas",
      nivel: "secundaria",
      tema: "Ecuaciones",
      contexto: "¿Cuántas soluciones tiene esta ecuación?",
      operacion: "2(x + 3) = 2x + 6",
      tipoRespuesta: "elegir",
      opciones: ["Una solución", "Ninguna", "Infinitas"],
      respuesta: "Infinitas",
      pistas: [
        "Aplicá la distributiva en el miembro de la izquierda y compará los dos miembros.",
        "2x + 6 = 2x + 6: los dos miembros son iguales. ¿Probaste con varios números?",
      ],
      resolucion: [
        "2(x + 3) = 2x + 6",
        "Si restamos 2x y 6 en los dos miembros queda 0 = 0, que es verdadero para cualquier x.",
        "Tiene infinitas soluciones.",
      ],
    },
    {
      id: "ecuaciones-2-anio-problema-edades",
      nivel: "secundaria",
      tema: "Ecuaciones",
      contexto:
        "Una mamá tiene 24 años más que su hijo. Dentro de 6 años, va a tener el triple de la edad de su hijo. ¿Cuántos años tiene el hijo hoy?",
      tipoRespuesta: "plantearEcuacion",
      planteo: ["x + 30 = 3(x + 6)"],
      respuesta: "6",
      pistasPlanteo: [
        "Hoy el hijo tiene x y la mamá x + 24. Dentro de 6 años, sumale 6 a cada uno.",
        "Mamá dentro de 6 años: x + 30. Hijo: x + 6. La de la mamá es el triple.",
      ],
      pistas: [
        "Distributiva: x + 30 = 3x + 18.",
        "Restá x y restá 18 en los dos miembros: 30 − 18 = 3x − x.",
      ],
      resolucion: [
        "x + 30 = 3x + 18",
        "30 − 18 = 3x − x → 12 = 2x → x = 6",
        "Hoy: hijo 6 y mamá 30. En 6 años: 12 y 36, y 36 = 3 · 12. ✓",
      ],
    },
  ],
};

export default ecuaciones;
