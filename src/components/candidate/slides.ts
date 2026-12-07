// Textos literales de la presentación a candidatos (versión diseñada en Pitch). No modificar sin indicación expresa.
// Únicas correcciones acordadas: «distintos territorios» y «Interesante Compañía» siempre en negrita (al pintar).
export type Item = { kicker?: string; title: string; body: string[]; dark?: boolean };
export type Slide =
  | { layout: "cover"; dark: true; kicker: string; title: string; topRight: string; footer: string }
  | { layout: "people"; kicker: string; title: string; intro: string; items: Item[] }
  | { layout: "cards"; kicker: string; title: string; items: Item[]; note: string; tags: string[]; dark?: boolean }
  | { layout: "columns"; kicker: string; title: string; intro?: string; items: Item[]; numbered?: boolean; note?: string; dark?: boolean }
  | { layout: "timeline"; kicker: string; title: string; here: string; items: Item[] }
  | { layout: "closing"; kicker: string; title: string; body: string[] };

export const SLIDES: Slide[] = [
  {
    layout: "cover", dark: true, kicker: "Presentación de compañía", topRight: "Barcelona · 2026",
    title: "interesante compañía",
    footer: "Agencia de representación de compositores y artistas · Bandas sonoras · Música visual",
  },
  {
    layout: "people", kicker: "01 · Nuestra compañía", title: "Representamos al talento musical para el audiovisual",
    intro: "Una nueva agencia especializada en profesionales de la música para el audiovisual. Con sede en Barcelona, trabajamos con clientes de todo el mundo y para todo el mundo.",
    items: [
      { title: "Claudia Pons", kicker: "Directora · Juny Film Composers", body: ["Juny Film Composers se integra en Interesante Compañía."] },
      { title: "Lourdes Hernández", kicker: "Directora · Plusmusic", body: ["Supervisora musical y asesora de artistas y compositores."] },
    ],
  },
  {
    layout: "cards", kicker: "02 · Nuestros clientes", title: "Una compañía donde las oportunidades circulan",
    items: [
      { kicker: "01", title: "Compositores de cine", body: ["Compositoras y compositores de música original para la imagen."] },
      { kicker: "02", title: "Artistas y canciones", body: ["Artistas que crean e interpretan canciones originales."] },
      { kicker: "03", title: "Supervisión y asesoría", body: ["Supervisores y asesores musicales."] },
      { kicker: "04", title: "Perfiles complementarios", dark: true, body: ["Copistas, orquestadores, directores, ingenieros de grabación, mezcla y mastering, estudios, orquestas, solistas, cantantes y especialistas."] },
    ],
    note: "Fomentamos la colaboración y la circulación de oportunidades entre nuestros clientes.",
    tags: ["Cine", "Series", "Documentales", "Videojuegos", "Publicidad", "Artes escénicas", "Multimedia", "Música de concierto"],
  },
  {
    layout: "columns", dark: true, kicker: "03 · Nuestra función",
    title: "Los proyectos adecuados, en las condiciones necesarias, para la carrera que queremos construir juntos",
    items: [
      { kicker: "Paso 01", title: "Estudiamos tu perfil", body: ["Analizamos tu perfil, tu trayectoria y tu posicionamiento actual. Esto nos ayuda a identificar dónde podemos ayudarte y definir juntos un plan de acción."] },
      { kicker: "Paso 02", title: "Plan a tres años", body: ["Si tenemos una visión compartida, te proponemos un plan con dos objetivos: facturación anual estable y crecimiento sostenido de tu posicionamiento."] },
      { kicker: "Paso 03", title: "Revisión periódica", body: ["Facturación y posicionamiento no siempre van juntos. Decidimos contigo qué priorizar y revisamos el plan según los resultados."] },
    ],
  },
  {
    layout: "cards", kicker: "04 · Nuestro trabajo", title: "Por objetivos, ordenado y transparente",
    items: [
      { kicker: "Equipo 01", title: "Management", body: ["Se relaciona contigo y establece los criterios y los objetivos de tu carrera.", "Si algo no está funcionando, te dice por qué. Si se abre una oportunidad, te la explica."] },
      { kicker: "Equipo 02", title: "Agentes", body: ["Gestionan tus trabajos, buscan nuevas oportunidades y negocian los proyectos.", "Son tu equipo diario, trabajan con objetivos a corto y a medio plazo."] },
      { kicker: "Herramienta", title: "La Compañía", body: ["Portal del Cliente en la app de Interesante Compañía: acceso permanente a pitches, oportunidades en estudio, producciones en curso, hitos de entrega, facturación y evolución de tus objetivos."] },
    ],
    note: "Buscamos el crecimiento tanto de nuestros clientes como de la agencia. Nos organizamos en equipos según su función.",
    tags: [],
  },
  {
    layout: "columns", dark: true, numbered: true, kicker: "05 · Nuestros partners", title: "Con sede en Barcelona y ambición global",
    items: [
      { kicker: "01", title: "División internacional", body: ["Representamos a profesionales de distintos territorios y buscamos acuerdos de reciprocidad con agencias afines, para que nuestros clientes puedan estar representados también en esos mercados.", "Estratégicamente miramos a Europa y LATAM."] },
      { kicker: "02", title: "Partners para cobrar tus derechos", body: ["Estamos cerrando acuerdos con editoriales musicales internacionales para gestionar el cobro de tus derechos de autor, incluso si has firmado acuerdos editoriales con estudios o productoras. Lo mismo es aplicable a empresas de synch, gestores de royalties de intérpretes y similares."] },
    ],
  },
  {
    layout: "timeline", kicker: "06 · Nuestro timing", title: "Estamos completando nuestro roster", here: "Estamos aquí ↓",
    items: [
      { kicker: "Dic 2026 – Ene 2027", title: "Contactos iniciales", body: ["Conocemos y estudiamos perfiles."] },
      { kicker: "Feb 2027", title: "Entrevistas y onboarding", body: ["Iniciamos las entrevistas y los primeros procesos de incorporación."] },
      { kicker: "31 Mar 2027", title: "Lanzamiento oficial", body: ["Presentación pública de Interesante Compañía."] },
      { kicker: "A partir de abril", title: "Incorporaciones progresivas", body: ["Planificamos la comunicación de cada incorporación con el espacio y la atención que merece."] },
    ],
  },
  {
    layout: "closing", kicker: "07 · Tu música", title: "Nos gusta tu música",
    body: [
      "Y por eso queremos conocer mejor tu perfil y tus preferencias y objetivos.",
      "Si nuestra agencia te parece interesante, puedes responder el cuestionario, total o parcialmente, y lo estudiaremos para pensar en un encaje.",
      "Después prepararemos una reunión para contarte cómo trabajaríamos contigo y hablar de las condiciones económicas y contractuales.",
    ],
  },
];

export const isDark = (s: Slide) => "dark" in s && s.dark === true;
