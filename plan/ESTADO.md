# Estado del plan (lo más reciente arriba)

## 2026-12-31 · Bloque del jueves de La semana nº 5 · PUBLICADO ~21:35 (main 8c86ef0, IndexNow y qa en directo comprobados)
- 8 noticias nuevas (21 en total), cada una con dos medios o más: ronda de contactos de Feijóo desde el 7 ene (quién va y quién no), el Supremo inadmite la denuncia contra Sánchez por la amnistía, PP y Vox ante el ataque de EE. UU. a Cuba, el Supremo archiva la querella por no investigar a Mazón, Madrid recurre al TC el decreto ley de vivienda, Armengol moviliza al PSOE para mayo, Sánchez homenajea a Azaña, fin de la misión FINUL en Líbano.
- Secciones tocadas: app/semana.js (upd 31 dic), sello «updated» 31 dic. Agenda sin cambios (investidura 12–13 ene ya fechada). Cola: lo publicado sale; siguen pendientes los temas con una sola fuente.
- Pruebas: test, paginas y difusion 12/12 OK.

## 2026-12-29 · Propuesta del Rey y fecha de investidura (búsqueda diaria, noticia extremadamente importante) · PUBLICADO ~21:25 (main ad4a5e4, IndexNow 200 · 385 URL, qa en directo TODO OK)
- nº 5 suma 2 noticias arriba (13 en total): el Rey propone a Feijóo como candidato y Álvarez de Toledo convoca la investidura para el 12 y 13 de enero (Europa Press ×2, elDiario.es, 20minutos; voces de PP, Vox y PSOE); el Supremo rechaza el recurso de Vox y declara válidas las elecciones en Melilla (Europa Press, elDiario.es, 20minutos; voces de Vox y PSOE).
- Secciones tocadas: app/semana.js (2 noticias, upd y prox = investidura 12 ene), AG en app/mirada.html (consultas con la propuesta; investidura con fecha 12–13 ene y fuente), sello «updated» 29 dic, plan/semana-cola.md (6 temas para el jueves 31).
- Pruebas: test, paginas y difusion 12/12 OK.

## 2026-12-28 · La semana nº 5 (28 dic – 3 ene) (tarea programada del lunes) · PUBLICADO ~10:30 (main a7b949b, IndexNow 200 · 383 URL, qa en directo TODO OK)
- nº 4 entero a SEM.arch (18 noticias); nº 5 abre con 11: consultas del Rey (28–29 dic), pacto PP–Vox alargado, plantón a la Zarzuela y réplica del PSOE, mensaje de Navidad del Rey y reacciones, reparto del dinero de los grupos en la Mesa (vuelve el 7 ene), grupo «Naciones por la Soberanía» en el Senado, PP y presupuesto europeo, archivo de Barrabés (caso Begoña Gómez), Montoro sigue en Tarragona, mensaje de Illa, récord de detenidos por yihadismo. Cada una con dos medios o más.
- Secciones tocadas: app/semana.js (nº 5, prox = 29 dic), sello «updated» 28 dic; agenda AG sin cambios (las consultas ya tenían fecha); cola vaciada de lo publicado. Fotos: 3 de archivo reutilizadas; Wikimedia y la API de Wikipedia dan 429.
- Pruebas: test, paginas y difusion 12/12 OK.

## 2026-12-27 · Revisión completa: animaciones y diseño de noticias (petición del titular, 17:54)
- Barrido de 33 tipos de página (una de cada familia del sitemap) a 390 px claro/oscuro y 1440 px, y de las 29 vistas de la aplicación: sin desbordes, imágenes rotas ni errores; gestos táctiles sin saltos.
- Fallos corregidos: en las fichas de Quién es quién el nombre salía repetido (x.full igual a x.name); etiquetas de partido de «Quién lidera cada partido» con texto blanco sobre colores claros (Vox, ERC, Bildu): ahora txtOn.
- Animaciones: transiciones con dirección (adelante entra por la derecha, atrás por la izquierda; vtRun en go() y back()); la foto de una noticia viaja de su tarjeta a la cabecera de la noticia y vuelve al ir atrás (view-transition-name mp-hero); barra de lectura bajo la franja en las noticias (--rp en toTopState); tarjetas de noticia con respuesta al pasar y al pulsar. Todo se apaga con «reducir movimiento».
- Diseño de la noticia: entradilla con capitular, «Por qué importa» como cita, cifra destacada sin partir; en pantallas anchas, columna fija «Lo último en política» (7 noticias de la semana).
- Capturas y vídeo en project files test29n/auditoria/propuesta-mirada/revision-27dic/. Pruebas: test, paginas y difusion 12/12 (temas y support con `sh qa/mklocal.sh` y servidor en :8765).

## 2026-12-24 · Bloque del jueves en «La semana» nº 4 (tarea programada) · PUBLICADO ~21:40 (main e89a1ed, IndexNow 200 · 372 URL, qa en directo TODO OK)
- 6 noticias nuevas (nº 4 pasa de 12 a 18), sin foto: ERC, Junts, Bildu, BNG y Adelante Andalucía no irán a las consultas del Rey; PP y Vox anuncian reforma del Reglamento y apuntan a las lenguas cooficiales (PSOE estudia ir al TC); la Mesa releva al letrado mayor (Galindo → Sara Sieira); la AN absuelve a Ignacio González (pieza del caso Lezo); el PSOE pide prisión provisional para condenados de Kitchen; Anticorrupción pide que Calama deje Plus Ultra. Todas con dos medios (Europa Press + elDiario.es).
- Secciones tocadas: app/semana.js (notas, upd 24 dic), sello «updated» de app/mirada.html; páginas propias y sitemap por el build.
- Pruebas: test, paginas y difusion 12/12 (temas necesitaba `sh qa/mklocal.sh` en el contenedor nuevo).

## 2026-12-23 (noche) · Constitución de las Cortes en «La semana» nº 4 (búsqueda diaria, noticia de máxima importancia) · PUBLICADO ~21:35 (main 9ec06867, IndexNow 200 · 366 URL, qa en directo TODO OK)
- 5 noticias nuevas arriba (nº 4 pasa de 7 a 12): Álvarez de Toledo presidenta del Congreso (186 votos PP+Vox+UPN; Mesa PP 3, PSOE 3, Vox 2, ERC 1; foto Commons CC BY 2.0 PP Comunidad de Madrid), consultas del Rey 28–29 dic (Feijóo sitúa la investidura la semana del 11 ene, según fuentes del PP), indulto parcial a García Ortiz (RD 1146/2026, BOE 22 dic), Rollán reelegido en el Senado (156) con García-Máiquez (Vox) y Montero (PSOE) de vicepresidentes, y RDL 47–49/2026.
- Secciones tocadas: app/semana.js (notas, upd, prox = consultas 28 dic), AG de app/mirada.html (consultas con fecha, investidura con la previsión del PP), cargo de Armengol en Quién es quién (vicepresidenta segunda), sello «updated» 23 dic; páginas propias de las 5 noticias y sitemap por el build.
- En cola sin publicar (una sola fuente): cese del letrado mayor del Congreso (elDiario.es), grupo propio de Vox en el Senado (Europa Press).
- Pruebas: test, paginas y difusion 12/12 OK.

## 2026-12-23 · Enlaces a la página de cada noticia y noticias relacionadas (titular: «la más transitada») · PUBLICADO 15:06 (main 5e892c9)
- Titulares de la portada (noticia principal) y de Actualidad (todas las tarjetas) enlazan con <a href> a la página propia de la noticia (la app la abre sin recargar). «Leer la noticia completa» de las historias abre esa página.
- Datos estructurados: BreadcrumbList (migas) en cada noticia y cada ficha de Quién es quién.
- Página de noticia: nuevos bloques «Más sobre este asunto» (otras semanas, mismos políticos) y «Lo último en política» (si la noticia es de una semana pasada: 3 de la semana actual), para retener a quien llega desde Google.

## 2026-12-22 (noche, 2.ª tanda) · Todas las páginas con el diseño de la aplicación y sin textos de la web antigua · PUBLICADO 21:13 (main 58fabb7)
- `envolver.mjs` (llamado por publish.mjs): las 248 páginas estáticas de pages.mjs (partidos, temas, preguntas, provincias, explicado, comparar, votar, calendario, glosario, metodología, datos, prensa, sobre…) se sirven dentro del marco de la aplicación (vista `pagina`): mismo menú lateral, barra superior, barra inferior, letras y colores. Conservan URL, título, descripción, canonical y JSON-LD. Su contenido va en <template id="pg-src">; prerender.mjs lo deja dibujado en #app y quita la plantilla (un solo H1, sin texto duplicado). Estilos: assets/papeleta.css acotado a .pg (dist/assets/pg.css) con los colores y letras de la aplicación.
- Sin envolver (tienen código propio): /debates/, /escanos/, /programas/ e /insertar/.
- La aplicación tiene ahora <main id="main"> (accesibilidad y pruebas). Los índices «En esta página» desplazan dentro de la aplicación (antes el salto de ancla disparaba «atrás» y volvía a la portada).
- Textos: fuera «Test 29N» como marca en pages.mjs (sobre, prensa, metodología, datos, temas, partidos, comparar); el recuadro del test dice «unos 4 minutos (15 preguntas) o 10 (40 preguntas)» en vez de «3, 5, 10 o 20 minutos».
- Pruebas adaptadas al marco (sin cambiar lo que comprueban): seo, territorio (glosario), opendata (iframe), indices (desplazamiento en .scroll), growth y stats (#app h1), mirada (vistas nota/pagina se recorren por sus rutas).
- Build: ~3,5 min (prerender de 358 rutas).

## 2026-12-22 (noche) · Noticias, Quién es quién, archivo y Elecciones 2027 con el diseño de la web (titular, 18:58) · PUBLICADO 19:46 (main 7029b12)
- El titular vio las fichas nuevas con el diseño y textos de la web antigua. Ahora esas 110 páginas son rutas de la aplicación (mirada.mjs, mismas URL): /actualidad/<noticia>/ (vista `nota`), /actualidad/archivo/ (vista `noticias`), /quien-es-quien/ (vista `politicos`) y /quien-es-quien/<id>/ (vista `politico`, con «En las noticias»), /elecciones-2027/ (vista `elecciones`, con «Mayo de 2027: quién vota y quién gobierna hoy»). Cada una con su título, descripción, canonical, og:image (foto de la noticia) y JSON-LD (NewsArticle con autor David Rey, ProfilePage, ItemList); HTML real por prerender.mjs (110 rutas, ~1 min).
- La aplicación lee el estado inicial de `data-s` en <html> y pone la URL propia al navegar (syncUrl): al abrir un político o una noticia dentro de la web, la dirección es la indexable. Tarjetas de políticos como enlaces reales (<a href> que la aplicación abre sin recargar).
- pages.mjs ya no genera esas páginas estáticas (solo registra las URL nuevas en src/noticias-urls.json); paginasNoticias, paginasPersonas y elecciones2027.mjs quedan sin uso. «Cargos revisados el …» de Quién es quién toma la fecha de D.updated.
- Pruebas: qa/seo acepta las rutas nuevas de la aplicación; test, paginas y difusion 10/12 (temas y support esperan el test antiguo, como antes). Navegación SPA y «atrás» comprobadas.

## 2026-12-22 (tarde) · Fase 2 del plan de audiencia: Quién es quién con página propia · PUBLICADO 14:58 (main b27fa45, IndexNow 361 URL) (titular, 13:21: «ocúpate de llegar al máximo de audiencia»)
- `personas.mjs` (llamado por pages.mjs): una página por político destacado de la aplicación (D.pols de app/mirada.html: 61) en /quien-es-quien/<id>/ (ProfilePage + Person: cargo, partido, foto con crédito, noticias en las que aparece, más del mismo partido o del Gobierno) e índice /quien-es-quien/ por grupos (Gobierno en orden: presidente y vicepresidencias primero). El id de D.pols es la URL: no cambiarlo nunca. Fotos en dist/assets/pol/.
- Noticias: bloque «Quién aparece en esta noticia» con enlaces a las fichas (por nombre completo, sin apellidos sueltos). Enlace «Quién es quién» en el pie de las páginas estáticas y de la aplicación.
- Las fichas se actualizan solas al cambiar D.pols o app/semana.js (las tareas programadas no tienen que hacer nada distinto).
- Nueva página permanente /elecciones-2027/ (`elecciones2027.mjs`): municipales y autonómicas del 23 de mayo de 2027 (LOREG art. 42.3), las 7 comunidades + Ceuta y Melilla de ese día, Baleares, Canarias y C. Valenciana «como tarde el 27 de junio», quién preside hoy cada una (enlace a su ficha), FAQ (FAQPage). Al publicarse cada convocatoria en el BOE, poner la fecha oficial y el enlace. Enlace en los pies.
- Pruebas: test, paginas y difusion 10/12 tras actualizar qa/growth (cuenta fichas y la página de 2027); temas y support esperan el test antiguo, como antes.

## 2026-12-22 (10:58) · Fase 1 del plan de audiencia: Google ve la web (petición del titular, 21 dic) · PUBLICADO (main ee56843)
- Plan completo: https://claude.ai/artifact/9JJ1zRrSmy59Zz2JgTmqQK (hilo «Aumentar audiencia y retención de la web»).
- HTML real en /, /actualidad/, /gobierno/, /resultados/ y /test/: `prerender.mjs` (llamado por publish.mjs) abre cada ruta de dist/ en Chromium (Playwright, movimiento reducido, 1280 px) y escribe en #app lo que dibuja la aplicación; al cargar, la aplicación lo vuelve a dibujar igual (CLS 0 medido a 390 y 1366 px). Antes los buscadores solo leían «Esta portada necesita JavaScript». Sin Playwright, avisa y publica como antes; `NO_PRERENDER=1` lo desactiva.
- Discover y Google News: `<meta name="robots" content="max-image-preview:large">` en todas las páginas; autor de cada noticia = persona «David Rey» (responsable editorial, enlace a /sobre/#h-quien) en NewsArticle y firma visible «Por David Rey»; feed RSS /feed.xml (50 últimas, con foto) enlazado en todas las páginas; /sitemap-noticias.xml (noticias de los dos últimos días) en robots.txt. Las noticias con foto ya la usaban como og:image (23 de 41).
- /sobre/: «Quién lo hace» pasa de «Dery» a «David Rey», como ya decía la aplicación (decisión del titular, 28 nov). CLAUDE.md, PLAN.md (regla de quién lo hace) y qa/confianza actualizados.
- Publicado con aviso al titular 20 min antes; en vivo comprobado (HTML previo, feed, sitemap de noticias, robots, /sobre/), IndexNow 200 (298 URL). Pruebas: test OK; paginas y difusion 10/12 (temas y support esperan el test antiguo, como antes). XML de feed y sitemap de noticias válidos.
- Secciones tocadas: portada y rutas de la aplicación (HTML previo), todas las páginas (cabecera), noticias, /sobre/, robots.txt.

## 2026-12-21 · La semana nº 4 (21–27 dic)
- Actualización semanal (lunes). nº 3 pasa entero a SEM.arch (18 noticias: se añadieron caso Kitchen, 15 dic, y muerte de Pasqual Maragall, 13 dic). nº 4 abre con 7 noticias: Mesa del Congreso (constitución 23 dic), Armengol al frente del Grupo Socialista, traspaso (28 documentos), Fiscalía Europea y diputado de Vox, PSOE pide a Feijóo aclarar concesiones a Vox, Puigdemont deja el Parlament, RD 1099/2026 (armas). Foto nueva: puigdemont.webp (Parlament de Catalunya, Commons).
- Quién es quién: rol de Puigdemont actualizado (renuncia al escaño, 18 dic). D.updated → 2026-12-21. Agenda: el próximo hito sigue siendo el 23 dic (se calcula por fecha).
- Pendiente: indulto parcial a García Ortiz (Consejo de Ministros del 21 dic, sin referencia oficial a las 12:45); resto en plan/semana-cola.md.
- qa local `test paginas difusion` 12/12 OK.

## 2026-12-19 (14:00) · Páginas de noticia: modo oscuro y tipografía (petición del titular, 13:50)
- «Qué significa para ti» se leía blanco sobre amarillo claro en modo oscuro (colores fijos). Ahora todo usa los colores del tema (claro y oscuro) y las tipografías de la marca (Fraunces + Onest, assets/mirada-fonts.css en esas páginas).
- Diseño de periódico: antetítulo, titular grande, fecha · territorio · minutos de lectura, foto con pie, entradilla con capitular, recuadro «Qué significa para ti», «Por qué importa» en cita, voces en tarjetas con el color del partido, fuentes al pie y «Más noticias de esa semana» con fotos. Archivo con miniaturas.
- Capturas en project files test29n/auditoria/propuesta-mirada/pulido-19dic/05–07. Pruebas: test, paginas y difusion 10/12 (temas y support, test antiguo, como antes).

## 2026-12-19 · Cada noticia con su página permanente (norma del titular, 12:09–12:12)
- Norma: las noticias no se borran; cuando llegan nuevas, las antiguas dejan de verse arriba pero siguen en la web y en los buscadores. Todas las noticias, pasadas y futuras, tienen página propia.
- `noticias.mjs` (llamado desde pages.mjs y mirada.mjs): lee app/semana.js (SEM.notas + SEM.arch) y genera /actualidad/<fecha>-<titular>/ (NewsArticle, foto como og:image, fuentes, voces, «Qué significa para ti», más noticias de esa semana) y /actualidad/archivo/ (todas las semanas). Van en el sitemap. Es automático: las tareas programadas no tienen que hacer nada distinto.
- Direcciones congeladas en src/noticias-urls.json (se hace commit, como lastmod.json): si se retoca un titular, la noticia conserva su URL (misma fecha y titular parecido). Nunca borrar entradas de ese archivo ni de SEM.arch.
- Enlaces: «Página de la noticia →» en cada tarjeta de Actualidad, «Leer la noticia en su página» en Semanas anteriores, «Archivo de noticias» en el pie de todas las páginas y en el noscript de la portada. qa/growth cuenta las páginas nuevas.
- Pruebas: test, paginas y difusion 10/12 (temas y support esperan el test antiguo, como antes).

## 2026-12-19 · Pulido visual y de animaciones (petición del titular, 11:40)
- Sin cambiar la base: bloque `<style id="pulido-19dic">` al final de app/mirada.html y tres retoques de JS. Capturas antes/después en project files test29n/auditoria/propuesta-mirada/pulido-19dic/.
- Menos adorno de plantilla: tarjetas de partidos, políticos y líderes sin franjas de color (el color queda en la etiqueta del partido); antetítulos en ámbar sin guion; cabeceras de sección con filete; radios más sobrios; aro de historias sólido.
- Movimiento: revelado más corto (12 px, 0,5 s), escaños y barra inferior sin rebote, historias con aparición suave, respuesta al pulsar las tarjetas, sombra de cabecera solo al desplazar. Todo se apaga con «reducir movimiento».
- Errores: al deslizar, el texto asomaba por encima de las pestañas fijas (La semana, Resultados, Partidos, Quién es quién, Elecciones): la máscara de difuminado anulaba la tapa; ahora las pestañas se pegan al borde (--stkT según el relleno). Foto del presidente alineada con su nombre en la portada. Fecha del menú lateral (marcaba 16 dic): toma la más reciente entre D.updated y SEM.upd.
- Pruebas: qa mirada OK; barrido de las 29 vistas a 390 y 1440 px sin textos cortados, imágenes deformadas ni desbordes; gestos táctiles simulados (vertical y horizontal) sin saltos. paginas 8/9 (temas necesita :8765, igual que antes del cambio).

## 2026-12-19 · La semana nº 3: Fiscalía Europea y Vox
- Petición del titular (01:38): revisar noticias nuevas. Publicada arriba la investigación de la Fiscalía Europea (EPPO, comunicado 17 dic) sobre contratos de la delegación de Vox en el PE y la petición de levantar la inmunidad de Buxadé; voces EPPO, Vox (Demócrata) y PSOE (Pilar Bernabé, El Español). Foto: retrato oficial del PE (Commons) en assets/semana/buxade.webp. upd → 2026-12-19. Resto (PP–Vox acuerdo programático, RD 1099/2026 armas) en cola para el lunes 21.
- Secciones tocadas: app/semana.js (Actualidad, historias, portada). qa mirada local TODO OK.

## 17 dic 2026 (21:00) · Bloque del jueves de «La semana» nº 3
- Nuevas: detenido un concejal del PP de Ribeira (operación Nemiña) y un concejal del PSOE de Zaragoza (caso Forestalia), con el mismo formato y la presunción de inocencia (norma del titular del 15 dic). La principal suma el equipo del PP (Ezcurra y Varela) y el representante de Vox. Sin fotos nuevas (fichas con etiqueta). 15 noticias. Cola limpiada.

## 16 dic 2026 (21:10) · Noticia del día: pensiones +3,5 % en 2027 (Real Decreto-ley 46/2026, BOE de hoy)
- Búsqueda diaria: el RDL 46/2026 (revalorización de pensiones) se publica el mismo día por ser una norma relevante; 2.ª en la lista, sin foto (ficha «Pensiones»), con enlace al explicador del decreto-ley. SEM.upd y D.updated → 16 dic. Resto, a la cola para el bloque del jueves.

## 14 dic 2026 (19:30) · Archivo de semanas anteriores, programación y «Explicado en 1 minuto» (petición del titular, 18:43 y 18:45)
- Actualidad: las ediciones anteriores no se borran. SEM.arch (nº 2 y nº 1, recuperadas del historial de app/semana.js) se muestra plegada en «Semanas anteriores», al final. El nº 3 solo lleva noticias nuevas (las 4 de la semana pasada pasan al archivo): 12 noticias.
- Programación: búsqueda diaria a las 20:37 (martes a domingo; publica el mismo día si es muy importante), bloque los jueves (20:37) y edición nueva los lunes (09:17), que pasa la anterior a SEM.arch.
- Explicado en 1 minuto: de 8 a 14. Nuevos (URL /explicado/<id>/): gobierno-en-funciones, sesion-constitutiva, como-se-forma-el-gobierno, escrutinio-y-proclamacion, voto-exterior, como-se-elige-el-senado, comprobados con el texto consolidado del BOE (CE 68.6, 69, 72, 98–101; Ley 50/1997 art. 21; LOREG 75, 103–114, 165–166). Corregido el adelanto electoral (54 días tras la convocatoria, LOREG art. 42). Arreglada la lectura fácil, que no salía en 7 de los 8 (claves antiguas en LF), y el enlace roto ex=presupuestos. Portada: «Para entender la política de estos días» = Gobierno en funciones, Sesión constitutiva, Investidura.

## 14 dic 2026 (14:15) · «La semana» nº 3 (14–20 dic) y actualización semanal
- app/semana.js: nº 3 con 16 noticias en una sola lista (etiqueta `st` en todas). Principal: reunión Sánchez–Feijóo (más de dos horas; Bolaños y Diego Rubio coordinarán el traspaso; nota de la Moncloa vía elDiario.es + Demócrata, Mundiario, The Objective, OKDIARIO). Nuevas: JEC voto exterior (35 provincias) y Melilla, PP–Vox, Puigdemont, PP y amnistía, Caso Leire, Armengol/congreso PSOE, Gernika, dependencia CLM (Ley 8/2026), conflicto Senado–Gobierno en el TC, Landaluce.
- Fotos nuevas WebP 1280×720 en assets/semana/: senado, landaluce, melilla, gernika, garcia-page (Commons, autor y licencia en el pie). Puigdemont, Amnistía y Caso Leire sin foto (Commons devolvió 429): el índice muestra una ficha con la etiqueta.
- app/mirada.html: D.updated 14 dic; Puigdemont (vuelta el 12 dic); Bolaños coordina el traspaso; índice de Actualidad con ficha `.sx-ph` para noticias sin foto.
- plan/semana-cola.md: quitadas las publicadas. Pruebas: qa/mirada TODO OK en local.

## 14 dic 2026 (01:35) · Animaciones, tipografía, colores y repaso de secciones (publicado tras visto bueno del titular, 01:13)
- Propuestas con capturas y vídeo en project files test29n/auditoria/propuesta-mirada/borrador-animaciones-14dic/ (v2 y v3).
- Menú de secciones nuevo (panel oscuro con apertura circular y fichas visuales), transiciones entre vistas (View Transitions), revelado al desplazar, cifras que cuentan, historias que se abren desde su círculo con la foto entera, barra inferior con indicador animado. Todo se desactiva con «reducir movimiento».
- Portada sin repeticiones: titular de la semana → historias → noticia principal → Gobierno (cuenta atrás) → «Quién lidera cada partido» (sin escaños; solo en «Suma escaños»).
- Tipografía Fraunces (titulares) + Onest (texto), propias en assets/fonts (assets/mirada-fonts.css). Paleta: papel #f7f4ec, tinta #12151c, enlaces ámbar #8a5a00, marca #f5c400 (ningún color de partido).
- Foto de Pedro Sánchez reencuadrada desde el original de Commons. Actualidad en PC: foto principal 16:9 entera, en dos columnas. Títulos: Glosario, Autonomías; «Quién la hace».
- qa/mirada.mjs espera 300 ms tras go() (el redibujado va dentro de la transición). Pruebas: mirada OK; barrido de encuadre 29 vistas 390/1440 OK.

## 13 dic 2026 (18:50) · Quitado el registro de correcciones vacío de «Quién la hace» (petición del titular; main 1c8fe3cb)

## 13 dic 2026 (18:20) · Historias de la semana, cuenta atrás y «Suma escaños» (publicado, main 26b6bede)
- Revisión completa de las 29 vistas (390 y 1440 px). Propuesta con capturas y vídeo en project files test29n/auditoria/revision-13dic/; el titular la aprobó a las 17:22.
- Portada: «La semana en historias» (fila de fotos; visor a pantalla completa con avance automático, dedo, teclado y compartir; vistas recordadas en localStorage `mp_st`), cuenta atrás al próximo paso de la agenda y hemiciclo interactivo «Suma escaños» (sustituye hemiciclo + tabla; da leyenda en móvil). Actualidad: botón «Verlas en historias».
- `SEM.notas[].st`: etiqueta corta (1–3 palabras) de cada noticia para las historias; si falta, se usan las 3 primeras palabras del titular.
- Correcciones: scrollIntoView desplazaba `div.main` y ocultaba la cabecera (se repone a 0), titulares del índice a 3 líneas, agenda (escrutinio en pasado; proclamación «En curso» tras la JEC 11–12 dic), contraste de «Datos abiertos» en Datos y método, zonas táctiles del pie, etiqueta «Gobierno».
- Pruebas: mirada, paginas, stats, indices y el resto OK. Fallan e2e, share y rendimiento porque esperan `#start-btn` del test antiguo (papeleta), que ya no se publica: hay que actualizar esas baterías.

## 11 dic 2026 (01:50) · Desplazamiento fluido y revisión de encuadre (publicado)
- Desplazamiento: html/body sin desplazamiento ni rebote (overscroll-behavior:none) y .scroll con overscroll contain; las tiras horizontales (pestañas, chips, filas) ya no capturan el gesto vertical; carruseles con snap «proximity». Rueda del ratón y teclado (AvPág, flechas, espacio) desplazan el contenido aunque el puntero esté en la cabecera, la franja o el menú lateral.
- Actualidad sin numeración ni «de la más a la menos importante» (petición del titular, 00:26).
- Gobierno: los 22 miembros en orden protocolario (presidente, vicepresidencias, ministerios por precedencia) y en dos columnas compactas en móvil. Políticos: selector Destacados/Cabezas/Diputados sin cortes y filtros de grupo en una línea deslizable. Agenda: la proclamación de electos («Pendiente») antes de la sesión constitutiva del 23 dic.
- Barrido de 25 vistas a 390, 768 y 1440: sin desbordes horizontales ni errores; qa test+paginas 10/10, qa en directo OK.

## 11 dic 2026 (00:20) · Web por prioridades y «La semana» nº 2 publicadas
- Orden del titular (10 dic): 1) La semana / Actualidad; 2) Gobierno actual y futuro, partidos y líderes; 3) test; 4) archivo 29N, debates y resto.
- Portada: «Lo más importante de la semana» (noticia principal + 4), tarjetas Gobierno y Partidos y líderes, después resultados del 29N. Nueva URL /gobierno/ (las antiguas no cambian). Menú y barra móvil: Inicio · Actualidad · Gobierno · Quién es quién · Test. Pestañas fijas sin solapes al desplazar.
- /actualidad/: una sola lista ordenada por importancia, SIN secciones; todas las noticias visibles nada más entrar (índice con miniatura, 8/8 en 390×844 y 1440×900), después cada noticia completa (foto, «Qué significa para ti», «Quién dice qué», fuente y «También lo cuentan»), «Lo que viene» (programas PP, PSOE, Vox, FA).
- nº 2 (7–13 dic, actualizado 10 dic): traspaso Sánchez–Feijóo (lunes 14), recursos de Vox al voto CERA y credenciales, negociación PP–Vox, aplazamiento del presupuesto UE, alquiler en 118 municipios catalanes (BOE), gestora del PSOE, ayudas al cine de CyL (Moncloa), aeropuertos Canarias y CyL (BOE). Descartadas por no verificadas con dos fuentes: Junta de León/Ester Muñoz, Supremo/Ceuta, caso Leire Díez, subida de pensiones 2027.
- Sistema permanente (titular 10 dic): búsqueda diaria; lo extremadamente importante se publica el mismo día; lo secundario va a la cola plan/semana-cola.md y sale en el bloque 1 (jueves, lun–mié) o bloque 2 (lunes, jue–dom, con la actualización semanal de todas las secciones). Solo hechos verificables (fuente oficial o dos medios fiables).
- Secciones tocadas: portada, /actualidad/, /gobierno/, menú, barra, páginas estáticas (cabecera), sitemap, D.updated 10 dic.

## 10 dic 2026 (noche) · Revisiones diarias 8–10 dic y preparación de «La semana» nº 2 (sin publicar)
- Revisiones diarias 8, 9 y 10 dic: nada de nivel urgente (BOE: sentencias TC 72-74/2026 de amparo, traspasos de aeropuertos RD 1082/1083/2026, Ley Foral 17/2026; Consejo de Ministros 9 dic rutinario en funciones). No se publicó nada.
- Titular 10 dic: «La semana» debe priorizar lo que importa a la gente (medidas del futuro Gobierno, polémicas por declaraciones, leyes; todos los partidos, primero los que gobiernan/presiden/oposición) y una página de noticias más visual, con foto adecuada y de calidad.
- Candidatas nº 2 (lunes 14): traspaso de poderes y reunión Sánchez-Feijóo lun 14 10:00 (rueda de prensa Moncloa 9 dic; falta enlace exacto); tope al alquiler prorrogado en 118 municipios de Cataluña (BOE-A-2026-25915); Vox recurre el voto CERA en todas las provincias y juntas lo rechazan, credenciales paralizadas y retomadas (falta fuente oficial JEC/Congreso); JEZ Melilla rechaza reclamaciones PP/Vox (falta fuente); Junta Provincial de León → Fiscalía por la foto del voto de Ester Muñoz, PP recurre (falta fuente); Gobierno impugna (CE 161.2) cláusula de ayudas al cine de CyL (Moncloa 9 dic); aeropuertos Canarias/CyL (RD 1083 y 1082/2026); Supremo rechaza otra vez la querella de Vox por Ceuta (falta auto); UE: posible aplazamiento del Consejo Europeo a enero (sin confirmar). Congreso, Senado, JEC, TC y Consilium dan 403 desde la nube: verificar desde el Chrome del titular.
- Nueva página «La semana» (rama local semana-v2, commit 248227fb; parche en project files test29n/auditoria/propuesta-mirada/borrador-semana-10dic/semana-v2.patch; prueba https://claude.ai/artifact/7n3GCKkVupGyMVFoEkFmg3): secciones nuevas Investidura y Gobierno · Debate político · Te afecta; cada noticia con foto 16:9, «Qué significa para ti», «Quién dice qué» (voces de todas las partes con foto del político), dato destacado; «La semana en un minuto»; módulo «Lo que viene» (propuestas de PP, PSOE, Vox y FA por tema, de los programas). Modelo SEM.notas (compatible con el nº 1). Pendiente: OK del titular; fotos de 1280 px para la principal; publicar con el nº 2 el lunes 14.

## 7 dic 2026 · Quién es quién: cargos revisados tras el 29N y vuelven los 60 destacados (+ Armengol)
- Error corregido: desde la revisión del 1 dic, la web solo mostraba 18 destacados (se habían perdido 42 al regenerar `D` de la prueba), aunque el texto decía 60 y las pestañas Gobierno y Presidentes autonómicos salían vacías. Recuperados los 60 de la prueba del 28 nov (fotos y créditos incluidos, sin posturas individuales).
- Cargos al 7 dic: los 22 miembros del Gobierno pasan a «en funciones» (RD 1084 y 1085/2026, BOE 1 dic, BOE-A-2026-25185/25186; Cuerpo sigue con el despacho de Transportes, RD 975/2026). Sánchez: dejó la secretaría general del PSOE el 30 nov y no recogerá su acta (Infobae/EFE 30 nov). Nueva ficha: Francina Armengol, presidenta de la gestora del PSOE desde el 5 dic (Comité Federal, Infobae/Europa Press y COPE 5 dic), foto Govern de les Illes Balears CC BY-SA 4.0. Belarra: anunció el 4 dic que deja la secretaría general en la asamblea de marzo de 2027 (Libertad Digital 4 dic). Montero: deja la política institucional y el escaño europeo (Vozpópuli, El Diario de Madrid 30 nov). Yolanda Díaz: anunció que deja la vida pública. Alvise: SALF sin escaño. Cabezas de lista con escaño de su partido en su provincia: «diputado/a electo/a» (recuento provisional de Interior, src/resultados2029.src.mjs); la cabecera de la vista lo aclara.
- Nadie de los destacados ha dejado su partido (búsqueda en prensa al 7 dic): no se quita a nadie. Las 533 cabezas de lista son la lista oficial del BOE (BOE-A-2026-23103) y se mantienen sin cambios.
- Presidentes autonómicos: sin nombramientos ni ceses en el BOE del 28 nov al 7 dic.
- Secciones tocadas: Quién es quién (destacados, cabecera), fichas de político, «De su mismo partido» en fichas de partido, contador «61 políticos destacados», src/politicos.src.mjs (cargos) → data/politicos.json, fecha de datos y metodología. QA: test (qa/mirada.mjs) y paginas 9/9.

## 7 dic 2026 (lunes, actualización semanal) · Primera «La semana en política» (nº 1, 30 nov – 6 dic)
- Fuentes revisadas: BOE 1–7 dic, La Moncloa (último Consejo de Ministros: 1 dic), JEC (sin resultados oficiales del escrutinio general todavía), Interior (sin recuento posterior al 30 nov 03:12).
- `app/semana.js`: edición real (3 hechos: resultados 29N, Gobierno en funciones RD 1084/2026, recurso contra la ley universitaria andaluza; 5 noticias: Padrón RD 1089/2026, traspasos a Galicia y Navarra, leyes 7/2026 de Castilla-La Mancha y 6/2026 de Baleares). `mirada.mjs` la inyecta; sin ediciones simuladas ni vista del correo; rango de fechas entre meses corregido.
- Secciones tocadas: La semana, fecha de datos (barra lateral). Rutina: actualización semanal los lunes y revisión diaria de noticias importantes.

## 6 dic 2026 (22:45) · Rediseño Mirada Política publicado (fase 2)
- La portada pasa a ser la aplicación aprobada (`app/mirada.html` → `mirada.mjs`): `/`, `/test/`, `/resultados/` y `/actualidad/` (nuevas, en el sitemap). Ninguna URL existente cambia; `/?tema=`, `/?prov=` y `/#r2…` abren el test nuevo.
- Páginas estáticas: menú, pie y barra móvil nuevos; los botones al test van a `/test/`. Pie de la aplicación con enlaces a todas las páginas estáticas.
- Datos al 6 dic: el Gobierno queda en funciones (RD 1084 y 1085/2026, BOE 1 dic) en portada y Gobierno; semana 30 nov – 6 dic. Resultados: último dato de Interior (30 nov 03:12, 99,99 %): el Chrome del titular no estaba conectado para comprobar Interior; pendiente el escrutinio general/proclamación.
- Secciones tocadas: portada, Gobierno, test, resultados, páginas estáticas (cabecera/pie), sitemap. QA: grupos test (qa/mirada.mjs), paginas, difusion 12/12. Baterías del test anterior → grupo `legado`.

## 3 dic 2026 · Correcciones verificadas (publicación 22:00) y cambio de calendario del rediseño
- Titular (3 dic 19:42) eligió «Fase 1 hoy, resto antes del lunes». Al probar, el menú nuevo solo en interiores dejaba dos menús distintos (regla «menú único») y enlaces a secciones aún inexistentes: se publica hoy solo lo verificado; menú, pie y barra móvil van con la portada nueva en la fase 2 (antes del lunes 7), rama rediseno-3dic.
- Cambios: «Mayorías posibles» (las abstenciones no son votos a favor, CE 99); pregunta de vivienda neutra («zonas declaradas de mercado residencial tensionado»); comentario de Bing sin el dominio (qa dominio).
- QA: paginas, posturas, e2e, menu, debates, indices OK. src/correcciones.json que reescribe la batería no se sube (registro sin motivos).
- Secciones tocadas: portada (Mayorías posibles), pregunta de vivienda en test, temas y fichas, metodología (fecha).

## 2 dic 2026 (20:00) · Revisión crítica de ChatGPT aplicada a la prueba
- Informe y triaje en project files test29n/rediseno-datos/revision-chatgpt-2dic.md. Aplicadas en la prueba: participación oficial 79,52 % (censo de mesas escrutadas 35.957.796), abstenciones, CE 99.3/100, nuevo art. 23 del Reglamento del Congreso (BOE-A-2026-16353), límites del Gobierno en funciones (Ley 50/1997, art. 21), Suárez 1976, pregunta de vivienda neutra, test «Ampliada», fórmula de coincidencia, proclamación, generales 2030.
- Rechazado tras comprobar: Senado 208 (son 209, RD 806/2026 art. 3.2, Ibiza y Formentera por separado).
- Al portar: cambiar también la pregunta de vivienda en src y la nota de grupos en pages.mjs. Web publicada sin cambios.

## 1 dic 2026 (22:30) · Censo, blancos y nulos en la prueba
- Desde el Chrome del titular (Interior, escrutinio nocturno 99,99 %, 30 nov 03:12): censo 35.953.542, votantes 28.593.848, blancos 359.232, nulos 303.309, válidos 28.290.539; también por las 52 provincias (válidos de cada una cotejados con la fuente).
- Añadidos a `D.res29` de la prueba final (project files test29n/auditoria/propuesta-mirada/prueba/index.html): la pestaña Participación queda completa (79,53 % sobre censo). Barrido: 0 errores. Pendiente al portar: llevar estos campos a `src/resultados2029.src.mjs`.
- Secciones tocadas: solo la prueba (resultados/participación). Web publicada sin cambios.

## 1 dic 2026 · Revisión completa de la prueba del rediseño (versión que se implementa el 3 dic)
- Prueba revisada en los archivos del proyecto (test29n/auditoria/propuesta-mirada/prueba/index.html; copia anterior index-antes-revision-1dic.html). Barrido automático de las 29 vistas y de todas sus pestañas a 390 y 1366 px: 0 errores de JavaScript, 0 imágenes rotas, 0 «undefined/NaN».
- Datos: resultados oficiales provisionales de Interior (99,99 %, 30 nov 03:12) en portada, Resultados, Instituciones e Histórico (2026: PP 132), con las 52 provincias; nueva pestaña Senado (209 electos, 99,38 %); «Mayorías posibles» (solo aritmética); Gobierno en funciones con el cese de Óscar Puente y el despacho de Transportes de Carlos Cuerpo (RD 974 y 975/2026).
- Errores corregidos: al pulsar una provincia desde Resultados se abría el selector en vez de la ficha; «Presupuestos» llevaba a un explicador inexistente; botón «Leer una edición de muestra» llevaba a Explicado; sello «100 % escrutado» fijo; escrutinio general «4 dic» en Gobierno (es 4–7 dic); titular «PSOE queda segunda».
- Repetidos quitados: bloque «Del programa al voto» de la portada (igual que la página Promesas y votos), enlace duplicado «Quién la hace» en el pie, etiquetas «Archivo 29N» y «En 1 minuto» repetidas en cada tarjeta. Quitada la maqueta de «La semana» con hechos inventados.
- Pendiente para el 3 dic: censo, blancos y nulos (escrutinio general) y Senado por provincia.

## 30 nov 2026 (16:40) · Resultados del 29N al 99,99 % por provincias y «Mayorías posibles» (PUBLICADO)
- Datos: web de resultados de Interior (cierre del recuento provisional, 30 nov 03:12; 99,99 % escrutado; participación 79,52 %), leídos desde el navegador del titular; las 52 provincias suman 350 escaños. Contrastado con la tabla de The Objective (mismas cifras). `src/resultados2029.src.mjs`.
- Portada: bloque «Mayorías posibles (solo aritmética)» bajo los resultados (sumas de escaños, sin pactos ni previsiones; regla de investidura, CE art. 99). Fichas de provincia: resultados del 29N por provincia.
- Bing Webmaster Tools: miradapolitica.es verificado (BingSiteAuth.xml generado por publish.mjs) y sitemap enviado. GitHub Pages: «Enforce HTTPS» activado. Search Console: sitemap correcto (246). IndexNow 200 (246 URL). Buzón correcciones@miradapolitica.es creado en IONOS como reenvío al correo público del proyecto.
- Secciones tocadas: portada, 52 fichas de provincia, sitemap/lastmod.

## 30 nov 2026 (revisión diaria, última) · /debates/: Zaragoza de Aragón TV emitido
- Aplicada la cola de plan/DEBATES.md: debate de los cabezas de lista por Zaragoza (Aragón TV y Aragón Radio, 25 nov, 22:50) pasa a «emitido» con participantes, `partidos`, contexto y vídeo completo de Aragón Play (1 h 14 min), fuente CARTV del 24 nov. `revisado` 30 nov.
- Sin cambios (bloqueos de la nube): Canarias (YouTube 429), Galicia (TVG, Radio Galega), SER. Anotado en la cola; la rutina diaria termina hoy y la cola queda cerrada.
- Secciones tocadas: /debates/ (ficha, recuento de emitidos) y sitemap. Pruebas: qa/debates, qa/barrido y pasada completa.

## 30 nov 2026 (P1, mañana) · Después de las elecciones: plan «Después del 29N» y tareas programadas
- **Ya hecho por el hilo del titular el 29 nov (no se repite):** enlace a Interior, aviso en portada de que las elecciones se han celebrado («Qué viene ahora: 4–7 de diciembre, escrutinio general») y resultados provisionales (97,92 %) en portada.
- **Resultados al 100 % y por provincia: NO hechos en esta tanda.** La web de Interior (`resultados.29neleccionesgenerales.es`) responde 403 a cualquier acceso automatizado desde la nube (probado con `curl` y con WebFetch); no se ha eludido. Queda para el hilo del portátil del titular a las 20:00 (aviso «lun 19:40»), que lee Interior desde su Chrome, rellena `src/resultados2029.src.mjs` (`provs`) y publica. «Comparar tu resultado con el voto oficial de tu provincia» depende de esos datos.
- **Escrito:** sección «Después del 29N» al final de `plan/PLAN.md` (diciembre: coincidencias y simulador de mayorías; enero–marzo: «¿votan lo que prometieron?»; primavera 2027: tests autonómicos; modo aula; seguimiento del dominio). Sin ejecutar y sin tareas nuevas. Los datos de visitas (GoatCounter y Search Console) los aporta el titular; la nube no entra.
- **Tareas programadas:** desactivadas las dos pasadas de revisión de posturas (16–21 nov). La revisión diaria (14–30 nov) corre hoy 9:47 por última vez; recordatorio a las 13:00 (Madrid) para desactivarla. Las demás (avisos y recordatorios del hilo del titular, cambio de dominio ya ejecutado) no son de este plan y se dejan.
- Sin cambios de web ni de datos en esta tanda (solo `plan/`); no hay publicación.

## 29 nov 2026 (23:20) · Cambio de dominio a miradapolitica.es y resultados provisionales del 29N (PUBLICADO)
- Titular: cambio hoy a las 23:00 («si publica», 29 nov 20:04). Publicado `main` 2ffbe6ce (fuente 2026-11-29 23:22): DOMINIO = miradapolitica.es, marca Mirada Política, textos del 29N en pasado, bloque de resultados en portada (src/resultados2029.src.mjs, Interior, 96,81 % escrutado a las 23:18) y sección de resultados por provincia en /provincias/*/ (se muestra solo cuando `provs` tenga datos; aún vacía).
- DNS: miradapolitica.es (IONOS) → 4 A de GitHub Pages + CNAME www; test29n.es en Cloudflare (proxy en @ y www) con Single Redirect 301 `concat("https://miradapolitica.es", http.request.uri.path)` conservando la consulta. Comprobado: 246/246 URL del sitemap dan 200 en miradapolitica.es y 301 a la misma ruta desde test29n.es.
- Search Console: sitemap nuevo enviado (246 descubiertas). «Cambio de dirección» aún no valida (no obtiene http://test29n.es/, probablemente caché DNS de Google): reintentar. Bing: miradapolitica.es aún no está dado de alta (pendiente, sin OAuth). IndexNow devolvió 403 justo tras el cambio: reintentar.
- Secciones tocadas: todas las páginas (dominio, títulos, marca), portada (resultados, «Qué viene ahora»), /votar/, /calendario/, /sobre/, provincias, manifest, og, favicon.

