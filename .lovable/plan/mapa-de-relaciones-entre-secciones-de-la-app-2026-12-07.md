# Mapa de relaciones entre secciones de la app

## Qué recibirás
Un diagrama visual (que se abre en el chat y queda guardado en tus Archivos), más una tabla resumen en Excel. Muestran qué sección alimenta a cuál y qué se actualiza solo cuando cambias algo en otra.

## Contenido del mapa
1. **Bloques principales**: Oportunidades y cuentas, Roster (compositores y fichajes), Producciones, Economía y facturación, Partners y directores, Cine español, Catálogo musical, Tareas y calendario, Portal del artista, Comunicación y Marketing, Recursos (onboarding, presentación a candidatos), Empresa (actividad de usuarios).
2. **Flechas con significado**, en tres tipos:
   - «se nutre de» (lee datos de otra sección)
   - «actualiza automáticamente» (un cambio en una modifica la otra sin intervención)
   - «requiere confirmación» (pasa datos solo cuando alguien lo aprueba, como las fechas leídas de un contrato)
3. **Ejemplos clave** marcados: precio de venta = suma de ingresos; ocupación del roster y avisos semanales; portal del artista leyendo producciones compartidas; cuestionario recibido en «Quiero fichar a»; calendario mostrando «Facturado» y «Cobrado».
4. **Quién ve cada bloque** (BIG C, TEAM, ROSTER), con un color por rol.

## Tabla resumen (Excel)
Una fila por relación: sección de origen, sección de destino, qué dato pasa, si es automático o manual, y quién lo ve.

## Cómo se prepara
Se revisa la app sección por sección para comprobar cada relación de verdad, sin suponerla. No se cambia nada de la app.

## Detalles técnicos
- Fuente: rutas en `src/routes`, consultas en `src/lib`, triggers y funciones SQL (p. ej. `roster_occupancy_months`, sincronización de `fee_amount`, `notify_task_assignment`).
- Entregables: `/mnt/documents/mapa-relaciones.mmd` (Mermaid) y `/mnt/documents/mapa-relaciones.xlsx`.
- Si el diagrama completo resulta muy denso, se divide en un mapa general y mapas por área (Producciones/Economía, Roster/Portal, CRM/Fichajes).
