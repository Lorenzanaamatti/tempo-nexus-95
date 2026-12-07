// Preguntas literales del cuestionario a candidatos. No reformular sin indicación expresa.
// Los ids se conservan entre versiones para no perder respuestas ya recibidas.
export type QField = { id: string; label: string; size: "short" | "medium" | "long"; placeholder?: string };
export type QSection = { title: string; fields: QField[]; legacy?: boolean };

export const QUESTIONNAIRE: QSection[] = [
  {
    title: "Quién eres",
    fields: [
      { id: "nombre", label: "Nombre, apellidos y nombre profesional si son distintos", size: "short" },
      { id: "residencia", label: "Lugar de residencia (ciudad, provincia)", size: "short" },
      { id: "email", label: "Datos básicos de contacto: email", size: "short" },
      { id: "telefono", label: "Datos básicos de contacto: teléfono", size: "short" },
      { id: "web", label: "Web (link)", size: "medium", placeholder: "Un enlace por línea" },
      { id: "redes", label: "Redes sociales principales (link o usuario)", size: "medium", placeholder: "Un enlace por línea" },
      { id: "imdb", label: "IMDb y otros perfiles profesionales activos (link)", size: "medium", placeholder: "Un enlace por línea" },
      { id: "reel", label: "Reel / portfolio / muestra de tu música para audiovisual", size: "medium", placeholder: "Un enlace por línea" },
      { id: "otros_links", label: "Otros links que consideres de interés", size: "medium", placeholder: "Un enlace por línea" },
    ],
  },
  {
    title: "Trayectoria y actividad profesional",
    fields: [
      { id: "inicio", label: "Año de inicio de actividad profesional", size: "short" },
      { id: "actividad", label: "Actividad profesional principal y otras disciplinas", size: "short" },
      { id: "documentales", label: "Principales documentales y año aproximado", size: "medium" },
      { id: "peliculas", label: "Principales películas y año aproximado", size: "medium" },
      { id: "series", label: "Principales series y año aproximado", size: "medium" },
      { id: "otros_trabajos", label: "Otros trabajos: título, breve descripción y año aproximado", size: "medium" },
      { id: "proyectos", label: "Tus proyectos más remarcables (más conocidos)", size: "long" },
      { id: "representan", label: "Los proyectos que sientes que mejor te representan artísticamente (si son diferentes)", size: "long" },
    ],
  },
  {
    title: "Posicionamiento en el sector",
    fields: [
      { id: "fact_largo", label: "Media de facturación por un largometraje", size: "short" },
      { id: "fact_serie", label: "Media de facturación por una serie", size: "short" },
      { id: "fact_otros", label: "Media de facturación por otro tipo de proyectos (indica cuáles)", size: "medium" },
      { id: "facturacion", label: "Media de facturación por proyecto en 2024, 2025 y 2026, distinguiendo entre series, documentales y cine", size: "long" },
      { id: "clientes_recurrentes", label: "¿Tienes clientes recurrentes?", size: "short" },
      { id: "clientes_tipo", label: "En caso afirmativo, ¿son productores o directores? (Si tu periodo de actividad es inferior a tres años, indícalo)", size: "medium" },
      { id: "comunicacion", label: "¿Cómo gestionas actualmente tu comunicación, promoción y posicionamiento profesional?", size: "long" },
    ],
  },
  {
    title: "Tu estructura y equipo de trabajo",
    fields: [
      { id: "estudio", label: "¿Dispones de estudio propio para componer y grabar pequeñas formaciones?", size: "medium" },
      { id: "equipo", label: "¿Trabajas con equipo propio de edición, programación y gestión, o lo contratas caso por caso?", size: "medium" },
      { id: "gestion_redes", label: "¿Quién actualiza tus reels / portfolio, redes sociales, web y similares?", size: "medium" },
      { id: "agentes", label: "¿Trabajas con algún agente o representante en cualquier territorio o modalidad?", size: "medium" },
      { id: "exclusivas", label: "¿Tienes exclusivas que debamos saber? (discográficas, editoriales, management...)", size: "medium" },
      { id: "asesores", label: "¿Tienes abogado, gestoría, fiscalista, contable o personal recurrente para tu carrera?", size: "medium" },
    ],
  },
  {
    title: "Preferencias profesionales y creativas",
    fields: [
      { id: "pref_proyectos", label: "¿Qué tipo de proyectos prefieres? (cine, series, videojuegos, documentales...)", size: "medium" },
      { id: "pref_produccion", label: "¿Qué producción musical te interesa prioritariamente? (orquestal, electrónica...)", size: "medium" },
      { id: "tematica", label: "¿Qué temática te interesa más en ficción? (thriller, comedia, drama...)", size: "medium" },
      { id: "ref_compositores", label: "Dos compositores cuya trayectoria admires", size: "short" },
      { id: "ref_directores", label: "Dos directores cuya producción admires", size: "short" },
      { id: "ref_bandas", label: "Dos bandas sonoras que admires", size: "short" },
    ],
  },
  {
    title: "Contexto",
    fields: [
      { id: "objetivos", label: "¿Has pensado en cuáles son tus objetivos profesionales para los próximos tres años? En caso afirmativo, ¿cuáles son?", size: "long" },
      { id: "mensaje", label: "Algo que quieras contarnos sobre tu carrera profesional", size: "long" },
    ],
  },
  {
    // Preguntas de la versión anterior: no se muestran al candidato, pero sus respuestas se conservan y BIG C las ve.
    title: "Respuestas a preguntas anteriores",
    legacy: true,
    fields: [{ id: "enlaces", label: "Enlaces a web, redes sociales y música (anterior)", size: "medium" }],
  },
];

export const VISIBLE_QUESTIONNAIRE = QUESTIONNAIRE.filter((s) => !s.legacy);
export const QUESTION_IDS = QUESTIONNAIRE.flatMap((s) => s.fields.map((f) => f.id));
