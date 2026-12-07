import { useId } from "react";
import BotonComprobar from "./BotonComprobar";

// Botones con las opciones del ejercicio (ejercicio.opciones), por ejemplo
// "Una solución", "Ninguna", "Infinitas", o tres números para elegir cuál es
// solución. Se elige una y se comprueba.
export default function EntradaElegir({ tipo, ejercicio, valor, onCambiar, onComprobar, terminado }) {
  const ayudaId = useId();
  if (terminado) return null;

  return (
    <form onSubmit={onComprobar} noValidate aria-describedby={ayudaId}>
      <div role="group" aria-label="Opciones" className="flex flex-wrap justify-center gap-3 mb-4">
        {ejercicio.opciones.map((opcion) => (
          <button
            key={opcion}
            type="button"
            aria-pressed={valor === opcion}
            onClick={() => onCambiar(opcion)}
            className={`min-w-24 min-h-14 px-5 text-lg sm:text-xl font-bold rounded-xl border-2 transition-colors focus:outline-none focus-visible:ring-4 focus-visible:ring-brand-primary/30 ${
              valor === opcion
                ? "bg-brand-primary border-brand-primary text-white"
                : "bg-white border-brand-light text-brand-dark hover:border-brand-primary"
            }`}
          >
            {opcion}
          </button>
        ))}
      </div>
      <div className="flex justify-center">
        <BotonComprobar />
      </div>
      <p id={ayudaId} className="text-sm text-gray-500 mt-2 text-center">
        {tipo.ayudaFormato}
      </p>
    </form>
  );
}
