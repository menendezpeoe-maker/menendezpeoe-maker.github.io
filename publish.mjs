// Genera dist/: la web pública estática (GitHub Pages, Netlify, Cloudflare Pages…).
// Uso: node publish.mjs   (el dominio sale de sitio.mjs; SITE_URL=… solo para pruebas)
// Requiere haber ejecutado antes `node build.mjs` (datos) y `node qa/assets.mjs` (imágenes).
import { readFileSync, writeFileSync, mkdirSync, rmSync, copyFileSync, existsSync, readdirSync } from "node:fs";
import { createHash } from "node:crypto";
import { buildPages } from "./pages.mjs";
import { buildMirada } from "./mirada.mjs";
import { feedsNoticias } from "./noticias.mjs";
import { prerender } from "./prerender.mjs";
import { envolverTodas, hojaPg } from "./envolver.mjs";
import { PROGRAMAS } from "./src/programas.src.mjs";
import { RES2029 } from "./src/resultados2029.src.mjs";
import { SITE, HOST } from "./sitio.mjs";
const fmtDateEs = (iso) => { const M = ["enero", "febrero", "marzo", "abril", "mayo", "junio", "julio", "agosto", "septiembre", "octubre", "noviembre", "diciembre"]; const [y, m, d] = String(iso).split("-").map(Number); return `${d} de ${M[m - 1]} de ${y}`; };

const OUT = "dist";
const TITLE = "Test político 2026: ¿con qué partido coincides? · Elecciones 29N";
const DESC = "Test político gratis de las elecciones generales 2026 (29N): compara tus ideas con las candidaturas de tu provincia, con fuentes. No te dice a quién votar.";

rmSync(OUT, { recursive: true, force: true });
for (const d of ["", "assets", "assets/politicos", "data"]) mkdirSync(`${OUT}/${d}`, { recursive: true });

const hash = (f) => createHash("sha256").update(readFileSync(f)).digest("hex").slice(0, 10);
// La aplicación publicada comparte la dirección pública real
// (los enlaces absolutos y el dominio visible que papeleta.js escribe con su PUBLIC_URL de desarrollo se cambian por los de sitio.mjs;
// el correo de contacto, «…@gmail.com», no es un enlace a la web y se queda igual)
const JS_SRC = readFileSync("assets/papeleta.js", "utf8"), JS_URL = JSON.parse(/const PUBLIC_URL = ("[^"]+");/.exec(JS_SRC)[1]), JS_HOST = new URL(JS_URL).hostname;
const js = JS_SRC.replace(/const PUBLIC_URL = [^;]+;/, `const PUBLIC_URL = ${JSON.stringify(SITE)};`).split(JS_URL).join(SITE).replace(new RegExp(JS_HOST.replace(/\./g, "\\.") + "(?!@)", "g"), HOST);
if (!js.includes(JSON.stringify(SITE))) throw new Error("No se pudo fijar PUBLIC_URL");
// Aportaciones: solo enlaces públicos de PayPal.me o de pago de Stripe
const DONATE_RULES = { paypal: /^https:\/\/(www\.paypal\.com\/donate\/?\?hosted_button_id=[A-Z0-9]+|(www\.)?paypal\.me\/[A-Za-z0-9_.-]+)$/, applePay: /^https:\/\/buy\.stripe\.com\/[A-Za-z0-9_]+$/, bank: /^https:\/\/buy\.stripe\.com\/[A-Za-z0-9_]+$/ };
for (const [k, re] of Object.entries(DONATE_RULES)) {
  const v = new RegExp(`\\b${k}: "([^"]*)"`).exec(js)?.[1];
  if (v === undefined) throw new Error(`Falta DONATE.${k} en papeleta.js`);
  if (v && !re.test(v)) throw new Error(`DONATE.${k} no es un enlace válido: ${v}`);
  console.log(`Aportaciones · ${k}: ${v || "sin configurar (no se muestra)"}`);
}
// Contador de visitas: solo un código de GoatCounter válido; la CSP permite únicamente ese dominio
const STATS_CODE = /\bgoatcounter: "([^"]*)"/.exec(js)?.[1];
if (STATS_CODE === undefined) throw new Error("Falta STATS.goatcounter en papeleta.js");
if (STATS_CODE && !/^[a-z0-9][a-z0-9-]{1,48}$/.test(STATS_CODE)) throw new Error(`STATS.goatcounter no es un código válido: ${STATS_CODE}`);
console.log(`Contador de visitas: ${STATS_CODE ? `https://${STATS_CODE}.goatcounter.com` : "desactivado"}`);
writeFileSync(`${OUT}/assets/papeleta.js`, js);
// Mismo recorte (comentarios y espacios) que mejora.css: la fuente en assets/ sigue legible; solo se aligera la copia publicada.
writeFileSync(`${OUT}/assets/papeleta.css`, readFileSync("assets/papeleta.css", "utf8").replace(/\/\*[\s\S]*?\*\//g, "").replace(/\s+/g, " ").replace(/\s*([{};])\s*/g, "$1").replace(/([:,]) /g, "$1").replace(/;}/g, "}").trim());
copyFileSync("assets/arriba.js", `${OUT}/assets/arriba.js`);
// Mejoras de accesibilidad y uso (rama version-mejorada, aprobadas el 31 oct): solo en la página del test
// Se publican sin los comentarios (cada mejora explica su motivo y su criterio WCAG en el archivo fuente): pesan casi la mitad
writeFileSync(`${OUT}/assets/mejora.css`, readFileSync("assets/mejora.css", "utf8").replace(/\/\*[\s\S]*?\*\//g, "").replace(/\s+/g, " ").replace(/\s*([{};])\s*/g, "$1").trim());
writeFileSync(`${OUT}/assets/mejora.js`, readFileSync("assets/mejora.js", "utf8").replace(/^\s*\/\*[\s\S]*?\*\/\s*$/gm, "").replace(/^\s*\/\/.*$/gm, "").replace(/\n\s*\n+/g, "\n"));
for (const f of ["preguntas.json", "partidos.json", "politicos.json"]) copyFileSync(`data/${f}`, `${OUT}/data/${f}`);
for (const f of ["og.png", "favicon.svg", "favicon-32.png", "favicon-48.png", "favicon-96.png", "favicon.ico", "apple-touch-icon.png", "icon-512.png", "boton-test29n.png", "perfil-test29n.png", "banner-test29n.png"]) {
  if (!existsSync(`qa/brand/${f}`)) throw new Error(`Falta qa/brand/${f}: ejecuta node qa/assets.mjs`);
  copyFileSync(`qa/brand/${f}`, `${OUT}/${f}`);
}
// Imágenes para redes (qa/redes.mjs): pregunta del día y tarjetas de los tests por tema
if (!existsSync("qa/redes") || !readdirSync("qa/redes").some((f) => f.endsWith(".png"))) throw new Error("Faltan las imágenes de qa/redes: ejecuta node qa/redes.mjs");
mkdirSync(`${OUT}/redes`, { recursive: true });
for (const f of readdirSync("qa/redes").filter((f) => f.endsWith(".png"))) copyFileSync(`qa/redes/${f}`, `${OUT}/redes/${f}`);
for (const f of readdirSync("assets/politicos").filter((f) => f.endsWith(".jpg"))) copyFileSync(`assets/politicos/${f}`, `${OUT}/assets/politicos/${f}`);
// Fotos de «La semana» (con autor y licencia en app/semana.js)
mkdirSync(`${OUT}/assets/semana`, { recursive: true });
for (const f of readdirSync("assets/semana").filter((f) => f.endsWith(".webp"))) copyFileSync(`assets/semana/${f}`, `${OUT}/assets/semana/${f}`);
// Ningún dato bancario puede acabar en la web pública
for (const f of [`${OUT}/assets/papeleta.js`, "papeleta-29n.html", ...["preguntas", "partidos", "politicos"].map((n) => `data/${n}.json`)])
  if (/\b[A-Z]{2}\d{2}(?:[ -]?[A-Z0-9]{4}){3,7}\b/.test(readFileSync(f, "utf8"))) throw new Error(`${f} contiene algo con formato de IBAN`);
// Tipografías propias (qa/fonts.py): sin peticiones a Google
mkdirSync(`${OUT}/assets/fonts`, { recursive: true });
copyFileSync("assets/fonts.css", `${OUT}/assets/fonts.css`);
for (const f of readdirSync("assets/fonts")) copyFileSync(`assets/fonts/${f}`, `${OUT}/assets/fonts/${f}`);
const FONT_MAIN = readdirSync("assets/fonts").find((f) => f.startsWith("Archivo-normal-latin-") && !f.includes("ext"));
// Contador para las páginas estáticas (partidos, temas, prensa): mismo criterio que el test, solo la ruta visitada
if (STATS_CODE) writeFileSync(`${OUT}/assets/stats.js`, `(()=>{try{if(navigator.webdriver||window.self!==window.top||location.hostname!==${JSON.stringify(new URL(SITE).hostname)})return;var send=function(p,t,e,r){var q=new URLSearchParams({p:p,t:t,s:screen.width+","+screen.height+","+(window.devicePixelRatio||1),rnd:Math.random().toString(36).slice(2,8)});if(e)q.set("e","true");else if(r)q.set("r",r);var i=new Image();i.referrerPolicy="origin";i.src="https://${STATS_CODE}.goatcounter.com/count?"+q};var m=/[?&](?:ref|utm_source)=([a-z0-9_.-]{1,40})(?:&|$|#)/i.exec(location.search);var r=m?m[1].toLowerCase():(document.referrer&&document.referrer.indexOf(location.origin)!==0?document.referrer.split(/[?#]/)[0]:"");send(location.pathname,document.title,false,r);window.__mpc=function(p,t){send(p,t,false,"")};document.addEventListener("click",function(ev){var a=ev.target.closest&&ev.target.closest("a.btn-primary[href^='/test/']");if(!a)return;var s=location.pathname.split("/")[1]||"inicio";send("cta-"+s,"Clic en Hacer el test desde /"+s+"/",true)})}catch(e){}})();\n`);
const v = { fonts: hash(`${OUT}/assets/fonts.css`), css: hash(`${OUT}/assets/papeleta.css`), js: hash(`${OUT}/assets/papeleta.js`), stats: STATS_CODE ? hash(`${OUT}/assets/stats.js`) : "", mcss: hash(`${OUT}/assets/mejora.css`), mjs: hash(`${OUT}/assets/mejora.js`), arriba: hash(`${OUT}/assets/arriba.js`) };
const OWNER_M = /const OWNER = \{ name: "([^"]*)", email: "([^"]*)" \}/.exec(js);

// El cuerpo es el mismo que el del artefacto; se quitan sus etiquetas de cabecera
const page = readFileSync("papeleta-29n.html", "utf8");
const body = page.slice(page.indexOf('<a class="skip"'))
  .replace('<script src="assets/papeleta.js" defer></script>', "")
  .replace('<script src="assets/mejora.js" defer></script>', "")
  .replace("    <!--RES29-->", res29Block())
  .replace("<!--PROG_STATS-->", (() => { const PD = JSON.parse(readFileSync("data/partidos.json", "utf8")); const live = PD.order.filter((pid) => !PD.parties.find((x) => x.id === pid)?.out); const n = live.filter((pid) => PROGRAMAS.publicados[pid]).length; const f = String(PROGRAMAS.comprobado).split("-").map(Number); const fecha = `${f[2]} de ${["enero","febrero","marzo","abril","mayo","junio","julio","agosto","septiembre","octubre","noviembre","diciembre"][f[1] - 1]}`; return `<b>${n} de ${live.length}</b> candidaturas publicaron su programa. Posturas revisadas con los programas del 29N publicados hasta el ${fecha}.`; })())
  .replace(/<span id="foot-version">[^<]*<\/span>/, `<span id="foot-version">Preguntas y posturas actualizadas el ${fmtDateEs(JSON.parse(readFileSync("data/preguntas.json", "utf8")).updated)}</span>`)
  .replace('</p>\n  </div>\n</footer>', '</p>\n    <details class="foot-more"><summary>Más información</summary><nav aria-label="Más información"><a href="programas/">Programas</a><a href="debates/">Debates</a><a href="calendario/">Calendario</a><a href="provincias/">Provincias</a><a href="glosario/">Glosario</a><a href="sobre/">Sobre el proyecto</a><a href="prensa/">Prensa</a></nav></details>\n  </div>\n</footer>')
  .trim();
if (!body.includes('href="prensa/"')) throw new Error("No se pudieron añadir los enlaces del pie");
const csp = [
  "default-src 'self'", "script-src 'self'", "style-src 'self' 'unsafe-inline'",
  "font-src 'self'", `img-src 'self' data: blob:${STATS_CODE ? ` https://${STATS_CODE}.goatcounter.com` : ""}`, "connect-src 'self'",
  "base-uri 'self'", "form-action 'none'", "object-src 'none'"
].join("; ");
// index usa rutas relativas (funciona en cualquier carpeta); el 404 usa la URL completa porque se sirve en rutas arbitrarias
const head = (title, desc, extra = "", B = "") => `<!doctype html>
<html lang="es">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title>${title}</title>
<meta name="description" content="${desc}">
<meta name="robots" content="max-image-preview:large">
<link rel="alternate" type="application/rss+xml" title="Mirada Política · La semana en política" href="/feed.xml">
<meta http-equiv="Content-Security-Policy" content="${csp}">
<meta name="referrer" content="strict-origin-when-cross-origin">
<meta name="theme-color" content="#F2F3EE" media="(prefers-color-scheme: light)">
<meta name="theme-color" content="#0E1014" media="(prefers-color-scheme: dark)">
<link rel="icon" href="${B}favicon.svg" type="image/svg+xml">
<link rel="icon" href="${B}favicon-32.png" sizes="32x32" type="image/png">
<link rel="icon" href="${B}favicon-48.png" sizes="48x48" type="image/png">
<link rel="icon" href="${B}favicon-96.png" sizes="96x96" type="image/png">
<link rel="apple-touch-icon" href="${B}apple-touch-icon.png">
<link rel="manifest" href="${B}site.webmanifest">
${extra}<link rel="preload" href="${B}assets/fonts/${FONT_MAIN}" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="${B}assets/fonts.css?v=${v.fonts}">
<link rel="stylesheet" href="${B}assets/papeleta.css?v=${v.css}">
<style>[hidden]{display:none!important}body{margin:0}:root{padding-top:env(safe-area-inset-top,0px);padding-bottom:env(safe-area-inset-bottom,0px)}img{max-width:100%}</style>
</head>`;
const social = `<link rel="canonical" href="${SITE}">
<meta property="og:type" content="website">
<meta property="og:site_name" content="Mirada Política">
<meta property="og:locale" content="es_ES">
<meta property="og:url" content="${SITE}">
<meta property="og:title" content="${TITLE}">
<meta property="og:description" content="${DESC}">
<meta property="og:image" content="${SITE}og.png">
<meta property="og:image:type" content="image/png">
<meta property="og:image:width" content="1200">
<meta property="og:image:height" content="630">
<meta property="og:image:alt" content="Test 29N: Lo que piensas, tema a tema. Test político para las elecciones del 29 de noviembre de 2026.">
<meta name="twitter:card" content="summary_large_image">
<meta name="twitter:title" content="${TITLE}">
<meta name="twitter:description" content="${DESC}">
<meta name="twitter:image" content="${SITE}og.png">
<meta name="twitter:image:alt" content="Test 29N: Lo que piensas, tema a tema.">
<script type="application/ld+json">${JSON.stringify({ "@context": "https://schema.org", "@type": "WebApplication", name: "Test 29N", alternateName: "Test electoral 29N", url: SITE, inLanguage: "es", applicationCategory: "EducationalApplication", operatingSystem: "Web", description: DESC, isAccessibleForFree: true, offers: { "@type": "Offer", price: "0", priceCurrency: "EUR" } })}</script>
`;
// Preguntas frecuentes de la portada: los datos estructurados se sacan del HTML visible, para que digan exactamente lo mismo
const stripTags = (h) => h.replace(/<[^>]+>/g, "").replace(/&amp;/g, "&").replace(/\s+/g, " ").trim();
const FAQ = [...body.matchAll(/<div class="faq-item"><h3 class="h3">([\s\S]*?)<\/h3><p>([\s\S]*?)<\/p><\/div>/g)].map((m) => ({ q: stripTags(m[1]), a: stripTags(m[2]) }));
if (FAQ.length < 5) throw new Error("No se han encontrado las preguntas frecuentes de la portada");
const faqLd = `<script type="application/ld+json">${JSON.stringify({ "@context": "https://schema.org", "@type": "FAQPage", mainEntity: FAQ.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) }).replace(/</g, "\\u003c")}</script>\n`;
const noscript = `<noscript><div style="max-width:640px;margin:40px auto;padding:0 16px;font:16px/1.5 system-ui,sans-serif"><p style="font-size:1.25em;font-weight:700;margin:0 0 .5em">Test 29N necesita JavaScript</p><p>El test se calcula entero en tu navegador. Activa JavaScript para usarlo. No enviamos tus respuestas a ningún servidor.</p></div></noscript>`;
// Velocidad en móvil (1 nov): «Empezar» necesita papeleta.js y los datos, no la tipografía. Los datos se piden a la vez que
// el programa (antes, después de ejecutarlo) y la portada no precarga la fuente, que compartía la conexión con ellos.
// El texto se ve desde el principio con la fuente del sistema (font-display: swap), como antes en conexiones lentas.
// 3G lenta simulada: 8,6 → 7,2 s; 3G rápida: 2,3 → 1,8 s. Cada archivo se descarga una sola vez.
const PRELOAD = [["preguntas", true], ["partidos", true], ["politicos", false]].map(([n, hi]) => `<link rel="preload" href="data/${n}.json" as="fetch" crossorigin${hi ? ' fetchpriority="high"' : ""}>`).join("\n");
// Conexión lenta (3 nov 2026): con 3G o menos, o con el ahorro de datos activado, la portada no pide las tipografías
// propias (168 kB, casi la mitad de lo que hay que bajar) y usa la letra del sistema, con las mismas medidas (ver «Fallback» en
// papeleta.css). Con 4G, 5G, wifi, navegadores sin esa información (Safari, Firefox) o sin JavaScript, todo igual que antes.
// El script va en línea y su firma se añade a la CSP de esta página (no se abre «script-src» a nada más).
const FONTS_HREF = `assets/fonts.css?v=${v.fonts}`;
const NET_JS = `(function(){var c=navigator.connection;if(c&&(c.saveData||/^(slow-2g|2g|3g)$/.test(c.effectiveType))){document.documentElement.className+=" red-lenta";return}document.write('<link rel="stylesheet" href="${FONTS_HREF}">');var d=document.documentElement,f=document.fonts;if(!f||!f.load)return;d.classList.add("fx");var ok=function(){d.classList.remove("fx")};setTimeout(ok,2500);var n=0,go=function(){var has=false;f.forEach(function(x){if(/Archivo/.test(x.family))has=true});if(has)Promise.all([f.load("800 1em Archivo"),f.load("400 1em Newsreader")]).then(ok,ok);else if(++n<60)setTimeout(go,40)};go()})()`;
// 8 nov: entrada sin saltos. Con tipografías propias (4G/wifi) la portada se mantiene oculta, como mucho 2,5 s, hasta que llegan Archivo y
// Newsreader y entonces aparece de una vez: antes el título y los botones se recolocaban dos veces a la vista al cambiar la letra (CLS 0,02 y tirones).
// 15 nov: la espera empieza en cuanto fonts.css declara las tipografías (antes, tras DOMContentLoaded, que espera a papeleta.js):
// en móvil 4G simulado la portada aparece hacia 1 s en lugar de 2,5 s (LCP), con el mismo resultado sin saltos.
const NET_HASH = createHash("sha256").update(NET_JS).digest("base64");
const FONTS_LINK = `<link rel="stylesheet" href="${FONTS_HREF}">`;
const siteLd = `<script type="application/ld+json">${JSON.stringify({ "@context": "https://schema.org", "@type": "WebSite", name: "Mirada Política", alternateName: ["Test 29N", "Test político 29N", "Test electoral 29N"], url: SITE, inLanguage: "es" })}</script>`;
let headIndex = head(TITLE, DESC, social + faqLd + siteLd).replace(/<link rel="preload" href="[^"]*assets\/fonts\/[^"]*" as="font"[^>]*>\n?/, "");
if (!headIndex.includes(FONTS_LINK) || !headIndex.includes("script-src 'self'")) throw new Error("No encuentro el enlace de las tipografías o la CSP de la portada");
headIndex = headIndex.replace(FONTS_LINK, `<script>${NET_JS}</script><noscript>${FONTS_LINK}</noscript>`).replace("script-src 'self'", `script-src 'self' 'sha256-${NET_HASH}'`);
if (headIndex.includes('as="font"')) throw new Error("La portada no debe precargar la tipografía (ver comentario de PRELOAD)");
writeFileSync(`${OUT}/index.html`, `${headIndex.replace("</head>", `${PRELOAD}\n<link rel="stylesheet" href="assets/mejora.css?v=${v.mcss}">\n</head>`)}
<body>
${noscript}
${body}
<script src="assets/papeleta.js?v=${v.js}" defer fetchpriority="high"></script>
<script src="assets/mejora.js?v=${v.mjs}" defer></script>
</body>
</html>
`);

// Página 404 con la misma identidad
writeFileSync(`${OUT}/404.html`, `${head("Página no encontrada · Mirada Política", "La página que buscas no existe. Vuelve al test político Test 29N.", '<meta name="robots" content="noindex">\n', SITE)}
<body>
<header class="site-head"><div class="wrap head-row"><a class="brand" href="${SITE}" style="text-decoration:none;color:inherit"><span class="brand-word">Test</span><span class="brand-ed">29N</span></a></div></header>
<main class="wrap narrow state-msg" id="main">
  <p class="label">Error 404</p>
  <h1 class="h1">Esta papeleta está en blanco</h1>
  <p class="lede">La dirección que has abierto no existe o ha cambiado. El test sigue en la página principal, y tus respuestas guardadas en este navegador no se han perdido.</p>
  <p><a class="btn btn-primary" href="${SITE}">Ir al test</a></p>
</main>
</body>
</html>
`);

writeFileSync(`${OUT}/site.webmanifest`, JSON.stringify({ name: "Mirada Política · Test 29N", short_name: "Mirada Política", lang: "es", start_url: SITE, scope: SITE, display: "standalone", background_color: "#F2F3EE", theme_color: "#111318", icons: [{ src: `${SITE}icon-512.png`, sizes: "512x512", type: "image/png" }, { src: `${SITE}apple-touch-icon.png`, sizes: "180x180", type: "image/png" }] }, null, 1));
// llms.txt: resumen para asistentes de IA que citan la web (qué es, cómo se calcula y dónde están los datos con fuentes)
writeFileSync(`${OUT}/llms.txt`, `# Test 29N

> Test político independiente y gratuito para las elecciones generales de España del 29 de noviembre de 2026. Compara las respuestas de cada persona con las posturas de las candidaturas de su provincia. No recomienda voto, no es una encuesta y no predice resultados.

Cada postura de partido (escala de 1 a 5) cita su fuente: programa electoral, votaciones en las Cortes, decisiones de gobierno o declaraciones públicas. Las posturas sin evidencia explícita se marcan como «estimadas»; si no se conoce la postura, no se asigna ninguna. Las respuestas del usuario no salen de su navegador.

## Páginas principales
- [Test](${SITE}): el test (3, 5, 10 o 20 minutos)
- [Metodología](${SITE}metodologia/): cómo se asignan las posturas y cómo se calcula la coincidencia
- [Partidos](${SITE}partidos/): ficha de cada candidatura con sus posturas y fuentes
- [Programas electorales](${SITE}programas/): enlaces a los programas oficiales del 29N
- [Temas](${SITE}temas/): posturas por área y tests por tema
- [Comparar](${SITE}comparar/): comparación de dos candidaturas pregunta a pregunta
- [Provincias](${SITE}provincias/): candidaturas proclamadas (BOE) y escaños de cada circunscripción
- [Debates](${SITE}debates/): agenda y archivo de debates y entrevistas con su fuente
- [Cómo votar](${SITE}votar/): guía práctica con enlaces oficiales

## Datos abiertos
- [Partidos y posturas (JSON)](${SITE}data/partidos.json)
- [Preguntas (JSON)](${SITE}data/preguntas.json)
`);
writeFileSync(`${OUT}/robots.txt`, `User-agent: *\nAllow: /\nSitemap: ${SITE}sitemap.xml\nSitemap: ${SITE}sitemap-noticias.xml\n`);
// Feed RSS y sitemap de noticias (noticias.mjs)
{ const f = feedsNoticias({ OUT, SITE }); console.log(`Feed RSS: ${f.rss} noticias · sitemap de noticias: ${f.news}`); }
// Verificación de Bing Webmaster Tools del dominio actual (no quitar).
writeFileSync(`${OUT}/BingSiteAuth.xml`, `<?xml version="1.0"?>\n<users>\n\t<user>9ECAC2BFD0230D4D942C827B66BB8C6D</user>\n</users>\n`);
// Páginas estáticas por candidatura, por tema y de prensa (pages.mjs), con los mismos datos que el test
const pages = buildPages({ OUT, SITE, head, statsJs: v.stats, arribaJs: v.arriba, owner: OWNER_M ? { name: OWNER_M[1], email: OWNER_M[2] } : null });
// Rediseño Mirada Política (dic 2026): la portada pasa a ser la aplicación nueva (sustituye al index.html del test anterior,
// misma URL) y se añaden /test/, /resultados/ y /actualidad/. Enlaces antiguos (/?tema=, /?prov=, /#r2…) siguen funcionando.
const mirada = buildMirada({ OUT, SITE, statsJs: v.stats, csp });
for (const r of mirada.routes) if (r && !pages.includes(SITE + r)) pages.push(SITE + r);
console.log(`Mirada Política: ${mirada.routes.length} rutas, ${mirada.imgs} imágenes`);
// HTML real en las rutas de la aplicación (prerender.mjs): lo leen buscadores, Discover y vistas previas de enlaces
// Páginas estáticas dentro del marco de la aplicación (envolver.mjs): mismo diseño en toda la web
mirada.pgCss(hojaPg());
const envueltas = envolverTodas({ OUT, urls: pages, SITE, shell: mirada.shell, skip: new Set(mirada.routes) });
console.log(`Páginas con el diseño de la aplicación: ${envueltas.length}`);
if (process.env.NO_PRERENDER !== "1") await prerender({ OUT, routes: [...mirada.routes, ...envueltas] });
// Fecha de última modificación real de cada página (sitemap): solo cambia cuando cambia su contenido.
// Se guarda en src/lastmod.json (ruta → [huella, fecha]); hay que hacer commit de ese archivo tras publicar.
const LM_FILE = "src/lastmod.json", today = new Date().toISOString().slice(0, 10);
const lm = existsSync(LM_FILE) ? JSON.parse(readFileSync(LM_FILE, "utf8")) : {};
const normPage = (h) => h.replace(/\?v=[0-9a-f]+/g, "").replace(/actualizad[oa]s el \d+ de [a-záéíóú]+ de \d{4}/g, "");
const lmNext = {};
for (const u of [SITE, ...pages]) {
  const rel = u.slice(SITE.length), html = readFileSync(`${OUT}/${rel}index.html`, "utf8");
  const h = createHash("sha1").update(normPage(html)).digest("hex").slice(0, 12);
  lmNext["/" + rel] = lm["/" + rel]?.[0] === h ? lm["/" + rel] : [h, today];
}
writeFileSync(LM_FILE, "{\n" + Object.entries(lmNext).map(([k, x]) => `  ${JSON.stringify(k)}: ${JSON.stringify(x)}`).join(",\n") + "\n}\n");
writeFileSync(`${OUT}/sitemap.xml`, `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">${[SITE, ...pages].map((u) => `<url><loc>${u}</loc><lastmod>${lmNext["/" + u.slice(SITE.length)][1]}</lastmod></url>`).join("")}</urlset>\n`);
console.log(`Páginas estáticas: ${pages.length}`);
writeFileSync(`${OUT}/.nojekyll`, "");
// IndexNow (Bing y otros buscadores): clave pública que demuestra que el sitio es nuestro. No es un secreto.
export const INDEXNOW_KEY = "1f3e3806022d0e0bc3462765cf958475";
writeFileSync(`${OUT}/${INDEXNOW_KEY}.txt`, INDEXNOW_KEY);
// Dominio propio: GitHub Pages lo lee de CNAME y redirige la dirección github.io a él
if (!HOST.endsWith(".github.io")) writeFileSync(`${OUT}/CNAME`, `${HOST}\n`);
writeFileSync(`${OUT}/README.md`, `# Test 29N\n\nTest político sobre los debates reales de España para las elecciones generales del 29 de noviembre de 2026.\n\n- Web pública: ${SITE}\n- Todo se calcula en el navegador: sin servidor, sin base de datos, sin registro y sin cookies. Las respuestas se guardan solo en el almacenamiento local del navegador de cada persona.\n- Preguntas y posturas de los partidos: \`data/preguntas.json\` y \`data/partidos.json\`.\n- Herramienta independiente y orientativa; no es una recomendación de voto.\n`);
console.log(`dist/ generado para ${SITE} (css ${v.css}, js ${v.js})`);

// «Mayorías posibles»: solo aritmética con los escaños publicados (sin pactos, encuestas ni preferencias).
function mayorias(ps) {
  const E = Object.fromEntries(ps.map((x) => [x[0], x[2]])), sum = (ks) => ks.reduce((a, k) => a + (E[k] || 0), 0);
  if (!E.PP || !E.PSOE) return "";
  const resto = ps.map((x) => x[0]).filter((k) => !["PP", "PSOE", "VOX", "UPN-PP"].includes(k));
  const filas = [["PP + PSOE", sum(["PP", "PSOE"])], ["PP + VOX", sum(["PP", "VOX"])], ["PP + VOX + UPN-PP", sum(["PP", "VOX", "UPN-PP"])], [`PSOE + ${resto.join(" + ")}`, sum(["PSOE", ...resto])]].filter((f) => f[1]);
  return `<h3 class="h3" style="margin:18px 0 10px">Mayorías posibles (solo aritmética)</h3>
        <ul class="vota-list">${filas.map(([n, e]) => `<li><b>${e} escaños</b><span>${n}: ${e >= 176 ? `${e - 176} por encima de la mayoría absoluta` : `le faltan ${176 - e} para la mayoría absoluta`}.</span></li>`).join("")}</ul>
        <p class="small muted">Son sumas de escaños, no pactos ni previsiones. En la investidura, la primera votación exige mayoría absoluta (176); si no se alcanza, en la segunda basta con más síes que noes, las abstenciones no son votos a favor, pero al no sumar noes pueden facilitar esa mayoría (<a href="https://www.boe.es/buscar/act.php?id=BOE-A-1978-31229#a99" target="_blank" rel="noopener noreferrer">art. 99 de la Constitución</a>). <a href="explicado/investidura/">Cómo funciona la investidura</a>.</p>`;
}

// Portada después del 29N: resultados (provisionales de Interior o definitivos del BOE) y «Qué viene ahora». Sin colores de partido, ordenado por escaños.
function res29Block() {
  const R = RES2029, n0 = (x) => Number(x).toLocaleString("es-ES"), p1 = (x) => Number(x).toLocaleString("es-ES", { minimumFractionDigits: 1, maximumFractionDigits: 2 });
  const src = `<a href="${R.fuente.url}" target="_blank" rel="noopener noreferrer">${R.fuente.label}</a>`;
  const hora = R.hora ? (() => { const [d, t] = R.hora.split("T"), [y, m, dd] = d.split("-").map(Number); return `${dd} de ${["enero","febrero","marzo","abril","mayo","junio","julio","agosto","septiembre","octubre","noviembre","diciembre"][m - 1]}, ${t} h`; })() : "";
  const ahora = `<ul class="vota-list">
          <li><b>4 – 7 de diciembre</b><span>Escrutinio general en las juntas electorales provinciales: los resultados pasan a ser oficiales.</span></li>
          <li><b>23 de diciembre</b><span>Se constituyen el Congreso y el Senado a las 10:00 (<a href="https://www.boe.es/diario_boe/txt.php?id=BOE-A-2026-20742" target="_blank" rel="noopener noreferrer">Real Decreto 806/2026</a>).</span></li>
          <li><b>Después</b><span>El rey propone un candidato y el Congreso vota la investidura. <a href="explicado/investidura/">Cómo funciona la investidura</a>.</span></li>
          <li><b>El test sigue abierto</b><span>Las posturas de cada candidatura no cambian con el resultado. <a href="#setup">Hacer el test</a>.</span></li>
        </ul>`;
  let res = "";
  if (R.estado !== "sin" && R.parties.length) {
    const T = R.total, ps = R.parties.filter((x) => x[2] > 0).sort((a, b) => b[2] - a[2] || b[3] - a[3]);
    res = `<p class="small muted">${R.estado === "provisional" ? `Datos provisionales con el ${p1(T.escrutado)} % escrutado${hora ? ` (dato del ${hora})` : ""}. No son oficiales hasta el escrutinio general.` : "Resultados oficiales del escrutinio general."} Participación: ${p1(T.participacion)} %. Fuente: ${src}.</p>
        <ol class="res29">${ps.map(([s, nom, e, v, pct]) => `<li><span class="r29-n"><b>${s}</b><small>${nom}</small></span><span class="r29-b" aria-hidden="true"><i style="width:${(e / 350 * 100 * 2.2).toFixed(1)}%"></i></span><span class="r29-e"><b>${e}</b> escaños</span><span class="r29-v">${n0(v)} votos · ${p1(pct)} %</span></li>`).join("")}</ol>
        <p class="small muted">Mayoría absoluta: 176 escaños. Solo candidaturas con escaño; el resto, en la web de Interior.</p>
        ${mayorias(ps)}`;
  }
  return `    <section class="wrap band vota-band" id="res29" aria-labelledby="res29-h">
      <div class="vota-card">
        <div class="vota-head">
          <p class="vota-date"><b>29</b><span>nov</span></p>
          <div><h2 id="res29-h" class="h2">${res ? "Resultados del 29N" : "Las elecciones del 29N ya se han celebrado"}</h2>
          <p class="small muted">${res ? "Escaños en el Congreso de los Diputados, ordenados de más a menos." : `Los resultados, en cuanto se publiquen: ${src}.`}</p></div>
        </div>
        ${res}
        <h3 class="h3" style="margin:18px 0 10px">Qué viene ahora</h3>
        ${ahora}
      </div>
    </section>
`;
}
