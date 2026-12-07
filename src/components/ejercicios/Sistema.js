import Expresion from "./Expresion";

// Un sistema de ecuaciones: un renglón por ecuación y la llave a la
// izquierda que las agrupa.
export default function Sistema({ ecuaciones }) {
  return (
    <div className="flex items-stretch justify-center gap-2 sm:gap-3">
      <span className="sr-only">Sistema de {ecuaciones.length} ecuaciones:</span>
      {/* La llave mide lo mismo que los renglones (sin el alto que el navegador
          le da a un SVG sin tamaño). */}
      <span aria-hidden="true" className="relative w-3 sm:w-4 shrink-0 text-brand-dark">
        <svg viewBox="0 0 10 100" preserveAspectRatio="none" className="absolute inset-0 w-full h-full">
          <path
            d="M9 2 Q4 2 4 12 V40 Q4 50 1 50 Q4 50 4 60 V88 Q4 98 9 98"
            fill="none"
            stroke="currentColor"
            strokeWidth="2.5"
            vectorEffect="non-scaling-stroke"
          />
        </svg>
      </span>
      <div className="flex flex-col gap-3 sm:gap-4">
        {ecuaciones.map((ecuacion) => (
          <Expresion key={ecuacion} texto={ecuacion} alineacion="start" />
        ))}
      </div>
    </div>
  );
}
