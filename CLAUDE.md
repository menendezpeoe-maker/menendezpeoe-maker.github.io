# Test 29N · guía rápida para Claude

Test político gratuito y neutral para las elecciones generales del 29 de noviembre de 2026 (https://test29n.es).

## Lee primero (y solo lo necesario)
1. La **ficha de continuidad**, al principio de `plan/ESTADO.md`: estado real y orden de trabajo.
2. La sección de tu tanda en `plan/PLAN.md`, y sus reglas 1–15. Las instrucciones permanentes del titular están en la regla 5.
3. Solo si hace falta: `plan/ESTADO_MAESTRO_WEB_POLITICA.md` (mapa del proyecto), `plan/MISION.md` (manda donde sea más exigente) y `plan/PROMPT-ORIGINAL.md`.

No vuelvas a analizar lo que ya funciona. Busca con `grep` en vez de leer archivos enteros.

## Reglas que nunca se rompen
- URLs (regla crítica del titular, 11 nov 2026): prohibido modificar, renombrar, eliminar o sustituir una URL existente e indexada sin su autorización expresa. Mejorar el posicionamiento con titles, descripciones, H1, contenido, enlazado interno y datos estructurados, manteniendo las URLs. Antes de proponer una migración, presentar: URL original, URL propuesta, estado de indexación, tráfico orgánico conocido, riesgo SEO y justificación; y no ejecutarla sin su aprobación. (GitHub Pages no da 301 reales.)
- Neutralidad: nunca recomendar voto; nada que parezca una encuesta, ni publicar o promocionar del 24 al 28 de noviembre. Única excepción (titular, 14 nov): fichas verificadas de /debates/ del 24 al 27, según plan/DEBATES.md.
- Nada inventado: posturas, fuentes, fechas y cifras, siempre verificadas y enlazadas.
- Coherencia en toda la web (norma permanente del titular, 15 nov): cada vez que entra información nueva (programa, postura, fuente, debate, dato), se actualizan también todas las secciones a las que afecta (fichas de partido, comparativas, /programas/, /debates/, temas y preguntas, portada y contadores, metodología, prensa, datos, sitemap y textos fijos), con el procedimiento de plan/BARRIDO.md, y se anota en ESTADO.md qué secciones se tocaron.
- Privacidad: sin registro ni cookies; el contador no registra respuestas. Responsable público: «David Rey», responsable editorial (decisión del titular, 28 nov 2026; antes «Dery»). Ningún dato bancario.
- Los términos privados se leen de la variable `PRIVATE_TERMS`; nunca se escriben en el repositorio.
- `fuente` es la única fuente de verdad: primero se sube a `fuente` y después se publica en `main` (que solo contiene `dist/`). Nunca se fuerza un push.
- Commits con la misma identidad (nombre y correo) que el último commit de `fuente` (`git log -1 --format='%an <%ae>' origin/fuente`), sin identificadores de modelo.
- Guarda el trabajo en `fuente` al terminar cada bloque: el contenedor es temporal y el límite de uso puede cortar la sesión.

## Comandos
```sh
node build.mjs                                  # valida src/ y genera data/*.json
node publish.mjs                                # dominio en sitio.mjs; genera dist/ y actualiza src/lastmod.json (haz commit de ese archivo)
sh qa/mklocal.sh                                # _local.html para probar
python3 -m http.server 8765 &                   # raíz (qa con _local.html)
(cd dist && python3 -m http.server 8766 &)      # dist/
node qa/run.mjs <grupo|batería…|todas>         # salida compacta; BASE=https://test29n.es/ para la web real
node indexnow.mjs                               # tras publicar
```
Baterías (también se pueden lanzar sueltas con `NODE_PATH=$(npm root -g) node qa/<batería>.mjs`): `confianza temas territorio votar opendata seo growth summary quick onboarding e2e share sections profiles map support audit features explain stats comparar resultados recorrido menu debates rendimiento`. Tras cambiar posturas: `node qa/correcciones.mjs` y `NODE_PATH=$(npm root -g) node qa/metodologia.mjs` (servidor :8765) antes de publicar. La batería `share` solo pasa del todo en el dominio real.

## Mapa del código
- Portada, /test/, /resultados/ y /actualidad/ (desde el rediseño de dic 2026): la aplicación `app/mirada.html` (copia de la prueba aprobada), que `mirada.mjs` parte en `assets/mirada.{css,js}` con rutas propias. Enlaces antiguos del test (`/?tema=`, `/?prov=`, `/#r2…`) siguen funcionando.
- `assets/papeleta.js`: test anterior (ya no se publica; solo `_local.html` y el grupo `legado`) · `assets/papeleta.css`: estilos de las páginas estáticas.
- `sitio.mjs`: el dominio de la web (único sitio donde se escribe; `qa/dominio.mjs` lo comprueba).
- `pages.mjs`: páginas estáticas · `src/*.src.mjs` (contenido) → `build.mjs` → `data/*.json` · `publish.mjs` → `dist/`.
- Ver secciones sin leer el archivo: `grep -n "// ──" assets/papeleta.js pages.mjs` y `grep -n "^/\* " assets/papeleta.css`.

## Qué pruebas pasar
Pasa las pruebas con `node qa/run.mjs` (solo detalla lo que falla), no con baterías sueltas. Pasada completa (`todas`) solo antes de publicar.

| Cambio | Grupo |
|---|---|
| Posturas o preguntas (`src/`) | `posturas` (incluye `correcciones` y `metodologia`, que reescriben `src/*.json`) |
| Páginas estáticas (`pages.mjs`) | `paginas` (necesita `dist/` servido en :8766) |
| Aplicación (`app/mirada.html`, `mirada.mjs`) | `test` (batería `mirada`, necesita `dist/` servido en :8766) |
| Contador o apoyo | `difusion` |
