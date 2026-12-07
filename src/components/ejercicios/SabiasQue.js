// Un cartelito plegable con una explicación extra para quien tenga ganas de
// leerla (por ejemplo, por qué en las ecuaciones no "pasa restando"). No
// tapa el ejercicio: se abre solo si el alumno lo toca.
export default function SabiasQue({ titulo, parrafos }) {
  return (
    <details className="group mb-6 rounded-xl border border-brand-light/50 bg-brand-light/10 open:bg-brand-light/15">
      <summary className="cursor-pointer list-none flex items-center justify-between gap-3 px-4 py-3 font-semibold text-brand-dark rounded-xl focus:outline-none focus-visible:ring-4 focus-visible:ring-brand-primary/20">
        <span>
          <span aria-hidden="true" className="mr-2">💡</span>
          {titulo}
        </span>
        <span aria-hidden="true" className="text-brand-primary transition-transform group-open:rotate-180">
          ▾
        </span>
      </summary>
      <div className="px-4 pb-4 space-y-2 text-gray-700 leading-relaxed">
        {parrafos.map((parrafo) => (
          <p key={parrafo}>{parrafo}</p>
        ))}
      </div>
    </details>
  );
}
