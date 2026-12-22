// Aplicación de Mirada Política (portada, /test/, /resultados/, /actualidad/), generada por mirada.mjs.
// Recorre todas las vistas a 390 y 1366 px: sin errores, sin bloqueos de la CSP, sin recursos rotos, sin scroll
// horizontal, imágenes cargadas y un único H1. Comprueba además las rutas, los enlaces antiguos del test
// (/?tema=, /?prov=, /#r2…) y que la dirección cambia al navegar.
// Uso: (cd dist && python3 -m http.server 8766 &) ; NODE_PATH=$(npm root -g) node qa/mirada.mjs   (SITE para otra URL)
import { createRequire } from "module";
import fs from "fs";
const require = createRequire(import.meta.url);
const { chromium } = require("playwright");
const SITE = (process.env.SITE || "http://127.0.0.1:8766/").replace(/\/?$/, "/");
const fails = [];
const ok = (c, m) => { if (c) console.log("  ✓", m); else { fails.push(m); console.log("  ✗", m); } };
const bank = JSON.parse(fs.readFileSync(new URL("../data/preguntas.json", import.meta.url)));
const b = await chromium.launch();
const open = async (w, h = 860) => {
  const ctx = await b.newContext({ viewport: { width: w, height: h } }), p = await ctx.newPage(), errs = [];
  p.on("pageerror", (e) => errs.push("JS " + e.message.slice(0, 140)));
  p.on("console", (m) => { if (m.type() === "error") errs.push(m.text().slice(0, 140)); });
  p.on("response", (r) => { if (r.status() >= 400) errs.push(r.status() + " " + r.url()); });
  p.on("requestfailed", (r) => errs.push("FALLO " + r.url().slice(0, 120)));
  return { ctx, p, errs };
};
const check = (p) => p.evaluate(() => {
  const sc = document.querySelector("#app .scroll"), bad = [];
  if (document.documentElement.scrollWidth > innerWidth + 1) bad.push("scroll horizontal en la página");
  if (sc && sc.scrollWidth > sc.clientWidth + 1) bad.push("scroll horizontal en la vista");
  const imgs = [...document.querySelectorAll("#app img")].filter((i) => i.complete && i.naturalWidth === 0).map((i) => i.getAttribute("src").slice(0, 50));
  if (imgs.length) bad.push("imágenes rotas " + imgs.join(" "));
  const h1 = document.querySelectorAll("#app h1").length; if (h1 !== 1) bad.push(h1 + " H1");
  return bad;
});

console.log("Rutas");
{
  const { ctx, p, errs } = await open(390);
  for (const [path, re] of [["", /PP|escaños|semana/i], ["test/", /test/i], ["resultados/", /resultados/i], ["actualidad/", /semana/i], ["gobierno/", /Gobierno/i]]) {
    await p.goto(SITE + path, { waitUntil: "networkidle" });
    const h1 = await p.locator("#app h1").first().innerText().catch(() => "");
    ok(re.test(h1) && p.url() === SITE + path, `/${path}: abre su vista (${h1.slice(0, 50)})`);
  }
  await p.goto(SITE + "?tema=vivienda", { waitUntil: "networkidle" });
  ok(/Test de vivienda/.test(await p.innerText("#app")), "/?tema=vivienda abre el test de vivienda");
  await p.goto(SITE + "test/?prov=sevilla", { waitUntil: "networkidle" });
  ok(await p.evaluate(() => { const S = __mp.st(); return S.v === "test" && S.prov === "sevilla"; }), "/test/?prov=sevilla deja elegida la provincia");
  const code = "#r2" + "00" + "c" + "000" + bank.questions.map((q, i) => (i < 12 ? String((i % 5) + 1) : i === 12 ? "n" : i === 13 ? "e" : "0")).join("");
  await p.goto(SITE + code, { waitUntil: "networkidle" });
  ok(await p.evaluate((ids) => { const S = __mp.st(), TA = __mp.ta(); return S.v === "test" && TA[ids[0]] === 1 && TA[ids[1]] === 0 && TA[ids[2]] === 5 && __mp.imp().has(ids[2]); }, [bank.questions[0].id, bank.questions[12].id, bank.questions[13].id]), "un resultado compartido con el test anterior (/#r2…) se abre en el test nuevo con las mismas respuestas");
  await p.goto(SITE, { waitUntil: "networkidle" });
  await p.evaluate(() => __mp.go("resultados")); await p.waitForTimeout(300); ok(new URL(p.url()).pathname === "/resultados/" && /Resultados/.test(await p.title()), "al navegar a Resultados la dirección pasa a /resultados/");
  await p.evaluate(() => __mp.go("partidos")); ok(new URL(p.url()).pathname === "/", "las vistas sin ruta propia quedan en la portada");
  await p.goBack(); await p.waitForTimeout(400); ok(await p.evaluate(() => __mp.st().v) === "resultados", "el botón Atrás vuelve a la vista anterior");
  ok(!errs.length, `sin errores${errs.length ? ": " + errs.slice(0, 4).join(" | ") : ""}`);
  await ctx.close();
}

for (const w of [390, 1366]) {
  console.log(`Todas las vistas a ${w} px`);
  const { ctx, p, errs } = await open(w);
  await p.goto(SITE, { waitUntil: "networkidle" });
  const views = await p.evaluate(() => __mp.views());
  const bad = [];
  for (const v of views) {
    if (v === "ficha" || v === "politico" || v === "nota" || v === "pagina") continue; // necesitan un id o su página: se recorren abajo y en sus rutas
    await p.evaluate((v) => __mp.go(v), v); await p.waitForTimeout(60);
    for (const x of await check(p)) bad.push(`${v}: ${x}`);
  }
  for (const [v, k] of [["ficha", "pid"], ["politico", "polid"]]) {
    const ids = await p.evaluate((v) => { const D = __mp.d(); return (v === "ficha" ? D.parties : D.pols || D.politicians || []).slice(0, 40).map((x) => x.id); }, v);
    for (const id of ids) { await p.evaluate(([v, k, id]) => __mp.go(v, { [k]: id }), [v, k, id]); for (const x of await check(p)) bad.push(`${v} ${id}: ${x}`); }
  }
  ok(!bad.length, `${views.length} vistas sin scroll horizontal, sin imágenes rotas y con un único H1${bad.length ? ": " + bad.slice(0, 8).join(" · ") : ""}`);
  ok(!errs.length, `sin errores ni recursos rotos${errs.length ? ": " + errs.slice(0, 4).join(" | ") : ""}`);
  await ctx.close();
}

console.log("Producción");
{
  const js = await (await fetch(SITE + "assets/mirada.js?" + Date.now())).text().catch(() => "");
  const files = fs.readdirSync(new URL("../dist/", import.meta.url)).length;
  ok(js && !/convalida el real decreto-ley de ayudas|Pleno del Congreso: debate de totalidad/.test(js) && !js.includes("En esta prueba"), "sin textos de la maqueta (semana simulada, avisos de prueba)");
  const html = await (await fetch(SITE)).text();
  ok(!/fonts\.googleapis|<script>(?!\s*$)/.test(html) && !/class="mk"/.test(html), "la portada no pide nada a terceros, no lleva código en línea ni la barra de la maqueta");
  ok(files > 0, "dist/ generado");
}
await b.close();
if (fails.length) { console.log(`\n${fails.length} FALLOS`); process.exit(1); }
console.log("\nTODO OK");
