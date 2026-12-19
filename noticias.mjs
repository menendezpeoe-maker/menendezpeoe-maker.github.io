// Noticias de «La semana» con página propia y permanente (norma del titular, 19 dic 2026): cada noticia, actual o de
// semanas anteriores, tiene su URL en /actualidad/<fecha>-<titular>/ para que se pueda encontrar en los buscadores.
// Las URL ya publicadas no cambian nunca: quedan registradas en src/noticias-urls.json y, si luego se retoca el
// titular, la noticia se reconoce por su fecha y por las palabras del titular y conserva su dirección.
import { readFileSync, writeFileSync, existsSync } from "fs";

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

const MES = ["enero", "febrero", "marzo", "abril", "mayo", "junio", "julio", "agosto", "septiembre", "octubre", "noviembre", "diciembre"];
export const fLarga = (d) => { const [y, m, dd] = d.split("-").map(Number); return `${dd} de ${MES[m - 1]} de ${y}`; };
const rango = (e) => { const [, m1, d1] = e.del.split("-").map(Number), [y2, m2, d2] = e.al.split("-").map(Number); return m1 === m2 ? `del ${d1} al ${d2} de ${MES[m2 - 1]} de ${y2}` : `del ${d1} de ${MES[m1 - 1]} al ${d2} de ${MES[m2 - 1]} de ${y2}`; };

// Genera las páginas con la función page() de pages.mjs.
export function paginasNoticias({ page, SITE, esc, parties, explicadores }) {
  const eds = noticias({ write: true });
  if (!eds.length) return;
  const ext = (l, u) => `<a href="${esc(u)}" target="_blank" rel="noopener noreferrer">${esc(l)}</a>`;
  const ORG = { "@type": "Organization", name: "Mirada Política", url: SITE, logo: { "@type": "ImageObject", url: `${SITE}icon-512.png` } };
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
      ld: { "@context": "https://schema.org", "@type": "NewsArticle", headline: x.t.slice(0, 110), description: desc, datePublished: x.f, dateModified: ei === 0 ? e.upd : x.f, inLanguage: "es-ES", mainEntityOfPage: SITE + x.u.slice(1), ...(img ? { image: [img] } : {}), author: ORG, publisher: ORG, ...(x.ter ? { contentLocation: { "@type": "Place", name: x.ter } } : {}) },
      body: `<article class="nw">
<header class="sp-head"><p class="label"><a href="/actualidad/">La semana en política</a> · nº ${e.n} · <time datetime="${x.f}">${fLarga(x.f)}</time>${x.ter ? ` · ${esc(x.ter)}` : ""}</p><h1 class="h1">${esc(x.t)}</h1></header>
${x.foto?.src ? `<figure class="nw-fig"><img src="${esc(x.foto.src)}" alt="${esc(x.foto.alt || "")}" width="1280" height="720" decoding="async"><figcaption>${esc(x.foto.pie || x.foto.alt || "")}${x.foto.aut ? ` · ${esc(x.foto.aut)}` : ""}${x.foto.lic ? ` · ${x.foto.url ? ext(x.foto.lic, x.foto.url) : esc(x.foto.lic)}` : ""}</figcaption></figure>` : ""}
${x.dato ? `<p class="nw-dato"><b>${esc(x.dato[0])}</b> ${esc(x.dato[1])}</p>` : ""}
<p class="lede">${esc(x.qp)}</p>
${x.ti ? `<section class="nw-box"><h2 class="h3">Qué significa para ti</h2><p>${esc(x.ti)}</p></section>` : ""}
${x.pi ? `<p><b>Por qué importa.</b> ${esc(x.pi)}</p>` : ""}
${x.voces?.length ? `<section><h2 class="h3">Qué dicen</h2><ul class="nw-voces">${x.voces.map((v) => `<li><b>${who(v)}</b>: ${esc(v.txt)}${v.src ? ` <span class="small muted">(${ext(v.src[0], v.src[1])})</span>` : ""}</li>`).join("")}</ul></section>` : ""}
<p class="small muted">Fuente: ${x.src ? ext(x.src[0].replace(/\.$/, ""), x.src[1]) : "—"}${x.more?.length ? `. También: ${x.more.map(([l, u]) => ext(l, u)).join(" · ")}` : ""}.</p>
${x.ex && explicadores.has(x.ex) ? `<p><a href="/explicado/${x.ex}/">Para entenderlo, en 1 minuto →</a></p>` : ""}
</article>
<nav class="nw-mas" aria-label="Más noticias"><h2 class="h3">Más noticias de esa semana</h2><ul>${sib.map((y) => `<li><a href="${y.u}">${esc(y.t)}</a> <span class="small muted">${fLarga(y.f)}</span></li>`).join("")}</ul>
<p><a class="btn btn-primary" href="/actualidad/">Ver las noticias de esta semana</a> <a class="btn" href="/actualidad/archivo/">Todas las semanas</a></p></nav>`
    });
  }));
  const total = eds.reduce((a, e) => a + e.notas.length, 0);
  page({
    path: "/actualidad/archivo/",
    title: "Archivo de noticias de política española, semana a semana · Mirada Política",
    desc: `Las ${total} noticias de «La semana en política» desde las elecciones del 29N, explicadas y con su fuente. Ninguna se borra: aquí están todas, por semanas.`,
    crumbs: [{ name: "Actualidad", url: `${SITE}actualidad/` }, { name: "Archivo de noticias", url: `${SITE}actualidad/archivo/` }],
    body: `<header class="sp-head"><p class="label"><a href="/actualidad/">La semana en política</a></p><h1 class="h1">Archivo de noticias</h1>
  <p class="lede">Todas las noticias publicadas en Mirada Política, semana a semana. Solo hechos comprobables, explicados y con su fuente. Las noticias no se borran: cuando llegan las nuevas, las anteriores pasan aquí.</p></header>
${eds.map((e) => `<section><h2 class="h2" id="semana-${e.n}">Semana ${rango(e)} <span class="small muted">· nº ${e.n} · ${e.notas.length} noticias</span></h2><ul class="nw-arch">${e.notas.map((x) => `<li><a href="${x.u}">${esc(x.t)}</a> <span class="small muted">${fLarga(x.f)}${x.ter && x.ter !== "España" ? ` · ${esc(x.ter)}` : ""}</span></li>`).join("")}</ul></section>`).join("\n")}`
  });
}
