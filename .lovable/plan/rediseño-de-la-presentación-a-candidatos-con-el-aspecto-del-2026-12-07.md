# Rediseño de la presentación a candidatos con el aspecto del PDF de Pitch

## Qué cambia para el candidato
- Mismo enlace personal `/p/<token>`: siguen igual la privacidad, el registro de visitas y lectura, la tabla de respuestas y el Excel.
- 8 pantallas con el diseño del PDF: fondo hueso, títulos grandes con punto rojo final, rótulo rojo pequeño («02 · NUESTROS CLIENTES»), tarjetas blancas con una negra destacada y una línea de tiempo con «Estamos aquí».
  1. Portada con el logotipo grande
  2. Representamos al talento musical para el audiovisual: fichas de Claudia Pons y Lourdes Hernández
  3. Una compañía donde las oportunidades circulan: 4 tarjetas y la lista de sectores
  4. Plan de carrera: 3 pasos
  5. Por objetivos, ordenado y transparente: Management, Agentes y La Compañía
  6. Sede en Barcelona y ambición global: División internacional y Partners para cobrar tus derechos
  7. Estamos completando nuestro roster: línea de tiempo de 4 hitos
  8. Nos gusta tu música: botón «Ir al cuestionario»
- Textos literales del PDF, con dos correcciones:
  - «otros países» pasa a «distintos territorios».
  - «Interesante Compañía» va siempre en negrita.
- Sin «Try Pitch», sin la pantalla de anuncio final y sin el lema «Música para lo que se ve».
- En PC el texto ocupa todo el ancho, con tamaños grandes. En móvil las tarjetas se apilan y se pasa de pantalla deslizando.

## Cuestionario combinado
- Entrada «Cuestionario profesional» con los 6 apartados: Quién eres, Trayectoria, Posicionamiento, Estructura y equipo, Preferencias y Contexto.
- Preguntas del PDF, literales, más estas del cuestionario actual que el PDF no recoge:
  - Trayectoria: actividad profesional principal y otras disciplinas.
  - Posicionamiento: media de facturación por proyecto en 2024, 2025 y 2026, distinguiendo entre series, documentales y cine.
  - Posicionamiento: cómo gestionas tu comunicación, promoción y posicionamiento.
  - Contexto: objetivos profesionales para los próximos tres años.
  - Contexto: «Algo que quieras contarnos sobre tu carrera profesional» (sustituye al «Mensaje»).
- Campo corto para datos y enlaces; campo grande para listas y explicaciones.
- Se mantienen el guardado automático, el envío y la confirmación.

## Respuestas ya recibidas
- No se borra nada. Las preguntas que se conservan mantienen su respuesta (nombre, email, teléfono, facturación, exclusivas, agentes, estudio, preferencias, objetivos...).
- Las preguntas antiguas que desaparecen siguen visibles en la ficha y en el Excel como columnas «(anterior)» mientras alguna ficha tenga respuesta en ellas.

## Detalles técnicos
- `src/components/candidate/slides.ts`: nuevo modelo por pantalla con disposición (portada, personas, tarjetas, pasos, equipos, dos columnas, línea de tiempo, cierre) y textos literales.
- Nuevo componente de pantalla en `src/components/candidate/`, con tokens de color en `src/styles.css` y la tipografía actual de marca.
- Logotipos ya existentes en el proyecto.
- `questionnaire.ts`: se conservan los ids existentes cuando la pregunta es equivalente; los nuevos ids se añaden a la lista permitida de `saveQuestionnaire`.
- `candidate-response-table.ts`: columnas desde la nueva definición, más las columnas heredadas presentes en filas existentes. Se actualizan los tests.
- Rutas `p.$token.index.tsx` y `p.$token.cuestionario.tsx`: solo cambia la presentación; el seguimiento de pantalla leída sigue igual (ahora sobre 8 pantallas).
- Sin cambios en la base de datos.
- Revisión en navegador a 1280 de ancho y en móvil; después se publica.

## Ajustes según la segunda versión del PDF
- Se alternan pantallas oscuras como en el PDF: portada, plan de carrera y sede en Barcelona en negro; el resto en hueso.
- La portada lleva el sello redondo «int.» sobre negro, el texto «interesante compañía.» grande y los rótulos «Presentación de compañía · Barcelona · 2026».
- El pie de la portada es «Agencia de representación de compositores y artistas · Bandas sonoras · Música visual». No se incluye el lema prohibido.
- Pie final del cuestionario: «Gracias · hola@interesante.es».

## Icono de la pestaña (favicon)
- El icono de toda la app, y de la presentación, es el sello redondo «int.» de la portada del PDF: letras negras sobre círculo hueso.
- Se extrae del PDF en buena resolución y se guarda como icono real de la app, sustituyendo al actual.
