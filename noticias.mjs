// Noticias de «La semana» con página propia y permanente (norma del titular, 19 dic 2026): cada noticia, actual o de
// semanas anteriores, tiene su URL en /actualidad/<fecha>-<titular>/ para que se pueda encontrar en los buscadores.
// Las URL ya publicadas no cambian nunca: quedan registradas en src/noticias-urls.json y, si luego se retoca el
// titular, la noticia se reconoce por su fecha y por las palabras del titular y conserva su dirección.
import { readFileSync, writeFileSync, existsSync } from "fs";
import { citadas } from "./personas.mjs";

const REG = "src/noticias-urls.json";
const norm = (s) => String(s).toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
const words = (s) => new Set(norm(s).split(/[^a-z0-9]+/).filter((w) => w.length > 2));
const STOP = new Set(["el", "la", "los", "las", "de", "del", "y", "en", "a", "un", "una", "por", "con", "que", "se", "al", "lo", "su", "sus"]);
const END = new Set(["no", "si", "para", "contra", "tras", "sobre", "entre", "desde", "pide", "ante", "hasta", "sin", "mas", "como"]);
const slugOf = (f, t) => {
  const ws = norm(t).replace(/[^a-z0-9]+/g, " ").trim().split(" ").filter((w) => w && !STOP.has(w) && (w.length > 1 || /\d/.test(w)));
  const out = []; for (const w of ws) { if ([...out, w].join("-").length > 64) break; out.push(w); }
  while (out.length > 3 && END.has(out[out.length - 1])) out.pop();
  const s = out.join("-");
  return `${f}-${s}`;
};
const sim = (a, b) => { const A = words(a), B = words(b); let n = 0; for (const w of A) if (B.has(w)) n++; return n / Math.max(1, Math.min(A.size, B.size)); };

// Lee app/semana.js y devuelve las ediciones (la actual primero) con la URL de cada noticia.
export function noticias({ write = false } = {}) {
  if (!existsSync("app/semana.js")) return [];
  const SEM = new Function(readFileSync("app/semana.js", "utf8") + ";return SEM")();
  if (SEM.sim) return [];
  const reg = existsSync(REG) ? JSON.parse(readFileSync(REG, "utf8")) : {};
  const used = new Set();
  const eds = [SEM, ...(SEM.arch || [])].map((e) => ({ n: e.n, del: e.del, al: e.al, upd: e.upd || e.al, notas: e.notas || [] }));
  let changed = false;
  for (const e of eds) for (const x of e.notas) {
    let slug = Object.keys(reg).find((k) => !used.has(k) && reg[k].f === x.f && (reg[k].t === x.t || sim(reg[k].t, x.t) >= 0.5));
    if (!slug) {
      const base = slugOf(x.f, x.t); slug = base;
      for (let i = 2; reg[slug] || used.has(slug); i++) slug = `${base}-${i}`;
      reg[slug] = { f: x.f, t: x.t }; changed = true;
    }
    used.add(slug); x.u = `/actualidad/${slug}/`;
  }
  if (write && changed) writeFileSync(REG, JSON.stringify(Object.fromEntries(Object.entries(reg).sort((a, b) => b[0].localeCompare(a[0]))), null, 1) + "\n");
  return eds;
}

export const AUTOR = "David Rey";
const MES = ["enero", "febrero", "marzo", "abril", "mayo", "junio", "julio", "agosto", "septiembre", "octubre", "noviembre", "diciembre"];
export const fLarga = (d) => { const [y, m, dd] = d.split("-").map(Number); return `${dd} de ${MES[m - 1]} de ${y}`; };
const rango = (e) => { const [, m1, d1] = e.del.split("-").map(Number), [y2, m2, d2] = e.al.split("-").map(Number); return m1 === m2 ? `del ${d1} al ${d2} de ${MES[m2 - 1]} de ${y2}` : `del ${d1} de ${MES[m1 - 1]} al ${d2} de ${MES[m2 - 1]} de ${y2}`; };

// Genera las páginas con la función page() de pages.mjs.
export function paginasNoticias({ page, SITE, esc, parties, explicadores }) {
  const eds = noticias({ write: true });
  if (!eds.length) return;
  const ext = (l, u) => `<a href="${esc(u)}" target="_blank" rel="noopener noreferrer">${esc(l)}</a>`;
  const ORG = { "@type": "Organization", name: "Mirada Política", url: SITE, logo: { "@type": "ImageObject", url: `${SITE}icon-512.png` } };
  // Autor con nombre (responsable editorial) y su página: Google lo usa para valorar la fiabilidad de una web de noticias
  const AUT = { "@type": "Person", name: AUTOR, url: `${SITE}sobre/#h-quien`, jobTitle: "Responsable editorial" };
  eds.forEach((e, ei) => e.notas.forEach((x, i) => {
    const img = x.foto?.src ? SITE + x.foto.src.replace(/^\//, "") : null;
    const who = (v) => esc(v.who || parties[v.p]?.name || v.ab || "");
    const sib = e.notas.filter((y) => y !== x).slice(0, 8);
    const desc = x.qp.length > 158 ? x.qp.slice(0, x.qp.lastIndexOf(" ", 155)) + "…" : x.qp;
    page({
      path: x.u,
      title: `${x.t} · Mirada Política`,
      desc,
      img, pub: x.f, mod: ei === 0 ? e.upd : x.f,
      crumbs: [{ name: "Actualidad", url: `${SITE}actualidad/` }, { name: "Archivo de noticias", url: `${SITE}actualidad/archivo/` }, { name: x.st || x.t.split(" ").slice(0, 5).join(" ") + "…", url: SITE + x.u.slice(1) }],
      ld: { "@context": "https://schema.org", "@type": "NewsArticle", headline: x.t.slice(0, 110), description: desc, datePublished: x.f, dateModified: ei === 0 ? e.upd : x.f, inLanguage: "es-ES", mainEntityOfPage: SITE + x.u.slice(1), ...(img ? { image: [img] } : {}), author: AUT, publisher: ORG, ...(x.ter ? { contentLocation: { "@type": "Place", name: x.ter } } : {}) },
      head: '<link rel="stylesheet" href="/assets/mirada-fonts.css">',
      body: `<article class="nw">
<header class="nw-h"><p class="nw-k"><a href="/actualidad/">La semana en política</a><span>nº ${e.n}</span></p>
<h1 class="nw-t">${esc(x.t)}</h1>
<p class="nw-m"><span>Por <a href="/sobre/#h-quien" rel="author">${AUTOR}</a></span><time datetime="${x.f}">${fLarga(x.f)}</time>${x.ter ? `<span>${esc(x.ter)}</span>` : ""}<span>${Math.max(1, Math.round([x.qp, x.ti, x.pi, ...(x.voces || []).map((v) => v.txt)].join(" ").split(/\s+/).length / 200))} min de lectura</span></p></header>
${x.foto?.src ? `<figure class="nw-fig"><img src="${esc(x.foto.src)}" alt="${esc(x.foto.alt || "")}" width="1280" height="720" decoding="async" fetchpriority="high"><figcaption>${esc(x.foto.pie || x.foto.alt || "")}${x.foto.aut ? ` · ${esc(x.foto.aut)}` : ""}${x.foto.lic ? ` · ${x.foto.url ? ext(x.foto.lic, x.foto.url) : esc(x.foto.lic)}` : ""}</figcaption></figure>` : `<div class="nw-ph" aria-hidden="true"><span>${esc(x.st || x.ter || "Política")}</span></div>`}
<div class="nw-b">
${x.dato ? `<p class="nw-dato"><b>${esc(x.dato[0])}</b><span>${esc(x.dato[1])}</span></p>` : ""}
<p class="nw-lede">${esc(x.qp)}</p>
${x.ti ? `<aside class="nw-ti"><p class="nw-tl">Qué significa para ti</p><p>${esc(x.ti)}</p></aside>` : ""}
${x.pi ? `<div class="nw-pi"><p class="nw-tl">Por qué importa</p><p>${esc(x.pi)}</p></div>` : ""}
${x.voces?.length ? `<section class="nw-vz"><h2 class="nw-sh">Qué dicen</h2><ul>${x.voces.map((v) => `<li style="--pc:${esc(parties[v.p]?.color || "var(--ink-3)")}"><p class="nw-who">${who(v)}</p><p>${esc(v.txt)}</p>${v.src ? `<p class="nw-vs">${ext(v.src[0], v.src[1])}</p>` : ""}</li>`).join("")}</ul></section>` : ""}
<footer class="nw-src"><p class="nw-tl">Fuentes</p><p>${x.src ? ext(x.src[0].replace(/\.$/, ""), x.src[1]) : "—"}${x.more?.length ? ` · ${x.more.map(([l, u]) => ext(l, u)).join(" · ")}` : ""}</p>${x.ex && explicadores.has(x.ex) ? `<p><a class="nw-ex" href="/explicado/${x.ex}/">Para entenderlo, en 1 minuto →</a></p>` : ""}</footer>
</div>
</article>
${(() => { const ps = citadas([x.t, x.qp, x.ti, x.pi, ...(x.voces || []).flatMap((v) => [v.who, v.txt])].filter(Boolean).join(" ")); return ps.length ? `<nav class="nw-mas" aria-label="Personas en esta noticia"><h2 class="nw-sh">Quién aparece en esta noticia</h2><ul class="qq-c">${ps.map((p) => `<li><a href="${p.u}">${esc(p.name)}</a></li>`).join("")}</ul></nav>` : ""; })()}
<nav class="nw-mas" aria-label="Más noticias"><h2 class="nw-sh">Más noticias de esa semana</h2><ul class="nw-grid">${sib.map((y) => `<li><a href="${y.u}">${y.foto?.src ? `<img src="${esc(y.foto.src)}" alt="" width="320" height="180" loading="lazy">` : `<span class="nw-ph"><span>${esc(y.st || y.ter || "Política")}</span></span>`}<b>${esc(y.t)}</b><span class="nw-d">${fLarga(y.f)}</span></a></li>`).join("")}</ul>
<p class="nw-cta"><a class="btn btn-primary" href="/actualidad/">Ver las noticias de esta semana</a> <a class="btn" href="/actualidad/archivo/">Todas las semanas</a></p></nav>`
    });
  }));
  const total = eds.reduce((a, e) => a + e.notas.length, 0);
  page({
    path: "/actualidad/archivo/",
    title: "Archivo de noticias de política española, semana a semana · Mirada Política",
    desc: `Las ${total} noticias de «La semana en política» desde las elecciones del 29N, explicadas y con su fuente. Ninguna se borra: aquí están todas, por semanas.`,
    crumbs: [{ name: "Actualidad", url: `${SITE}actualidad/` }, { name: "Archivo de noticias", url: `${SITE}actualidad/archivo/` }],
    body: `<div class="nw-ar"><header class="nw-h"><p class="nw-k"><a href="/actualidad/">La semana en política</a></p><h1 class="nw-t">Archivo de noticias</h1>
  <p class="nw-lede nw-in">Todas las noticias publicadas en Mirada Política, semana a semana. Solo hechos comprobables, explicados y con su fuente. Las noticias no se borran: cuando llegan las nuevas, las anteriores pasan aquí.</p></header>
${eds.map((e) => `<section><h2 class="nw-sh" id="semana-${e.n}">Semana ${rango(e)} <small>nº ${e.n} · ${e.notas.length} noticias</small></h2><ul class="nw-arch">${e.notas.map((x) => `<li><a href="${x.u}">${x.foto?.src ? `<img src="${esc(x.foto.src)}" alt="" width="160" height="90" loading="lazy">` : `<span class="nw-ph"><span>${esc(x.st || x.ter || "Política")}</span></span>`}<span><b>${esc(x.t)}</b><span class="nw-d">${fLarga(x.f)}${x.ter && x.ter !== "España" ? ` · ${esc(x.ter)}` : ""}</span></span></a></li>`).join("")}</ul></section>`).join("\n")}</div>`
  });
}

// Feed RSS (/feed.xml) y sitemap de noticias de Google (/sitemap-noticias.xml, solo las de los dos últimos días):
// lectores de noticias, Google News, Bing y agregadores encuentran cada noticia nueva sin esperar al rastreo.
export function feedsNoticias({ OUT, SITE, now = new Date() }) {
  const eds = noticias();
  if (!eds.length) return { rss: 0, news: 0 };
  const xe = (s) => String(s).replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
  const all = eds.flatMap((e) => e.notas).filter((x) => x.u).sort((a, b) => b.f.localeCompare(a.f));
  const rfc = (d) => new Date(d + "T12:00:00+01:00").toUTCString();
  const items = all.slice(0, 50).map((x) => {
    const img = x.foto?.src ? SITE + x.foto.src.replace(/^\//, "") : "";
    return `<item><title>${xe(x.t)}</title><link>${SITE}${x.u.slice(1)}</link><guid isPermaLink="true">${SITE}${x.u.slice(1)}</guid><pubDate>${rfc(x.f)}</pubDate><dc:creator>${AUTOR}</dc:creator>${x.st ? `<category>${xe(x.st)}</category>` : ""}<description>${xe(x.qp)}</description>${img ? `<enclosure url="${xe(img)}" type="image/${/\.png$/.test(img) ? "png" : /\.jpe?g$/.test(img) ? "jpeg" : "webp"}" length="0"/>` : ""}</item>`;
  }).join("\n");
  writeFileSync(`${OUT}/feed.xml`, `<?xml version="1.0" encoding="UTF-8"?>
<rss version="2.0" xmlns:atom="http://www.w3.org/2005/Atom" xmlns:dc="http://purl.org/dc/elements/1.1/">
<channel><title>Mirada Política · La semana en política</title><link>${SITE}actualidad/</link><atom:link href="${SITE}feed.xml" rel="self" type="application/rss+xml"/><description>Noticias políticas de España explicadas, neutrales y con su fuente.</description><language>es-ES</language><lastBuildDate>${rfc(all[0].f)}</lastBuildDate>
${items}
</channel></rss>
`);
  const lim = new Date(now.getTime() - 2 * 864e5).toISOString().slice(0, 10);
  const rec = all.filter((x) => x.f >= lim);
  writeFileSync(`${OUT}/sitemap-noticias.xml`, `<?xml version="1.0" encoding="UTF-8"?>
<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:news="http://www.google.com/schemas/sitemap-news/0.9">${rec.map((x) => `<url><loc>${SITE}${x.u.slice(1)}</loc><news:news><news:publication><news:name>Mirada Política</news:name><news:language>es</news:language></news:publication><news:publication_date>${x.f}</news:publication_date><news:title>${xe(x.t)}</news:title></news:news></url>`).join("")}</urlset>
`);
  return { rss: Math.min(50, all.length), news: rec.length };
}
