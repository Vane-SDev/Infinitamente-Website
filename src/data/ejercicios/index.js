import { niveles, nivelesDisponibles } from "./niveles";
import fracciones4Grado from "./primaria/4-grado/fracciones";
import fracciones5Grado from "./primaria/5-grado/fracciones";
import fracciones6Grado from "./primaria/6-grado/fracciones";
import fracciones1Anio from "./secundaria/1-anio/fracciones";
import fracciones2Anio from "./secundaria/2-anio/fracciones";
import fracciones3Anio from "./secundaria/3-anio/fracciones";
import ecuaciones1Anio from "./secundaria/1-anio/ecuaciones";
import ecuaciones2Anio from "./secundaria/2-anio/ecuaciones";
import ecuaciones3Anio from "./secundaria/3-anio/ecuaciones";

// Para sumar un tema: crear el archivo en la carpeta del curso
// (ej: primaria/4-grado/decimales.js) y agregarlo a la lista de ese curso acá.
// Un curso sin temas se muestra como "Próximamente" y no tiene página.
const temasPorCurso = {
  "primaria/4-grado": [fracciones4Grado],
  "primaria/5-grado": [fracciones5Grado],
  "primaria/6-grado": [fracciones6Grado],
  "secundaria/1-anio": [fracciones1Anio, ecuaciones1Anio],
  "secundaria/2-anio": [fracciones2Anio, ecuaciones2Anio],
  "secundaria/3-anio": [fracciones3Anio, ecuaciones3Anio],
};

export { niveles, nivelesDisponibles };

export function getNivel(slug) {
  return nivelesDisponibles.find((n) => n.slug === slug);
}

export function getTemas(nivelSlug, cursoSlug) {
  return temasPorCurso[`${nivelSlug}/${cursoSlug}`] ?? [];
}

// Todos los cursos del nivel, marcando cuáles ya tienen ejercicios.
export function getCursos(nivelSlug) {
  const nivel = getNivel(nivelSlug);
  if (!nivel) return [];
  return nivel.cursos.map((curso) => ({
    ...curso,
    nombreCompleto: curso.nombreCompleto ?? curso.nombre,
    disponible: getTemas(nivelSlug, curso.slug).length > 0,
  }));
}

export function getCurso(nivelSlug, cursoSlug) {
  return getCursos(nivelSlug).find((c) => c.slug === cursoSlug && c.disponible);
}

export function getTema(nivelSlug, cursoSlug, temaSlug) {
  return getTemas(nivelSlug, cursoSlug).find((t) => t.slug === temaSlug);
}

// Todas las combinaciones que tienen página: se usa en generateStaticParams y
// en el sitemap.
export function getRutasEjercicios() {
  return nivelesDisponibles.flatMap((nivel) =>
    getCursos(nivel.slug)
      .filter((curso) => curso.disponible)
      .map((curso) => ({
        nivel: nivel.slug,
        curso: curso.slug,
        temas: getTemas(nivel.slug, curso.slug).map((t) => t.slug),
      })),
  );
}

// El mismo tema en el curso siguiente (para "Subir de nivel" al terminar).
// Devuelve null si es el último curso que tiene ese tema.
export function getSiguienteCurso(nivelSlug, cursoSlug, temaSlug) {
  const rutas = getRutasEjercicios();
  const actual = rutas.findIndex((r) => r.nivel === nivelSlug && r.curso === cursoSlug);
  const siguiente = rutas.slice(actual + 1).find((r) => r.temas.includes(temaSlug));
  if (actual === -1 || !siguiente) return null;
  const curso = getCurso(siguiente.nivel, siguiente.curso);
  return {
    nombre: curso.nombreCompleto,
    href: `/ejercicios/${siguiente.nivel}/${siguiente.curso}/${temaSlug}`,
  };
}
