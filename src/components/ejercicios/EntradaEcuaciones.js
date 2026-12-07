import { useId } from "react";
import BotonComprobar from "./BotonComprobar";

// Escribir la ecuación de un problema (o las dos de un sistema), un renglón
// para cada una. Si es un sistema y una está mal, queda marcada en rojo.
export default function EntradaEcuaciones({ tipo, valor, onCambiar, onComprobar, terminado, evaluacion }) {
  const ayudaId = useId();
  const marcados = valor.length > 1 ? (evaluacion?.casillerosMal ?? []) : [];
  if (terminado) return null;

  function cambiar(indice, nuevo) {
    onCambiar(valor.map((v, i) => (i === indice ? nuevo : v)));
  }

  return (
    <>
      <form onSubmit={onComprobar} noValidate className="flex flex-col sm:flex-row gap-3">
        <div className="flex-1 min-w-0 flex flex-col gap-3">
          {valor.map((texto, i) => (
            <input
              key={i}
              type="text"
              inputMode="text"
              autoComplete="off"
              autoCapitalize="off"
              spellCheck={false}
              aria-label={valor.length > 1 ? `Ecuación ${i + 1} de ${valor.length}` : "Tu ecuación"}
              aria-describedby={ayudaId}
              aria-invalid={marcados.includes(i) || undefined}
              placeholder={tipo.placeholder}
              value={texto}
              onChange={(e) => cambiar(i, e.target.value)}
              className={`w-full text-xl text-center sm:text-left text-brand-dark font-semibold px-4 py-3 rounded-xl border-2 focus:outline-none focus:ring-4 focus:ring-brand-primary/20 transition-colors ${
                marcados.includes(i) ? "border-red-500 bg-red-50" : "border-gray-200 focus:border-brand-primary"
              }`}
            />
          ))}
        </div>
        <div className="sm:self-end">
          <BotonComprobar />
        </div>
      </form>
      <p id={ayudaId} className="text-sm text-gray-500 mt-2">
        {tipo.ayudaFormato} Para elevar al cuadrado podés escribir x^2.
      </p>
    </>
  );
}
