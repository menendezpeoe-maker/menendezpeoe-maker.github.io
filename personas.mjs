// «Quién es quién» con página propia (plan de audiencia, fase 2, 22 dic 2026): cada político destacado de la aplicación
// (D.pols en app/mirada.html: Gobierno, presidentes autonómicos y líderes) tiene su URL /quien-es-quien/<id>/ con su
// cargo, su partido, la foto con su crédito y las noticias de «La semana» en las que aparece. Las búsquedas «quién es…»,
// «ministro de…» o «partido de…» llegan así a la web todo el año. El id de D.pols es la URL: no se cambia nunca.
import { readFileSync, writeFileSync, mkdirSync, existsSync } from "fs";

const GRUPO = { gob: "Gobierno de España", ccaa: "Presidentes autonómicos", lid: "Líderes de los partidos" };
const norm = (s) => String(s).toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");

let CACHE = null;
export function personas() {
  if (CACHE) return CACHE;
  if (!existsSync("app/mirada.html")) return (CACHE = []);
  const h = readFileSync("app/mirada.html", "utf8"), i = h.indexOf("const D = "), j = h.indexOf(";\n", i);
  if (i < 0 || j < 0) return (CACHE = []);
  const D = JSON.parse(h.slice(i + 10, j));
  // Orden del Gobierno como en la aplicación: presidente, vicepresidencias por orden y después el resto
  const rk = (x) => /^Presidente del Gobierno/.test(x.role) ? 0 : /^Vicepresident[ea] primer/.test(x.role) ? 1 : /^Vicepresident[ea] segund/.test(x.role) ? 2 : /^Vicepresident[ea] tercer/.test(x.role) ? 3 : /^Vicepresident[ea] cuart/.test(x.role) ? 4 : 5;
  return (CACHE = (D.pols || []).filter((x) => /^[a-z0-9-]+$/.test(x.id)).map((x, i) => ({ ...x, u: `/quien-es-quien/${x.id}/`, gs: String(x.g || "").split(","), i }))
    .sort((a, b) => (a.gs.includes("gob") ? rk(a) : 6) - (b.gs.includes("gob") ? rk(b) : 6) || a.i - b.i));
}

// Personas citadas en un texto (nombre completo de la ficha, p. ej. «Pedro Sánchez»; sin falsos positivos por apellidos sueltos)
export function citadas(texto) {
  const t = " " + norm(texto).replace(/[^a-z0-9ñ]+/g, " ") + " ";
  return personas().filter((x) => t.includes(" " + norm(x.name).replace(/[^a-z0-9ñ]+/g, " ").trim() + " "));
}

const textoNota = (x) => [x.t, x.qp, x.ti, x.pi, ...(x.voces || []).flatMap((v) => [v.who, v.txt])].filter(Boolean).join(" ");

export function paginasPersonas({ page, SITE, esc, OUT, parties, eds, fLarga }) {
  const L = personas();
  if (!L.length) return;
  mkdirSync(`${OUT}/assets/pol`, { recursive: true });
  const notas = eds.flatMap((e) => e.notas).filter((x) => x.u).sort((a, b) => b.f.localeCompare(a.f));
  const enNotas = new Map(L.map((x) => [x.id, []]));
  for (const n of notas) for (const p of citadas(textoNota(n))) enNotas.get(p.id).push(n);
  const foto = (x) => {
    const m = /^data:image\/(webp|png|jpeg);base64,(.+)$/.exec(x.foto || "");
    if (!m) return "";
    const f = `/assets/pol/${x.id}.${m[1] === "jpeg" ? "jpg" : m[1]}`;
    writeFileSync(OUT + f, Buffer.from(m[2], "base64"));
    return f;
  };
  const ext = (l, u) => `<a href="${esc(u)}" target="_blank" rel="noopener noreferrer">${esc(l)}</a>`;
  const card = (y) => `<li><a href="${y.u}">${y.foto?.src ? `<img src="${esc(y.foto.src)}" alt="" width="320" height="180" loading="lazy">` : `<span class="nw-ph"><span>${esc(y.st || y.ter || "Política")}</span></span>`}<b>${esc(y.t)}</b><span class="nw-d">${fLarga(y.f)}</span></a></li>`;
  const cargo = (x) => x.role.split(/\. /)[0].replace(/\.$/, "");
  const fotos = new Map(L.map((x) => [x.id, foto(x)]));
  const mini = (y) => `<li><a href="${y.u}">${fotos.get(y.id) ? `<img src="${fotos.get(y.id)}" alt="" width="56" height="56" loading="lazy">` : ""}<span><b>${esc(y.name)}</b><span class="nw-d">${esc(cargo(y))}</span></span></a></li>`;
  for (const x of L) {
    const P = parties[x.party], src = fotos.get(x.id), ns = enNotas.get(x.id);
    const gn = x.gs.map((g) => GRUPO[g]).filter(Boolean);
    const mismos = L.filter((y) => y !== x && (y.party === x.party || (x.gs.includes("gob") && y.gs.includes("gob")))).slice(0, 12);
    const desc0 = `${x.name} (${x.pl}): ${x.role}.`;
    const desc = desc0.length > 158 ? desc0.slice(0, desc0.lastIndexOf(" ", 155)) + "…" : desc0;
    page({
      path: x.u,
      title: `${x.name}: quién es, cargo actual y últimas noticias · Mirada Política`,
      desc,
      crumbs: [{ name: "Quién es quién", url: `${SITE}quien-es-quien/` }, { name: x.name, url: SITE + x.u.slice(1) }],
      ld: { "@context": "https://schema.org", "@type": "ProfilePage", mainEntity: { "@type": "Person", name: x.name, ...(x.full && x.full !== x.name ? { alternateName: x.full } : {}), jobTitle: cargo(x), description: x.role, ...(src ? { image: SITE + src.slice(1) } : {}), ...(P ? { affiliation: { "@type": "Organization", name: P.name } } : {}) } },
      head: '<link rel="stylesheet" href="/assets/mirada-fonts.css">',
      body: `<article class="nw qq">
<header class="nw-h qq-h">${src ? `<img class="qq-f" src="${src}" alt="${esc(x.name)}" width="160" height="160">` : ""}<div><p class="nw-k"><a href="/quien-es-quien/">Quién es quién</a>${gn.map((g) => `<span>${esc(g)}</span>`).join("")}</p>
<h1 class="nw-t">${esc(x.name)}</h1>
<p class="nw-m">${P ? `<a href="/partidos/${x.party}/">${esc(x.pl)}</a>` : `<span>${esc(x.pl)}</span>`}${x.full && x.full !== x.name ? `<span>${esc(x.full)}</span>` : ""}</p></div></header>
<div class="nw-b">
<p class="nw-lede">${esc(x.role)}.</p>
${src && x.cred ? `<p class="nw-vs">Foto: ${esc(x.cred[0])}${x.cred[1] ? ` · ${x.cred[2] ? ext(x.cred[1], x.cred[2]) : esc(x.cred[1])}` : ""}</p>` : ""}
<p class="small muted">Datos de cargo actualizados a la fecha de la última edición de «La semana en política». ¿Ves un error? Escríbenos desde <a href="/sobre/#h-quien">Quién la hace y correcciones</a>.</p>
</div></article>
<section class="nw-mas"><h2 class="nw-sh">${ns.length ? `${esc(x.name)} en las noticias` : "Noticias"}</h2>${ns.length ? `<ul class="nw-grid">${ns.slice(0, 12).map(card).join("")}</ul>` : `<p>Aún no aparece en ninguna noticia de «La semana en política». <a href="/actualidad/">Ver las noticias de esta semana</a>.</p>`}</section>
${mismos.length ? `<section class="nw-mas"><h2 class="nw-sh">${x.gs.includes("gob") ? "Más miembros del Gobierno" : `Más de ${esc(x.pl)}`}</h2><ul class="qq-l">${mismos.map(mini).join("")}</ul></section>` : ""}
<p class="nw-cta"><a class="btn btn-primary" href="/quien-es-quien/">Todos los políticos</a> <a class="btn" href="/gobierno/">El Gobierno</a> <a class="btn" href="/test/">Test político</a></p>`
    });
  }
  page({
    path: "/quien-es-quien/",
    title: "Quién es quién en la política española: Gobierno, presidentes y líderes · Mirada Política",
    desc: `Los ${L.length} nombres clave de la política española: miembros del Gobierno, presidentes autonómicos y líderes de los partidos, con su cargo actual y sus noticias.`,
    crumbs: [{ name: "Quién es quién", url: `${SITE}quien-es-quien/` }],
    ld: { "@context": "https://schema.org", "@type": "ItemList", itemListElement: L.map((x, i) => ({ "@type": "ListItem", position: i + 1, url: SITE + x.u.slice(1), name: x.name })) },
    head: '<link rel="stylesheet" href="/assets/mirada-fonts.css">',
    body: `<div class="nw-ar"><header class="nw-h"><p class="nw-k"><a href="/actualidad/">Mirada Política</a></p><h1 class="nw-t">Quién es quién</h1>
<p class="nw-lede nw-in">Las personas que más pesan en la política española ahora mismo: quién forma el Gobierno, quién preside cada comunidad y quién lidera cada partido. Cada ficha recoge su cargo actual y las noticias en las que aparece.</p></header>
${Object.entries(GRUPO).map(([g, t]) => { const l = L.filter((x) => x.gs.includes(g)); return l.length ? `<section><h2 class="nw-sh" id="${g}">${t} <small>${l.length}</small></h2><ul class="qq-l">${l.map(mini).join("")}</ul></section>` : ""; }).join("\n")}</div>`
  });
}
