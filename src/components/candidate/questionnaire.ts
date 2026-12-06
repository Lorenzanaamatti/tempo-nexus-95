// Preguntas literales del cuestionario a candidatos. No reformular sin indicación expresa.
export type QField = { id: string; label: string; size: "short" | "medium" | "long"; placeholder?: string };
export type QSection = { title: string; fields: QField[] };

export const QUESTIONNAIRE: QSection[] = [
  {
    title: "Información general",
    fields: [
      { id: "nombre", label: "Nombre y apellidos o nombre profesional.", size: "short" },
      { id: "residencia", label: "Lugar de residencia", size: "short" },
      { id: "email", label: "Email", size: "short" },
      { id: "telefono", label: "Teléfono", size: "short" },
      { id: "actividad", label: "Actividad profesional principal y otras disciplinas.", size: "medium" },
      { id: "enlaces", label: "Enlaces a web, redes sociales y música.", size: "medium", placeholder: "Un enlace por línea" },
    ],
  },
  {
    title: "Trayectoria profesional",
    fields: [
      { id: "proyectos", label: "Lista de proyectos más remarcables.", size: "long" },
      { id: "facturacion", label: "Media de facturación por proyecto en 2024, 2025 y 2026, distinguiendo entre series, documentales y cine.", size: "long" },
    ],
  },
  {
    title: "Estructura de trabajo",
    fields: [
      { id: "estudio", label: "¿Dispones de estudio propio?", size: "medium" },
      { id: "equipo", label: "¿Dispones de equipo de producción o project management propio?", size: "medium" },
    ],
  },
  {
    title: "Situación contractual",
    fields: [
      { id: "exclusivas", label: "¿Existen exclusivas contractuales que debamos conocer?", size: "medium" },
      { id: "agentes", label: "¿Trabajas con agentes o representantes en otros países?", size: "medium" },
    ],
  },
  {
    title: "Preferencias profesionales y creativas",
    fields: [
      { id: "pref_proyectos", label: "¿Qué tipo de proyectos audiovisuales prefieres?", size: "long" },
      { id: "pref_produccion", label: "¿Qué tipo de producción musical prefieres llevar a cabo (orquesta, híbrida, otras formaciones, electrónica, etc.)?", size: "long" },
    ],
  },
  {
    title: "Posicionamiento y desarrollo profesional",
    fields: [
      { id: "comunicacion", label: "¿Cómo gestionas actualmente tu comunicación, promoción y posicionamiento profesional?", size: "long" },
      { id: "objetivos", label: "¿Has pensado en cuáles son tus objetivos profesionales para los próximos tres años? En caso afirmativo, ¿cuáles son?", size: "long" },
    ],
  },
  {
    title: "Mensaje",
    fields: [{ id: "mensaje", label: "Si quieres, déjanos un mensaje.", size: "long" }],
  },
];

export const QUESTION_IDS = QUESTIONNAIRE.flatMap((s) => s.fields.map((f) => f.id));
