// Página permanente de las próximas elecciones (plan de audiencia, fase 2, 22 dic 2026): /elecciones-2027/
// La búsqueda «elecciones 2027», «cuándo son las municipales» o «elecciones autonómicas Madrid 2027» crece durante
// todo 2027; la página enlaza con la ficha de quien gobierna hoy cada comunidad (personas.mjs).
// Fechas verificadas el 22 dic 2026: LOREG art. 42.3 (cuarto domingo de mayo) y calendario autonómico vigente.
// Cuando se publique la convocatoria en el BOE, cambiar «prevista» por la fecha oficial y enlazar el real decreto.
import { personas } from "./personas.mjs";

const LOREG = "https://www.boe.es/buscar/act.php?id=BOE-A-1985-11672";
const WIKI = "https://en.wikipedia.org/wiki/2027_Spanish_regional_elections";
// [comunidad, id de la ficha de quien la preside, fecha]
const CCAA = [
  ["Asturias", "adrian-barbon", "23 de mayo"], ["Cantabria", "maria-jose-saenz-de-buruaga", "23 de mayo"],
  ["Castilla-La Mancha", "page", "23 de mayo"], ["La Rioja", "gonzalo-capellan", "23 de mayo"],
  ["Comunidad de Madrid", "ayuso", "23 de mayo"], ["Región de Murcia", "fernando-lopez-miras", "23 de mayo"],
  ["Navarra", "maria-chivite", "23 de mayo"],
  ["Illes Balears", "marga-prohens", "como tarde el 27 de junio"], ["Canarias", "clavijo", "como tarde el 27 de junio"],
  ["Comunitat Valenciana", "juanfran-perez-llorca", "como tarde el 27 de junio"],
  ["Ceuta (Asamblea)", "juan-jesus-vivas", "23 de mayo"], ["Melilla (Asamblea)", "juan-jose-imbroda", "23 de mayo"],
];
const FUERA = "Andalucía, Aragón, Castilla y León, Cataluña, Extremadura, Galicia y País Vasco";

export function paginaElecciones2027({ page, SITE, esc }) {
  const PL = Object.fromEntries(personas().map((x) => [x.id, x]));
  const fila = ([c, id, f]) => { const p = PL[id]; return `<li><b>${esc(c)}</b><span>${esc(f[0].toUpperCase() + f.slice(1))} de 2027</span><span>Preside hoy: ${p ? `<a href="${p.u}">${esc(p.name)}</a> (${esc(p.pl)})` : "—"}</span></li>`; };
  const faq = [
    ["¿Cuándo son las elecciones municipales de 2027?", "El domingo 23 de mayo de 2027, cuarto domingo de mayo, como fija la ley electoral (LOREG, art. 42.3) cada cuatro años. Las anteriores fueron el 28 de mayo de 2023."],
    ["¿Qué comunidades votan el 23 de mayo de 2027?", "Asturias, Cantabria, Castilla-La Mancha, La Rioja, Madrid, Murcia y Navarra, además de las asambleas de Ceuta y Melilla. Baleares, Canarias y la Comunitat Valenciana tienen que votar como tarde el 27 de junio y suelen hacerlo el mismo día que las municipales."],
    ["¿Qué comunidades no votan en 2027?", `${FUERA} tienen su propio calendario y no votan en mayo de 2027.`],
    ["¿Cuándo se convocan?", "El real decreto de convocatoria de las municipales se publica en el BOE unos 54 días antes de la votación, a finales de marzo de 2027. Cada comunidad convoca las suyas en su boletín oficial."],
  ];
  page({
    path: "/elecciones-2027/",
    title: "Elecciones municipales y autonómicas 2027: fecha y quién vota · Mirada Política",
    desc: "Las municipales y autonómicas son el 23 de mayo de 2027: qué comunidades votan, quién gobierna cada una hoy y cuándo se convocan, con la norma de cada fecha.",
    crumbs: [{ name: "Elecciones 2027", url: `${SITE}elecciones-2027/` }],
    ld: { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: faq.map(([q, a]) => ({ "@type": "Question", name: q, acceptedAnswer: { "@type": "Answer", text: a } })) },
    head: '<link rel="stylesheet" href="/assets/mirada-fonts.css">',
    body: `<article class="nw"><header class="nw-h"><p class="nw-k"><a href="/actualidad/">Mirada Política</a><span>Próximas elecciones</span></p>
<h1 class="nw-t">Elecciones municipales y autonómicas del 23 de mayo de 2027</h1>
<p class="nw-m"><span>Fecha prevista por ley</span><span>Actualizado el 22 de diciembre de 2026</span></p></header>
<div class="nw-b">
<p class="nw-dato"><b>23 de mayo de 2027</b><span>municipales en toda España y autonómicas en 7 comunidades, Ceuta y Melilla</span></p>
<p class="nw-lede">El domingo 23 de mayo de 2027 se eligen los ayuntamientos de toda España. Ese mismo día votan también la mayoría de las comunidades que no tienen calendario propio. La fecha la fija la ley electoral: el cuarto domingo de mayo, cada cuatro años.</p>
<aside class="nw-ti"><p class="nw-tl">Qué significa para ti</p><p>Votas a tu ayuntamiento vivas donde vivas. Si vives en una de las comunidades de la tabla, ese día también eliges a tu parlamento autonómico. Las personas de la UE residentes en España pueden votar en las municipales si se inscriben en el censo.</p></aside>
<h2 class="nw-sh">Quién vota y quién gobierna hoy</h2>
<ul class="e27">${CCAA.map(fila).join("")}</ul>
<p class="small muted">No votan en 2027: ${FUERA}, que tienen su propio calendario.</p>
<h2 class="nw-sh">Preguntas frecuentes</h2>
${faq.map(([q, a]) => `<h3>${esc(q)}</h3><p>${esc(a)}</p>`).join("\n")}
<footer class="nw-src"><p class="nw-tl">Fuentes</p><p><a href="${LOREG}" target="_blank" rel="noopener noreferrer">LOREG, art. 42 (BOE)</a> · <a href="${WIKI}" target="_blank" rel="noopener noreferrer">Calendario autonómico de 2027 (resumen con fuentes)</a></p><p class="small muted">Las fechas son las que fija la ley. Se confirmarán con cada decreto de convocatoria y pueden cambiar si una comunidad adelanta sus elecciones.</p></footer>
</div></article>
<p class="nw-cta"><a class="btn btn-primary" href="/quien-es-quien/#ccaa">Presidentes autonómicos</a> <a class="btn" href="/actualidad/">Noticias de la semana</a> <a class="btn" href="/explicado/">Explicado en 1 minuto</a></p>`
  });
}
