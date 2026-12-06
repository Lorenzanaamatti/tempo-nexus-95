// Textos literales de la presentación a candidatos. No modificar sin indicación expresa.
export type SlideBlock = { kind: "p"; text: string } | { kind: "lead"; text: string } | { kind: "list"; items: string[] };
export type Slide = { kicker: string; title: string; blocks: SlideBlock[]; cta?: boolean };

export const SLIDES: Slide[] = [
  {
    kicker: "01",
    title: "Nuestra compañía",
    blocks: [
      { kind: "lead", text: "Interesante Compañía es una nueva agencia de representación especializada en profesionales de la música para el audiovisual." },
      { kind: "p", text: "Claudia Pons, directora de Juny Film Composers, y Lourdes Hernández, directora de Plusmusic, supervisora musical y asesora de artistas y compositores, lideran la agencia. Juny Film Composers se integra en Interesante Compañía." },
      { kind: "p", text: "Interesante Compañía tiene su sede en Barcelona y trabaja con clientes de todo el mundo y para todo el mundo." },
    ],
  },
  {
    kicker: "02",
    title: "Nuestros clientes",
    blocks: [
      { kind: "lead", text: "Representamos a profesionales de la música para el audiovisual:" },
      {
        kind: "list",
        items: [
          "Compositores y compositoras de bandas sonoras.",
          "Artistas que crean e interpretan canciones originales.",
          "Supervisores y asesores musicales.",
          "Perfiles técnicos y artísticos de distintas categorías: copistas, orquestadores, directores de orquesta, ingenieros de grabación, mezcla y mastering, estudios de grabación, orquestas y ensembles, instrumentistas solistas, cantantes y especialistas en determinados géneros musicales.",
        ],
      },
      { kind: "p", text: "En Interesante Compañía construimos el roster buscando la complementariedad de los perfiles y fomentamos la colaboración y la circulación de oportunidades entre nuestros clientes." },
      { kind: "p", text: "Trabajamos en proyectos de cine, series, documentales, videojuegos, publicidad, artes escénicas, multimedia y música de concierto." },
    ],
  },
  {
    kicker: "03",
    title: "Nuestra función",
    blocks: [
      { kind: "lead", text: "Nuestra función es conseguir para cada cliente los proyectos adecuados, en las mejores condiciones posibles, y que cada uno de ellos sume en la carrera que quiere construir. Para ello trazamos un plan de carrera realista para cada cliente y trabajamos para que ocurra." },
      { kind: "p", text: "En primer lugar, estudiaremos tu perfil, trayectoria y posicionamiento actual. A partir de este conocimiento, si tu perfil encaja en la agencia, te propondremos un plan de trabajo a tres años con dos objetivos: una facturación anual estable y el crecimiento sostenido de tu posicionamiento profesional." },
      { kind: "p", text: "Facturación y posicionamiento no siempre van en la misma dirección. El plan parte de dónde estás realmente y nos permite decidir contigo hacia dónde dirigir los esfuerzos y qué oportunidades priorizar. Lo revisaremos periódicamente a la vista de los resultados." },
    ],
  },
  {
    kicker: "04",
    title: "Nuestro trabajo",
    blocks: [
      { kind: "lead", text: "Trabajamos por objetivos, de forma ordenada y transparente. Buscamos el crecimiento tanto de nuestros clientes como de la agencia." },
      { kind: "p", text: "Nos organizamos en equipos según su función. A efectos prácticos, tendrás un equipo de management que se relaciona contigo y establece los criterios y los objetivos de tu carrera, y un equipo de agentes que gestiona tus trabajos, busca nuevas oportunidades y negocia los proyectos." },
      { kind: "p", text: "Tendrás acceso a tu espacio en la intranet de la compañía, donde podrás consultar los pitches a los que te hemos presentado, las oportunidades en estudio, tus producciones en curso, los hitos de entrega, tu facturación y la evolución de tus objetivos." },
    ],
  },
  {
    kicker: "05",
    title: "Nuestros partners",
    blocks: [
      { kind: "lead", text: "Interesante Compañía tiene una división internacional." },
      { kind: "p", text: "Representa a profesionales de distintos territorios y busca acuerdos de reciprocidad con agencias de distintos países que compartan su visión y sus objetivos, de forma que algunos de nuestros clientes puedan estar representados también en esos mercados." },
      { kind: "p", text: "De la misma forma, estamos llegando a acuerdos con editoriales musicales de todo el mundo que puedan gestionar el cobro de tus derechos de autor, incluso cuando hayas firmado acuerdos editoriales con los estudios o las productoras." },
    ],
  },
  {
    kicker: "06",
    title: "Nuestro timing",
    blocks: [
      { kind: "lead", text: "En estos momentos estamos completando el roster de Interesante Compañía." },
      { kind: "p", text: "Durante diciembre de 2026 y enero de 2027 conoceremos y estudiaremos perfiles. En febrero de 2027 iniciaremos las entrevistas y los primeros procesos de onboarding." },
      { kind: "p", text: "El lanzamiento oficial de Interesante Compañía tendrá lugar el 31 de marzo de 2027." },
      { kind: "p", text: "Las incorporaciones se realizarán de forma progresiva. Planificaremos individualmente la comunicación de cada una y le dedicaremos el espacio y la atención que merece." },
    ],
  },
  {
    kicker: "07",
    title: "Tu música",
    cta: true,
    blocks: [
      { kind: "lead", text: "Te hemos contactado porque nos gusta tu música y nos gustaría conocer mejor tu perfil para encontrar una forma de trabajar juntos." },
      { kind: "p", text: "Para ello te dejamos un link a un cuestionario que puedes responder total o parcialmente. Con tus respuestas prepararemos una reunión en la que te contaremos cómo trabajaríamos contigo, qué creemos que podemos hacer por ti y cómo, y en la que hablaremos también de las condiciones económicas y contractuales de la representación." },
    ],
  },
];
