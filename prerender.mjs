// HTML real en las rutas de la aplicación (/, /actualidad/, /gobierno/, /resultados/, /test/): sin esto, buscadores,
// Discover, WhatsApp y redes solo leen «Esta portada necesita JavaScript». Se abre cada ruta de dist/ en Chromium
// (Playwright), se copia lo que dibuja la aplicación dentro de #app y se escribe en el HTML. Al cargar, la aplicación
// vuelve a dibujar #app con el mismo contenido, así que la persona ve lo mismo que antes, pero antes.
// Si Playwright no está disponible, deja las páginas como estaban y lo avisa (no rompe la publicación).
import { createServer } from "node:http";
import { readFileSync, writeFileSync, existsSync, statSync } from "node:fs";
import { join, extname } from "node:path";
import { createRequire } from "node:module";

const TYPES = { ".html": "text/html; charset=utf-8", ".js": "text/javascript", ".css": "text/css", ".svg": "image/svg+xml", ".png": "image/png", ".jpg": "image/jpeg", ".webp": "image/webp", ".woff2": "font/woff2", ".json": "application/json", ".xml": "application/xml" };
const SLOT = '<div class="app" id="app"></div>';

function loadPlaywright() {
  const req = createRequire(import.meta.url);
  for (const p of [process.cwd(), process.env.NODE_PATH, "/usr/local/lib/node_modules", "/usr/lib/node_modules"].filter(Boolean)) {
    try { return req(req.resolve("playwright", { paths: [p] })); } catch (_) {}
  }
  return null;
}

export async function prerender({ OUT, routes }) {
  const pw = loadPlaywright();
  if (!pw) { console.warn("Prerender: Playwright no disponible; rutas de la aplicación sin HTML previo"); return { ok: 0 }; }
  const srv = createServer((q, s) => {
    let f = join(OUT, decodeURIComponent(new URL(q.url, "http://x").pathname));
    if (existsSync(f) && statSync(f).isDirectory()) f = join(f, "index.html");
    if (!existsSync(f)) { s.writeHead(404); return s.end(); }
    s.writeHead(200, { "content-type": TYPES[extname(f)] || "application/octet-stream" }); s.end(readFileSync(f));
  });
  await new Promise((r) => srv.listen(0, "127.0.0.1", r));
  const base = `http://127.0.0.1:${srv.address().port}/`;
  const browser = await pw.chromium.launch();
  let ok = 0;
  try {
    // Sin animaciones (las cifras que cuentan quedarían a medias) y con el ancho de un ordenador
    const ctx = await browser.newContext({ viewport: { width: 1280, height: 900 }, reducedMotion: "reduce", serviceWorkers: "block" });
    for (const r of routes) {
      const file = join(OUT, r, "index.html"), html = readFileSync(file, "utf8");
      if (!html.includes(SLOT)) throw new Error(`prerender: falta #app vacío en /${r}`);
      const page = await ctx.newPage();
      const errs = []; page.on("pageerror", (e) => errs.push(String(e)));
      await page.goto(base + r, { waitUntil: "load" });
      await page.waitForFunction(() => document.querySelector("#app")?.children.length > 0, null, { timeout: 15000 });
      await page.waitForTimeout(400);
      if (errs.length) throw new Error(`prerender /${r}: ${errs[0]}`);
      // Solo marcado: fuera atributos de estado de la sesión y nada que pueda ejecutarse
      let inner = await page.evaluate(() => {
        const a = document.querySelector("#app").cloneNode(true);
        a.querySelectorAll("script,template").forEach((n) => n.remove());
        return a.innerHTML;
      });
      inner = inner.replaceAll(base, "/");
      if (inner.length < 500) throw new Error(`prerender /${r}: contenido demasiado corto`);
      // Páginas envueltas (envolver.mjs): el contenido ya va dibujado en #app; la plantilla sobra (texto y H1 duplicados)
      writeFileSync(file, html.replace(SLOT, `<div class="app" id="app">${inner}</div>`).replace(/<template id="pg-src">[\s\S]*?<\/template>/, ""));
      await page.close(); ok++;
    }
  } finally { await browser.close(); srv.close(); }
  console.log(`Prerender: ${ok}/${routes.length} rutas con HTML real`);
  return { ok };
}
