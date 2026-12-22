// Buscadores: título y descripción de la portada (aplicación de Mirada Política), un único H1 en cada página
// y en cada vista con ruta propia, y títulos y descripciones únicos en todas las páginas.
// Uso: node publish.mjs && NODE_PATH=$(npm root -g) node qa/seo.mjs
//   Lee dist/ (DIST para otra carpeta). Con BASE comprueba además la portada servida en esa URL.
import { createRequire } from "module";
import fs from "fs";
import path from "path";
const require = createRequire(import.meta.url);
const ROOT = new URL("../", import.meta.url).pathname;
const DIST = process.env.DIST || ROOT + "dist/";
const BASE = process.env.BASE || "http://127.0.0.1:8766/";
const fails = [];
const ok = (c, m) => { if (c) console.log("  ✓", m); else { fails.push(m); console.log("  ✗", m); } };
const unesc = (s) => s.replace(/&quot;/g, '"').replace(/&#39;/g, "'").replace(/&lt;/g, "<").replace(/&gt;/g, ">").replace(/&amp;/g, "&");
const strip = (h) => unesc(h.replace(/<[^>]+>/g, "")).replace(/\s+/g, " ").trim();

const pages = [];
(function walk(d) { for (const f of fs.readdirSync(d)) { const p = path.join(d, f); if (fs.statSync(p).isDirectory()) walk(p); else if (f.endsWith(".html")) pages.push(p); } })(DIST);
const info = pages.map((p) => {
  const html = fs.readFileSync(p, "utf8");
  return {
    rel: "/" + path.relative(DIST, p).replace(/index\.html$/, ""),
    html,
    title: unesc((/<title>([^<]*)<\/title>/.exec(html) || [])[1] || "").trim(),
    desc: unesc((/<meta name="description" content="([^"]*)"/.exec(html) || [])[1] || "").trim(),
    h1: (html.match(/<h1[\s>]/g) || []).length,
    ld: [...html.matchAll(/<script type="application\/ld\+json">([\s\S]*?)<\/script>/g)].map((m) => m[1]),
  };
});

console.log("Portada");
// Desde el rediseño (dic 2026) la portada es la aplicación de Mirada Política: el contenido lo pinta mirada.js
// (se comprueba en «Portada servida»); el HTML estático lleva título, descripción, datos estructurados y enlaces.
const home = info.find((x) => x.rel === "/");
ok(/^Mirada Política · /.test(home.title) && /test político/i.test(home.title), `título de la portada (${home.title})`);
ok(/test político/i.test(home.desc) && /29N/.test(home.desc), "la descripción incluye «test político» y el 29N");
ok(/no te dice a quién votar/i.test(home.desc) && !/\bvota (a|al|por)\b|te recomendamos|debes votar/i.test(home.desc), "la descripción no recomienda voto");
ok(home.desc.length >= 70 && home.desc.length <= 170, `descripción de longitud razonable (${home.desc.length} caracteres)`);
ok(!/<noscript>[\s\S]*<h1[\s\S]*<\/noscript>/.test(home.html), "el aviso sin JavaScript no es un H1");
for (const k of ["og:title", "twitter:title"]) ok(new RegExp(`(property|name)="${k}" content="${home.title.replace(/[?·]/g, ".")}"`).test(home.html), `${k} coincide con el título`);
const homeLd = home.ld.map((s) => JSON.parse(s)).flatMap((d) => d["@graph"] || [d]);
ok(homeLd.some((d) => d["@type"] === "WebSite") && homeLd.some((d) => d["@type"] === "Organization"), "datos estructurados WebSite y Organization");
const APP = info.filter((x) => /<html lang="es" data-view="/.test(x.html));
ok(["/", "/actualidad/", "/gobierno/", "/resultados/", "/test/"].every((r) => APP.some((x) => x.rel === r)) && APP.every((x) => /^\/(actualidad\/|gobierno\/|resultados\/|test\/|quien-es-quien\/|elecciones-2027\/)?([a-z0-9-]+\/)?$/.test(x.rel)), `rutas de la aplicación (${APP.map((x) => x.rel).join(" ")})`);

console.log("Todas las páginas");
const indexable = info.filter((x) => !/<meta name="robots" content="noindex">/.test(x.html));
ok(info.every((x) => x.title && x.desc), `todas las páginas tienen título y descripción (${info.length})`);
const dup = (k) => { const seen = {}; for (const x of info) (seen[x[k]] ||= []).push(x.rel); return Object.entries(seen).filter(([, v]) => v.length > 1); };
const dt = dup("title"), dd = dup("desc");
ok(!dt.length, `títulos únicos${dt.length ? `: repetidos ${JSON.stringify(dt).slice(0, 300)}` : ""}`);
ok(!dd.length, `descripciones únicas${dd.length ? `: repetidas ${JSON.stringify(dd).slice(0, 300)}` : ""}`);
const stat = info.filter((x) => !APP.includes(x));
ok(stat.every((x) => x.h1 === 1), `un único H1 por página estática${stat.filter((x) => x.h1 !== 1).map((x) => ` ${x.rel}(${x.h1})`).join("")}`);
let ldOk = true; for (const x of info) for (const s of x.ld) { try { JSON.parse(s); } catch { ldOk = false; console.log("    JSON-LD no válido en", x.rel); } }
ok(ldOk, "todos los datos estructurados son JSON válido");
const sitemap = fs.readFileSync(DIST + "sitemap.xml", "utf8");
const locs = [...sitemap.matchAll(/<loc>([^<]+)<\/loc>/g)].map((m) => new URL(m[1]).pathname);
ok(indexable.every((x) => locs.includes(x.rel)) && locs.length === indexable.length, `el sitemap recoge todas las páginas indexables (${locs.length})`);
// Indexación: ninguna página huérfana y fechas reales de modificación
{
  const depth = new Map([["/", 0]]), queue = ["/"];
  while (queue.length) { const r = queue.shift(); const f = DIST + r.slice(1) + "index.html"; if (!fs.existsSync(f)) continue;
    for (const m of fs.readFileSync(f, "utf8").matchAll(/href="([^"#?]+)"/g)) { let u; try { u = new URL(m[1], "https://x.test" + r).pathname; } catch { continue; }
      if (!u.endsWith("/") || depth.has(u)) continue; depth.set(u, depth.get(r) + 1); queue.push(u); } }
  const far = locs.filter((l) => !(depth.get(l) <= 3));
  ok(!far.length, `todas las páginas del sitemap se alcanzan desde la portada en 3 clics o menos${far.length ? `: no ${far.slice(0, 5).join(" ")}` : ""}`);
  const lms = [...sitemap.matchAll(/<lastmod>([^<]+)<\/lastmod>/g)].map((m) => m[1]), today = new Date().toISOString().slice(0, 10);
  const lmf = JSON.parse(fs.readFileSync(ROOT + "src/lastmod.json", "utf8"));
  ok(lms.length === locs.length && lms.every((d) => /^\d{4}-\d{2}-\d{2}$/.test(d) && d <= today) && locs.every((l) => lmf[l]), "cada página del sitemap lleva su fecha real de modificación (src/lastmod.json)");
  const bank = JSON.parse(fs.readFileSync(ROOT + "data/preguntas.json", "utf8")), [y, mo, d] = bank.updated.split("-").map(Number);
  const M = ["enero", "febrero", "marzo", "abril", "mayo", "junio", "julio", "agosto", "septiembre", "octubre", "noviembre", "diciembre"];
  ok(fs.readFileSync(DIST + "index.html", "utf8").includes(`actualizadas el ${d} de ${M[mo - 1]} de ${y}`), "el pie de la portada muestra la fecha real de los datos");
}

if (process.env.SKIP_BROWSER !== "1") {
  console.log("Portada servida");
  const { chromium } = require("playwright");
  const b = await chromium.launch();
  const p = await b.newPage({ viewport: { width: 390, height: 844 } });
  for (const r of APP) {
    await p.goto(BASE + r.rel.slice(1)); await p.waitForSelector("#app h1", { state: "attached" });
    ok((await p.title()) === r.title, `${r.rel}: el navegador muestra su título`);
    ok((await p.locator("#app h1").count()) === 1, `${r.rel}: un único H1 en la vista`);
  }
  await b.close();
}

if (fails.length) { console.log(`\n${fails.length} FALLOS`); process.exit(1); }
console.log("\nTODO OK");
