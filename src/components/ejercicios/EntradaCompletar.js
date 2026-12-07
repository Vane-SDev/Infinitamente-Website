import { useId } from "react";
import { casillerosDe } from "@/lib/expresion";
import BotonComprobar from "./BotonComprobar";
import Casillero from "./Casillero";
import Expresion from "./Expresion";

// La cuenta con casilleros para completar. Si hay más de un casillero, los
// que están mal quedan marcados en rojo (sin mostrar el valor correcto).
// En los sistemas la cuenta es la plantilla del tipo ("x = □   y = □").
export default function EntradaCompletar({ tipo, ejercicio, valor, onCambiar, onComprobar, terminado, evaluacion }) {
  const ayudaId = useId();
  const texto = tipo.plantilla?.(ejercicio) ?? ejercicio.operacion;
  const etiquetas = tipo.etiquetas?.(ejercicio) ?? casillerosDe(texto);
  const marcados = valor.length > 1 ? (evaluacion?.casillerosMal ?? []) : [];

  function cambiar(indice, nuevo) {
    onCambiar(valor.map((v, i) => (i === indice ? nuevo : v)));
  }

  return (
    <form onSubmit={onComprobar} noValidate aria-describedby={terminado ? undefined : ayudaId}>
      <div className="py-6 px-2 sm:px-4 mb-4 rounded-xl bg-gray-50 border border-gray-100">
        <Expresion
          texto={texto}
          renderCasillero={(indice) => (
            <Casillero
              valor={valor[indice]}
              onCambiar={(nuevo) => cambiar(indice, nuevo)}
              etiqueta={etiquetas[indice]}
              marcado={marcados.includes(indice)}
              deshabilitado={terminado}
              conSigno={ejercicio.nivel === "secundaria"}
            />
          )}
        />
      </div>
      {!terminado && (
        <>
          <div className="flex justify-center">
            <BotonComprobar />
          </div>
          <p id={ayudaId} className="text-sm text-gray-500 mt-2 text-center">
            {tipo.ayudaFormato}
          </p>
        </>
      )}
    </form>
  );
}
