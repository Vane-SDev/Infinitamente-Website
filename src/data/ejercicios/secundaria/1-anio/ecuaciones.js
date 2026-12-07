// Ecuaciones de 1° año. Método de Vane: equilibrar la ecuación (la misma
// operación en los dos miembros, como una balanza). Nunca "pasa restando".
// Cada ejercicio necesita 2 pistas: se muestran después del 1° y del 2° error.
// Al 3° error se muestra la resolución paso a paso.
const CONTEXTO = "¿Cuánto vale x? Podés escribir solo el número o x = …";

const ecuaciones = {
  slug: "ecuaciones",
  nombre: "Ecuaciones",
  descripcion:
    "Del lenguaje coloquial al simbólico, ecuaciones de uno y dos pasos, verificar soluciones y primeros problemas.",
  ejercicios: [
    {
      id: "ecuaciones-1-anio-coloquial",
      nivel: "secundaria",
      tema: "Ecuaciones",
      contexto: 'Escribí con símbolos: "el doble de un número, aumentado en 5". Usá x para el número.',
      tipoRespuesta: "expresionLetras",
      respuesta: "2x + 5",
      pistas: [
        '"El doble de un número" es ese número multiplicado por 2.',
        'El doble de x es 2x. "Aumentado en 5" quiere decir que le sumás 5.',
      ],
      resolucion: ["El doble de x → 2x.", "Aumentado en 5 → 2x + 5."],
    },
    {
      id: "ecuaciones-1-anio-sumando",
      nivel: "secundaria",
      tema: "Ecuaciones",
      contexto: CONTEXTO,
      sabiasQue: {
        titulo: "¿Por qué no decimos que el 9 \"pasa restando\"?",
        parrafos: [
          "Una ecuación es como una balanza en equilibrio: lo que hay a la izquierda del = pesa lo mismo que lo que hay a la derecha.",
          "Nada se cambia de lado. Si a los dos platos les sacás lo mismo, la balanza sigue en equilibrio. Por eso, para dejar la x sola, hacemos la misma operación en los dos miembros: x + 9 − 9 = 23 − 9.",
          "\"Pasa restando\" es un atajo de lo que pasa ahí. Si entendés el equilibrio, no te vas a confundir cuando la ecuación se complique.",
        ],
      },
      operacion: "x + 9 = 23",
      tipoRespuesta: "solucion",
      respuesta: "14",
      pistas: [
        "Queremos la x sola. A la x le están sumando 9: ¿qué operación lo deshace?",
        "Restá 9 en los dos miembros, como sacar el mismo peso de los dos platos de una balanza: así sigue en equilibrio.",
      ],
      resolucion: ["x + 9 − 9 = 23 − 9", "x = 14", "Verificamos: 14 + 9 = 23. ✓"],
    },
    {
      id: "ecuaciones-1-anio-dos-pasos",
      nivel: "secundaria",
      tema: "Ecuaciones",
      contexto: CONTEXTO,
      operacion: "3x + 5 = 26",
      tipoRespuesta: "solucion",
      respuesta: "7",
      erroresFrecuentes: {
        "31/3": "Revisá el +5: para sacarlo de los dos miembros tenés que restar 5, no sumar.",
      },
      pistas: [
        "Primero sacá el +5 restando 5 en los dos miembros; recién después el 3 que multiplica.",
        "3x + 5 − 5 = 26 − 5 → 3x = 21. Ahora dividí los dos miembros por 3.",
      ],
      resolucion: [
        "3x + 5 − 5 = 26 − 5 → 3x = 21",
        "3x ÷ 3 = 21 ÷ 3 → x = 7",
        "Verificamos: 3 · 7 + 5 = 26. ✓",
      ],
    },
    {
      id: "ecuaciones-1-anio-verificar",
      nivel: "secundaria",
      tema: "Ecuaciones",
      contexto: "¿Cuál de estos números es solución de la ecuación?",
      operacion: "3x − 2 = 2x + 1",
      tipoRespuesta: "elegir",
      opciones: ["3", "4", "5"],
      respuesta: "3",
      pistas: [
        "Reemplazá la x por cada número y fijate si los dos miembros dan lo mismo.",
        "Con x = 4: 3 · 4 − 2 = 10 y 2 · 4 + 1 = 9. No son iguales: probá con otro.",
      ],
      resolucion: [
        "Con x = 3: 3 · 3 − 2 = 7 y 2 · 3 + 1 = 7.",
        "Los dos miembros dan 7: x = 3 es solución.",
      ],
    },
    {
      id: "ecuaciones-1-anio-problema-numero",
      nivel: "secundaria",
      tema: "Ecuaciones",
      contexto: "Pensé un número, lo multipliqué por 3 y le sumé 7. Me dio 40. ¿Qué número pensé?",
      tipoRespuesta: "plantearEcuacion",
      planteo: ["3x + 7 = 40"],
      respuesta: "11",
      pistasPlanteo: [
        "Llamá x al número que pensé.",
        '"Lo multipliqué por 3" es 3x, y "le sumé 7" es + 7.',
      ],
      pistas: ["Restá 7 en los dos miembros.", "3x = 33: dividí los dos miembros por 3."],
      resolucion: [
        "3x + 7 − 7 = 40 − 7 → 3x = 33",
        "3x ÷ 3 = 33 ÷ 3 → x = 11",
        "Verificamos: 11 · 3 + 7 = 40. ✓",
      ],
    },
  ],
};

export default ecuaciones;
