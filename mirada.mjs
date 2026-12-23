// Rediseño Mirada Política (dic 2026): publica la aplicación aprobada (app/mirada.html, copia de la «prueba»)
// como portada y como rutas propias (/test/, /resultados/, /actualidad/), sin tocar las URL existentes.
// - Separa estilos, código e imágenes (data:) en archivos cacheables de /assets/.
// - Sin peticiones a terceros: tipografías propias (assets/mirada-fonts.css).
// - Enlaces antiguos del test (/?tema=…, /?prov=…) siguen funcionando: abren el test nuevo.
import { readFileSync, writeFileSync, mkdirSync, copyFileSync, readdirSync, existsSync } from "node:fs";
import { createHash } from "node:crypto";
import { noticias, AUTOR } from "./noticias.mjs";
import { personas } from "./personas.mjs";

const h8 = (b) => createHash("sha256").update(b).digest("hex").slice(0, 10);
const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");

export function buildMirada({ OUT, SITE, statsJs = "", csp }) {
  let html = readFileSync("app/mirada.html", "utf8");
  // 0) «La semana» de la maqueta (hechos inventados para enseñar el diseño) no se publica, ni siquiera dentro del código:
  // hasta la primera edición real, la sección muestra el aviso «a partir del 7 de diciembre» (semPre).
  { const a = html.indexOf("const SEM = { sim: true,"), b = html.indexOf("\nconst SECS = ", a);
    if (a < 0 || b < 0) throw new Error("mirada: no encuentro el bloque SEM");
    // Edición real de la semana (app/semana.js); si no existe, la sección muestra el aviso de la primera edición
    const real = existsSync("app/semana.js") ? readFileSync("app/semana.js", "utf8").replace(/^\/\/.*\n/gm, "").trim() : "";
    // Dirección permanente de cada noticia (noticias.mjs): enlace «Página de la noticia» en Actualidad y en el archivo
    const eds = real ? noticias() : [];
    const urls = eds.length ? `\n;{ const U = ${JSON.stringify(eds.map((e) => e.notas.map((x) => x.u)))}; [SEM, ...(SEM.arch || [])].forEach((e, j) => (e.notas || []).forEach((x, i) => { x.u = U[j]?.[i]; })); }` : "";
    html = html.slice(0, a) + (real ? real + urls : 'const SEM = { sim: true, n: 1, del: "2026-12-07", al: "2026-12-11", hechos: [], mas: [], prox: { f: "", t: "", src: null } };') + html.slice(b); }
  // «La semana» en producción: fotos de la edición desde SFT (con «imagen de archivo» si no es del acto), sin ediciones simuladas ni vista del correo
  { const SW = [
      ["function semana() {\n  if (SEM.sim && !S.semmaq) return semPre();", "function semana() {\n  if (SEM.sim) return semPre();"],
    ];
    for (const [x, y] of SW) { if (html.split(x).length !== 2) throw new Error("mirada: no encuentro «" + x.slice(0, 50) + "»"); html = html.replace(x, y); }
    const R0 = "const semRango = () => { const a = new Date(SEM.del + \"T12:00:00\"), b = new Date(SEM.al + \"T12:00:00\"); return `Del ${a.getDate()} al ${b.getDate()} de ${MESL[b.getMonth()]} de ${b.getFullYear()}`; };";
    if (!html.includes(R0)) throw new Error("mirada: no encuentro semRango");
    html = html.replace(R0, "const semRango = () => { const a = new Date(SEM.del + \"T12:00:00\"), b = new Date(SEM.al + \"T12:00:00\"); return `Del ${a.getDate()}${a.getMonth() !== b.getMonth() ? \" de \" + MESL[a.getMonth()] : \"\"} al ${b.getDate()} de ${MESL[b.getMonth()]} de ${b.getFullYear()}`; };");
  }
  const MES = ["enero", "febrero", "marzo", "abril", "mayo", "junio", "julio", "agosto", "septiembre", "octubre", "noviembre", "diciembre"];
  const [uy, um, ud] = JSON.parse(readFileSync("data/preguntas.json", "utf8")).updated.split("-").map(Number);
  const UPD = `Preguntas y posturas del test actualizadas el ${ud} de ${MES[um - 1]} de ${uy}`;
  const LINKS = [["/actualidad/archivo/", "Archivo de noticias"], ["/quien-es-quien/", "Quién es quién"], ["/elecciones-2027/", "Elecciones 2027"], ["/provincias/", "Resultados por provincia"], ["/partidos/", "Partidos"], ["/comparar/", "Comparar partidos"], ["/temas/", "Temas"], ["/preguntas/", "Todas las preguntas"], ["/tests/", "Tests por tema"], ["/explicado/", "Explicado en un minuto"], ["/programas/", "Programas"], ["/debates/", "Debates"], ["/calendario/", "Calendario electoral"], ["/votar/", "Cómo se votó"], ["/escanos/", "Simulador de escaños"], ["/glosario/", "Glosario"], ["/metodologia/", "Metodología"], ["/datos/", "Datos abiertos"], ["/prensa/", "Prensa"], ["/sobre/", "Quién la hace y correcciones"]];
  const linksHtml = LINKS.map(([h, t]) => `<a href="${h}">${t}</a>`).join("");
  // Pie (en todas las vistas) con enlaces reales a las páginas estáticas: navegación y rastreo, sin repetir bloques en la portada
  { const a = '.join("")}</div>`).join("")}</footer>';
    if (html.split(a).length !== 2) throw new Error("mirada: no encuentro el final del pie (sfoot)");
    html = html.replace(a, a.replace("</footer>", `<nav class="sm2" aria-label="Más páginas"><span class="eyebrow">Más páginas</span><div>${linksHtml}</div><p class="sm2-u">${UPD}.</p></nav></footer>`)); }
  // 1) Imágenes incrustadas → archivos
  mkdirSync(`${OUT}/assets/mp`, { recursive: true });
  const imgs = new Map();
  html = html.replace(/data:image\/(webp|png|jpeg|jpg);base64,([A-Za-z0-9+/=]+)/g, (m, ext, b64) => {
    if (b64.length < 2000) return m; // iconos pequeños: se quedan dentro
    const buf = Buffer.from(b64, "base64"), name = `${h8(buf)}.${ext === "jpeg" ? "jpg" : ext}`;
    if (!imgs.has(name)) { writeFileSync(`${OUT}/assets/mp/${name}`, buf); imgs.set(name, buf.length); }
    return `/assets/mp/${name}`;
  });
  // 2) Estilos y código
  let css = [...html.matchAll(/<style[^>]*>([\s\S]*?)<\/style>/g)].map((m) => m[1]).join("\n");
  const scripts = [...html.matchAll(/<script>([\s\S]*?)<\/script>/g)].map((m) => m[1]);
  if (scripts.length < 1) throw new Error("mirada: no encuentro el código de la aplicación");
  let js = scripts.join("\n;\n");
  // Producción: nada de maqueta. La semana simulada y la portada «?portada=semana» no se pueden abrir.
  const FIX = [
    ['const WEEK = QSP.get("portada") === "semana";', "const WEEK = false;"],
    ['document.querySelector(".seg").addEventListener("click",', 'document.querySelector(".mk .seg")?.addEventListener("click",'],
    ['toast("Apuntado. En esta prueba no se envía nada: se activa al publicar.");', 'toast("La suscripción aún no está activa.");'],
    ["  app.innerHTML = shell(VIEWS[S.v]());\n  limits();", "  app.innerHTML = shell(VIEWS[S.v]());\n  limits();\n  syncUrl();"],
  ];
  for (const [a, b] of FIX) { if (!js.includes(a)) throw new Error("mirada: no encuentro «" + a.slice(0, 60) + "»"); js = js.replace(a, b); }
  // Dirección y título de la pestaña según la vista (las vistas sin ruta propia quedan en la portada)
  const PATHS = { inicio: "/", test: "/test/", resultados: "/resultados/", semana: "/actualidad/", gobierno: "/gobierno/" };
  // En el primer dibujo se respeta la dirección de entrada (?prov=, #mi-test=…); después, cada vista con ruta propia pone la suya.
  const SYNC = `const PGPATH = location.pathname + location.search + location.hash; let SYNC0 = true; function syncUrl() { try { const want = S.v === "pagina" ? PGPATH : S.v === "politico" && S.polid ? "/quien-es-quien/" + S.polid + "/" : S.v === "politicos" && S.polv === "dest" ? "/quien-es-quien/" : S.v === "nota" && S.nu ? S.nu : S.v === "noticias" ? "/actualidad/archivo/" : S.v === "elecciones" ? "/elecciones-2027/" : ${JSON.stringify(PATHS)}[S.v] || "/";
  if (SYNC0) { SYNC0 = false; return; } if (location.pathname + location.search + location.hash !== want) history.replaceState(history.state, "", want);
  const t = S.v === "inicio" ? "" : pageTitle(); document.title = (t ? t + " · " : "") + "Mirada Política";
  if (window.__mpc) window.__mpc("/app/" + S.v, document.title); } catch (_) {} }\n`;
  // Resultados compartidos con el test anterior (/#r2…): se abren en el test nuevo con las mismas respuestas
  const Q = JSON.parse(readFileSync("data/preguntas.json", "utf8")).questions.map((q) => q.id);
  const P = JSON.parse(readFileSync("data/partidos.json", "utf8")).regions.flatMap((r) => r.provs.map((p) => p.id));
  const PRE = `(() => { try { const m = /^#r2([0-9a-z]{2})([remcvikgsx])([0-9a-z]{3})([0-5na-e]+)$/.exec(location.hash); if (!m) return;
  const Q = ${JSON.stringify(Q)}, P = ${JSON.stringify(P)}; if (m[4].length !== Q.length) return;
  const a = [], imp = [], ids = [];
  for (let i = 0; i < Q.length; i++) { const c = m[4][i]; if (c === "0") continue; let v; if (c === "n") v = 0; else if (/[a-e]/.test(c)) { v = "abcde".indexOf(c) + 1; imp.push(Q[i]); } else v = +c; a.push(Q[i] + v); ids.push(Q[i]); }
  if (!a.length) return;
  history.replaceState(null, "", location.pathname + location.search + "#mi-test=" + encodeURIComponent(["v1", "completa", P[parseInt(m[1], 36)] || "", a.join("."), imp.join("."), ids.join(".")].join("|")));
} catch (_) {} })();\n`;
  js = PRE + js;
  // El dominio solo se escribe en sitio.mjs (qa/dominio.mjs)
  js = js.replaceAll("miradapolitica.es", new URL(SITE).host);
  // Arranque por ruta y enlaces antiguos del test
  const BOOT = `(() => { try { if (/^#mi-test=/.test(location.hash)) return; const th = /^#test=([a-z0-9-]+)$/.exec(location.hash);
  if (th) { S.v = "test"; S.tm = th[1]; S.ti = "0"; S.tr = ""; return; } const rv = document.documentElement.dataset.view; if (rv && VIEWS[rv]) S.v = rv; const rs = document.documentElement.dataset.s; if (rv && rs) rs.split(";").forEach((kv) => { const i = kv.indexOf("="); if (i > 0) S[kv.slice(0, i)] = kv.slice(i + 1); });
  const q = new URLSearchParams(location.search), tema = q.get("tema"), pv = q.get("prov");
  if (pv && PROVS.some((x) => x.id === pv)) { S.prov = pv; PICK = true; if (!tema) S.v = "test"; }
  if (tema && D.topics && D.topics[tema]) { S.v = "test"; S.tm = "tema-" + tema; S.ti = "0"; S.tr = ""; }
} catch (_) {} })();\n`;
  const ANCHOR = "applyUI();\ndraw();";
  if (!js.includes(ANCHOR)) throw new Error("mirada: falta el arranque applyUI/draw");
  // Acceso de solo lectura para qa/mirada.mjs (la aplicación vive dentro de una función)
  const HOOK = "window.__mp = { go: (v, x) => go(v, x), st: () => S, ta: () => TA, imp: () => TIMP, views: () => Object.keys(VIEWS), d: () => D };\n";
  js = js.replace(ANCHOR, SYNC + BOOT + HOOK + ANCHOR);
  css += "\n/* producción: pie con todas las páginas */\n.sm2{grid-column:1/-1;border-top:1px solid var(--line);padding-top:12px}.sm2 div{display:flex;flex-wrap:wrap;gap:2px 16px}.sm2 div a{display:inline-block;padding:6px 0}.sm2 a{color:var(--ink2);font-size:13.5px;text-decoration:underline;text-decoration-color:var(--line);text-underline-offset:3px}.sm2 a:hover{color:var(--ink);text-decoration-color:currentColor}.sm2-u{margin:10px 0 0;font-size:12.5px;color:var(--ink3)}\n";
  writeFileSync(`${OUT}/assets/mirada.css`, css);
  writeFileSync(`${OUT}/assets/mirada.js`, js);
  copyFileSync("assets/mirada-fonts.css", `${OUT}/assets/mirada-fonts.css`);
  const v = { css: h8(css), js: h8(js), f: h8(readFileSync("assets/mirada-fonts.css")) };
  // 3) Cuerpo: solo la aplicación (la barra y las notas de la maqueta no se publican) y un resumen para quien no tenga JavaScript
  if (!html.includes('<div class="app" id="app"></div>')) throw new Error("mirada: falta el contenedor #app");
  const NOSCRIPT = `<noscript><div style="max-width:720px;margin:0 auto;padding:24px 18px;font:16px/1.5 system-ui,sans-serif"><p><b>Mirada Política</b></p><p>Información política de España, neutral y con la fuente de cada dato. Todas las secciones:</p><ul>${LINKS.map(([h, t]) => `<li><a href="${h}">${t}</a></li>`).join("")}</ul><p>${UPD}.</p></div></noscript>`;
  const body = `\n${NOSCRIPT}\n<div class="stage"><div class="app" id="app"></div></div>\n`;
  const ICONS = `<link rel="icon" href="/favicon.svg" type="image/svg+xml">\n<link rel="icon" href="/favicon-32.png" sizes="32x32" type="image/png">\n<link rel="apple-touch-icon" href="/apple-touch-icon.png">\n<link rel="manifest" href="/site.webmanifest">`;
  const LD = `<script type="application/ld+json">${JSON.stringify({ "@context": "https://schema.org", "@graph": [{ "@type": "WebSite", name: "Mirada Política", alternateName: ["Test 29N"], url: SITE, inLanguage: "es" }, { "@type": "Organization", name: "Mirada Política", url: SITE, logo: SITE + "icon-512.png" }] }).replace(/</g, "\\u003c")}</script>`;
  const FONT = readdirSync("assets/fonts").find((f) => /^Onest-var-latin-[0-9a-f]+\.woff2$/.test(f));
  if (!FONT) throw new Error("mirada: falta la tipografía Inter");
  const ROUTES = [
    { path: "", view: "inicio", title: "Mirada Política · Noticias de la semana, Gobierno, partidos y test político", desc: "La política de España explicada cada semana: noticias que te afectan, Gobierno, partidos y líderes, el 29N y el test político. No te dice a quién votar." },
    { path: "test/", view: "test", title: "Test político: ¿con qué partidos coincides? · Mirada Política", desc: "Test de afinidad gratuito y neutral: compara tus respuestas con las posturas documentadas de las candidaturas del 29N. Sin registro; tus respuestas no salen de tu navegador." },
    { path: "resultados/", view: "resultados", title: "Resultados de las elecciones generales del 29N · Mirada Política", desc: "Resultados del 29 de noviembre de 2026: escaños y votos en el Congreso y el Senado, por provincia y participación, con datos del Ministerio del Interior." },
    { path: "actualidad/", view: "semana", title: "La semana en política: noticias de España explicadas · Mirada Política", desc: "Las noticias políticas de la semana en España, explicadas: qué ha pasado, qué significa para ti, qué dice cada partido y qué viene después. Neutral y con la fuente oficial de cada dato." },
    { path: "gobierno/", view: "gobierno", title: "Gobierno de España: en funciones, investidura y nuevo Gobierno · Mirada Política", desc: "Quién forma el Gobierno en funciones, cómo se elige al nuevo presidente tras el 29N y qué propone cada partido en lo que se negocia, con fuentes oficiales." },
  ];
  // Páginas propias dibujadas por la aplicación (plan de audiencia, 22 dic 2026): cada noticia, el archivo, cada político
  // y las elecciones de 2027. Mismas URL que las páginas estáticas a las que sustituyen (no cambiar nunca).
  { const cut = (t, n = 158) => (t.length > n ? t.slice(0, t.lastIndexOf(" ", n - 3)) + "…" : t);
    const ORG = { "@type": "Organization", name: "Mirada Política", url: SITE, logo: { "@type": "ImageObject", url: `${SITE}icon-512.png` } };
    const AUT = { "@type": "Person", name: AUTOR, url: `${SITE}sobre/`, jobTitle: "Responsable editorial" };
    const eds = noticias();
    eds.forEach((e, ei) => e.notas.forEach((x) => { if (!x.u) return;
      const img = x.foto?.src ? SITE + x.foto.src.replace(/^\//, "") : null, desc = cut(x.qp);
      ROUTES.push({ path: x.u.slice(1), view: "nota", s: `nu=${x.u}`, bc: [["Actualidad", "actualidad/"], [x.t, x.u.slice(1)]], title: `${x.t} · Mirada Política`, desc, img, type: "article", pub: x.f,
        ld: { "@context": "https://schema.org", "@type": "NewsArticle", headline: x.t.slice(0, 110), description: desc, datePublished: x.f, dateModified: ei === 0 ? e.upd : x.f, inLanguage: "es-ES", mainEntityOfPage: SITE + x.u.slice(1), ...(img ? { image: [img] } : {}), author: AUT, publisher: ORG, ...(x.ter ? { contentLocation: { "@type": "Place", name: x.ter } } : {}) } }); }));
    if (eds.length) ROUTES.push({ path: "actualidad/archivo/", view: "noticias", title: "Archivo de noticias de política española, semana a semana · Mirada Política", desc: `Las ${eds.reduce((a, e) => a + e.notas.length, 0)} noticias de «La semana en política» desde las elecciones del 29N, explicadas y con su fuente. Ninguna se borra.` });
    const PS = personas();
    ROUTES.push({ path: "quien-es-quien/", view: "politicos", s: "polv=dest", title: "Quién es quién en la política española: Gobierno, presidentes y líderes · Mirada Política", desc: `Los ${PS.length} nombres clave de la política española: Gobierno, presidentes autonómicos y líderes de los partidos, con su cargo actual y sus noticias.`,
      ld: { "@context": "https://schema.org", "@type": "ItemList", itemListElement: PS.map((x, i) => ({ "@type": "ListItem", position: i + 1, url: `${SITE}quien-es-quien/${x.id}/`, name: x.name })) } });
    for (const x of PS) ROUTES.push({ path: `quien-es-quien/${x.id}/`, view: "politico", s: `polid=${x.id}`, bc: [["Quién es quién", "quien-es-quien/"], [x.name, `quien-es-quien/${x.id}/`]], title: `${x.name}: quién es, cargo actual y últimas noticias · Mirada Política`, desc: cut(`${x.name} (${x.pl}): ${x.role}.`), type: "profile",
      ld: { "@context": "https://schema.org", "@type": "ProfilePage", mainEntity: { "@type": "Person", name: x.name, ...(x.full && x.full !== x.name ? { alternateName: x.full } : {}), description: x.role } } });
    ROUTES.push({ path: "elecciones-2027/", view: "elecciones", title: "Elecciones municipales y autonómicas 2027: fecha y quién vota · Mirada Política", desc: "Las municipales y autonómicas son el 23 de mayo de 2027: qué comunidades votan, quién gobierna cada una hoy y el calendario electoral que viene, con la norma de cada fecha." });
  }
  const CSP = csp;
  if (!CSP || !CSP.includes("script-src 'self'") || CSP.includes("unsafe-eval")) throw new Error("mirada: CSP inesperada");
  for (const r of ROUTES) {
    const url = SITE + r.path;
    const out = `<!DOCTYPE html>
<html lang="es" data-view="${r.view}"${r.s ? ` data-s="${esc(r.s)}"` : ""}>
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta http-equiv="Content-Security-Policy" content="${CSP}">
<title>${esc(r.title)}</title>
<meta name="description" content="${esc(r.desc)}">
<meta name="robots" content="max-image-preview:large">
<link rel="alternate" type="application/rss+xml" title="Mirada Política · La semana en política" href="/feed.xml">
<link rel="canonical" href="${url}">
<meta property="og:type" content="${r.type || "website"}"><meta property="og:site_name" content="Mirada Política"><meta property="og:title" content="${esc(r.title)}"><meta property="og:description" content="${esc(r.desc)}"><meta property="og:url" content="${url}"><meta property="og:locale" content="es_ES">
${r.img ? `<meta property="og:image" content="${r.img}"><meta property="og:image:width" content="1280"><meta property="og:image:height" content="720">` : `<meta property="og:image" content="${SITE}og.png"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630">`}${r.pub ? `<meta property="article:published_time" content="${r.pub}">` : ""}
<meta name="twitter:card" content="summary_large_image"><meta name="twitter:title" content="${esc(r.title)}"><meta name="twitter:description" content="${esc(r.desc)}"><meta name="twitter:image" content="${r.img || SITE + "og.png"}">
<meta name="theme-color" content="#f8f6f0">
${ICONS}
${r.path ? "" : LD}${r.ld ? `<script type="application/ld+json">${JSON.stringify(r.ld).replace(/</g, "\\u003c")}</script>` : ""}${r.bc ? `<script type="application/ld+json">${JSON.stringify({ "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [["Inicio", ""], ...r.bc].map(([n, u], i) => ({ "@type": "ListItem", position: i + 1, name: n, item: SITE + u })) }).replace(/</g, "\\u003c")}</script>` : ""}
<link rel="preload" href="/assets/fonts/${FONT}" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="/assets/mirada-fonts.css?v=${v.f}">
<link rel="stylesheet" href="/assets/mirada.css?v=${v.css}">
<script src="/assets/mirada.js?v=${v.js}" defer></script>
${statsJs ? `<script src="/assets/stats.js?v=${statsJs}" defer></script>` : ""}
</head>
<body>${body}</body>
</html>
`;
    mkdirSync(`${OUT}/${r.path}`, { recursive: true });
    writeFileSync(`${OUT}/${r.path}index.html`, out);
  }
  // Marco de la aplicación para las páginas estáticas (envolver.mjs): su contenido va en <template id="pg-src">
  const pgCss = (css) => { writeFileSync(`${OUT}/assets/pg.css`, css); v.pg = h8(css); };
  const shell = ({ title, meta, body: b }) => `<!DOCTYPE html>
<html lang="es" data-view="pagina">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta http-equiv="Content-Security-Policy" content="${CSP}">
<title>${title}</title>
${meta}
<link rel="alternate" type="application/rss+xml" title="Mirada Política · La semana en política" href="/feed.xml">
<meta name="theme-color" content="#f8f6f0">
${ICONS}
<link rel="preload" href="/assets/fonts/${FONT}" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="/assets/mirada-fonts.css?v=${v.f}">
<link rel="stylesheet" href="/assets/mirada.css?v=${v.css}">
<link rel="stylesheet" href="/assets/pg.css?v=${v.pg}">
<script src="/assets/mirada.js?v=${v.js}" defer></script>
${statsJs ? `<script src="/assets/stats.js?v=${statsJs}" defer></script>` : ""}
</head>
<body>${body.replace('<div class="app" id="app"></div>', '<div class="app" id="app"></div>' + b)}</body>
</html>
`;
  return { routes: ROUTES.map((r) => r.path), imgs: imgs.size, v, shell, pgCss };
}
