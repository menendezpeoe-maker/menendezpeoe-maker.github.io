// Rediseño Mirada Política (dic 2026): publica la aplicación aprobada (app/mirada.html, copia de la «prueba»)
// como portada y como rutas propias (/test/, /resultados/, /actualidad/), sin tocar las URL existentes.
// - Separa estilos, código e imágenes (data:) en archivos cacheables de /assets/.
// - Sin peticiones a terceros: tipografías propias (assets/mirada-fonts.css).
// - Enlaces antiguos del test (/?tema=…, /?prov=…) siguen funcionando: abren el test nuevo.
import { readFileSync, writeFileSync, mkdirSync, copyFileSync } from "node:fs";
import { createHash } from "node:crypto";

const h8 = (b) => createHash("sha256").update(b).digest("hex").slice(0, 10);
const esc = (s) => String(s).replace(/&/g, "&amp;").replace(/"/g, "&quot;").replace(/</g, "&lt;");

export function buildMirada({ OUT, SITE, statsJs = "" }) {
  let html = readFileSync("app/mirada.html", "utf8");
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
  const css = [...html.matchAll(/<style[^>]*>([\s\S]*?)<\/style>/g)].map((m) => m[1]).join("\n");
  const scripts = [...html.matchAll(/<script>([\s\S]*?)<\/script>/g)].map((m) => m[1]);
  if (scripts.length < 1) throw new Error("mirada: no encuentro el código de la aplicación");
  let js = scripts.join("\n;\n");
  // Arranque por ruta y enlaces antiguos del test
  const BOOT = `(() => { try { const rv = document.documentElement.dataset.view; if (rv && VIEWS[rv]) S.v = rv;
  const q = new URLSearchParams(location.search), tema = q.get("tema"), pv = q.get("prov");
  if (pv && PROVS.some((x) => x.id === pv)) { S.prov = pv; PICK = true; if (!tema) S.v = "test"; }
  if (tema && D.topics && D.topics[tema]) { S.v = "test"; S.tm = "tema-" + tema; S.ti = "0"; S.tr = ""; }
} catch (_) {} })();\n`;
  const ANCHOR = "applyUI();\ndraw();";
  if (!js.includes(ANCHOR)) throw new Error("mirada: falta el arranque applyUI/draw");
  js = js.replace(ANCHOR, BOOT + ANCHOR);
  writeFileSync(`${OUT}/assets/mirada.css`, css);
  writeFileSync(`${OUT}/assets/mirada.js`, js);
  copyFileSync("assets/mirada-fonts.css", `${OUT}/assets/mirada-fonts.css`);
  const v = { css: h8(css), js: h8(js), f: h8(readFileSync("assets/mirada-fonts.css")) };
  // 3) Cuerpo (lo que hay entre <body> y el primer <script>)
  const b0 = html.indexOf("<body"), b1 = html.indexOf(">", b0) + 1, s0 = html.indexOf("<script>", b1);
  const bodyTag = html.slice(b0, b1), body = html.slice(b1, s0);
  const icon = (html.match(/<link rel="icon"[^>]*>/) || [""])[0];
  const FONT = "Inter-var-latin-";
  const ROUTES = [
    { path: "", view: "inicio", title: "Mirada Política · Política de España, neutral y con fuentes", desc: "Información política de España, neutral y con la fuente de cada dato: resultados del 29N, Gobierno, Cortes, partidos, temas y el test político. No recomienda voto." },
    { path: "test/", view: "test", title: "Test político: ¿con qué partidos coincides? · Mirada Política", desc: "Test de afinidad gratuito y neutral: compara tus respuestas con las posturas documentadas de las candidaturas del 29N. Sin registro; tus respuestas no salen de tu navegador." },
    { path: "resultados/", view: "resultados", title: "Resultados de las elecciones generales del 29N · Mirada Política", desc: "Resultados del 29 de noviembre de 2026: escaños y votos en el Congreso y el Senado, por provincia y participación, con datos del Ministerio del Interior." },
    { path: "actualidad/", view: "gobierno", title: "Actualidad política: Gobierno, Cortes y leyes · Mirada Política", desc: "Qué ha pasado y qué viene en la política española: Gobierno en funciones, investidura, agenda de las Cortes y leyes, con su fuente oficial." },
  ];
  const CSP = "default-src 'self'; script-src 'self'; style-src 'self' 'unsafe-inline'; font-src 'self'; img-src 'self' data: blob: https://test29n.goatcounter.com; connect-src 'self'; base-uri 'self'; form-action 'self'; object-src 'none'";
  for (const r of ROUTES) {
    const url = SITE + r.path;
    const out = `<!DOCTYPE html>
<html lang="es" data-view="${r.view}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<meta http-equiv="Content-Security-Policy" content="${CSP}">
<title>${esc(r.title)}</title>
<meta name="description" content="${esc(r.desc)}">
<link rel="canonical" href="${url}">
<meta property="og:type" content="website"><meta property="og:site_name" content="Mirada Política"><meta property="og:title" content="${esc(r.title)}"><meta property="og:description" content="${esc(r.desc)}"><meta property="og:url" content="${url}"><meta property="og:locale" content="es_ES">
<meta name="twitter:card" content="summary">
${icon}
<link rel="preload" href="/assets/fonts/${FONT}" as="font" type="font/woff2" crossorigin>
<link rel="stylesheet" href="/assets/mirada-fonts.css?v=${v.f}">
<link rel="stylesheet" href="/assets/mirada.css?v=${v.css}">
<script src="/assets/mirada.js?v=${v.js}" defer></script>
${statsJs ? `<script src="/assets/stats.js?v=${statsJs}" defer></script>` : ""}
</head>
${bodyTag}${body}</body>
</html>
`;
    mkdirSync(`${OUT}/${r.path}`, { recursive: true });
    writeFileSync(`${OUT}/${r.path}index.html`, out);
  }
  return { routes: ROUTES.map((r) => r.path), imgs: imgs.size, v };
}
