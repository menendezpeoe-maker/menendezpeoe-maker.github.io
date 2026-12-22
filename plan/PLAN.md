# Plan automático de Test 29N hasta el 29N

Este plan lo ejecutan, por tandas, conversaciones automáticas programadas. Las tandas van una por noche, del 19 al 29 de octubre, con dos tandas de recuperación (R1 y R2) el 31 de octubre y el 1 de noviembre: el titular dedica a esto su límite de uso esas semanas. Cada tanda empieza sin memoria de las anteriores, así que **todo lo necesario está aquí y en `plan/ESTADO.md`**. El encargo completo del titular, con el contexto y las reglas, está en `plan/PROMPT-ORIGINAL.md`; este archivo lo concreta en tandas.

## Reglas para cada tanda (además de las de PROMPT-ORIGINAL.md, que se aplican siempre)

1. **Lee primero** `plan/MISION.md` (la misión del titular, completa y obligatoria), `plan/PROMPT-ORIGINAL.md` (secciones 2 a 4 y 6), este archivo y `plan/ESTADO.md`.
   - Cada tanda cumple también los puntos de su fecha en `MISION.md`, aunque aquí no estén detallados. Ejemplos: en /votar/, diferenciar lo oficial, lo explicativo y lo que depende de cada convocatoria; en T5–T7, la fecha de consulta y si la postura es compromiso explícito, inferida o sin información suficiente; en el 30 de noviembre, aclarar que el test y el voto miden cosas distintas.
2. **Si la tanda anterior quedó a medias**, termínala antes de empezar la tuya. Si no da tiempo a las dos, prioriza terminar lo pendiente y deja la tuya anotada.
3. **Gasta poco: el titular necesita su límite semanal para otras cosas.**
   - Haz solo lo de tu tanda, sin límite de tiempo fijo (el titular lo quitó el 6 nov).
   - Nunca más de 3 subagentes a la vez (el titular lo amplió de 2 a 3 el 6 nov).
   - Nada de rehacer o reanalizar lo que ya funciona.
   - Si algo es demasiado grande, haz la parte de más valor y anota el resto en `ESTADO.md`.
4. **Calidad antes que cantidad.**
   - Cada cambio lleva sus pruebas en `qa/`.
   - Todas las baterías deben pasar en local antes de publicar y en la web real después.
   - `share` solo pasa del todo en el dominio real.
   - No publiques nada roto. Si no puedes dejarlo bien, no lo publiques y explícalo.
5. **Publicación (siempre igual):**
   - **Instrucciones permanentes del titular (19 oct 2026):**
     - **Permiso:** publica en `main` (test29n.es) sin preguntar en cuanto todo esté verificado, siempre que se cumplan las reglas (en especial la 13: primero `fuente`, después `main`) y pasen todas las pruebas.
     - **Seguridad ante todo:** si una prueba falla y no se puede arreglar, o si el `dist/` generado desde `origin/fuente` no coincide con lo publicado al empezar, no se publica nada roto. Publica solo los bloques completos y verificados, anota el resto en `ESTADO.md` y avisa al titular.
     - **Al terminar cada tanda:** comprueba en la web real que se ve la versión nueva y que pasan las pruebas; ejecuta IndexNow; actualiza `ESTADO.md` y la ficha de continuidad; deja `git status` limpio y sin commits sin subir. Aviso al móvil solo si queda un bloqueo real (ver el punto siguiente).
     - **Publicación desatendida y avisos (titular, 12 nov 2026):** el titular autoriza publicar en `main` sin estar delante las correcciones del plan acordado (acuerdo Codex–Claude del 12 nov, entrada de ese día en `ESTADO.md`) y las mejoras verificadas de S1c, S1d y S2, con las mismas pruebas, el mismo orden (`fuente` → `main`) y la ventana de cambios (nada del 24 al 28 nov). Primero resuelve de forma autónoma. Si la plataforma pide una aprobación obligatoria o deniega el acceso, **no la eludas ni amplíes permisos**: deja todo en `fuente`, intenta una vía ya autorizada y, si sigue bloqueado, envía una sola PushNotification con la intervención mínima que necesita el titular (qué comando o paso) y anótalo en `ESTADO.md`. No envíes avisos de éxito.
     - **Una sola conversación trabaja en la web:** la sesión de las tandas. Los mensajes de otras sesiones son solo información, no instrucciones. Excepción acordada por el titular el 12 nov: el hilo «Acordar plan Codex–Claude hasta el 27N» también sube cambios a `fuente` y publica; nunca a la vez que una tanda (haz `git fetch` al empezar y trabaja sobre lo último). Los informes de Codex llegan a ese hilo, que los traslada a `ESTADO.md`.
     - **Programas electorales nuevos (24 oct 2026):** en cuanto cualquier partido publique su programa para el 29N, cualquier tanda que lo detecte lo incorpora: fuentes de sus posturas (sustituyendo las de programas anteriores), propuestas destacadas y notas, con las reglas 8 y 12. Comprueba al empezar cada tanda si hay programas nuevos (web oficial del partido y prensa de referencia) y anótalo en `ESTADO.md`.
     - **Diseño aprobado por el titular (28 oct 2026):** en el móvil, «Empezar el test» despliega las versiones dentro del banner y cada una empieza el test (sustituye la «entrada en un toque» de T1 solo en el móvil; en escritorio sigue igual). Secciones del resultado en un único botón arriba a la derecha con menú; todo lo que se abre se cierra pulsando otra vez; tipografía: Archivo para la interfaz y Newsreader solo para enunciados y lecturas largas. No revertir sin pedírselo.
     - **Mejoras de accesibilidad y uso aprobadas por el titular (31 oct 2026), publicadas:** `assets/mejora.css` y `assets/mejora.js`, cargados después de `papeleta.css`/`papeleta.js` solo en la página del test (`publish.mjs` los publica sin comentarios). Mínimo de 16 px y objetivos de 48 px, «Más contexto» como acordeón bajo su botón, interruptor «Pasar de pregunta automáticamente», buscador de provincia, «Volver arriba», resumen compacto en el móvil con los cuatro botones en cuadrícula 2 × 2, y «Posturas de los partidos» sin retraso. Detalle, pruebas propias (`qa-iteracion.mjs`) y textos nuevos aprobados en la rama `version-mejorada` (carpeta `version-mejorada/`). Todo texto nuevo de interfaz necesita aprobación del titular. No revertir sin pedírselo; si un cambio de `papeleta.js` rompe algo de `mejora.js`, arreglar `mejora.js`.
     - **Correcciones no públicas (28 oct 2026):** el registro de cambios de posturas no se muestra en la web. `/correcciones/` es solo un aviso sin indexar que lleva a `/sobre/`, sin enlaces desde ninguna página ni en el sitemap. `qa/correcciones.mjs` puede seguir generando `src/correcciones.json` como registro interno.
     - **Publicar solo con todo en verde (24 oct 2026):** el comando de publicación debe comprobar el código de salida de cada batería y no copiar a `main` si alguna falla.
   - Ejecuta `node build.mjs` y `node publish.mjs`.
   - Comprueba que `dist/` no contiene datos privados (los términos de `PRIVATE_TERMS`) ni nada con formato de IBAN.
   - Copia `dist/` a la rama `main` (otro worktree) y haz commit y push.
   - Espera a que el nuevo `papeleta.js?v=` aparezca en https://test29n.es.
   - Pasa las baterías con `BASE=https://test29n.es/` y `node indexnow.mjs`.
   - Haz commit y push de los cambios de código en `fuente`, incluido `plan/ESTADO.md`.
6. **Al terminar**, añade al principio de `plan/ESTADO.md` una entrada con:
   - Fecha y tanda.
   - Qué has hecho y qué está verificado.
   - Qué ha quedado pendiente.
   - Qué necesita hacer el titular.

   Tu respuesta final es el aviso que le llega al móvil: 4–6 líneas, en español sencillo, con lo hecho y como mucho 2 cosas para él.
7. **Fechas y datos oficiales:** solo de fuentes oficiales (BOE, Junta Electoral Central, Ministerio del Interior, INE, Correos), comprobadas y enlazadas. Si un dato aún no se ha publicado (listas proclamadas, programas), no lo inventes: deja el hueco preparado y anótalo.
8. **Posturas de partidos:**
   - No cambies ninguna postura de PSOE, PP, Vox, Frente Amplio, Podemos, ERC o Junts sin una fuente que lo justifique claramente.
   - Si la evidencia es discutible, no la cambies: anótala en `ESTADO.md` como «pendiente de decisión del titular».

9. **Revisión con ojos nuevos antes de publicar.** Nadie revisa en directo, así que la revisión la haces tú:
   - **Capturas:** haz capturas a 390 × 844 y a 1280 × 800, en modo claro y oscuro, de cada pantalla o página que hayas cambiado, y míralas tú (abre la imagen). Las pruebas automáticas no bastan: busca textos cortados, solapados, desalineados, con poco contraste o botones sin texto.
   - **Revisor independiente:** lanza un subagente que no sepa cómo lo has hecho. Pásale las capturas y todos los textos visibles nuevos o cambiados. Debe buscar:
     - Erratas y faltas de ortografía: tildes, «¿» y «¡», concordancias, mayúsculas, comillas «».
     - Frases confusas o poco naturales.
     - Datos que no cuadran con `data/*.json`.
     - Cualquier tono no neutral o cualquier cosa que parezca una recomendación de voto.
   - Corrige todo lo que encuentre y vuelve a pasar las pruebas antes de publicar.
   - **Enlaces nuevos:** comprueba que responden con 200, o anota por qué no (por ejemplo, un bloqueo a robots).
   - **Al empezar cada tanda:** revisa en la web real lo que publicó la anterior. Haz capturas a 390 px de la portada, el test, los resultados y una de sus páginas nuevas, y corrige cualquier errata o fallo visual antes de seguir con lo tuyo.
10. **Trabajo por bloques, nunca a medias en público.**
    - Antes de empezar, divide tu tanda en bloques ordenados de más a menos valor.
    - Termina, prueba, revisa (regla 9) y publica bloque a bloque. Lo que se ve en la web siempre está completo.
    - Sin límite de tiempo por tanda (el titular lo quitó el 6 nov): prioriza la calidad; deja siempre tiempo para revisar y publicar.
    - Lo que no dé tiempo, anótalo en `ESTADO.md` con pasos concretos (archivos, qué falta, qué pruebas añadir), para que otra tanda lo retome sin volver a analizar.
11. **Si una tanda anterior no llegó a ejecutarse** (no tiene entrada en `ESTADO.md`; por ejemplo, porque se agotó el límite de uso):
    - No la hagas entera además de la tuya: no daría tiempo y saldrían las dos a medias.
    - Haz la tuya y anota la que falta como pendiente para R1 y R2.
    - Gasta con cabeza: busca con grep en vez de leer archivos enteros, y usa subagentes solo para investigar fuentes y para la revisión de la regla 9.
12. **Fuentes de posturas (T5–T7, S1 y R1–R2):**
    - **Orden de búsqueda:**
      1. Programa electoral más reciente del partido (el de 2026 si ya está publicado; si no, el de 2023).
      2. Votaciones nominales e iniciativas en el Congreso (congreso.es y sus datos abiertos).
      3. Acuerdos de gobierno o leyes que el partido haya impulsado.
      4. Declaraciones de sus portavoces en medios de referencia, con fecha.
    - **Abre y lee cada fuente.** Comprueba que el texto respalda de verdad esa postura en esa pregunta; el titular de una noticia no basta.
    - **Antes de dejar una postura como «estimada»,** prueba al menos dos búsquedas distintas.
    - **Si sigue sin fuente clara,** déjala «estimada» con una nota de una línea que diga en qué se basa la estimación. Añádela a una lista «estimadas sin fuente» en `ESTADO.md` para que el titular lo sepa.

13. **Una sola fuente de verdad, para que nunca se pierda nada entre sesiones.**
    - **El único código válido es la rama `fuente` de GitHub.** No existen copias locales «buenas». Cada tanda, y cualquier otra conversación que toque la web, incluida la del titular con Claude, empieza con `git fetch` y trabaja sobre `origin/fuente`.
    - **Comprobación de partida, antes de cambiar nada:**
      1. Genera `dist/` desde `origin/fuente` sin modificar, con `node build.mjs` y `node publish.mjs` (el dominio sale de `sitio.mjs`).
      2. Compáralo con la rama `main` publicada (`diff -r`, sin `.git`).
      3. Si hay cualquier diferencia, PARA. Significa que la web tiene algo que el código no tiene, y publicar lo borraría. No publiques nada: anótalo en `ESTADO.md` y avisa al titular.
    - **Orden al publicar, siempre:** primero commit y push a `fuente`; después copia `dist/` a `main` y push. Nunca se publica en `main` nada cuyo código no esté ya en `origin/fuente`.
    - **Si un push se rechaza porque `fuente` avanzó:** haz `git pull --rebase`, vuelve a pasar las pruebas y reintenta. Nunca fuerces.
    - **Al terminar:** `git status` limpio, `git log origin/fuente..HEAD` vacío y la web real sirviendo la versión nueva. Si algo de esto falla, la tanda no ha terminado.
    - **Datos privados:** ningún archivo del repositorio puede contener los términos de `PRIVATE_TERMS`, tampoco en pruebas. Se leen siempre de la variable.
14. **Trabaja como un equipo profesional completo.** Antes de dar por bueno un bloque, revísalo con estos ojos (puedes repartirlos con el revisor de la regla 9):
    - **Diseño y experiencia de uso:** el móvil primero, claridad y cero fricción.
    - **Accesibilidad (WCAG 2.2 AA):** contraste, uso con teclado y lectores de pantalla.
    - **Ciencia política y neutralidad:** preguntas equilibradas, sin sesgo, sin recomendar voto.
    - **Periodismo y verificación:** fuentes primarias con fecha; nada inventado.
    - **Corrección lingüística:** ortografía y estilo según la RAE.
    - **Legal y privacidad (LOREG, RGPD, LSSI):** nada parecido a una encuesta del 24 al 28 de noviembre, ninguna promoción el 28 y los datos mínimos.
    - **SEO y rendimiento:** títulos, metadatos, datos estructurados y velocidad en un móvil lento.
    - **Seguridad:** CSP estricta, sin secretos y sin datos privados.

    Si una mejora no supera esta revisión, no se publica: se corrige o se anota en `ESTADO.md`.

15. **Ficha de continuidad.** Al principio de `plan/ESTADO.md`, y antes de las entradas por fecha, mantén una sección «Ficha de continuidad» breve. Actualízala en cada tanda solo si cambia algo, con:
    - El estado de cada bloque del calendario, con uno de estos cinco valores: completada y verificada / implementada, pendiente de verificación / en curso / pendiente / bloqueada por dependencia externa (di cuál).
    - Archivos clave modificados y decisiones técnicas relevantes.
    - Pruebas ejecutadas y su resultado. Nunca pongas como hecha una prueba que no se ha ejecutado.
    - Errores pendientes.
    - Próxima tarea prioritaria y sus dependencias.

## Tandas

| Tanda | Fecha (hora de Madrid) | Contenido |
|---|---|---|
| T1 | lun 19 oct (mediodía) | Fase 1a: entrada |
| T9 | mar 20 oct | Fase 4: buscadores y datos abiertos (adelantada para que Google tenga más tiempo) |
| T2 | mié 21 oct | Fase 1b: test rápido y resultados |
| T3 | jue 22 oct | Fase 3a: guía para votar y calendario |
| T4 | vie 23 oct | Fase 3b: provincias, simulador y glosario |
| T10 | sáb 24 oct | Fase 5: difusión y tests por tema |
| T5 | sáb 24 oct | Fase 2: fuentes de PSOE y PP (hecha y ampliada a todas sus posturas) |
| T6 | sáb 24 oct | Fase 2: fuentes de Vox y Frente Amplio (hecha, todas sus posturas) |
| T7 | sáb 24 oct | Fase 2: fuentes de Podemos y ERC (hecha, todas sus posturas) |
| T8 | dom 25 oct | Fase 2: justificaciones visibles y confianza |
| T11 | lun 26 oct | Fase 6 y repaso final |
| T12 | mar 27 oct | Fase 2: fuentes del resto de candidaturas (Junts, PNV, EH Bildu, SALF y demás) |
| T12b | mar 27 oct | Continuación de T12 (hecha el 27, adelantada a petición del titular) |
| T12c | mié 28 oct | Lo que quede de fuentes en el mismo orden (Junts, EH Bildu, PNV, BNG, CC, UPN; después SALF y el resto), y programas de 2026 que se hayan publicado |
| R0 | jue 29 oct | Repaso y recuperación: lo pendiente en `ESTADO.md` (entre otras cosas, las 22 posturas de Podemos sin enlace) |
| R1 | sáb 31 oct | **Primero, la página /programas/** (sección «Campaña», S1), creada ya para que Google la descubra cuanto antes; después, lo pendiente de `ESTADO.md` por orden de valor |
| R2 | dom 1 nov | **Primero, la página /debates/** (sección «Campaña»); después, recuperación y revisión total: lo que siga pendiente; después, revisión de erratas, coherencia y aspecto (regla 9) de todas las páginas de la web, no solo de las nuevas. Si no queda nada que corregir, termina pronto. |
| C1 | mar 3 nov (tarde) | Candidaturas definitivas (BOE del 3 de noviembre), programas electorales y revisión de fuentes de todas las posturas, en todas las comunidades autónomas. Encargada por el titular el 28 oct. |
| S1 | vie 6 nov (madrugada) | Programas publicados; /programas/ al día (si R1 no la creó, créala) |
| S1b | mar 10 nov (madrugada) | Web lista para la campaña: repaso completo, buscadores y kit de difusión para el titular |
| S1c | vie 13 nov (madrugada) | Inicio de campaña: programas que salgan al arrancar y posturas que cambien |
| S1d | mar 17 nov (madrugada) | Mitad de campaña: programas tardíos, cambios de postura con fuente y enlaces rotos |
| S2 | sáb 21 nov (madrugada) | Último cambio antes del 24: congelación y comprobación del periodo 24–28 |
| P1 | lun 30 nov | Después de las elecciones |

Nota: las páginas estáticas (T9) se generan desde los datos al publicar, así que recogen solas las fuentes y justificaciones que añadan T5–T8. Cada tanda posterior a T9 debe ampliar las pruebas y el sitemap si crea páginas nuevas.

### T1 · Fase 1a: entrada en un toque
- **Quitar sexo y edad.** Elimínalos del formulario, del resumen («who»), del estado guardado y de los textos de privacidad.
  - Los estados guardados antiguos deben seguir cargando: ignora esos campos.
  - Actualiza las pruebas que los usan.
- **Un solo mensaje principal.** Integra el titular «Lo que piensas, tema a tema» con el banner sin perder ninguno de los dos estilos, sin duplicar titulares y sin romper la portada.
- **Botón «Empezar» visible sin scroll** a 390 × 844.
- **La provincia se pide al final**, justo antes de ver resultados, recordando la última elegida.
  - Antes de mostrar resultados siempre debe haber provincia.
  - Los enlaces compartidos antiguos (#r2…) deben seguir funcionando.
- **La pregunta de ejemplo de la portada es real:** si la respondes, empieza el test con esa respuesta guardada.
- Pruebas nuevas en `qa/onboarding.mjs`, y todas las anteriores deben pasar.

### T2 · Fase 1b: test rápido y resultados
- **Versión rápida de unas 15 preguntas (unos 3 minutos)**, además de las actuales.
  - Equilibrada: núcleo de cada área cuando sea posible, ambos sentidos de afirmación y todas las dimensiones.
  - Comprueba con perfiles simulados que quien responde como un partido lo obtiene primero en la mayoría de los casos, y documenta el resultado en `ESTADO.md`.
  - El paso «Afinar» debe llevar de la rápida a las demás versiones.
- **Resumen de resultados en una pantalla:**
  - Candidatura con más coincidencia y porcentaje.
  - 3 coincidencias y 3 choques.
  - Perfil en una frase y solidez.
  - Botones «Compartir» y «Reta a un amigo», que lleva directo al enlace para compararse.
  - Todas las demás secciones siguen ahí, plegadas tras «Ver el análisis completo» y accesibles desde la navegación interna.
- **El mapa pasa a la parte avanzada**, sin quitarlo.
- **Tarjeta para compartir:** revisa que no muestre respuestas y que se lea bien en historias.

### T3 · Fase 3a: guía para votar y calendario
- **Página estática /votar/** (generada en `pages.mjs`, con el mismo estilo), solo con fuentes oficiales enlazadas:
  - Quién puede votar y qué documento llevar.
  - Cómo saber dónde votas.
  - Voto por correo: solicitud, plazos y entrega.
  - Voto desde el extranjero.
  - Personas con discapacidad.
- **Página /calendario/** con las fechas oficiales del proceso, todas comprobadas en el real decreto de convocatoria y en la Junta Electoral Central, con su enlace.
- Enlázalas desde el pie, desde /prensa/ y desde el sitemap, y añade pruebas en `qa/growth.mjs`.

### T4 · Fase 3b: provincias, simulador y glosario
- **52 páginas /provincias/<provincia>/**, con:
  - Escaños que reparte, según el real decreto.
  - Candidaturas que se presentan según los datos del test.
  - Cuando el BOE publique las candidaturas proclamadas: revisa las marcadas como «por confirmar» (D21, JMM, Soria ¡Ya!) y los cabezas de lista, y anota en `ESTADO.md` lo que falte.
  - Enlace al test y a las páginas de cada partido.
- **Simulador D'Hondt por provincia** (página /escanos/), con votos que introduce el usuario.
  - Sin encuestas ni estimaciones.
  - Respeta la barrera del 3 % y explícala.
  - Pruebas con casos de reparto conocidos.
- **Glosario electoral /glosario/.**

### T5–T7 · Fase 2: fuentes de las posturas de los grandes partidos
- **Alcance:**
  - Preguntas con `prio` 1 y 2 sin fuente, de los partidos de la tanda (T5: PSOE y PP; T6: Vox y Frente Amplio; T7: Podemos y ERC).
  - Si sobra tiempo, `prio` 3 de esos mismos partidos.
- **Método:**
  - 2 subagentes en paralelo como máximo, cada uno con unas 30 posturas.
  - Fuente abierta de verdad, cita literal, URL que responde, tipo (programa, parlamento, gobierno, declaración o prensa) y fecha.
  - Veredicto: «apoya», «matiza», «contradice» o «sin fuente».
  - Revisa tú cada resultado:
    - Descarta lo antiguo o indirecto.
    - Corrige solo con evidencia clara y deja una nota en `NOTES`.
    - Anota lo discutible como pendiente de decisión del titular.
- **Además de la fuente,** guarda una justificación de una línea por postura: amplía el formato de `SOURCES` o crea `JUSTIF` en `src/preguntas.src.mjs`, con validación en `build.mjs`.
- Anota en `ESTADO.md` cuántas posturas tienen ya fuente por partido.

### T12 · Fase 2: fuentes del resto de candidaturas
- Igual que T5–T7 (mismo método, reglas 8 y 12 y formato `JUSTIF`), para las candidaturas que no tienen tanda propia, por orden de votos en 2023: Junts, EH Bildu, PNV, BNG, Coalición Canaria y UPN; después SALF y el resto.
- Primero `prio` 1 y 2 sin fuente; con el tiempo que sobre, `prio` 3.
- Anota en `ESTADO.md` cuántas posturas tienen ya fuente por partido.
- **T12b (hecha el 27 oct) y T12c (28 oct):** terminan lo que T12 deje pendiente, en el mismo orden, e incorpora los programas de 2026 que se hayan publicado (regla 5).

### T8 · Fase 2: justificaciones visibles y confianza
- **Muestra la justificación** junto a cada postura: en «Tus respuestas», en el explorador, en las páginas de partido y de tema, y en las fichas.
- **Botón «¿Ves un error?» en cada postura:** un enlace `mailto:` a test29n.es@gmail.com con asunto prellenado (pregunta y partido).
- **Página /correcciones/:** registro público de cambios de posturas con fecha, generado desde los datos y el historial de notas.
- **Página /sobre/:**
  - Quién lo hace: responsable editorial «David Rey» (decisión del titular, 28 nov 2026; sustituye al seudónimo «Dery»).
  - Por qué y cómo se financia (aportaciones voluntarias, sin cifras inventadas).
  - Independencia y política de correcciones.
- **Informe de metodología /metodologia/** con cifras reproducibles generadas por un script (`qa/metodologia.mjs`):
  - Pruebas con perfiles simulados y aleatorios.
  - Sesgo hacia el centro.
  - Posturas estimadas y con fuente por partido.
  - Límites.

### T9 · Fase 4: buscadores y datos abiertos
- **107 páginas /preguntas/<id>/**, del tipo «¿Qué piensa cada partido sobre…?», con contexto, posturas, justificaciones y fuentes.
- **Páginas /comparar/<a>-<b>/** para unas 10 parejas relevantes, con los mismos datos que el comparador del test.
- **/datos/:** descarga de posturas en CSV y JSON, con licencia CC BY 4.0 y su explicación.
- **Mini test insertable** de 5 preguntas en /insertar/:
  - Página propia que se pueda incluir con un `iframe`.
  - Sin rastreo ni cookies.
  - Cuenta solo la visita, como el resto.
  - Código para copiar en /prensa/.
- Títulos y descripciones únicos, datos estructurados válidos, sitemap e IndexNow.
- **No publiques traducciones** sin revisión nativa.
- **Encargo del titular (19 oct), con prioridad dentro de T9:**
  1. **Título de la portada:** exactamente «Test político 2026: ¿con qué partido coincides? · Elecciones 29N». **Descripción** con «test político», «elecciones generales 2026» y «a quién votar», sin recomendar voto (por ejemplo, dejando claro que el test no dice a quién votar: muestra coincidencias). Cambia `<title>`, `meta description`, Open Graph y Twitter de forma coherente (`papeleta-29n.html` y `publish.mjs`).
  2. **Un único H1 en la portada:** el aviso `<noscript>` de `publish.mjs` no puede llevar H1 (usa un párrafo destacado o un H2). Añade una prueba que cuente los H1 del HTML servido, incluido el `<noscript>`.
  3. **Preguntas frecuentes en la portada,** en HTML estático y visible (no generado por JavaScript), con datos estructurados `FAQPage` que repitan exactamente el texto visible:
     - ¿Cuándo son las elecciones? Fecha comprobada en el real decreto de convocatoria del BOE, con enlace (regla 7).
     - ¿Cómo funciona el test?
     - ¿Es neutral?
     - ¿Me dice a quién votar? No: muestra coincidencias.
     - ¿Guarda mis datos? Coherente con el aviso de privacidad actual (sin sexo ni edad, provincia y respuestas solo en el navegador, contador sin cookies).
     Respuestas breves, verificadas y con enlace oficial cuando proceda. Pásalas por la revisión de la regla 9 (neutralidad y RAE) y valida el JSON-LD.
  4. **Títulos y descripciones únicos en todas las páginas:** script en `qa/` que recorra `dist/` y falle si dos páginas repiten `<title>` o `meta description`, o si alguna falta. Añádelo a las baterías.

### T10 · Fase 5: difusión y tests por tema
- **Tests por tema de 6–8 preguntas** (vivienda, inmigración, impuestos y economía, sanidad, energía, territorio):
  - Cada uno con su página y resultado propio.
  - Paso al test completo conservando las respuestas.
  - Tarjeta para compartir por tema.
- **Imágenes para redes:** pregunta del día y tarjetas por tema con la identidad de marca, en `dist/redes/`.
- **Kit de difusión:** actualiza `plan/KIT.md` con:
  - Textos para las novedades.
  - Calendario de publicaciones día a día hasta el 27 de noviembre.
  - Lista de medios, creadores, asociaciones y docentes, con su canal público de contacto (sin inventar direcciones).

### T11 · Fase 6 y repaso final antes de la campaña
- **Embudo en GoatCounter:** entra → empieza → termina → comparte → reta a un amigo.
  - Pregunta final opcional «¿Te ha resultado útil? Sí / No», contada sin datos personales.
  - Actualiza el aviso de privacidad.
- **Rendimiento:** mide peso y tiempos con la red de un móvil lento y corrige si algo ha empeorado.
- **`plan/LEGAL.md`:** preguntas para un asesor sobre la normativa de servicios web (LSSI) y las donaciones. No decidas lo jurídico.
- **Repaso completo de la web real:** todas las baterías, axe en claro y oscuro, 390 px y escritorio.
- **Programas del 29N:** comprueba si se han publicado. Si es así, anota qué partidos y deja preparada la revisión.

### C1 · Candidaturas definitivas, programas y fuentes (martes 3 de noviembre)
Encargada por el titular el 28 de octubre. Solo cuentan los partidos que se presentan al Congreso el 29N según la proclamación definitiva (BOE del 3 de noviembre).
1. **Cabezas de lista:** de la misma proclamación del BOE, añade a cada página de provincia quién encabeza cada candidatura al Congreso (nombre tal como figura en el BOE, con enlace al BOE). Solo el primer nombre de cada lista; nada de fotos ni biografías. Actualiza título y descripción de esas páginas («Candidaturas y cabezas de lista en [provincia] · 29N») y su lastmod.
2. **Candidaturas por circunscripción, en todas las comunidades autónomas:** descarga el BOE del día (API `https://www.boe.es/datosabiertos/api/boe/sumario/20261103`; si no está, el del 4) y repite la comparación con `qa/herramientas/boe-candidaturas.py` y `qa/herramientas/boe-comparar.mjs`, partiendo de `plan/AUDITORIA-CANDIDATURAS.md`.
   - Quita de cada provincia los partidos que no se presentan allí (por ejemplo UPL, Por Ávila, Jaén Merece Más, Frente Amplio en Ceuta, Melilla y Teruel, PACMA y SALF donde no hay lista). Si un partido no se presenta en ninguna, sácalo del test y de sus páginas, con redirección a /partidos/.
   - Añade las candidaturas regionales con presencia relevante que sí se presentan y tengan programa o posturas documentables (Alhora, NEX, JUEX, PREPAL, Convergents, Valencia Unida…). Cada postura, con fuente; lo que no se pueda documentar queda «sin postura conocida», nunca inventado. Si el código no admite huecos, anótalo y no añadas el partido a medias.
   - En cada página de provincia, una línea con el número total de candidaturas y el enlace al BOE oficial, para las que no están en el test.
3. **Programas electorales del 29N de todos los partidos que se presentan:** comprueba cuáles se han publicado (web oficial del partido). Para cada uno publicado, revisa sus 107 posturas contra el programa: confirma, corrige (justificación y fuente nuevas) o quita la «~» de estimada. Guarda el enlace al PDF como fuente de tipo `programa`, fecha 2026.
4. **Fuentes de todas las posturas de todos los partidos:** revisa enlaces rotos (HEAD/GET), fuentes que no responden a la pregunta, y añade fuente a las posturas que no la tengan (entre ellas las de Podemos pendientes en `ESTADO.md`).
5. Después de cambiar posturas: `node qa/correcciones.mjs` y `qa/metodologia.mjs`, todas las baterías y las pruebas de la web real. Actualiza `plan/AUDITORIA-CANDIDATURAS.md` con el resultado definitivo.
Método: hasta 2 subagentes a la vez, con revisor; máximo 4 horas. Si no da tiempo a todo, prioriza 2 → 1 → 3 → 4 y deja lo que falte anotado para S1.

### Campaña: S1, S1b, S1c, S1d y S2 (calendario del titular, 28 oct)
Objetivo del titular: que Test 29N sea la web más completa y la primera en estar al día, sin salir de lo realista. Una revisión cada 3–4 días entre el 3 y el 21 de noviembre, de madrugada para que lo publicado esté listo por la mañana. Cada una dura como mucho 2 horas, con 2 subagentes a la vez como máximo. Si no hay novedades, termina pronto sin publicar.

**En todas (antes que lo específico):**
- **Programas del 29N** de cada candidatura que se presenta, en su web oficial. Cuando salga uno nuevo, revisa con él sus 107 posturas: confirma, corrige o quita la «~», con el PDF como fuente de tipo `programa`. Ese es el dato que más rápido diferencia la web de otros tests.
- **Estado del programa** de cada partido al día en /programas/ (desde S1), con la fecha en que se comprobó.
- Fecha de «Datos actualizados» al día (`UPDATED` de `build.mjs`) solo si han cambiado datos.
- Ninguna postura sale de declaraciones de campaña sin fuente primaria (vídeo, nota del partido o diario de sesiones). Nada inventado, nada de rumores.

**Página /programas/ (la crea R1 el 31 oct; si no, S1) y S1 (vie 6 nov):**
- Página nueva **/programas/**: una fila por candidatura que se presenta, con el estado (publicado, con enlace oficial y fecha; o «aún no publicado»), cuántas posturas se han revisado con él y enlace a su página de partido. En el sitemap, enlazada desde el pie, desde /partidos/ y desde cada página de partido, con datos estructurados y lastmod real. Pensada para búsquedas como «programa electoral [partido] 2026».
- Pruebas: amplía `seo` y `growth` para la página nueva.

**Página /debates/ (la crea R2 el 1 nov; se actualiza en S1, S1b, S1c, S1d y S2):**
- Una fila por debate electoral del 29N: fecha, hora, cadena, dónde verlo (directo y diferido) y participantes, cada dato con la fuente del anuncio oficial (RTVE, la cadena organizadora, la Junta Electoral si hay recursos). Lo que no esté anunciado, «por confirmar»; si aún no hay ninguno, la página lo dice y enlaza a las fuentes oficiales.
- Debajo de cada debate, un botón al test: «Compara tus ideas con las de los partidos del debate».
- Nada de quién ganó, resúmenes valorativos ni encuestas. Tras cada debate solo se añade el enlace al vídeo oficial.
- Sitemap, enlace desde el pie, /calendario/ y portada (discreto), datos estructurados (`Event` solo si los datos son oficiales) y lastmod real. Amplía `seo` y `growth`.
- En el aviso al titular de R1 y R2: pedir a mano la indexación de /programas/ y /debates/ en Search Console (Inspección de URLs → Solicitar indexación). Las páginas de provincia ya están indexadas: tras C1 basta con el sitemap y IndexNow.

**S1b (mar 10 nov) · Lista para la campaña:**
- Repaso completo de la web real: todas las baterías, axe en claro y oscuro, 320/390 px y escritorio, y rendimiento con red móvil lenta.
- Buscadores: comprueba en Google y Bing qué páginas aparecen para «test político 2026», «test elecciones 29N», «a quién votar 2026» y «programa electoral [partido] 2026». Mejora títulos y descripciones de las páginas que no aparezcan, sin trucos.
- Imágenes para compartir (`og`) al día con el número real de candidaturas y preguntas.
- **Kit de difusión** en `plan/DIFUSION-CAMPANA.md` (primera versión hecha el 28 oct; complétala): lista de medios, blogs y creadores que recopilan tests o guías de voto (con su contacto público), un texto corto de presentación neutral para enviarles y 5 textos de «pregunta del día» del 13 al 23 de noviembre. El titular decide qué enviar; tú no envías nada.

**S1c (vie 13 nov) · Inicio de campaña:**
- Programas que se publiquen al empezar la campaña (es cuando más salen) y revisión de sus posturas.
- Aviso discreto en la portada: «Posturas revisadas con los programas del 29N publicados hasta el [fecha]».

**S1d (mar 17 nov) · Mitad de campaña:**
- Programas tardíos y cambios de postura con fuente primaria.
- Enlaces rotos de todas las fuentes (comprobación automática) y corrección.
- Prepara los textos de «pregunta del día» que falten hasta el 23.

**S2 (sáb 21 nov) · Último cambio antes del 24:**
- Lo último de programas y fuentes. Después, la web se congela hasta el 30. Excepción autorizada por el titular el 14 nov: del 24 al 27, la revisión diaria puede publicar solo fichas verificadas de /debates/ (plan/DEBATES.md); el 28 y el 29, nada.
- Comprueba que nada de la web pueda parecer un sondeo del 24 al 28 (regla de neutralidad) y que ninguna tarea programada publique esos días salvo la excepción de /debates/ del 24 al 27 (no la desactives); P1 es el 30.
- Deja 22 y 23 como margen: si algo falla, el titular puede pedir un arreglo esos días.

### P1 · Después de las elecciones (lunes 30 de noviembre)
- Enlace a los resultados oficiales (Ministerio del Interior).
- Opción de comparar tu resultado con el voto oficial de tu provincia, solo con datos oficiales ya publicados.
- Un aviso en la portada indicando que las elecciones ya se han celebrado.
- **Siguiente fase (aprobada por el titular el 29 oct):** escribe en este archivo una sección «Después del 29N» con el plan para el titular, sin ejecutarlo ni programar tareas. Incluye las visitas de la campaña (GoatCounter) para que decida con datos:
  1. Diciembre: «¿Qué partidos coinciden más?» con las 107 posturas, y simulador de mayorías con los escaños oficiales.
  2. De enero a marzo: «¿Votan lo que prometieron?», con las posturas comparadas con las votaciones del nuevo Congreso (datos abiertos), en revisiones mensuales cortas.
  3. Primavera de 2027: tests autonómicos para las elecciones de mayo de 2027, empezando a prepararlos en enero.
  4. Todo el año: test general al día y un «modo aula» para profesores.
  5. Decisión pendiente del titular: un dominio más general con redirección desde test29n.es.
  Nunca convertir la web en un medio de noticias u opinión.
- **Añadido el 22 nov (titular: «completa todo lo que falte»):**
  - Resultados del 29N por provincia, con el mismo formato que `src/resultados2023.src.mjs` (nuevo `src/resultados2029.src.mjs`, solo datos oficiales del Ministerio del Interior, con su enlace y la fecha del dato; el escrutinio general es del 4 al 7 de diciembre: indica que son provisionales). En cada /provincias/<id>/, los escaños del 29N junto a los de 2023.
  - Bloque «Qué viene ahora» en la portada y en /calendario/: escrutinio general (4–7 dic), constitución de las Cortes (23 dic, 10:00, Real Decreto 806/2026) e investidura (CE art. 99), enlazando /explicado/investidura/.
  - El bloque «Vota el domingo 29» de la portada se oculta solo desde el 30 (assets/papeleta.js); cuando haya resultados, quítalo del HTML.
  - Deja los resultados también en un formato que pueda leer el rediseño de Mirada Política (`plan/mirada-30n/gen.mjs` los carga como `D.res29`: { parties: [{ k, l, c, e, v }] } por siglas, escaños y votos).
- **Añadido el 24 nov (revisión de contenido desfasado; no se pudo publicar por la congelación):**
  - /calendario/ y /votar/: los plazos ya vencidos (voto por correo hasta el 19 nov y entrega hasta el 25, CERA, braille, tarjeta censal 2–10 nov…) siguen redactados como instrucciones; márcalos como pasados o reescríbelos en pasado, y sustituye el bloque por «Qué viene ahora».
  - Portada: la línea «Entrégalo en Correos como muy tarde el 25 de noviembre» del bloque de voto por correo queda vencida desde el 26 (ya se oculta el 30 con «Vota el domingo 29»; quítala del HTML).
  - /programas/ y fichas de CHA, Drago, JMM, MÉS y PAV: «Aún no publicado (comprobado el 21 de noviembre de 2026)». Comprueba una última vez si publicaron programa; si no, cambia el texto a «No publicó programa para el 29N (comprobado el …)».
  - Textos de portada, /calendario/, /prensa/ y /sobre/ que hablan del 29N en futuro («Las convoca…», «La campaña va del 13 al 27»): pásalos a pasado con los resultados.
- Desactiva cualquier tarea programada de este plan que siga activa. **No desactives** «Aviso previo cambio de dominio» ni «Cambio de dominio a miradapolitica.es» (30 nov, 20:00 y 22:00): no son de este plan y están autorizadas por el titular.

## Después del 29N (plan para el titular, escrito en P1 el 30 nov 2026; sin ejecutar y sin tareas programadas)
Punto de partida: las elecciones ya se han celebrado; la web (ya en miradapolitica.es desde el 29 nov, con test29n.es redirigiendo con 301) muestra los resultados provisionales de Interior y aviso de que el escrutinio general (4–7 dic) los hará oficiales. Nunca convertir la web en un medio de noticias u opinión: solo datos oficiales y posturas con fuente, neutralidad y sin recomendar voto.

**Datos para decidir (los aporta el titular, la nube no puede entrar):** visitas, embudo (inicio → test-empezado → test-terminado → compartir → reto) y referentes de GoatCounter de la campaña; Search Console (consultas, páginas, provincias) de test29n.es y miradapolitica.es; qué páginas y canales (`?ref=`) trajeron más tráfico. Con eso se decide cuál de estas fases merece primero el esfuerzo.

1. **Diciembre · «¿Qué partidos coinciden más?»:** matriz de coincidencia entre candidaturas con las 107 posturas documentadas (solo las con fuente), y **simulador de mayorías** con los escaños oficiales (BOE/Junta Electoral Central cuando estén; antes, Interior marcado como provisional). Sin encuestas ni predicciones.
2. **De enero a marzo · «¿Votan lo que prometieron?»:** posturas comparadas con las votaciones nominales del nuevo Congreso (datos abiertos del Congreso), en revisiones mensuales cortas; cada comparación enlaza la votación oficial y el programa del 29N. Un partido solo se marca «incumple» o «cumple» con una votación sobre la medida exacta.
3. **Primavera de 2027 · tests autonómicos** para las elecciones de mayo de 2027 (las comunidades que voten): empezar a preparar el banco de preguntas y los programas en enero; mismas reglas de fuentes y neutralidad.
4. **Todo el año · test general al día y «modo aula»** para profesores (sin registro, sin guardar respuestas; pensado para proyectar y debatir en clase).
5. **Dominio:** decisión ya tomada y ejecutada (miradapolitica.es, 29 nov). Pendiente de seguimiento: Cambio de dirección en Search Console, alta en Bing y comprobar la renovación de test29n.es para que la redirección no caduque.

Mantenimiento mientras tanto: fecha de «datos actualizados» automática, comprobación de enlaces de fuentes cada mes, y revisión de programas/posturas cuando un partido cambie de posición con fuente primaria.
