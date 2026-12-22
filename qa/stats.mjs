// Pruebas del contador de visitas (GoatCounter, assets/stats.js y las vistas de mirada.js). La web se sirve bajo su dirección pública real pero desde la
// copia local (dist/), y las peticiones al contador se interceptan: no sale ninguna visita real.
// Uso: NODE_PATH=$(npm root -g) node qa/stats.mjs   (LOCAL: servidor de dist/, por defecto :8766)
// STATS_CODE: código real ya publicado (comprueba también la CSP); si no, se simula «prueba».
import { createRequire } from "module";
import fs from "fs";
const require = createRequire(import.meta.url);
const { chromium } = require("playwright");
const LOCAL = process.env.LOCAL || "http://127.0.0.1:8766";
import { SITE } from "../sitio.mjs";
const PUBLIC = SITE.replace(/\/$/, "");
const CODE = process.env.STATS_CODE || "prueba";
const bank = JSON.parse(fs.readFileSync(new URL("../data/preguntas.json", import.meta.url)));
const errors = [], fails = [];
const ok = (cond, msg) => { if (!cond) fails.push(msg); else console.log("  ✓", msg); };
const all = bank.questions.map((q) => q.id);
const done = { v: 2, bank: bank.version, prov: "madrid", mode: "completa", seed: 7, order: all, idx: 0, ans: Object.fromEntries(all.map((id, i) => [id, [1, 2, 4, 5, 3][i % 5]])), imp: {}, prios: [], stage: "done", t: 1 };
import { withFullAnalysis } from "./_full.mjs";
const browser = withFullAnalysis(await chromium.launch());

async function open({ code = CODE, real = false } = {}) {
  const ctx = await browser.newContext({ viewport: { width: 1100, height: 900 }, bypassCSP: !real });
  await ctx.addInitScript(() => Object.defineProperty(Navigator.prototype, "webdriver", { get: () => false }));
  // PayPal se retiró el 7 nov: el clic en donar se prueba con Apple Pay simulado y un enlace de Stripe interceptado
  await ctx.addInitScript(() => { window.ApplePaySession = { canMakePayments: () => true }; });
  await ctx.route("https://buy.stripe.com/**", (route) => route.fulfill({ status: 200, contentType: "text/html", body: "<title>Stripe (simulado)</title>" }));
  const hits = [];
  // La web pública se sirve desde la copia local; el código del contador se sustituye solo en la prueba
  if (!real) await ctx.route(`${PUBLIC}/**`, async (route) => {
    const u = new URL(route.request().url());
    const r = await fetch(LOCAL + u.pathname + u.search);
    let body = Buffer.from(await r.arrayBuffer());
    if (u.pathname.endsWith("stats.js")) body = Buffer.from(code ? body.toString().replace(/https:\/\/[a-z0-9-]+\.goatcounter\.com/g, `https://${code}.goatcounter.com`) : "");
    await route.fulfill({ status: r.status, headers: { "content-type": r.headers.get("content-type") || "text/html" }, body });
  });
  await ctx.route("https://*.goatcounter.com/**", (route) => { hits.push(new URL(route.request().url())); route.fulfill({ status: 200, contentType: "image/gif", body: Buffer.from("R0lGODlhAQABAAAAACw=", "base64") }); });
  const page = await ctx.newPage();
  page.on("pageerror", (e) => errors.push(String(e)));
  page.on("console", (m) => { if (m.type() === "error") errors.push(m.text()); });
  return { ctx, page, hits };
}
const paths = (hits) => hits.map((u) => u.searchParams.get("p"));
const clean = (hits) => hits.every((u) => [...u.searchParams.keys()].every((k) => ["p", "t", "s", "rnd", "e", "r"].includes(k)) && !/mi-test|r2[0-9a-z]{6}|madrid|sevilla|PSOE|%25/i.test(u.search));
const ready = (page) => page.waitForSelector("#app h1, main h1");

// Desde el rediseño (dic 2026) la portada es la aplicación de Mirada Política: stats.js cuenta la página de entrada
// y mirada.js cada vista a la que se navega («/app/<vista>»), nunca las respuestas del test.
console.log("Visitas");
{
  const { ctx, page, hits } = await open();
  await page.goto(PUBLIC + "/"); await ready(page); await page.waitForTimeout(400);
  ok(JSON.stringify(paths(hits)) === '["/"]' && hits[0].host === `${CODE}.goatcounter.com`, "abrir la web cuenta una visita al inicio");
  await page.evaluate(() => __mp.go("resultados")); await page.waitForTimeout(200);
  ok(paths(hits).includes("/app/resultados"), "navegar dentro de la aplicación cuenta la vista («/app/resultados»)");
  await page.goto(PUBLIC + "/test/?prov=madrid"); await ready(page); await page.waitForTimeout(300);
  await page.click("#app .tbm a >> nth=0").catch(() => {}); await page.waitForTimeout(200);
  for (let i = 0; i < 6; i++) { await page.click("#app input[type=radio] >> nth=1", { force: true }).catch(() => {}); await page.waitForTimeout(150); }
  ok(paths(hits).includes("/test/") && clean(hits), "abrir el test cuenta «/test/» y nunca envía respuestas ni provincia");
  const link = "#mi-test=" + encodeURIComponent("v1|rapida|madrid|A013.A024||");
  await page.goto(PUBLIC + "/" + link); await ready(page); await page.waitForTimeout(300);
  ok(clean(hits), "abrir un resultado guardado no envía su contenido");
  await page.goto(PUBLIC + "/partidos/pp/"); await page.waitForSelector("#app h1, main h1"); await page.waitForTimeout(200);
  await page.click("#app a.btn-primary[href^='/test/'] >> nth=0").catch(() => {}); await page.waitForTimeout(300);
  ok(paths(hits).includes("cta-partidos"), "el botón al test de una página estática cuenta «cta-partidos»");
  await ctx.close();
}

console.log("Sin código, no se cuenta nada");
{
  const { ctx, page, hits } = await open({ code: "" });
  await page.goto(PUBLIC + "/"); await ready(page);
  await page.evaluate(() => __mp.go("partidos")); await page.waitForTimeout(300);
  ok(hits.length === 0, "sin código: ninguna petición al contador");
  await ctx.close();
}

if (process.env.STATS_CODE) {
  console.log("Web publicada");
  const { ctx, page, hits } = await open({ real: true });
  await page.goto(PUBLIC + "/"); await ready(page); await page.waitForTimeout(500);
  const csp = await page.getAttribute('meta[http-equiv="Content-Security-Policy"]', "content");
  ok(csp.includes(`img-src 'self' data: blob: https://${CODE}.goatcounter.com;`) && !/script-src[^;]*goatcounter/.test(csp), "la CSP solo permite la imagen del contador, ningún script externo");
  ok(JSON.stringify(paths(hits)) === '["/"]', "la web publicada cuenta la visita (interceptada, no llega al contador)");
  await ctx.close();
}

await browser.close();
console.log("\nErrores de consola:", errors.length ? errors : "ninguno");
console.log(fails.length ? `\nFALLOS (${fails.length}):\n - ${fails.join("\n - ")}` : "\nTODO OK");
process.exit(fails.length || errors.length ? 1 : 0);
