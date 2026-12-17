import {
  leerEcuacion,
  leerExpresionAlgebraica,
  leerNumero,
  leerRacional,
  mismaExpresion,
  mismoPlanteo,
  racionalesIguales,
  textoRacional,
} from "./algebra";

// Correcciones de los ejercicios de ecuaciones. Devuelven lo mismo que las
// de fracciones ({ resultado: "correcto" | "incorrecto" | "invalido" |
// "equivalente" }). Cuando la respuesta está mal, devuelven también una
// "clave" (la respuesta escrita de una sola forma: "31/3", "−5 y 5") para
// buscar si es un error frecuente con mensaje propio.

// La letra de la ecuación: la primera que aparece en la operación o en el
// planteo (x si no hay).
export function letraDe(ejercicio) {
  return (ejercicio.operacion ?? ejercicio.planteo?.[0] ?? "").match(/[a-z]/)?.[0] ?? "x";
}

// Una solución: "7", "x = 7", "22/5", "4 2/5", "4,4" o "−5".
export function evaluarSolucion(texto, ejercicio) {
  const alumno = leerNumero(texto, letraDe(ejercicio));
  if (alumno.error) return { resultado: "invalido", error: alumno.error };
  if (!racionalesIguales(alumno.valor, leerRacional(ejercicio.respuesta))) {
    return { resultado: "incorrecto", clave: textoRacional(alumno.valor) };
  }
  return alumno.simplificada
    ? { resultado: "correcto" }
    : { resultado: "equivalente", motivo: "sinSimplificar" };
}

// Varias soluciones separadas por "y", "o", "," o ";", o con ±:
// "7 y −7", "x = 7 o x = −7", "±7", "7, −7". El orden no importa.
export function leerVariasSoluciones(texto, letra) {
  let limpio = texto.trim().toLowerCase().replace(/[−–]/g, "-").replace(/(\d),(\d)/g, "$1.$2");
  if (limpio === "") return { error: "vacio" };

  const masMenos = limpio.match(/^(?:[a-z]\s*=\s*)?(?:±|\+-|\+\/-|-\+)\s*(.+)$/);
  if (masMenos) limpio = `${masMenos[1]} y -${masMenos[1]}`;

  const partes = limpio.split(/\s*(?:[,;]|\by\b|\bo\b)\s*/).filter(Boolean);
  const valores = [];
  for (const parte of partes) {
    const numero = leerNumero(parte.replace(/^([a-z])\d\s*=/, "$1 ="), letra);
    if (numero.error) return { error: numero.error === "vacio" ? "formato" : numero.error };
    if (!valores.some((v) => racionalesIguales(v, numero.valor))) valores.push(numero.valor);
  }
  return { valores };
}

const claveDeValores = (valores) =>
  [...valores]
    .sort((a, b) => a.n / a.d - b.n / b.d)
    .map(textoRacional)
    .join(" y ");

// Ecuaciones con dos soluciones (x² = 49 → 7 y −7). Si escribe una sola y es
// correcta, no descuenta intento: le avisa que falta la otra.
export function evaluarVariasSoluciones(texto, ejercicio) {
  const alumno = leerVariasSoluciones(texto, letraDe(ejercicio));
  if (alumno.error) return { resultado: "invalido", error: alumno.error };

  const esperadas = ejercicio.respuesta.map(leerRacional);
  const correctas = alumno.valores.filter((v) => esperadas.some((e) => racionalesIguales(v, e)));
  const clave = claveDeValores(alumno.valores);

  if (correctas.length !== alumno.valores.length) return { resultado: "incorrecto", clave };
  if (correctas.length === esperadas.length) return { resultado: "correcto" };
  return { resultado: "equivalente", motivo: "faltaUna" };
}

// Pasar del lenguaje coloquial al simbólico: "2x + 5" vale también como
// "5 + 2x" o "2·x + 5" (cualquier forma que dé lo mismo para todo x).
export function evaluarExpresionLetras(texto, ejercicio) {
  if (texto.trim() === "") return { resultado: "invalido", error: "vacio" };
  if (texto.includes("=")) return { resultado: "invalido", error: "conIgual" };
  const alumno = leerExpresionAlgebraica(texto);
  if (!alumno) return { resultado: "invalido", error: "formato" };
  const esperada = leerExpresionAlgebraica(ejercicio.respuesta);
  const letra = [...esperada.letras][0];
  if ([...alumno.letras].some((l) => l !== letra)) return { resultado: "invalido", error: "otraLetra" };
  return mismaExpresion(alumno, esperada) ? { resultado: "correcto" } : { resultado: "incorrecto" };
}

// Si la ecuación esperada tiene una sola letra y el alumno usó otra
// (n en vez de x), se cambia para comparar: la letra la elige quien plantea.
function conLetraDe(texto, esperada) {
  const usada = new Set(texto.toLowerCase().match(/[a-z]/g) ?? []);
  if (esperada.letras.size !== 1 || usada.size !== 1) return texto;
  const [de] = usada;
  const [a] = esperada.letras;
  return texto.toLowerCase().replaceAll(de, a);
}

// Plantear un problema con una o dos ecuaciones (sistemas). Vale cualquier
// forma del mismo planteo ("7 + 3x = 40", "3x = 33"), en cualquier orden si
// son dos. Devuelve qué renglones están mal para marcarlos.
export function evaluarPlanteoEcuaciones(textos, esperadasTexto) {
  if (textos.some((t) => t.trim() === "")) return { resultado: "invalido", error: "vacio" };
  if (textos.some((t) => (t.match(/=/g) ?? []).length !== 1)) {
    return { resultado: "invalido", error: "sinIgual" };
  }

  const esperadas = esperadasTexto.map(leerEcuacion);
  const letras = new Set(esperadas.flatMap((e) => [...e.letras]));
  const alumno = textos.map((t) => leerEcuacion(conLetraDe(t, esperadas[0])));
  if (alumno.some((e) => !e)) return { resultado: "invalido", error: "formato" };
  if (alumno.some((e) => [...e.letras].some((l) => !letras.has(l)))) {
    return { resultado: "invalido", error: "otraLetra" };
  }

  // Cada ecuación del alumno tiene que ser una de las nuestras, sin repetir.
  const usadas = new Set();
  const renglonesMal = [];
  alumno.forEach((ecuacion, i) => {
    const j = esperadas.findIndex((e, k) => !usadas.has(k) && mismoPlanteo(ecuacion, e));
    if (j === -1) renglonesMal.push(i);
    else usadas.add(j);
  });
  return renglonesMal.length === 0
    ? { resultado: "correcto" }
    : { resultado: "incorrecto", casillerosMal: renglonesMal };
}

// Elegir una opción con botones.
export function evaluarOpcion(opcion, ejercicio) {
  if (opcion === "") return { resultado: "invalido", error: "vacio" };
  return opcion === ejercicio.respuesta
    ? { resultado: "correcto" }
    : { resultado: "incorrecto", clave: opcion };
}

// Inecuaciones: "x < 5", "x <= -3", "x ≤ −3" o dado vuelta, "5 > x".
// La clave lleva el signo y el valor ("x ≥ -3") para los errores frecuentes.
const DAR_VUELTA = { "<": ">", ">": "<", "≤": "≥", "≥": "≤" };

export function evaluarDesigualdad(texto, ejercicio) {
  const letra = letraDe(ejercicio);
  const limpio = texto
    .trim()
    .toLowerCase()
    .replace(/<=|=</g, "≤")
    .replace(/>=|=>/g, "≥");
  if (limpio === "") return { resultado: "invalido", error: "vacio" };
  if (/^[^<>≤≥]*=[^<>≤≥]*$/.test(limpio)) return { resultado: "invalido", error: "conIgual" };

  const partes = limpio.match(/^(.+?)\s*([<>≤≥])\s*(.+)$/);
  if (!partes) return { resultado: "invalido", error: "formato" };
  let [, izquierda, signo, derecha] = partes;
  if (/^[a-z]$/.test(derecha) && !/^[a-z]$/.test(izquierda)) {
    [izquierda, derecha] = [derecha, izquierda];
    signo = DAR_VUELTA[signo];
  }
  if (!/^[a-z]$/.test(izquierda)) return { resultado: "invalido", error: "formato" };
  if (izquierda !== letra) return { resultado: "invalido", error: "otraLetra" };

  const numero = leerNumero(derecha, letra);
  if (numero.error) return { resultado: "invalido", error: numero.error === "vacio" ? "formato" : numero.error };

  const esperada = ejercicio.respuesta.replace(/<=/g, "≤").replace(/>=/g, "≥").match(/^[a-z]\s*([<>≤≥])\s*(.+)$/);
  const clave = `${letra} ${signo} ${textoRacional(numero.valor)}`;
  if (signo !== esperada[1] || !racionalesIguales(numero.valor, leerRacional(esperada[2]))) {
    return { resultado: "incorrecto", clave };
  }
  return numero.simplificada ? { resultado: "correcto" } : { resultado: "equivalente", motivo: "sinSimplificar" };
}
