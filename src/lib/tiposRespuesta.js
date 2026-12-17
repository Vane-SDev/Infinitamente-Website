import {
  evaluarCasilleros,
  evaluarComparacion,
  evaluarEntre,
  evaluarFraccion,
  evaluarIdentificar,
  evaluarMixta,
  evaluarPintar,
  evaluarPlanteo,
  normalizarOperador,
  parsearFraccion,
  sonEquivalentes,
} from "./fracciones";
import {
  evaluarDesigualdad,
  evaluarExpresionLetras,
  evaluarOpcion,
  evaluarPlanteoEcuaciones,
  evaluarSolucion,
  evaluarVariasSoluciones,
  letraDe,
} from "./ecuaciones";
import { totalPartes } from "./figuras";
import { textoFraccion, valorDeMarca } from "./recta";

// Cada tipo de respuesta decide:
// - entrada: qué ve el alumno para responder ("texto", "pintar", "completar",
//   "comparar", "planteo", "recta", "elegir" o "ecuaciones").
// - valorInicial (o una función que lo arma según el ejercicio) y
//   evaluar(valor, ejercicio): cómo se corrige.
// - mostrar(valor, ejercicio): cómo se nombra la respuesta en los mensajes.
// - mensajesEquivalente: qué decir cuando vale lo mismo pero está mal escrita.
// - textoCorrecto y textoIncorrecto (opcionales): mensajes propios del tipo.
// - incluyeOperacion / incluyeGrafico (opcionales): la entrada ya muestra la
//   cuenta o la figura, así que no se dibujan aparte.
// - pasos (opcional): si el ejercicio se resuelve en varios pasos, una función
//   que devuelve la lista de pasos, cada uno con los mismos campos que un tipo
//   más sus pistas. Ver "plantear".
// - plantilla y etiquetas (opcionales): para "completar", la cuenta con
//   casilleros cuando no es la operación del ejercicio (ej: "x = □  y = □").
// Para un tipo nuevo se agrega una entrada acá y el componente Ejercicio no
// cambia.
//
// Errores frecuentes: si un ejercicio tiene erroresFrecuentes
// ({ "31/3": "Revisá el +5…" }) y la corrección devuelve esa clave, se
// muestra ese mensaje en lugar del genérico.

const mensajesFormato = {
  vacio: "Escribí tu respuesta antes de comprobar.",
  denominadorCero:
    "El denominador no puede ser 0. Revisá el número de abajo de la fracción.",
};

const sinSimplificar = (valor) =>
  `¡Vas bien! ${valor} es equivalente al resultado. ¿Se puede simplificar? Escribila en su forma más simple.`;

const tipoTexto = {
  entrada: "texto",
  valorInicial: "",
  mostrar: (valor) => valor.trim(),
};

const tiposRespuesta = {
  fraccion: {
    ...tipoTexto,
    evaluar: (valor, ejercicio) => evaluarFraccion(valor, ejercicio.respuesta),
    placeholder: "Ej: 3/4 o 2",
    ayudaFormato: 'Escribí una fracción como "3/4" o un número entero como "2".',
    mensajesError: {
      ...mensajesFormato,
      formato:
        'No reconozco ese formato. Escribí una fracción como "3/4" o un número entero como "2".',
    },
    mensajesEquivalente: {
      sinSimplificar,
      mixta: (valor) =>
        `Está bien, ${valor} vale lo mismo, pero escribilo como fracción: una sola fracción, con el numerador más grande que el denominador.`,
    },
  },

  mixta: {
    ...tipoTexto,
    evaluar: (valor, ejercicio) => evaluarMixta(valor, ejercicio.respuesta),
    placeholder: "Ej: 2 1/3",
    ayudaFormato:
      'Escribí el entero, un espacio y la fracción, como "2 1/3".',
    mensajesError: {
      ...mensajesFormato,
      formato:
        'No reconozco ese formato. Escribí el entero, un espacio y la fracción, como "2 1/3".',
    },
    mensajesEquivalente: {
      sinSimplificar: (valor) =>
        `¡Vas bien! ${valor} vale lo mismo, pero la fracción se puede simplificar. Escribila en su forma más simple.`,
      impropia: (valor) =>
        `Está bien, ${valor} vale lo mismo, pero escribilo como número mixto: el entero, un espacio y la fracción.`,
      parteImpropia: (valor) =>
        `¡Vas bien! ${valor} vale lo mismo, pero en un número mixto la fracción tiene que ser menor que 1. ¿Podés sacar otro entero?`,
    },
  },

  identificar: {
    ...tipoTexto,
    evaluar: (valor, ejercicio) => evaluarIdentificar(valor, ejercicio.respuesta),
    placeholder: "Ej: 3/4",
    ayudaFormato:
      'Escribí la fracción como "3/4": arriba las partes pintadas, abajo el total de partes.',
    mensajesError: {
      ...mensajesFormato,
      formato:
        'No reconozco ese formato. Escribí la fracción como "3/4": arriba las partes pintadas, abajo el total de partes.',
    },
    mensajesEquivalente: {
      otraEquivalente: (valor) =>
        `${valor} vale lo mismo, pero no es lo que muestra la figura. Contá en cuántas partes iguales está dividida y cuántas están pintadas.`,
    },
  },

  pintar: {
    entrada: "pintar",
    incluyeGrafico: true, // la figura es la entrada, no se muestra aparte
    valorInicial: [],
    evaluar: (pintadas, ejercicio) =>
      evaluarPintar(pintadas.length, totalPartes(ejercicio.grafico), ejercicio.respuesta),
    mostrar: (pintadas, ejercicio) =>
      `${pintadas.length}/${totalPartes(ejercicio.grafico)}`,
    textoCorrecto: (texto, ejercicio) =>
      texto === ejercicio.respuesta
        ? `¡Excelente! Pintaste ${texto}.`
        : `¡Excelente! Pintaste ${texto}, que es lo mismo que ${ejercicio.respuesta}.`,
    ayudaFormato: "Tocá una parte para pintarla y otra vez para despintarla.",
    mensajesError: {
      vacio: "Pintá al menos una parte antes de comprobar.",
    },
    mensajesEquivalente: {},
  },

  completar: {
    entrada: "completar",
    incluyeOperacion: true, // la cuenta con casilleros es la entrada
    valorInicial: (ejercicio) =>
      Array.from(ejercicio.operacion.matchAll(/□/g), () => ""),
    evaluar: (valores, ejercicio) => evaluarCasilleros(valores, ejercicio.respuesta),
    mostrar: (valores) => valores.join(", "),
    textoCorrecto: () => "¡Excelente! Completaste bien la cuenta.",
    textoIncorrecto: (evaluacion, valores) =>
      valores.length > 1 && evaluacion.casillerosMal
        ? "Revisá los casilleros marcados en rojo."
        : "",
    ayudaFormato: "Escribí un número entero en cada casillero.",
    mensajesError: {
      vacio: "Completá todos los casilleros antes de comprobar.",
      formato: "En cada casillero va un número entero, sin barras ni letras.",
    },
    mensajesEquivalente: {},
  },

  // Escribir cualquier fracción entre las dos de "entre" (ej: ["2/5", "3/7"]).
  // "respuesta" es solo un ejemplo para la resolución.
  entre: {
    ...tipoTexto,
    evaluar: (valor, ejercicio) => evaluarEntre(valor, ejercicio.entre),
    placeholder: "Ej: 5/12",
    ayudaFormato: 'Escribí una fracción como "5/12". Hay muchas respuestas posibles.',
    textoCorrecto: (texto, ejercicio) =>
      `¡Excelente! ${texto} está entre ${ejercicio.entre[0]} y ${ejercicio.entre[1]}.`,
    textoIncorrecto: (evaluacion) =>
      evaluacion.motivo === "igualAlBorde"
        ? "Tiene que estar entre las dos, no puede ser igual a una de ellas."
        : "",
    mensajesError: {
      ...mensajesFormato,
      formato: 'No reconozco ese formato. Escribí una fracción como "5/12".',
    },
    mensajesEquivalente: {},
  },

  // Tocar la marca de la recta numérica donde va la fracción de "respuesta".
  ubicar: {
    entrada: "recta",
    incluyeGrafico: true, // la recta es la entrada, no se muestra aparte
    valorInicial: null,
    evaluar: (marca, ejercicio) => {
      if (marca === null) return { resultado: "invalido", error: "vacio" };
      return sonEquivalentes(valorDeMarca(ejercicio.recta, marca), parsearFraccion(ejercicio.respuesta))
        ? { resultado: "correcto" }
        : { resultado: "incorrecto" };
    },
    mostrar: (marca, ejercicio) =>
      marca === null ? "" : textoFraccion(valorDeMarca(ejercicio.recta, marca)),
    textoCorrecto: (texto) => `¡Excelente! Ahí va ${texto}.`,
    ayudaFormato: "Tocá la marca de la recta y después Comprobar.",
    mensajesError: {
      vacio: "Tocá una marca de la recta antes de comprobar.",
    },
    mensajesEquivalente: {},
  },

  comparar: {
    entrada: "comparar",
    incluyeOperacion: true, // las fracciones con el casillero son la entrada
    valorInicial: "",
    evaluar: (signo, ejercicio) => evaluarComparacion(signo, ejercicio.respuesta),
    mostrar: (signo, ejercicio) => ejercicio.operacion.replace("□", signo),
    textoCorrecto: (texto) => `¡Excelente! ${texto}.`,
    ayudaFormato: "Elegí el signo que va en el casillero y tocá Comprobar.",
    mensajesError: {
      vacio: "Elegí un signo antes de comprobar.",
    },
    mensajesEquivalente: {},
  },

  // Dos pasos: primero armar la cuenta del problema, después resolverla.
  // Las operaciones del menú salen de planteo.operadores (por defecto + y −).
  plantear: {
    pasos: (ejercicio) => {
      const { a, operador, b, operadores = ["+", "-"] } = ejercicio.planteo;
      const signo = normalizarOperador(operador);
      const cuenta = `${a} ${signo === "-" ? "−" : signo} ${b}`;
      return [
        {
          titulo: "Paso 1: armá la cuenta",
          entrada: "planteo",
          operadores,
          valorInicial: { a: { n: "", d: "" }, operador: "", b: { n: "", d: "" } },
          evaluar: (valor) => evaluarPlanteo(valor, ejercicio.planteo),
          mostrar: () => "",
          textoCorrecto: () => "¡Bien planteado! Ahora resolvé la cuenta.",
          textoAgotado: `Esta vez no salió, pero no pasa nada. La cuenta es ${cuenta}. Ahora resolvela.`,
          alAgotar: "continuar",
          pistas: ejercicio.pistasPlanteo,
          ayudaFormato:
            "Escribí las dos fracciones del problema y elegí la operación.",
          mensajesError: {
            vacio: "Completá las dos fracciones y elegí la operación antes de comprobar.",
            formato: "En cada casillero va un número entero, sin barras ni letras.",
          },
          mensajesEquivalente: {},
        },
        {
          ...tiposRespuesta.fraccion,
          titulo: "Paso 2: resolvé la cuenta",
          operacion: cuenta,
          pistas: ejercicio.pistas,
        },
      ];
    },
  },

  // --- Ecuaciones ---

  // Una solución: acepta "7", "x = 7", fracciones, mixtos y decimales con coma.
  solucion: {
    ...tipoTexto,
    evaluar: evaluarSolucion,
    placeholder: "Ej: x = 7",
    ayudaFormato: (ejercicio) =>
      `Escribí el valor de ${letraDe(ejercicio)}, como "7", "${letraDe(ejercicio)} = 7" o "3/4". Si es negativo, con el menos adelante.`,
    mensajesError: {
      ...mensajesFormato,
      formato: 'No reconozco ese formato. Escribí solo el número, como "7", "−2" o "3/4".',
      otraLetra: "Usá la misma letra que tiene la ecuación.",
    },
    mensajesEquivalente: { sinSimplificar },
  },

  // Dos soluciones (x² = 49): "7 y −7", "±7" o "7, −7", en cualquier orden.
  variasSoluciones: {
    ...tipoTexto,
    evaluar: evaluarVariasSoluciones,
    placeholder: "Ej: 3 y −3",
    ayudaFormato: 'Escribí las soluciones separadas por "y", como "3 y −3", o con ±, como "±3".',
    textoCorrecto: (texto) => `¡Excelente! Encontraste las dos soluciones: ${texto}.`,
    mensajesError: {
      ...mensajesFormato,
      formato: 'No reconozco ese formato. Escribí los números separados por "y", como "3 y −3".',
      otraLetra: "Usá la misma letra que tiene la ecuación.",
    },
    mensajesEquivalente: {
      faltaUna: (valor) =>
        `¡Vas bien! ${valor} es solución, pero no es la única. ¿Qué otro número cumple?`,
    },
  },

  // Inecuaciones: "x < 5", "x ≤ −3" (con <= y >= para ≤ y ≥). También
  // vale escrita al revés: "5 > x".
  desigualdad: {
    ...tipoTexto,
    mostrar: (valor) => valor.trim().replace(/<=/g, "≤").replace(/>=/g, "≥").replace(/-/g, "−"),
    evaluar: evaluarDesigualdad,
    placeholder: "Ej: x < 5",
    ayudaFormato: (ejercicio) =>
      `Escribí la letra, el signo y el número, como "${letraDe(ejercicio)} < 5". Para ≤ escribí <=, y para ≥ escribí >=.`,
    textoCorrecto: (texto) => `¡Excelente! La solución es ${texto}: todos esos números cumplen.`,
    mensajesError: {
      ...mensajesFormato,
      formato: 'No reconozco ese formato. Escribí la letra, el signo y el número, como "x < 5" o "x >= −3".',
      conIgual: "La solución de una inecuación no es un solo número: usá un signo de desigualdad (<, >, <= o >=).",
      otraLetra: "Usá la misma letra que tiene la inecuación.",
    },
    mensajesEquivalente: { sinSimplificar },
  },

  // Del lenguaje coloquial al simbólico: "2x + 5" (vale "5 + 2x").
  expresionLetras: {
    ...tipoTexto,
    evaluar: evaluarExpresionLetras,
    placeholder: "Ej: 3x − 1",
    ayudaFormato: 'Escribí la expresión con la letra x, como "3x − 1". Para multiplicar no hace falta el signo: 3x es 3 por x.',
    textoCorrecto: (texto) => `¡Excelente! ${texto} es correcto.`,
    mensajesError: {
      ...mensajesFormato,
      formato: 'No reconozco esa expresión. Escribila con números, la x y los signos + − · /, como "3x − 1".',
      conIgual: "Acá no va el signo =: es una expresión, no una ecuación.",
      otraLetra: "Usá la letra x para el número.",
    },
    mensajesEquivalente: {},
  },

  // Sistemas de dos ecuaciones: un casillero para cada letra. Las letras
  // salen de "incognitas" (por defecto x e y).
  sistema: {
    entrada: "completar",
    incluyeOperacion: true,
    plantilla: (ejercicio) =>
      (ejercicio.incognitas ?? ["x", "y"]).map((letra) => `${letra} = □`).join("   "),
    etiquetas: (ejercicio) =>
      (ejercicio.incognitas ?? ["x", "y"]).map((letra) => `Valor de ${letra}`),
    valorInicial: (ejercicio) => (ejercicio.incognitas ?? ["x", "y"]).map(() => ""),
    evaluar: (valores, ejercicio) => evaluarCasilleros(valores, ejercicio.respuesta),
    mostrar: (valores, ejercicio) =>
      (ejercicio.incognitas ?? ["x", "y"]).map((letra, i) => `${letra} = ${valores[i]}`).join(", "),
    textoCorrecto: (texto) => `¡Excelente! ${texto}.`,
    textoIncorrecto: (evaluacion) =>
      evaluacion.casillerosMal?.length === 1 ? "Uno de los dos valores está bien: revisá el marcado en rojo." : "",
    ayudaFormato: "Escribí el valor de cada letra. Si es negativo, con el menos adelante.",
    mensajesError: {
      vacio: "Completá los dos valores antes de comprobar.",
      formato: "En cada casillero va un número entero, sin barras ni letras.",
    },
    mensajesEquivalente: {},
  },

  // Elegir entre opciones con botones (ejercicio.opciones).
  elegir: {
    entrada: "elegir",
    valorInicial: "",
    evaluar: evaluarOpcion,
    mostrar: (opcion) => opcion,
    textoCorrecto: (texto) => `¡Excelente! La respuesta es: ${texto.toLowerCase()}.`,
    ayudaFormato: "Elegí una opción y tocá Comprobar.",
    mensajesError: {
      vacio: "Elegí una opción antes de comprobar.",
    },
    mensajesEquivalente: {},
  },

  // Dos pasos: primero escribir la ecuación (o las dos del sistema) del
  // problema, después resolverla. "planteo" es la lista de ecuaciones y
  // "tipoResultado" el tipo del paso 2 (solucion, variasSoluciones o sistema).
  plantearEcuacion: {
    pasos: (ejercicio) => {
      const sistema = ejercicio.planteo.length > 1;
      const letras = [...new Set(ejercicio.planteo.join(" ").match(/[a-z]/g))];
      const ecuaciones = sistema
        ? `${ejercicio.planteo[0]} y ${ejercicio.planteo[1]}`
        : ejercicio.planteo[0];
      const resultado = tiposRespuesta[ejercicio.tipoResultado ?? "solucion"];
      return [
        {
          titulo: sistema ? "Paso 1: escribí las ecuaciones" : "Paso 1: escribí la ecuación",
          entrada: "ecuaciones",
          valorInicial: ejercicio.planteo.map(() => ""),
          evaluar: (valores) => evaluarPlanteoEcuaciones(valores, ejercicio.planteo),
          mostrar: () => "",
          textoCorrecto: () =>
            sistema ? "¡Bien planteado! Ahora resolvé el sistema." : "¡Bien planteado! Ahora resolvé la ecuación.",
          textoIncorrecto: (evaluacion, valores) =>
            valores.length > 1 && evaluacion.casillerosMal?.length === 1
              ? "Una de las dos está bien: revisá la marcada en rojo."
              : "",
          textoAgotado: `Esta vez no salió, pero no pasa nada. ${sistema ? "Las ecuaciones son" : "La ecuación es"} ${ecuaciones}. Ahora resolvé${sistema ? " el sistema" : "la"}.`,
          alAgotar: "continuar",
          pistas: ejercicio.pistasPlanteo,
          placeholder: sistema ? `Ej: ${letras[0]} + ${letras[1]} = 5` : `Ej: 2${letras[0]} + 1 = 9`,
          ayudaFormato: sistema
            ? `Escribí una ecuación en cada renglón, con las letras ${letras.join(" y ")}.`
            : `Escribí la ecuación con la letra ${letras[0]}, como "2${letras[0]} + 1 = 9".`,
          mensajesError: {
            vacio: sistema ? "Escribí las dos ecuaciones antes de comprobar." : "Escribí la ecuación antes de comprobar.",
            sinIgual: "Una ecuación tiene un signo = (uno solo) entre los dos miembros.",
            formato: 'No reconozco esa ecuación. Usá números, letras y los signos + − · / ( ) =, como "2x + 1 = 9".',
            otraLetra: `Usá ${letras.length > 1 ? `las letras ${letras.join(" y ")}` : "una sola letra"}.`,
          },
          mensajesEquivalente: {},
        },
        {
          ...resultado,
          titulo: sistema ? "Paso 2: resolvé el sistema" : "Paso 2: resolvé la ecuación",
          ...(sistema ? { sistema: ejercicio.planteo } : { operacion: ejercicio.planteo[0] }),
          pistas: ejercicio.pistas,
        },
      ];
    },
  },
};

// Si la respuesta es un error frecuente del ejercicio, su mensaje propio
// reemplaza al genérico del tipo.
function conErroresFrecuentes(paso, ejercicio) {
  const errores = ejercicio.erroresFrecuentes;
  if (!errores) return paso;
  return {
    ...paso,
    textoIncorrecto: (evaluacion, valor) =>
      errores[evaluacion.clave] ?? paso.textoIncorrecto?.(evaluacion, valor) ?? "",
  };
}

// Los pasos de un ejercicio. Los tipos comunes tienen un solo paso.
export function pasosDelEjercicio(ejercicio) {
  const tipo = tiposRespuesta[ejercicio.tipoRespuesta];
  const pasos = tipo.pasos ? tipo.pasos(ejercicio) : [{ ...tipo, pistas: ejercicio.pistas }];
  return pasos.map((paso) =>
    conErroresFrecuentes(
      typeof paso.ayudaFormato === "function"
        ? { ...paso, ayudaFormato: paso.ayudaFormato(ejercicio) }
        : paso,
      ejercicio,
    ),
  );
}

export default tiposRespuesta;
