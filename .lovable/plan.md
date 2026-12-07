# Mapa de arquitectura: para qué sirve cada sección y qué pasa si se quita

## Objetivo
Un dossier de arquitectura, sin cifras de uso ni de facturación, para decidir qué secciones conservar, fusionar o eliminar. No se toca la app.

## Entregables (en Archivos)
1. **Mapa de dependencias (PNG)**: las 13 zonas y sus pantallas. Las flechas indican «esta sección lee información de esta otra». Las secciones aparecen en tres anillos:
   - **Núcleo**: si se quita, se rompe media app.
   - **Conectadas**: leen del núcleo y alimentan a otras.
   - **Islas**: solo se usan a sí mismas.
2. **Ficha por sección (PDF o Word)**, con:
   - Para qué sirve.
   - De dónde toma la información.
   - A quién alimenta.
   - **Si la elimino, qué deja de funcionar.**
   - Si se solapa con otra sección.
   - Recomendación orientativa: conservar, fusionar o candidata a eliminar.
3. **Matriz Excel**: secciones en filas y columnas, con una marca donde una depende de otra.

## Lo que ya muestra la revisión del código
- **Núcleo** (la información que más secciones comparten): Producciones (la leen 28 pantallas), Compositores/Roster (23), Equipo IC (16), Productoras (13), Contratos y Sprints de facturación (9-10), Oportunidades (9), Calendario (8).
- **Islas** (su información no la lee ninguna otra sección, o solo los KPIs de Empresa):
  - Marketing (Campañas, Métricas, Obligaciones).
  - En Comunicación: Festivales, Premios y Publicaciones.
  - Documentos de venta.
  - Templates.
  - Actividad internacional.
  - Subvenciones.
- **Duplicidades de arquitectura**:
  - Hay dos sistemas de Subvenciones independientes: uno en Partners/Oportunidades y otro en Departamentos. Cada uno guarda sus propios datos.
  - Departamentos y Recursos repiten pantallas de Empresa, Calendario y Templates. Son accesos repetidos, no secciones con información propia.
  - Templates aparece en dos menús.

## Pasos
1. Recorrer cada pantalla del menú, más el Portal del artista y la Presentación a candidatos. Anotar qué información lee y cuál escribe, siguiendo también los componentes compartidos y las automatizaciones (avisos, cálculos de ocupación, actividad del portal).
2. Clasificar cada sección en núcleo, conectada o isla, y redactar la consecuencia concreta de eliminarla. Ejemplo: «quitar Contratos rompe la propuesta de sprints y la pestaña Contratos del portal».
3. Dibujar el mapa y revisar que se lea bien. Generar el dossier y el Excel.

## Detalles técnicos
Las dependencias salen del código: consultas a tablas por ruta y por componente importado, funciones del servidor y disparadores o funciones de la base de datos (por ejemplo, `roster_occupancy_months` y `notify_task_assignment`). No se usan datos de visitas ni recuentos de registros. Las recomendaciones son orientativas: la decisión de eliminar es de la usuaria, y cualquier eliminación sería un trabajo aparte.
