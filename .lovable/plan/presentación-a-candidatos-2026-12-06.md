# Presentación a candidatos

Una presentación privada de 7 pantallas que se abre solo con un enlace único por candidato, y un panel en Recursos para crear enlaces y ver quién ha entrado y hasta dónde ha leído.

## Qué verá el candidato

- Enlace del tipo `interesante.app/p/<código largo>`, sin registro ni contraseña.
- Solo ve su presentación: no hay menú, ni enlaces al resto de la app, ni forma de llegar a otra pantalla. Buscadores bloqueados (noindex, nofollow).
- Si el enlace está desactivado o no existe: solo "Este enlace ya no está disponible."
- Una pantalla por slide, con flechas, teclado y deslizar en móvil, e indicador 1/7, 2/7…
- Textos copiados literalmente del encargo, sin cambiar una palabra.
- Slide 7 con botón "Ir al cuestionario", que lleva a una pantalla vacía titulada "Cuestionario" (se construye en el siguiente paso).

## Diseño (según el manual de marca)

- Fondo hueso #F7F6F2, texto negro #0D0D0D, rojo flúor #FF2D16 solo para el punto y acentos mínimos (botón, número de slide).
- Titulares en Bricolage Grotesque (800 para la raíz, 400 el resto); indicador, pies y etiquetas en Space Mono.
- Logotipo "interesante compañía." en una línea con el punto rojo arriba en cada slide; sello "int." en la portada. Se usan los logos que has subido.
- Pensado primero para móvil: texto grande, márgenes amplios, mucho espacio en blanco. Sin fotos, iconos decorativos ni emojis.
- Los slides largos (2 y 3) se ordenan en bloques con jerarquía tipográfica, para que se lean sin zoom y sin partir el texto.
- Esta pantalla usa la paleta de la marca, no el fondo de la app, porque la ve gente de fuera.

## Panel interno: Recursos → Presentación a candidatos

- Solo BIG C (administración).
- Crear candidato: nombre, email y notas internas. Se genera el enlace y se copia con un clic.
- Activar / desactivar el enlace en cualquier momento.
- Listado ordenable por fecha con: abierto o no, primer y último acceso, slide máximo alcanzado (p. ej. 5/7), número de visitas, tiempo total de lectura, y estado del cuestionario (sin empezar / empezado / terminado).
- Al abrir un candidato: detalle de sus visitas (fecha, slide alcanzado).

## Seguimiento

Cada vez que el candidato abre el enlace o cambia de slide se guarda: fecha, slide alcanzado y tiempo en pantalla. Solo se guarda lo de ese enlace.

## Detalles técnicos

- Tablas `candidate_presentations` (nombre, email, notas, token aleatorio de 32 bytes, activo, primer/último acceso, slide máximo, estado del cuestionario) y `candidate_presentation_visits` (visita, slide, segundos). RLS: solo BIG C lee/escribe; sin acceso para `anon`.
- El candidato nunca toca las tablas directamente: la ruta pública `/p/$token` llama a funciones de servidor que buscan por token exacto con el cliente privilegiado y devuelven solo nombre y estado activo. El registro de progreso valida token + rango de slide con Zod y solo actualiza esa fila. Así un token no puede leer ni modificar otro candidato.
- `/p/$token` y `/p/$token/cuestionario` fuera del layout autenticado, con `noindex, nofollow` en head y sin cabecera ni menú de la app.
- Panel en `src/routes/_authenticated/_admin/recursos.candidatos.tsx`, enlazado desde la portada de Recursos, con comprobación BIG C también en servidor.
- Fuentes Bricolage Grotesque y Space Mono cargadas solo en esta pantalla; logos subidos como recursos de la app.
- Slides: componente propio con navegación por URL (`?s=3`), deslizamiento táctil, flechas y teclado.

## Fuera de alcance

- El cuestionario (siguiente paso).
- Envío automático del enlace por email: se copia y se envía a mano.
