import PiMascota from "./ejercicios/PiMascota";
import { opinionesGMB } from "../data/resenasGoogle";

const datos = [
  { valor: "13 años", detalle: "dando clases online" },
  { valor: "De 7 años a la facu", detalle: "primaria, secundaria, ingreso y universidad" },
  { valor: "5,0 ★", detalle: `en ${opinionesGMB.length} reseñas de Google` },
];

export default function SobreMi() {
  return (
    <section id="sobre-mi" className="py-20 px-6 bg-brand-dark">
      <div className="max-w-5xl mx-auto bg-white/5 border border-brand-light/15 rounded-3xl p-8 sm:p-12 flex flex-col md:flex-row gap-10 items-center">
        <div className="shrink-0 relative w-40 h-40 sm:w-52 sm:h-52 flex items-center justify-center">
          <div className="absolute inset-2 rounded-full bg-brand-primary/25 blur-2xl pointer-events-none" />
          <PiMascota estado="vasbien" className="w-full h-full" />
        </div>

        <div className="text-center md:text-left">
          <h2 className="text-3xl sm:text-4xl font-extrabold text-white mb-5 tracking-tight">
            Hola, soy <span className="text-brand-primary">Vane</span> 👋
          </h2>
          <p className="text-brand-light text-lg leading-relaxed mb-4">
            Soy profe de matemática y hace 13 años que doy clases online a
            chicos y grandes de toda Latinoamérica y otros países de habla
            hispana.
          </p>
          <p className="text-gray-300 leading-relaxed mb-8">
            Explico paso a paso, con pizarra virtual, y no avanzamos hasta que
            se entienda. Nada de guías interminables ni fórmulas de memoria: te
            enseño a razonar cada ejercicio para que sepas qué hacer y por qué.
          </p>

          <ul className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {datos.map((dato) => (
              <li
                key={dato.valor}
                className="bg-brand-dark/60 border border-brand-light/10 rounded-xl px-4 py-3"
              >
                <p className="text-white font-bold">{dato.valor}</p>
                <p className="text-brand-light/70 text-xs leading-snug">
                  {dato.detalle}
                </p>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  );
}
