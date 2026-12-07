"use client";

import { useState } from "react";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";

const contenedorVariantes = {
  oculto: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: { staggerChildren: 0.2 },
  },
};

const tarjetaVariantes = {
  oculto: { opacity: 0, y: 30 },
  visible: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.6, ease: "easeOut" },
  },
};

export default function Servicios() {
  const [expandido, setExpandido] = useState(null);

  // La primera tarjeta (secundaria) es la destacada: es el público principal.
  const servicios = [
    {
      titulo: "Matemática en secundaria",
      etiqueta: "De 1° a 6° año",
      desc: "Retomamos desde lo que no quedó claro, trabajamos con los ejercicios y las pruebas del colegio y vamos tema por tema, con tiempo. Para que entiendas lo que hacés, no solo lo memorices, y llegues tranquilo a cada evaluación.",
      temario: [
        "Números enteros, racionales y fracciones",
        "Ecuaciones e inecuaciones",
        "Funciones (lineal, cuadrática) y sus gráficos",
        "Polinomios y factorización",
        "Geometría y trigonometría",
        "Preparación de pruebas, integradoras y previas",
      ],
    },
    {
      titulo: "Apoyo escolar en primaria",
      desc: "Desde los 7 años. Construimos una base matemática sólida para que le pierdan el miedo a la materia y avancen con confianza.",
      temario: [
        "Operaciones básicas",
        "Fracciones y números decimales",
        "Geometría fundamental",
        "Resolución de problemas",
      ],
    },
    {
      titulo: "Ingreso a la universidad",
      desc: "No dejés tu ingreso al azar. Nivelación intensiva y resolución de exámenes reales, para que llegues al examen sabiendo qué te van a tomar y cómo resolverlo.",
      temario: [
        "Álgebra y polinomios",
        "Funciones (lineal, cuadrática, exponencial, etc.)",
        "Trigonometría analítica",
        "Física orientada al ingreso",
      ],
    },
    {
      titulo: "Física en secundaria",
      desc: "Hay que dejar de memorizar fórmulas sin sentido. Te enseño a interpretar los enunciados, plantear las ecuaciones correctas y entender el fenómeno físico detrás de los números.",
      temario: [
        "Cinemática (MRU, MRUV, caída libre)",
        "Dinámica y leyes de Newton",
        "Trabajo, potencia y energía",
        "Estática y diagramas de cuerpo libre",
      ],
    },
    {
      titulo: "Apoyo universitario",
      desc: "¿Te trabaste con una guía o un tema del programa? Clases 100% prácticas. Traé tus ejercicios o modelos de evaluación y los resolvemos paso a paso hasta que el tema te cierre.",
      temario: [
        "Análisis matemático (límites, derivadas, integrales)",
        "Álgebra lineal (matrices, vectores)",
        "Probabilidad y estadística",
        "Preparación de trabajos prácticos",
        "Matemática para carreras de software (lógica, algoritmos, complejidad)",
        "Matemática avanzada (ecuaciones diferenciales, series, etc.)",
      ],
    },
  ];

  const toggleExpandir = (index) => {
    setExpandido(expandido === index ? null : index);
  };

  return (
    <section id="servicios" className="py-24 bg-brand-dark px-6">
      <div className="max-w-5xl mx-auto">
        <div className="text-center mb-16">
          <h2 className="text-4xl font-extrabold mb-4 text-white drop-shadow-sm">
            El mapa para llegar{" "}
            <span className="text-brand-primary">preparado al examen</span>
          </h2>
          <p className="text-brand-light text-lg max-w-2xl mx-auto">
            Elegí tu materia y etapa educativa para descubrir cómo vamos a
            estructurar las clases y alcanzar tu objetivo.
          </p>
        </div>

        
        <motion.div
          className="grid grid-cols-1 md:grid-cols-2 gap-8 items-start"
          variants={contenedorVariantes}
          initial="oculto"
          whileInView="visible"
          viewport={{ once: true, margin: "-50px" }}
        >
          {servicios.map((servicio, index) => {
            const estaSeleccionada = expandido === index;
            const destacada = index === 0;

            return (
              <motion.div
                key={index}
                variants={tarjetaVariantes}
                layout
                className={`border rounded-2xl p-8 shadow-lg flex flex-col justify-between transition-all duration-300 ${
                  destacada ? "md:col-span-2 ring-1 ring-brand-primary/40 shadow-[0_0_40px_rgba(167,40,212,0.2)]" : ""
                } ${
                  estaSeleccionada
                    ? "bg-brand-primary/10 border-brand-primary"
                    : "bg-gray-900 border-gray-800 hover:border-brand-primary/50"
                }`}
              >
                <div>
                  {servicio.etiqueta && (
                    <span className="inline-block mb-3 text-xs font-semibold uppercase tracking-wider text-brand-light bg-brand-primary/20 border border-brand-primary/40 rounded-full px-3 py-1">
                      {servicio.etiqueta}
                    </span>
                  )}
                  <h3
                    className={`font-bold mb-4 text-white ${destacada ? "text-3xl" : "text-2xl"}`}
                  >
                    {servicio.titulo}
                  </h3>
                  <p
                    className={`text-gray-300 leading-relaxed mb-8 ${destacada ? "text-base max-w-3xl" : "text-sm"}`}
                  >
                    {servicio.desc}
                  </p>
                </div>

                <div
                  className={`mt-auto flex flex-col gap-4 ${destacada ? "sm:flex-row sm:items-center" : ""}`}
                >
                  <a
                    href="#reserva"
                    className={`text-center bg-brand-primary hover:bg-purple-600 text-white font-bold py-3 rounded-lg transition-colors shadow-md ${destacada ? "w-full sm:w-auto sm:px-8" : "w-full"}`}
                  >
                    Reservar clase de prueba
                  </a>

                  <button
                    onClick={() => toggleExpandir(index)}
                    className="text-brand-light hover:text-white text-sm font-medium flex items-center justify-center gap-2 py-2 transition-colors"
                  >
                    {estaSeleccionada
                      ? "Ocultar temario detallado"
                      : "Ver temario detallado"}
                    <span className="text-lg leading-none">
                      {estaSeleccionada ? "↑" : "↓"}
                    </span>
                  </button>
                </div>

                <AnimatePresence>
                  {estaSeleccionada && (
                    <motion.div
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: "auto", opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.3, ease: "easeInOut" }}
                      className="overflow-hidden"
                    >
                      <ul className="mt-4 space-y-3 border-t border-gray-800 pt-5">
                        {servicio.temario.map((tema, i) => (
                          <li
                            key={i}
                            className="text-gray-300 flex items-start gap-3 text-sm leading-snug"
                          >
                            <span className="text-brand-primary mt-0.5">▹</span>
                            {tema}
                          </li>
                        ))}
                      </ul>
                    </motion.div>
                  )}
                </AnimatePresence>
              </motion.div>
            );
          })}
        </motion.div>

        <p className="text-center text-brand-light mt-12">
          ¿Estudiás una carrera de sistemas o informática?{" "}
          <Link
            href="/programacion"
            className="text-white font-semibold underline decoration-brand-primary underline-offset-4 hover:text-brand-light transition-colors"
          >
            Mirá las clases de programación y lógica
          </Link>
        </p>
      </div>
    </section>
  );
}
