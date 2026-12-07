"use client";

import { useEffect, useId, useRef } from "react";

// El infinito que envuelve a Pi: cada lazo rodea una pata.
const INFINITO =
  "M152 170 C182 128 264 126 264 170 C264 214 182 212 152 170 C122 128 40 126 40 170 C40 214 122 212 152 170Z";

// Los decimales que van escritos adentro del infinito.
const DECIMALES =
  "3,14159265358979323846264338327950288419716939937510582097494459230781640628620899862803482534211706798214808651328230664709384460955058223172535940812848111745028410270193852110555964462294895493038196";

// Qué boca y qué detalle (signo, gotita, etc.) lleva cada estado.
const CARAS = {
  pensando: { boca: "recta", extra: "puntos" },
  contento: { boca: "grande", extra: "cachetes" },
  duda: { boca: "sonrisa", extra: "pregunta" },
  vasbien: { boca: "feliz" },
  cuidado: { boca: "o", extra: "alerta" },
  nervioso: { boca: "onda", extra: "gota" },
  fin: { boca: "triste" },
  impaciente: { boca: "recta", extra: "reloj" },
  dormido: { boca: "recta", extra: "zzz" },
  final: { boca: "grande", extra: "cachetes" },
};

const BOCAS = {
  feliz: <path d="M135 101 Q149 113 163 101" />,
  grande: <path d="M135 99 Q149 119 163 99 Z" fill="#2a0f45" />,
  sonrisa: <path d="M138 104 Q152 108 162 98" />,
  recta: <path d="M139 104 L159 103" />,
  o: <circle cx="149" cy="105" r="5" fill="#2a0f45" />,
  onda: <path d="M135 105 q3.5 -5 7 0 t7 0 t7 0 t7 0" />,
  triste: <path d="M137 109 Q149 99 161 109" />,
};

// Contorno oscuro de Pi y del infinito: así se lee bien hasta chiquita.
const CONTORNO = "#37125C";

// El cuerpo de Pi (barra de arriba y las dos patas curvas, como el logo).
const CUERPO = (
  <>
    <path d="M40 92 C60 60 110 66 160 66 L250 62 C262 62 266 74 258 84 L248 96 C240 104 232 104 222 104 L78 104 C62 104 52 108 46 118 C38 112 34 102 40 92Z" />
    <path d="M100 102 L126 102 C124 150 116 200 96 238 C90 250 72 250 70 238 C68 228 76 220 82 212 C96 180 100 140 100 102Z" />
    <path d="M178 102 L204 102 C202 150 204 196 214 218 C220 232 238 230 244 220 C250 232 240 254 218 254 C190 254 180 226 178 190 C176 160 178 130 178 102Z" />
  </>
);

// La cinta del infinito. Se dibuja dos veces: entera por detrás de Pi y solo
// la mitad de abajo por delante, así parece que lo envuelve.
function Infinito({ id, textoRef }) {
  return (
    <>
      <path id={id} d={INFINITO} fill="none" stroke={CONTORNO} strokeWidth="19" />
      <path d={INFINITO} fill="none" stroke="#f4eaff" strokeWidth="14" />
      <text
        fontFamily="ui-monospace, 'Courier New', monospace"
        fontSize="9.5"
        fontWeight="700"
        fill="#5b1d99"
        dy="3.3"
      >
        <textPath ref={textoRef} href={`#${id}`}>
          {DECIMALES}
        </textPath>
      </text>
    </>
  );
}

// Pi, la mascota. Como Clippy, no tiene brazos: se expresa con los ojos, las
// cejas y el cuerpo. Es decorativa: lo que le dice al alumno va en el texto
// que la acompaña. Con conInfinito={false} se dibuja sin el ∞ y con borde
// blanco de sticker (para tamaños chicos, donde los decimales no se leen).
export default function PiMascota({ estado = "pensando", className = "", conInfinito = true }) {
  const id = useId().replace(/:/g, "");
  const svgRef = useRef(null);
  const textos = useRef([]);
  const estadoRef = useRef(estado);
  useEffect(() => {
    estadoRef.current = estado;
  }, [estado]);
  const cara = CARAS[estado] ?? CARAS.pensando;

  // Las pupilas siguen al mouse (o al dedo) y los decimales se mueven despacio.
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const svg = svgRef.current;
    const miras = [...svg.querySelectorAll(".pi-mira")];
    let objetivo = { x: 0, y: 0 };
    const actual = { x: 0, y: 0 };
    let ultimoPuntero = -Infinity;
    let corrimiento = 0;
    let cuadro;

    function mirarHacia(e) {
      const r = svg.getBoundingClientRect();
      const dx = e.clientX - (r.left + r.width / 2);
      const dy = e.clientY - (r.top + r.height * 0.28);
      const d = Math.hypot(dx, dy) || 1;
      const k = Math.min(1, d / 160);
      objetivo = { x: (dx / d) * k * 5, y: (dy / d) * k * 6 };
      ultimoPuntero = performance.now();
    }

    // Sin mouse (en el celular), cada tanto mira hacia otro lado.
    const lugares = [
      { x: 4, y: 0 },
      { x: -4, y: 1 },
      { x: 0, y: 4 },
      { x: 3, y: -3 },
      { x: 0, y: 0 },
    ];
    const vistazo = setInterval(() => {
      if (performance.now() - ultimoPuntero < 3000) return;
      objetivo = lugares[Math.floor(Math.random() * lugares.length)];
    }, 1800);

    // Parpadea con los dos ojos a la vez, cada tanto y a veces dos veces seguidas.
    let parpadeo;
    function parpadear(veces) {
      if (estadoRef.current !== "dormido") svg.dataset.parpadeo = "";
      parpadeo = setTimeout(() => {
        delete svg.dataset.parpadeo;
        parpadeo = veces > 1
          ? setTimeout(() => parpadear(veces - 1), 160)
          : setTimeout(() => parpadear(Math.random() < 0.2 ? 2 : 1), 2500 + Math.random() * 3000);
      }, 130);
    }
    parpadeo = setTimeout(() => parpadear(1), 2000 + Math.random() * 2000);

    function animar() {
      const e = estadoRef.current;
      const conPuntero = performance.now() - ultimoPuntero < 3000;
      let o = objetivo;
      if (e === "pensando" && !conPuntero) o = { x: 3.5, y: -4.5 };
      if (e === "dormido") o = { x: 0, y: 3 };
      actual.x += (o.x - actual.x) * 0.18;
      actual.y += (o.y - actual.y) * 0.18;
      miras.forEach((m) =>
        m.setAttribute("transform", `translate(${actual.x.toFixed(2)} ${actual.y.toFixed(2)})`),
      );

      // Cuando festeja, los decimales corren más rápido.
      const rapido = e === "contento" || e === "final";
      corrimiento = (corrimiento - (rapido ? 1.2 : 0.25)) % 420;
      textos.current.forEach((t) => t?.setAttribute("startOffset", corrimiento));
      cuadro = requestAnimationFrame(animar);
    }

    window.addEventListener("pointermove", mirarHacia);
    window.addEventListener("pointerdown", mirarHacia);
    cuadro = requestAnimationFrame(animar);
    return () => {
      window.removeEventListener("pointermove", mirarHacia);
      window.removeEventListener("pointerdown", mirarHacia);
      clearInterval(vistazo);
      clearTimeout(parpadeo);
      cancelAnimationFrame(cuadro);
    };
  }, []);

  return (
    <span className={`relative z-10 inline-block ${className}`}>
      <svg
        ref={svgRef}
        viewBox="20 10 270 260"
        aria-hidden="true"
        className={`pi-mascota pi-${estado} w-full h-full overflow-visible`}
      >
        <defs>
          <linearGradient id={`${id}g`} gradientUnits="userSpaceOnUse" x1="0" y1="60" x2="0" y2="255">
            <stop offset="0" stopColor="#c25be6" />
            <stop offset=".45" stopColor="#A728D4" />
            <stop offset="1" stopColor="#8a1fb3" />
          </linearGradient>
          <linearGradient id={`${id}b`} x1="0" y1="0" x2="0" y2="1">
            <stop offset="0" stopColor="#c25be6" />
            <stop offset="1" stopColor="#8a1fb3" />
          </linearGradient>
          <clipPath id={`${id}adelante`}>
            <rect x="0" y="170" width="300" height="130" />
          </clipPath>
        </defs>

        <ellipse cx="150" cy="262" rx="80" ry="7" fill={CONTORNO} opacity=".12" />

        {conInfinito && <Infinito id={`${id}a`} textoRef={(el) => (textos.current[0] = el)} />}

        {/* Al terminar el tema, Pi se hace bolita y corre por el infinito */}
        <g className="pi-bola">
          <g className="pi-bola-mov" style={{ offsetPath: `path("${INFINITO}")` }}>
            <g className="pi-bola-giro">
              <circle r="20" fill={`url(#${id}b)`} stroke={CONTORNO} strokeWidth="4" />
              <text y="8" textAnchor="middle" fontSize="24" fontWeight="700" fill="#fff" fontFamily="Georgia, serif">
                π
              </text>
            </g>
          </g>
        </g>

        <g className="pi-cuerpo">
          {/* Sin el ∞ (tamaño sticker) lleva borde blanco para no perderse en fondos oscuros */}
          {!conInfinito && (
            <g fill="#fff" stroke="#fff" strokeWidth="38" strokeLinejoin="round">
              {CUERPO}
            </g>
          )}
          {/* Primero el contorno y encima el relleno, que engorda un poco el cuerpo */}
          <g fill={CONTORNO} stroke={CONTORNO} strokeWidth="22" strokeLinejoin="round">
            {CUERPO}
          </g>
          <g fill={`url(#${id}g)`} stroke={`url(#${id}g)`} strokeWidth="12" strokeLinejoin="round">
            {CUERPO}
          </g>
          <path d="M70 76 C100 68 140 70 180 68" stroke="#fff" strokeWidth="7" strokeLinecap="round" fill="none" opacity=".45" />

          {/* ojos: lo blanco queda quieto y las pupilas se mueven adentro */}
          <g className="pi-ojo pi-ojo-izq">
            <ellipse cx="124" cy="80" rx="12.5" ry="15" fill="#fff" stroke="#2a0f45" strokeWidth="2.5" />
            <g className="pi-mira">
              <circle cx="124" cy="81" r="6.8" fill="#2a0f45" />
              <circle cx="126.5" cy="78.5" r="2.2" fill="#fff" />
            </g>
          </g>
          <g className="pi-ojo pi-ojo-der">
            <ellipse cx="174" cy="80" rx="12.5" ry="15" fill="#fff" stroke="#2a0f45" strokeWidth="2.5" />
            <g className="pi-mira">
              <circle cx="174" cy="81" r="6.8" fill="#2a0f45" />
              <circle cx="176.5" cy="78.5" r="2.2" fill="#fff" />
            </g>
          </g>
          <path className="pi-ceja pi-ceja-izq" d="M110 54 Q124 46 138 54" stroke="#2a0f45" strokeWidth="4.5" fill="none" strokeLinecap="round" />
          <path className="pi-ceja pi-ceja-der" d="M160 54 Q174 46 188 54" stroke="#2a0f45" strokeWidth="4.5" fill="none" strokeLinecap="round" />

          <g stroke="#2a0f45" strokeWidth="4" fill="none" strokeLinecap="round" strokeLinejoin="round">
            {BOCAS[cara.boca]}
          </g>

          {cara.extra === "cachetes" && (
            <>
              <circle cx="100" cy="98" r="7" fill="#ff8fd1" opacity=".75" />
              <circle cx="198" cy="98" r="7" fill="#ff8fd1" opacity=".75" />
            </>
          )}
          {cara.extra === "gota" && (
            <path d="M210 44 C205 54 203 59 208 64 C213 67 218 62 215 54Z" fill="#9fe3ff" stroke="#2a0f45" strokeWidth="2" />
          )}
          {cara.extra === "alerta" && (
            <text x="216" y="46" fontSize="32" fontWeight="800" fill="#f59e0b" stroke="#2a0f45" strokeWidth="1.5">!</text>
          )}
        </g>

        {conInfinito && (
          <g clipPath={`url(#${id}adelante)`}>
            <Infinito id={`${id}d`} textoRef={(el) => (textos.current[1] = el)} />
          </g>
        )}

        {cara.extra === "pregunta" && (
          <text className="pi-flota" x="214" y="40" fontSize="36" fontWeight="800" fill="#f59e0b" stroke="#2a0f45" strokeWidth="1.5">?</text>
        )}
        {cara.extra === "puntos" && (
          <g className="pi-puntos" fill="#A728D4">
            <circle cx="226" cy="44" r="5" />
            <circle cx="242" cy="32" r="6" />
            <circle cx="260" cy="20" r="7" />
          </g>
        )}
        {cara.extra === "zzz" && (
          <g className="pi-zzz" fill="#A728D4" fontWeight="700">
            <text x="206" y="50" fontSize="16">z</text>
            <text x="220" y="38" fontSize="20">z</text>
            <text x="236" y="26" fontSize="24">Z</text>
          </g>
        )}
        {cara.extra === "reloj" && (
          <g>
            <circle cx="240" cy="36" r="14" fill="#D4A2EB" />
            <path d="M240 28 L240 36 L246 40" stroke="#2a0f45" strokeWidth="3" fill="none" strokeLinecap="round" />
          </g>
        )}
      </svg>

      {estado === "impaciente" && <Golpes />}
      {estado === "final" && <Confeti />}
    </span>
  );
}

// Cuando nadie contesta, Pi se acerca y golpea el vidrio de la pantalla
// (toc, toc) y después le tira un dígito de π, que se estampa contra el
// vidrio y se resbala. Cada vuelta tira el dígito siguiente.
function Golpes() {
  return (
    <span aria-hidden="true" className="pi-golpes">
      <span className="pi-toc pi-toc-1" />
      <span className="pi-toc pi-toc-2" />
      <span className="pi-toc pi-toc-3" />
      {["3", "1", "4", "1", "5"].map((n, i) => (
        <span key={i} className="pi-numero" style={{ animationDelay: `${1.76 + i * 3.2}s` }}>
          {n}
        </span>
      ))}
    </span>
  );
}

const COLORES_CONFETI = ["#ff5fa2", "#ffd27a", "#7ee0a8", "#39d0ff", "#A728D4"];

// Papel picado para cuando termina el tema. Las posiciones salen del índice
// para que sean siempre las mismas.
function Confeti() {
  return (
    <span aria-hidden="true" className="pi-confeti">
      {Array.from({ length: 24 }, (_, i) => (
        <span
          key={i}
          style={{
            left: `${(i * 37) % 100}%`,
            background: COLORES_CONFETI[i % COLORES_CONFETI.length],
            animationDelay: `${1.4 + (i % 6) * 0.07}s`,
            "--dx": `${((i * 53) % 120) - 60}px`,
            "--giro": `${(i * 97) % 720}deg`,
          }}
        />
      ))}
    </span>
  );
}
