import { mcd } from "./fracciones";

// Cuentas con letras para los ejercicios de ecuaciones: leer lo que escribe
// el alumno ("3x + 7 = 40", "2(x + 4)", "x/2 − 3 = x/3", "x² − 11 = 25"),
// calcularlo con fracciones exactas (sin los errores de redondeo de los
// decimales de JavaScript) y comparar ecuaciones.

// --- Números racionales exactos: { n, d } con d > 0 y simplificados ---

const racional = (n, d = 1) => {
  if (d === 0) return null;
  const signo = d < 0 ? -1 : 1;
  const divisor = mcd(n, d) || 1;
  return { n: (signo * n) / divisor, d: (signo * d) / divisor };
};
const sumar = (a, b) => racional(a.n * b.d + b.n * a.d, a.d * b.d);
const restar = (a, b) => racional(a.n * b.d - b.n * a.d, a.d * b.d);
const multiplicar = (a, b) => racional(a.n * b.n, a.d * b.d);
const dividir = (a, b) => (b.n === 0 ? null : racional(a.n * b.d, a.d * b.n));
const iguales = (a, b) => a.n === b.n && a.d === b.d;

function potencia(base, exponente) {
  if (exponente.d !== 1 || Math.abs(exponente.n) > 10) return null;
  let resultado = racional(1);
  for (let i = 0; i < Math.abs(exponente.n); i++) resultado = multiplicar(resultado, base);
  return exponente.n < 0 ? dividir(racional(1), resultado) : resultado;
}

// "1,5" o "1.5" → 3/2
function racionalDeDecimal(texto) {
  const [entero, decimales = ""] = texto.replace(",", ".").split(".");
  const escala = 10 ** decimales.length;
  return racional(Number(entero + decimales), escala);
}

export const textoRacional = ({ n, d }) => (d === 1 ? `${n}` : `${n}/${d}`);

// --- Leer lo que escribe el alumno ---

// Unifica las formas de escribir lo mismo: "−" y "-", "·" "×" y "*", "÷" y
// ":" y "/", superíndices y "^", la coma decimal y corchetes como paréntesis.
export function normalizar(texto) {
  const SUPER = "⁰¹²³⁴⁵⁶⁷⁸⁹";
  return texto
    .toLowerCase()
    .replace(/[−–]/g, "-")
    .replace(/[·×*]/g, "*")
    .replace(/[÷:]/g, "/")
    .replace(/[[{]/g, "(")
    .replace(/[\]}]/g, ")")
    .replace(/(\d),(\d)/g, "$1.$2")
    .replace(/⁻?[⁰¹²³⁴⁵⁶⁷⁸⁹]+/g, (s) =>
      `^${s.startsWith("⁻") ? "-" : ""}${[...s.replace("⁻", "")].map((c) => SUPER.indexOf(c)).join("")}`,
    );
}

function tokenizar(texto) {
  const tokens = [];
  const patron = /\s*(?:(\d+(?:\.\d+)?)|([a-z])|([-+*/^()=]))/y;
  let i = 0;
  while (i < texto.length) {
    if (/^\s*$/.test(texto.slice(i))) break;
    patron.lastIndex = i;
    const m = patron.exec(texto);
    if (!m) return null; // un símbolo que no entendemos
    if (m[1]) tokens.push({ tipo: "numero", valor: racionalDeDecimal(m[1]) });
    else if (m[2]) tokens.push({ tipo: "letra", valor: m[2] });
    else tokens.push({ tipo: "op", valor: m[3] });
    i = patron.lastIndex;
  }
  return tokens;
}

// Árbol de la cuenta. Gramática (de menor a mayor prioridad):
// suma    := producto (("+" | "-") producto)*
// producto:= signo (("*" | "/") signo | signo pegado: 3x, 2(x + 1), x y)*
// signo   := ("-" | "+") signo | pot
// pot     := atomo ("^" signo)?
// atomo   := número | letra | "(" suma ")"
function parsear(tokens) {
  let i = 0;
  const ver = () => tokens[i];
  const es = (valor) => ver()?.tipo === "op" && ver().valor === valor;

  function suma() {
    let nodo = producto();
    while (nodo && (es("+") || es("-"))) {
      const op = tokens[i++].valor;
      const der = producto();
      if (!der) return null;
      nodo = { op, izq: nodo, der };
    }
    return nodo;
  }
  function producto() {
    let nodo = signo();
    while (nodo) {
      if (es("*") || es("/")) {
        const op = tokens[i++].valor;
        const der = signo();
        if (!der) return null;
        nodo = { op, izq: nodo, der };
      } else if (ver()?.tipo === "letra" || ver()?.tipo === "numero" || es("(")) {
        // Multiplicación sin signo: 3x, 2(x + 1), (x + 1)(x − 1)
        const der = pot();
        if (!der) return null;
        nodo = { op: "*", izq: nodo, der };
      } else break;
    }
    return nodo;
  }
  function signo() {
    if (es("-") || es("+")) {
      const op = tokens[i++].valor;
      const valor = signo();
      return valor && (op === "-" ? { op: "neg", valor } : valor);
    }
    return pot();
  }
  function pot() {
    const base = atomo();
    if (base && es("^")) {
      i++;
      const exponente = signo();
      return exponente && { op: "^", izq: base, der: exponente };
    }
    return base;
  }
  function atomo() {
    const token = ver();
    if (!token) return null;
    if (token.tipo === "numero" || token.tipo === "letra") {
      i++;
      return token;
    }
    if (es("(")) {
      i++;
      const adentro = suma();
      if (!adentro || !es(")")) return null;
      i++;
      return adentro;
    }
    return null;
  }

  const arbol = suma();
  return arbol && i === tokens.length ? arbol : null;
}

function calcular(nodo, valores) {
  if (!nodo) return null;
  if (nodo.tipo === "numero") return nodo.valor;
  if (nodo.tipo === "letra") return valores[nodo.valor] ?? null;
  if (nodo.op === "neg") {
    const v = calcular(nodo.valor, valores);
    return v && racional(-v.n, v.d);
  }
  const a = calcular(nodo.izq, valores);
  const b = calcular(nodo.der, valores);
  if (!a || !b) return null;
  return { "+": sumar, "-": restar, "*": multiplicar, "/": dividir, "^": potencia }[nodo.op](a, b);
}

function letrasDe(nodo, letras = new Set()) {
  if (!nodo) return letras;
  if (nodo.tipo === "letra") letras.add(nodo.valor);
  ["izq", "der", "valor"].forEach((lado) => typeof nodo[lado] === "object" && letrasDe(nodo[lado], letras));
  return letras;
}

// Una expresión ("2x + 5") → { arbol, letras } o null si no se entiende.
export function leerExpresionAlgebraica(texto) {
  const tokens = tokenizar(normalizar(texto));
  if (!tokens || tokens.length === 0 || tokens.some((t) => t.tipo === "op" && t.valor === "=")) return null;
  const arbol = parsear(tokens);
  return arbol && { arbol, letras: letrasDe(arbol) };
}

// Una ecuación ("3x + 7 = 40") → { izq, der, letras } o null.
export function leerEcuacion(texto) {
  const lados = normalizar(texto).split("=");
  if (lados.length !== 2) return null;
  const [izq, der] = lados.map((lado) => {
    const tokens = tokenizar(lado);
    return tokens && tokens.length > 0 ? parsear(tokens) : null;
  });
  if (!izq || !der) return null;
  return { izq, der, letras: new Set([...letrasDe(izq), ...letrasDe(der)]) };
}

// --- Comparar ---

// Valores de prueba para las letras: si dos cuentas dan lo mismo en todos
// estos puntos, son la misma cuenta (para las de este nivel alcanza y sobra).
const PRUEBAS = [2, 3, 5, 7, 11, -4, [1, 2], [7, 3], [-5, 6], 13].map((v) =>
  Array.isArray(v) ? racional(v[0], v[1]) : racional(v),
);

function puntosDePrueba(letras) {
  return PRUEBAS.map((_, k) =>
    Object.fromEntries(letras.map((letra, j) => [letra, PRUEBAS[(k + 3 * j) % PRUEBAS.length]])),
  );
}

// izquierda − derecha, en cada punto
function diferencia(ecuacion, valores) {
  const a = calcular(ecuacion.izq, valores);
  const b = calcular(ecuacion.der, valores);
  return a && b ? restar(a, b) : null;
}

// Dos expresiones son iguales si dan lo mismo para cualquier valor de x.
export function mismaExpresion(a, b) {
  const letras = [...new Set([...a.letras, ...b.letras])];
  return puntosDePrueba(letras).every((valores) => {
    const va = calcular(a.arbol, valores);
    const vb = calcular(b.arbol, valores);
    return va && vb && iguales(va, vb);
  });
}

// La ecuación del alumno es el mismo planteo que la nuestra si, pasando todo
// a un lado, una es la otra multiplicada por un número entero (k):
// "7 + 3x = 40", "40 = 3x + 7" o "3x = 33" valen para "3x + 7 = 40" (k = 1
// o −1), y "x − 6 = 2x/3" vale para "x/2 − 3 = x/3" (k = 2). En cambio
// "x = 11" no (k = 1/3): eso ya es la solución, no el planteo.
export function mismoPlanteo(alumno, esperada) {
  const letras = [...esperada.letras];
  let k = null;
  for (const valores of puntosDePrueba(letras)) {
    const da = diferencia(alumno, valores);
    const de = diferencia(esperada, valores);
    if (!da || !de) return false;
    if (de.n === 0) {
      if (da.n !== 0) return false;
      continue;
    }
    const cociente = dividir(da, de);
    if (k === null) k = cociente;
    else if (!iguales(k, cociente)) return false;
  }
  return k !== null && k.n !== 0 && k.d === 1;
}

// --- Leer un número como respuesta ---

// "7", "x = 7", "−3/4", "1,5", "4 2/5" → { valor, simplificada } o { error }.
// Si el alumno escribe la letra, tiene que ser la de la ecuación.
export function leerNumero(texto, letra) {
  let limpio = texto.trim().toLowerCase().replace(/[−–]/g, "-");
  if (limpio === "") return { error: "vacio" };
  const conLetra = limpio.match(/^([a-z])\s*=\s*(.*)$/);
  if (conLetra) {
    if (letra && conLetra[1] !== letra) return { error: "otraLetra" };
    limpio = conLetra[2];
  }

  const mixto = limpio.match(/^(-?)(\d+)\s+(\d+)\/(\d+)$/);
  if (mixto) {
    const [, signo, entero, n, d] = mixto.map((v, i) => (i === 1 ? v : Number(v)));
    if (d === 0) return { error: "denominadorCero" };
    const valor = racional((signo ? -1 : 1) * (entero * d + n), d);
    return { valor, simplificada: mcd(n, d) === 1 };
  }

  const compacto = limpio.replace(/\s+/g, "");
  if (/^-?\d+(?:[.,]\d+)?$/.test(compacto)) {
    const negativo = compacto.startsWith("-");
    const v = racionalDeDecimal(compacto.replace("-", ""));
    return { valor: negativo ? racional(-v.n, v.d) : v, simplificada: true };
  }

  const fraccion = compacto.match(/^(-?\d+)\/(-?\d+)$/);
  if (fraccion) {
    const n = Number(fraccion[1]);
    const d = Number(fraccion[2]);
    if (d === 0) return { error: "denominadorCero" };
    return { valor: racional(n, d), simplificada: mcd(n, d) === 1 };
  }
  return { error: "formato" };
}

export const leerRacional = (texto) => leerNumero(texto).valor ?? null;
export { iguales as racionalesIguales };
