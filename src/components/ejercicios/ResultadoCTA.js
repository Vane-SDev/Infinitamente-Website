import Link from "next/link";

// Lo que dice el cartel final según el tema. Si el tema tiene una guía
// gratis, se ofrece; si no, la clase de prueba va primero.
// Provisorio: la guía va a llegar por mail con un formulario de Brevo.
const TEMAS = {
  Fracciones: {
    guia: { texto: "Quiero la guía de fracciones gratis", href: "/recursos/fracciones" },
    textoAcierto:
      "¿Querés seguir practicando? Te mando la guía con más ejercicios y trucos para resolver mentalmente.",
    textoError:
      "Las fracciones se entienden mucho mejor con alguien que te acompañe paso a paso. Probemos juntos en una clase gratis de 20 minutos.",
  },
  Ecuaciones: {
    textoAcierto:
      "¡Ya equilibrás ecuaciones! Si querés ir por problemas más difíciles o prepararte para una prueba, te acompaño en una clase gratis de 20 minutos.",
    textoError:
      "Las ecuaciones se entienden mucho mejor con alguien que te acompañe paso a paso. Probemos juntos en una clase gratis de 20 minutos.",
  },
};

const CLASE = { texto: "Reservar clase de prueba gratis", href: "/#reserva" };
const MAS_EJERCICIOS = { texto: "Ver más ejercicios", href: "/ejercicios" };

const estiloPrincipal =
  "w-full sm:w-auto text-center bg-brand-primary hover:bg-purple-600 text-white font-bold py-3 px-6 rounded-xl transition-all shadow-[0_0_20px_rgba(168,85,247,0.3)] hover:shadow-[0_0_30px_rgba(168,85,247,0.5)]";
const estiloSecundario =
  "w-full sm:w-auto text-center border-2 border-brand-primary text-brand-primary hover:bg-brand-primary hover:text-white font-bold py-3 px-6 rounded-xl transition-all";

export default function ResultadoCTA({ acerto, tema }) {
  const datos = TEMAS[tema] ?? TEMAS.Fracciones;
  const [principal, secundario] = datos.guia
    ? acerto
      ? [datos.guia, CLASE]
      : [CLASE, datos.guia]
    : [CLASE, MAS_EJERCICIOS];

  return (
    <div className="mt-6 p-5 rounded-2xl bg-brand-light/15 border border-brand-light/40">
      <p className="text-brand-dark font-semibold mb-4">
        {acerto ? datos.textoAcierto : datos.textoError}
      </p>
      <div className="flex flex-col sm:flex-row gap-3">
        <Link href={principal.href} className={estiloPrincipal}>
          {principal.texto}
        </Link>
        <Link href={secundario.href} className={estiloSecundario}>
          {secundario.texto}
        </Link>
      </div>
    </div>
  );
}
