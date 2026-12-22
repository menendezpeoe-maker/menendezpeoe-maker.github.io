// Páginas estáticas para buscadores y para compartir: una por candidatura, una por tema, sus índices y la
// página de prensa. Se generan con los mismos datos que el test (data/*.json): nada se escribe a mano, las
// posturas estimadas se marcan como tales y las desconocidas no se rellenan.
import { readFileSync, writeFileSync, mkdirSync } from "fs";
import { VOTAR } from "./src/votar.src.mjs";
import { SEATS, SEATS_SOURCE, SENATE, LOREG_URL } from "./src/escanos.src.mjs";
import { RES2023 } from "./src/resultados2023.src.mjs";
import { RES2029 } from "./src/resultados2029.src.mjs";
// Títulos: Google muestra entero hasta unos 60 caracteres. Si se pasan, se acortan por pasos (de menos a más) sin tocar el principio,
// que es lo que se busca: primero el sufijo de marca (el sitio ya se identifica por el dominio), luego coletillas.
const TT_STEPS = [[/ · Mirada Política$/, ""], [/, tema a tema$/, ""], [/(cada partido) el 29N$/, "$1"], [/ para el 29N: /, " 29N: "], [/ 29N: ¿con qué partido coincides\?$/, ": ¿con qué partido coincides?"], [/: qué piensa cada partido$/, ": qué dice cada partido", true]];  // true: solo si así cabe
const tt = (s) => { for (const [re, to, onlyIfFits] of TT_STEPS) { if (s.length <= 60) break; const t = s.replace(re, to); if (!onlyIfFits || t.length <= 60) s = t; } return s; };
import { GLOSARIO } from "./src/glosario.src.mjs";
import { EXPLICADORES } from "./src/explicadores.src.mjs";
import { noticias } from "./noticias.mjs";
import { TOPICS } from "./src/temas.src.mjs";
import { PROGRAMAS } from "./src/programas.src.mjs";
import { DEBATES } from "./src/debates.src.mjs";
import { DOMINIO_ANTERIOR } from "./sitio.mjs";
const METH = JSON.parse(readFileSync("src/metodologia.json", "utf8"));
// Candidaturas proclamadas y cabezas de lista del BOE (qa/herramientas/boe-cabezas.mjs, 3 nov 2026)
const CANDS = JSON.parse(readFileSync("src/candidaturas.json", "utf8"));

const LIK = ["Totalmente en desacuerdo", "En desacuerdo", "Ni de acuerdo ni en desacuerdo", "De acuerdo", "Totalmente de acuerdo"];
const DIL = ["Claramente A", "Más bien A", "Las dos por igual", "Más bien B", "Claramente B"];
const W_ESTIMATED = 0.6;
const SRC_TYPE = { programa: "programa o documento del partido", parlamento: "actuación parlamentaria", gobierno: "acción de gobierno", declaracion: "declaración pública", prensa: "información periodística" };
const MONTHS = ["enero", "febrero", "marzo", "abril", "mayo", "junio", "julio", "agosto", "septiembre", "octubre", "noviembre", "diciembre"];
const esc = (s) => String(s ?? "").replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
const fmtDate = (iso) => { const [y, m, d] = String(iso).split("-").map(Number); return d ? `${d} de ${MONTHS[m - 1]} de ${y}` : m ? `${MONTHS[m - 1]} de ${y}` : String(y); };
export const slug = (s) => s.toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
const signed = (v) => { const r = Math.round(v); return r > 0 ? `+${r}` : r < 0 ? `−${Math.abs(r)}` : "0"; };
const strength = (v) => { const a = Math.abs(v); return a < 15 ? "equilibrio" : a < 40 ? "inclinación moderada" : a < 70 ? "inclinación clara" : "posición muy marcada"; };
const joinY = (a) => a.length <= 1 ? a.join("") : `${a.slice(0, -1).join(", ")} y ${a[a.length - 1]}`;
const posText = (q, v) => (q.type === "dilema" ? (v === 3 ? DIL[2] : `${DIL[v - 1]}: ${v < 3 ? q.A : q.B}`) : LIK[v - 1]);
const textOn = (hex) => {
  const n = parseInt(hex.slice(1), 16), lin = (c) => { c /= 255; return c <= 0.03928 ? c / 12.92 : ((c + 0.055) / 1.055) ** 2.4; };
  const L = 0.2126 * lin((n >> 16) & 255) + 0.7152 * lin((n >> 8) & 255) + 0.0722 * lin(n & 255);
  return (L + 0.05) / 0.0559 >= 1.05 / (L + 0.05) ? "#111318" : "#FFFFFF";
};

export function buildPages({ OUT, SITE, head, statsJs, arribaJs, owner }) {
  const HOST = new URL(SITE).hostname; // dominio visible en textos; sale de sitio.mjs a través de SITE
  const B = JSON.parse(readFileSync("data/preguntas.json", "utf8"));
  // Posturas con enlace: documentadas con su fuente, o estimadas con un enlace solo de referencia (inferencia; no cuentan como evidencia). Mismo corte en prensa, datos, metodología y partidos.
  const SRCX = { dir: 0, inf: 0 };
  for (const q of B.questions) for (const pid of Object.keys(q.src || {})) SRCX[q.est.includes(pid) ? "inf" : "dir"]++;
  const SRC_T = { programa: "programa o documento del partido o su coalición", parlamento: "votación o iniciativa parlamentaria", gobierno: "decisión de gobierno", declaracion: "declaración de sus dirigentes", prensa: "información de prensa" }, srcTc = {};
  for (const q of B.questions) for (const [pid, s] of Object.entries(q.src || {})) if (!q.est.includes(pid)) srcTc[s[2]] = (srcTc[s[2]] || 0) + 1;
  const srcTypes = ` Por tipo, las documentadas con fuente: ${Object.entries(srcTc).sort((a, b) => b[1] - a[1]).map(([t, n]) => `${n} de ${SRC_T[t] || t}`).join(", ")}.`;
  const srcSplit = (dir, inf) => `${dir} documentadas con su fuente${inf ? ` y ${inf} ${inf === 1 ? "estimada" : "estimadas"} con un enlace solo de referencia` : ""}`;
  const PD = JSON.parse(readFileSync("data/partidos.json", "utf8"));
  // 21 nov (revisión ChatGPT): el porcentaje de documentadas siempre con su denominador (conocidas y combinaciones posibles)
  const covText = () => {
    const lv = PD.order.filter((pid) => !PD.parties.find((x) => x.id === pid).out), all = lv.length * B.questions.length;
    let known = 0, doc = 0;
    for (const q of B.questions) for (const pid of lv) { if (!q.pos[pid]) continue; known++; if (q.src?.[pid] && !q.est.includes(pid)) doc++; }
    const pc = (a, b) => (Math.round(a / b * 1000) / 10).toLocaleString("es-ES");
    return `Las ${doc.toLocaleString("es-ES")} documentadas con fuente son el ${pc(doc, known)} % de las ${known.toLocaleString("es-ES")} posturas conocidas de las ${lv.length} candidaturas del test y el ${pc(doc, all)} % de las ${all.toLocaleString("es-ES")} combinaciones posibles (${lv.length} × ${B.questions.length}); las desconocidas no se rellenan.`;
  };
  const P = Object.fromEntries(PD.parties.map((p) => [p.id, p]));
  const AREA = Object.fromEntries(B.areas.map((a) => [a.id, a]));
  const live = PD.order.filter((pid) => !P[pid].out);
  const regions = Object.fromEntries(PD.regions.map((r) => [r.id, r]));
  const provName = Object.fromEntries(PD.regions.flatMap((r) => r.provs.map((p) => [p.id, p.name])));
  const qCode = (q) => `${AREA[q.area].letter}·${q.id.slice(1)}`;
  const updated = fmtDate(B.updated);
  const urls = [];
  // Posición de cada partido en las dimensiones, igual que en el test (estimadas con menos peso)
  const pdim = (pid) => {
    const acc = {};
    for (const q of B.questions) { const v = q.pos[pid]; if (!v || !q.dim) continue; const c = q.est.includes(pid) ? W_ESTIMATED : 1, o = (acc[q.dim] ||= [0, 0]); o[0] += c * (v - 3) / 2 * 100 * q.dir; o[1] += c; }
    return Object.fromEntries(Object.entries(acc).map(([k, [s, w]]) => [k, s / w]));
  };
  const scopeText = (p) => {
    const s = p.scope;
    // Desde el 3 nov, «except» admite también provincias sueltas (las de la proclamación del BOE donde no hay lista)
    const exR = (s.except || []).filter((r) => regions[r]), exP = (s.except || []).filter((x) => !regions[x]);
    if (s.all && exP.length) return `En ${52 - exR.reduce((a, r) => a + regions[r].provs.length, 0) - exP.length} de las 52 circunscripciones`;
    if (s.all) return exR.length ? `Toda España salvo ${joinY(exR.map((r) => regions[r].name))}` : "Toda España";
    if (s.regions) return joinY(s.regions.map((r) => regions[r].name));
    if (s.provinces) return joinY(s.provinces.map((x) => provName[x]));
    return "—";
  };
  const logo = (pid) => { const p = P[pid]; return `<span class="logo${p.ab.length >= 5 ? " long" : ""}" style="background:${p.color};color:${textOn(p.color)}" aria-hidden="true">${esc(p.ab)}</span>`; };
  const errA = (q, pid) => `<a class="err-link" href="mailto:test29n.es@gmail.com?subject=${encodeURIComponent(`Mirada Política · posible error en ${q.id} · ${P[pid].name}`)}">¿Ves un error?</a>`;
  const whyOf = (q, pid) => { const k = (s) => s.replace(/[.\s]+$/, "").toLowerCase(); const w = q.why?.[pid] || "", n = q.notes?.[pid] || ""; return !n || k(w).includes(k(n)) ? w : !w || k(n).includes(k(w)) ? n : `${w} ${n}`; }; // sin repetir la nota si ya está en la justificación
  const srcHTML = (q, pid) => { const s = q.src?.[pid]; return s ? `<a href="${esc(s[0])}" target="_blank" rel="noopener noreferrer">${esc(s[1])}</a> <span class="src-t">(${esc(SRC_TYPE[s[2]])}, ${esc(fmtDate(s[3]))})</span>` : ""; };
  // Programa del 29N de cada candidatura (src/programas.src.mjs): enlace oficial o «aún no publicado»
  const PROG = PROGRAMAS.publicados, progChecked = fmtDate(PROGRAMAS.comprobado);
  const progReviewed = (pid) => PROG[pid] ? B.questions.filter((q) => q.src?.[pid]?.[0]?.split("#")[0] === PROG[pid].url).length : 0;
  const progDD = (pid) => PROG[pid] ? `<a href="${esc(PROG[pid].url)}" target="_blank" rel="noopener noreferrer">${esc(PROG[pid].titulo)}</a> (${esc(fmtDate(PROG[pid].fecha))})` : `Sin programa localizado (comprobado el ${esc(progChecked)}). <a href="/programas/">Estado de todos los programas</a>`;
  // Rediseño (3 dic): mismas secciones que la prueba aprobada; la barra inferior del móvil, tal cual la aprobó el titular
  const MP_NAV = [["/", "Inicio"], ["/actualidad/", "Actualidad"], ["/gobierno/", "Gobierno"], ["/partidos/", "Quién es quién"], ["/temas/", "Temas"], ["/explicado/", "Entender la política"], ["/resultados/", "Elecciones"], ["/provincias/", "Mi provincia"]];
  const MP_BAR = [["/", "Inicio", '<path d="M3 11l9-7 9 7v9a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z"/>'], ["/actualidad/", "Actualidad", '<rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/>'], ["/gobierno/", "Gobierno", '<path d="M3 21h18M5 18v-8M9.5 18v-8M14.5 18v-8M19 18v-8M3 9l9-5 9 5z"/>'], ["/partidos/", "Quién es quién", '<circle cx="9" cy="8" r="3"/><path d="M3 20c0-3 3-5 6-5s6 2 6 5M16 11a3 3 0 1 0 0-6M21 20c0-2-1.5-4-4-4.6"/>'], ["/test/", "Test", '<rect x="4" y="4" width="16" height="16" rx="3"/><path d="M8 12l3 3 5-6"/>']];
  const SIG2ID = { PP: "pp", PSOE: "psoe", VOX: "vox", ERC: "erc", FA: "fa", "EH BILDU": "bildu", JxCat: "junts", "ADELANTE ANDALUCÍA": "adel", "COMPROMIS-EUPV-PODEM-ERPV": "comp", BNG: "bng", "EAJ-PNV": "pnv", "CCa-1ºCAN": "ccpc", "UPN-PP": "upn" };
  const FRANJA = (RES2029.parties || []).filter((x) => x[2] > 0).map(([s, , e]) => `<i style="flex:${e};background:${P[SIG2ID[s]]?.color || "#b9bdc6"}"></i>`).join("");
  const header = `<a class="skip" href="#main">Saltar al contenido</a>
<header class="site-head"><div class="wrap head-row">
  <a class="brand" href="/" aria-label="Mirada Política, ir al inicio" style="text-decoration:none;color:inherit"><svg class="brand-mark" viewBox="0 0 100 64" aria-hidden="true"><circle cx="27" cy="40" r="3.3" fill="currentColor"/><circle cx="28.75" cy="31.2" r="3.3" fill="currentColor"/><circle cx="33.74" cy="23.74" r="3.3" fill="currentColor"/><circle cx="41.2" cy="18.75" r="3.3" fill="currentColor"/><circle cx="50" cy="17" r="3.3" fill="currentColor"/><circle cx="58.8" cy="18.75" r="3.3" fill="currentColor"/><circle cx="66.26" cy="23.74" r="3.3" fill="currentColor"/><circle cx="71.25" cy="31.2" r="3.3" fill="currentColor"/><circle cx="73" cy="40" r="3.3" fill="currentColor"/><circle cx="18.5" cy="40" r="3.3" fill="currentColor"/><circle cx="19.78" cy="31.13" r="3.3" fill="currentColor"/><circle cx="23.5" cy="22.97" r="3.3" fill="currentColor"/><circle cx="29.37" cy="16.19" r="3.3" fill="currentColor"/><circle cx="36.91" cy="11.35" r="3.3" fill="currentColor"/><circle cx="45.52" cy="8.82" r="3.3" fill="currentColor"/><circle cx="54.48" cy="8.82" r="3.3" fill="currentColor"/><circle cx="63.09" cy="11.35" r="3.3" fill="currentColor"/><circle cx="70.63" cy="16.19" r="3.3" fill="currentColor"/><circle cx="76.5" cy="22.97" r="3.3" fill="currentColor"/><circle cx="80.22" cy="31.13" r="3.3" fill="currentColor"/><circle cx="81.5" cy="40" r="3.3" fill="currentColor"/><circle cx="10" cy="40" r="3.3" fill="currentColor"/><circle cx="11" cy="31.1" r="3.3" fill="currentColor"/><circle cx="13.96" cy="22.64" r="3.3" fill="currentColor"/><circle cx="18.73" cy="15.06" r="3.3" fill="currentColor"/><circle cx="25.06" cy="8.73" r="3.3" fill="currentColor"/><circle cx="32.64" cy="3.96" r="3.3" fill="currentColor"/><circle cx="41.1" cy="1" r="3.3" fill="currentColor"/><circle cx="50" cy="0" r="3.3" fill="currentColor"/><circle cx="58.9" cy="1" r="3.3" fill="currentColor"/><circle cx="67.36" cy="3.96" r="3.3" fill="currentColor"/><circle cx="74.94" cy="8.73" r="3.3" fill="currentColor"/><circle cx="81.27" cy="15.06" r="3.3" fill="currentColor"/><circle cx="86.04" cy="22.64" r="3.3" fill="currentColor"/><circle cx="89" cy="31.1" r="3.3" fill="currentColor"/><circle cx="90" cy="40" r="3.3" fill="currentColor"/> <path d="M6 44 Q50 70 94 44" fill="none" stroke="currentColor" stroke-width="4.6" stroke-linecap="round"/> <circle cx="50" cy="42" r="12" fill="#F5D90A"/><circle cx="50" cy="42" r="5" fill="currentColor"/></svg><span class="brand-word">Mirada <span>Política</span></span></a>
  <nav class="mp-nav" aria-label="Secciones">${MP_NAV.map(([h, t]) => `<a class="navlink" href="${h}">${t}</a>`).join("")}</nav>
  <a class="mp-cta" href="/test/">Test político →</a>
</div></header>
<div class="mp-franja" aria-hidden="true">${FRANJA}</div>`;
  const footer = `<footer class="site-foot mp-foot"><div class="wrap mp-foot-g">
  <div><p class="mp-foot-b">Mirada Política</p><p>Información política de España, neutral y con la fuente de cada dato. No recomienda voto. Datos actualizados el ${esc(updated)}.</p></div>
  <div><p class="label">Secciones</p>${MP_NAV.map(([h, t]) => `<a href="${h}">${t}</a>`).join("")}<a href="/actualidad/archivo/">Archivo de noticias</a><a href="/quien-es-quien/">Quién es quién</a><a href="/elecciones-2027/">Elecciones 2027</a></div>
  <div><p class="label">Archivo 29N</p><a href="/debates/">Debates</a><a href="/programas/">Programas</a><a href="/votar/">Cómo se votó</a><a href="/calendario/">Calendario electoral</a><a href="/escanos/">Simulador de escaños</a></div>
  <div><p class="label">Transparencia</p><a href="/sobre/">Quién la hace y correcciones</a><a href="/metodologia/">Datos y método</a><a href="/datos/">Datos abiertos</a><a href="/prensa/">Prensa</a></div>
</div></footer>
<nav class="mp-bar" aria-label="Secciones principales">${MP_BAR.map(([h, t, ic]) => `<a href="${h}"><svg viewBox="0 0 24 24" aria-hidden="true">${ic}</svg><span>${t}</span></a>`).join("")}</nav>
${statsJs ? `<script src="/assets/stats.js?v=${statsJs}" defer></script>` : ""}
<script src="/assets/arriba.js?v=${arribaJs}" defer></script>`;
  const cta = (t, href = "/test/", label = "Hacer el test") => `<aside class="cta-box" aria-label="${t}"><p class="h3">${t}</p><p>Haz el test en unos 4 minutos (15 preguntas) o en 10 (40 preguntas) y compara tus respuestas con las candidaturas de tu provincia, tema a tema. Gratis, sin registro y sin que tus respuestas salgan de tu navegador.</p><p><a class="btn btn-primary" href="${href}">${label}</a></p></aside>`;
  const method = `<p class="small muted">Las posturas se asignan de 1 a 5 a partir de programas electorales, votaciones en las Cortes, decisiones de gobierno y declaraciones públicas. <b>Documentada</b>: hay evidencia explícita. <b>Estimada</b>: se deduce de su línea general y se marca siempre. Si no conocemos la postura de un partido, no se le asigna ninguna. Datos actualizados el ${esc(updated)}.</p>`;
  // Menú: marca la sección actual (aria-current) igual que en la portada; las subpáginas cuentan como su sección
  const NAV_SEC = { partidos: "/partidos/", politicos: "/partidos/", comparar: "/partidos/", temas: "/temas/", tests: "/temas/", preguntas: "/temas/", provincias: "/provincias/", resultados: "/resultados/", historico: "/resultados/", elecciones: "/resultados/", escanos: "/resultados/", debates: "/resultados/", programas: "/resultados/", votar: "/resultados/", calendario: "/resultados/", explicado: "/explicado/", glosario: "/explicado/", instituciones: "/explicado/", actualidad: "/actualidad/", gobierno: "/actualidad/", promesas: "/actualidad/", leyes: "/actualidad/", agenda: "/actualidad/", test: "/test/" };
  const navCur = (h, path) => { const sec = NAV_SEC[String(path).split("/")[1]]; return sec ? h.replaceAll(`<a class="navlink" href="${sec}">`, `<a class="navlink" href="${sec}" aria-current="page">`) : h; };
  const page = ({ path, title, desc, crumbs, body, ld, img, pub, mod, head: hx = "" }) => {
    title = tt(title);
    const url = SITE + path.replace(/^\//, "");
    const crumbLd = { "@context": "https://schema.org", "@type": "BreadcrumbList", itemListElement: [{ name: "Mirada Política", url: SITE }, ...crumbs].map((c, i) => ({ "@type": "ListItem", position: i + 1, name: c.name, item: c.url })) };
    const extra = `<link rel="canonical" href="${url}">
<meta property="og:type" content="article"><meta property="og:site_name" content="Mirada Política"><meta property="og:locale" content="es_ES">
<meta property="og:url" content="${url}"><meta property="og:title" content="${esc(title)}"><meta property="og:description" content="${esc(desc)}">
${img ? `<meta property="og:image" content="${img}"><meta property="og:image:width" content="1280"><meta property="og:image:height" content="720">` : `<meta property="og:image" content="${SITE}og.png"><meta property="og:image:width" content="1200"><meta property="og:image:height" content="630">`}${pub ? `<meta property="article:published_time" content="${pub}"><meta property="article:modified_time" content="${mod || pub}">` : ""}
<meta name="twitter:card" content="summary_large_image"><meta name="twitter:title" content="${esc(title)}"><meta name="twitter:description" content="${esc(desc)}"><meta name="twitter:image" content="${img || SITE + "og.png"}">
<script type="application/ld+json">${JSON.stringify(ld ? [crumbLd, ld] : crumbLd).replace(/</g, "\\u003c")}</script>
${hx}`;
    const nav = `<nav class="crumbs" aria-label="Ruta"><a href="/">Inicio</a>${crumbs.map((c, i) => i === crumbs.length - 1 ? ` › <span aria-current="page">${esc(c.name)}</span>` : ` › <a href="${c.url.replace(SITE, "/")}">${esc(c.name)}</a>`).join("")}</nav>`;
    // «En esta página»: índice automático de las secciones (h2 con id) en las páginas largas, justo tras la cabecera
    const secs = [...body.matchAll(/<h2 class="h2[^"]*" id="([^"]+)">([\s\S]*?)<\/h2>/g)].map((m) => [m[1], m[2].replace(/<[^>]+>/g, "").trim()]);
    if (secs.length >= 4 && body.includes("</header>")) body = body.replace("</header>", `</header>\n<nav class="toc" aria-label="En esta página"><p class="label">En esta página</p><ul>${secs.map(([id, t]) => `<li><a href="#${id}">${t}</a></li>`).join("")}</ul></nav>`);
    const html = `${head(esc(title), esc(desc), extra, "/")}
<body>
${navCur(header, path)}
<main id="main" class="wrap sp" tabindex="-1">
${nav}
${body}
</main>
${navCur(footer.replace(/<a href="([^"]+)"><svg/g, '<a class="navlink" href="$1"><svg'), path)}
</body>
</html>
`;
    mkdirSync(`${OUT}${path}`, { recursive: true });
    writeFileSync(`${OUT}${path}index.html`, html);
    urls.push(url);
  };

  // ── Una página por candidatura
  for (const pid of PD.order) {
    const p = P[pid], dims = pdim(pid), known = B.questions.filter((q) => q.pos[pid]);
    const nEst = known.filter((q) => q.est.includes(pid)).length, nSrc = known.filter((q) => q.src?.[pid]).length, nSrcInf = known.filter((q) => q.src?.[pid] && q.est.includes(pid)).length;
    const dimRows = B.dims.map((d) => { const v = dims[d.id]; if (v === undefined) return `<div class="sig-row"><span>${esc(d.name)}</span><span class="small muted">sin posturas</span></div>`;
      const x = ((v + 100) / 2).toFixed(2);
      return `<div class="sp-dim"><span><b>${esc(d.name)}</b> <span class="muted">· ${Math.abs(v) < 15 ? "equilibrio" : `${esc(v < 0 ? d.a : d.b)}, ${strength(v)}`} (${signed(v)})</span></span><span class="mini" role="img" aria-label="${esc(d.name)}: ${signed(v)} en una escala de −100 (${esc(d.a)}) a +100 (${esc(d.b)})"><span class="c"></span>${v < 0 ? `<span class="b l" style="left:${x}%;width:${(50 - x).toFixed(2)}%"></span>` : v > 0 ? `<span class="b r" style="left:50%;width:${(x - 50).toFixed(2)}%"></span>` : ""}<span class="d" style="left:${x}%;background:${p.color}"></span></span><span class="poles small muted"><span>${esc(d.a)}</span><span>${esc(d.b)}</span></span></div>`; }).join("");
    const areas = B.areas.map((a) => {
      const qs = B.questions.filter((q) => q.area === a.id);
      // Solo se detallan las posturas conocidas; las cuestiones sin postura se resumen en una línea (cada una está en su página de pregunta)
      const unkQ = qs.filter((q) => !q.pos[pid]).length, knownQs = qs.filter((q) => q.pos[pid]);
      const nDoc = knownQs.filter((q) => !q.est.includes(pid)).length;
      return `<details class="sp-area" id="a-${a.id}"><summary><span class="sp-area-t"><span class="sp-area-l">${esc(a.letter)}</span>${esc(a.name)}</span><span class="sp-area-n">${knownQs.length ? `<span><b>${knownQs.length}</b> ${knownQs.length === 1 ? "postura" : "posturas"}</span><small>${nDoc} documentada${nDoc === 1 ? "" : "s"}</small>` : "sin posturas"}</span></summary><div class="sp-area-b"><p class="small"><a href="/temas/${slug(a.name)}/">Ver qué piensa cada partido sobre ${esc(a.name.toLowerCase())}</a></p>${knownQs.length ? `<ul class="sp-q">` : ""}${knownQs.map((q) => {
        const v = q.pos[pid], est = q.est.includes(pid);
        return `<li><span class="q-code">${qCode(q)}</span><div><b>${esc(q.text)}</b>${q.type === "dilema" ? `<span class="small muted">A: ${esc(q.A)} · B: ${esc(q.B)}</span>` : ""}
          <span class="sp-pos${v ? (est ? " est" : "") : " na"}">${v ? `${esc(posText(q, v))} · ${est ? "estimada" : "documentada"}` : "Sin postura conocida"}${q.noscore ? " · no puntúa en la coincidencia" : ""}</span>${v && whyOf(q, pid) ? `<span class="small">${esc(whyOf(q, pid))}</span>` : ""}${q.src?.[pid] ? `<span class="small">Fuente: ${srcHTML(q, pid)}</span>` : ""}${v ? `<span class="small">${errA(q, pid)}</span>` : ""}</div></li>`;
      }).join("")}${knownQs.length ? "</ul>" : ""}${unkQ ? `<p class="small muted sp-unk">${unkQ === qs.length ? "Sin postura conocida en ninguna de las" : "Sin postura conocida en"} ${unkQ} ${unkQ === 1 ? "cuestión" : "cuestiones"}${unkQ === qs.length ? "" : " de esta área"}${unkQ === qs.length ? " de esta área" : ""}. <a href="/temas/${slug(a.name)}/">Ver qué piensan los demás partidos</a>.</p>` : ""}</div></details>`;
    }).join("");
    const others = live.filter((x) => x !== pid).map((x) => `<a href="/partidos/${x}/">${esc(P[x].ab)}</a>`).join(" · ");
    page({
      path: `/partidos/${pid}/`,
      title: tt(`${p.name}: programa y propuestas para el 29N, tema a tema · Mirada Política`),
      desc: `Las posturas de ${p.name} en ${known.length} cuestiones del 29N (vivienda, impuestos, inmigración, sanidad…), con fuentes. Compara con las tuyas en el test.`,
      crumbs: [{ name: "Partidos", url: `${SITE}partidos/` }, { name: p.name, url: `${SITE}partidos/${pid}/` }],
      body: `<header class="sp-head"><div class="phead">${logo(pid)}<div style="display:grid;gap:4px;min-width:0"><p class="label">Elecciones generales del 29 de noviembre de 2026</p><h1 class="h1">${esc(p.name)}: qué propone, tema a tema</h1></div></div>
  <p class="lede">${esc(p.desc)}</p>
  <dl class="sp-facts"><div><dt>Espacio político</dt><dd>${esc(p.tag)}</dd></div>${p.lead ? `<div><dt>Cabeza de cartel</dt><dd>${esc(p.lead)}</dd></div>` : ""}<div><dt>Dónde se presenta</dt><dd>${esc(scopeText(p))}</dd></div>${p.out ? `<div><dt>Estado</dt><dd>${esc(p.out)}</dd></div>` : p.tbd ? '<div><dt>Estado</dt><dd>Candidatura por confirmar en las listas proclamadas</dd></div>' : ""}<div><dt>Programa del 29N</dt><dd>${progDD(pid)}</dd></div><div><dt>Posturas en el test</dt><dd>${known.length - nEst} documentadas, ${nEst} estimadas y ${B.questions.length - known.length} sin postura conocida${nSrc ? `; ${srcSplit(nSrc - nSrcInf, nSrcInf)}` : ""}</dd></div></dl></header>
${p.out ? "" : cta(`¿Cuánto coincides con ${esc(p.ab)}?`)}
<section aria-labelledby="h-props"><h2 class="h2" id="h-props">Propuestas destacadas</h2><ul class="dots">${p.props.map((x) => `<li>${esc(x.t)}</li>`).join("")}</ul></section>
<section aria-labelledby="h-dims"><h2 class="h2" id="h-dims">Su posición en siete dimensiones</h2><p class="small muted">Media de sus posturas en las preguntas de cada dimensión, de −100 a +100. Las estimadas pesan menos.</p><div class="sp-dims">${dimRows}</div></section>
<section aria-labelledby="h-pos"><h2 class="h2" id="h-pos">Sus posturas, pregunta a pregunta</h2>${method}<p class="small muted sp-area-hint">Abre un tema para ver cada postura, por qué y su fuente.</p><div class="sp-areas">${areas}</div></section>
${p.out ? "" : cta(`Compara tus respuestas con las de ${esc(p.ab)}`)}
<p class="small muted">Otras candidaturas: ${others}</p>`
    });
  }

  // Posturas de una pregunta agrupadas de 1 a 5, con notas, fuentes y partidos sin postura (temas y páginas de pregunta)
  const qBlock = (q, h = "h2", link = true) => {
      const cols = [1, 2, 3, 4, 5].map((n) => { const ps = live.filter((pid) => q.pos[pid] === n);
        return `<div class="pc5"><span>${n} · ${esc(q.type === "dilema" ? DIL[n - 1] : LIK[n - 1])}</span><span class="chips">${ps.map((pid) => `<a class="chip${q.est.includes(pid) ? " est" : ""}" href="/partidos/${pid}/" title="${esc(P[pid].name)}${q.est.includes(pid) ? " · estimada" : ""}"><i class="sw" style="background:${P[pid].color}"></i>${esc(P[pid].ab)}</a>`).join("")}</span></div>`; }).join("");
      const unk = live.filter((pid) => !q.pos[pid]);
      const whyRows = live.filter((pid) => q.pos[pid] && whyOf(q, pid));
      const srcs = Object.entries(q.src || {}).filter(([pid]) => live.includes(pid));
      return `<article class="exq" id="${q.id}"><p class="q-meta"><span class="q-code">${qCode(q)}</span>${link ? `<a href="/preguntas/${q.id.toLowerCase()}/">Qué piensa cada partido</a>` : ""}</p><${h} class="sp-qh">${esc(q.text)}</${h}>${q.type === "dilema" ? `<p class="small">A: ${esc(q.A)} · B: ${esc(q.B)}</p>` : ""}
        <p class="dinfo">${esc(q.ctx)}${q.ley ? ` <b>Marco legal:</b> ${esc(q.ley)}.` : ""}</p>
        ${q.noscore ? `<p class="unk"><b>No puntúa en la coincidencia.</b> ${esc(q.noscore)} <a href="/metodologia/#h-lim">Metodología</a>.</p>` : ""}
        <div class="pos5">${cols}</div>
        ${whyRows.length ? `<details class="why-box"><summary>Por qué piensa así cada partido (${whyRows.length})</summary><ul class="pos-notes">${whyRows.map((pid) => `<li><b>${esc(P[pid].ab)}${q.est.includes(pid) ? " · estimada" : ""}:</b> ${esc(whyOf(q, pid))} <span class="small">${errA(q, pid)}</span></li>`).join("")}</ul></details>` : ""}
        ${srcs.length ? `<details class="why-box src-box"${link ? "" : " open"}><summary>Fuentes (${srcs.length})</summary><ul class="src-list">${srcs.map(([pid]) => `<li><b>${esc(P[pid].ab)}:</b> ${srcHTML(q, pid)}</li>`).join("")}</ul></details>` : ""}
        ${unk.length ? `<p class="unk">Sin postura conocida: ${unk.map((pid) => esc(P[pid].ab)).join(", ")}.</p>` : ""}</article>`;
  };

  // ── Resumen corto y verificable por tema (móvil primero, 13 nov): tres filas plegables.
  // Cada fila resume con recuentos sacados de los datos; al abrirla, nombres completos con enlace a la ficha y a la fuente,
  // separando con el mismo criterio para todas las candidaturas las posturas documentadas, las estimadas y las desconocidas.
  const SUMM = {
    viv: { test: "vivienda", min: 2, items: [["Alquiler", "B01", "¿Limitar el precio del alquiler en zonas tensionadas?"], ["Vivienda protegida", "B08", "¿Que el Estado construya un gran parque público de alquiler?"], ["Primera vivienda", "B09", "¿Que el Estado avale parte de la hipoteca de los jóvenes?"]] },
    eco: { test: "economia", min: 2, items: [["Jornada laboral", "A01", "¿Reducir por ley la jornada a 37,5 horas sin rebaja de sueldo?"], ["Grandes fortunas", "A03", "¿Un impuesto estatal a las grandes fortunas en todas las comunidades?"], ["Salario mínimo", "A08", "¿Frenar sus subidas hasta que crezca la productividad?"]] },
    san: { test: "sanidad", min: 2, items: [["Gestión privada", "J01", "¿Dejar de encargar operaciones y hospitales a empresas privadas?"], ["Listas de espera", "J08", "¿Que Sanidad fije tiempos máximos de espera obligatorios en toda España?"], ["MUFACE", "J07", "¿Que los funcionarios pasen a la sanidad pública, sin elegir la privada?"]] },
  };
  const STANCE = [["a favor", (v) => v >= 4], ["en una posición intermedia", (v) => v === 3], ["en contra", (v) => v <= 2]];
  const summBox = (aid) => {
    const S = SUMM[aid]; if (!S) return "";
    const T = TOPICS[S.test], nT = T.ids.length;
    const row = ([label, qid, what]) => {
      const q = B.questions.find((x) => x.id === qid); if (!q) return "";
      const doc = live.filter((pid) => q.pos[pid] && !q.est.includes(pid)), est = live.filter((pid) => q.pos[pid] && q.est.includes(pid)), unk = live.filter((pid) => !q.pos[pid]);
      const cnt = STANCE.map(([t, f]) => [t, doc.filter((pid) => f(q.pos[pid]))]);
      const short = { "a favor": "a favor", "en una posición intermedia": "intermedias", "en contra": "en contra" };
      const head = cnt.filter(([, l]) => l.length).map(([t, l]) => `${l.length} ${l.length === 1 && t !== "a favor" && t !== "en contra" ? "intermedia" : short[t]}`).join(" · ") || "sin posturas documentadas";
      const extra = [est.length ? `${est.length} ${est.length === 1 ? "estimada" : "estimadas"}` : "", unk.length ? `${unk.length} sin postura` : ""].filter(Boolean).join(" · ");
      const who = (pid, withSrc) => `<a href="/partidos/${pid}/">${esc(P[pid].name)}</a>${withSrc && q.src?.[pid] ? ` <span class="small">(<a href="${esc(q.src[pid][0])}" target="_blank" rel="noopener noreferrer">fuente</a>)</span>` : ""}`;
      const docHTML = cnt.filter(([, l]) => l.length).map(([t, l]) => `<li><b>Documentadas ${t} (${l.length}):</b> ${l.map((pid) => who(pid, true)).join(", ")}.</li>`).join("");
      const estHTML = est.length ? `<li><b>Estimadas (${est.length}), sin fuente directa:</b> ${STANCE.map(([t, f]) => { const l = est.filter((pid) => f(q.pos[pid])); return l.length ? `${t}: ${l.map((pid) => who(pid, true)).join(", ")}` : ""; }).filter(Boolean).join("; ")}.</li>` : "";
      const unkHTML = unk.length ? `<li><b>Sin postura conocida (${unk.length}):</b> ${unk.map((pid) => who(pid, false)).join(", ")}.</li>` : "";
      return `<details class="sumv-row"><summary><span class="sumv-l"><b>${esc(label)}</b><span>${esc(what)}</span></span><span class="sumv-n">${head}${extra ? `<small>${extra}</small>` : ""}</span></summary>
<ul class="sumv-d">${docHTML}${estHTML}${unkHTML}</ul><p class="small"><a href="/preguntas/${qid.toLowerCase()}/">Ver la pregunta completa, con el contexto y todas las fuentes</a></p></details>`;
    };
    return `<section class="cta-box sumv" aria-labelledby="sum-${aid}"><div class="sumv-top"><h2 class="h3" id="sum-${aid}">En un minuto</h2><a class="btn btn-primary" href="/tests/${S.test}/">Haz el test de ${esc(T.label.toLowerCase())} · ${nT} preguntas, unos ${S.min} min</a></div>
${S.items.map(row).join("")}
<p class="small muted">«A favor» = 4 o 5 en la escala; «en contra» = 1 o 2; «intermedia» = 3. Documentada: con programa, votación o declaración enlazada. Estimada: deducida sin fuente directa. No es una encuesta ni una recomendación de voto.</p></section>`;
  };

  // ── Una página por tema
  for (const a of B.areas) {
    const qs = B.questions.filter((q) => q.area === a.id);
    const items = qs.map((q) => qBlock(q)).join("");
    page({
      path: `/temas/${slug(a.name)}/`,
      title: tt(`${a.name}: qué piensa cada partido el 29N · Mirada Política`),
      desc: `${qs.length} cuestiones sobre ${a.name.toLowerCase()} con contexto neutral y la postura de cada candidatura el 29N, con fuentes cuando las hay.`,
      crumbs: [{ name: "Temas", url: `${SITE}temas/` }, { name: a.name, url: `${SITE}temas/${slug(a.name)}/` }],
      body: `<header class="sp-head"><p class="label">Elecciones generales del 29 de noviembre de 2026</p><h1 class="h1">${esc(a.name)}: qué piensa cada partido</h1>
  ${SUMM[a.id] ? `<p class="lede">Qué propone cada candidatura sobre ${esc(a.name.toLowerCase())}, con sus fuentes.</p></header>
${summBox(a.id)}
<p>Las ${qs.length} preguntas del test político sobre ${esc(a.name.toLowerCase())}, con su contexto neutral y la postura de cada candidatura, de 1 (totalmente en desacuerdo) a 5 (totalmente de acuerdo).</p>` : `<p class="lede">Las ${qs.length} preguntas del test político sobre ${esc(a.name.toLowerCase())}, con su contexto neutral y la postura de cada candidatura, de 1 (totalmente en desacuerdo) a 5 (totalmente de acuerdo).</p></header>
${cta("¿Y tú qué piensas?")}`}
<nav class="q-index" aria-label="Preguntas de este tema"><p class="label">${qs.length} preguntas en esta página</p><ol>${qs.map((q) => `<li><a href="#${q.id}"><span class="q-code">${qCode(q)}</span>${esc(q.short)}</a></li>`).join("")}</ol></nav>
${method}<p class="small muted">Las etiquetas con borde discontinuo y en cursiva son posturas estimadas. Toca un partido para ver todas sus posturas.</p>
${items}
${cta("Descubre con qué candidatura coincides más")}
<p class="small muted">Otros temas: ${B.areas.filter((x) => x.id !== a.id).map((x) => `<a href="/temas/${slug(x.name)}/">${esc(x.name)}</a>`).join(" · ")}</p>`
    });
  }

  // ── Una página por pregunta: «¿Qué piensa cada partido sobre…?»
  B.questions.forEach((q, i) => {
    const a = AREA[q.area], known = live.filter((pid) => q.pos[pid]), nSrc = known.filter((pid) => q.src?.[pid]).length;
    const prev = B.questions[i - 1], next = B.questions[i + 1];
    const qLink = (x) => `<a href="/preguntas/${x.id.toLowerCase()}/">${esc(x.short)}</a>`;
    page({
      path: `/preguntas/${q.id.toLowerCase()}/`,
      title: tt(`${q.short}: qué piensa cada partido · Mirada Política`),
      desc: `${q.short}: la postura de ${known.length} candidaturas el 29N, con contexto neutral${nSrc ? ` y ${nSrc} ${nSrc === 1 ? "fuente enlazada" : "fuentes enlazadas"}` : ""}. Compara con tu opinión.`,
      crumbs: [{ name: "Temas", url: `${SITE}temas/` }, { name: a.name, url: `${SITE}temas/${slug(a.name)}/` }, { name: q.short, url: `${SITE}preguntas/${q.id.toLowerCase()}/` }],
      body: `<header class="sp-head"><p class="label">${esc(a.letter)} · ${esc(a.name)} · Elecciones generales del 29N</p><h1 class="h1">${esc(q.short)}: qué piensa cada partido</h1>
  <p class="lede">La postura de cada candidatura sobre esta cuestión, de 1 (totalmente en desacuerdo) a 5 (totalmente de acuerdo)${q.type === "dilema" ? ", o entre las opciones A y B" : ""}, con el contexto neutral que muestra el test.</p></header>
${qBlock(q, "h2", false)}
${method}<p class="small muted">Las etiquetas con borde discontinuo y en cursiva son posturas estimadas. Toca un partido para ver todas sus posturas.</p>
${cta("¿Y tú qué opinas? Responde el test")}
<nav class="small muted" aria-label="Otras preguntas">${prev ? `← ${qLink(prev)}` : ""}${prev && next ? " · " : ""}${next ? `${qLink(next)} →` : ""} · <a href="/temas/${slug(a.name)}/">Todas las preguntas sobre ${esc(a.name.toLowerCase())}</a></nav>`
    });
  });

  page({
    path: "/preguntas/",
    title: `Las ${B.questions.length} preguntas del test, partido a partido · Mirada Política`,
    desc: `Todas las cuestiones del test político para las elecciones generales del 29N, cada una con su contexto neutral y la postura de cada candidatura.`,
    crumbs: [{ name: "Preguntas", url: `${SITE}preguntas/` }],
    body: `<header class="sp-head"><p class="label">Elecciones generales del 29 de noviembre de 2026</p><h1 class="h1">Qué piensa cada partido, pregunta a pregunta</h1>
  <p class="lede">Las ${B.questions.length} cuestiones del test político, agrupadas en ${B.areas.length} áreas. Cada una tiene su página con el contexto neutral y la postura de cada candidatura.</p></header>
${cta("Responde tú y compara")}
${B.areas.map((a) => `<section aria-labelledby="pa-${a.id}"><h2 class="h3" id="pa-${a.id}"><a href="/temas/${slug(a.name)}/">${esc(a.letter)} · ${esc(a.name)}</a></h2><ul class="dots">${B.questions.filter((q) => q.area === a.id).map((q) => `<li><a href="/preguntas/${q.id.toLowerCase()}/">${esc(q.short)}</a></li>`).join("")}</ul></section>`).join("")}`
  });

  // ── Comparar dos candidaturas: los mismos datos que el comparador del test, solo con posturas conocidas de ambas
  const PAIRS = [["psoe", "pp"], ["pp", "vox"], ["psoe", "fa"], ["fa", "pod"], ["psoe", "pod"], ["vox", "salf"], ["pp", "salf"], ["erc", "junts"], ["pnv", "bildu"], ["erc", "bildu"]].filter(([a, b]) => P[a] && P[b]);
  const sideOf = (v) => (v < 3 ? -1 : v > 3 ? 1 : 0);
  const pairPath = (a, b) => `/comparar/${a}-${b}/`;
  for (const [a, b] of PAIRS) {
    const A = P[a], Bp = P[b], da = pdim(a), db = pdim(b);
    const both = B.questions.filter((q) => q.pos[a] && q.pos[b] && !q.noscore);  // sin las preguntas que no puntúan (D06), como el motor
    const agree = Math.round(both.reduce((x, q) => x + 1 - Math.abs(q.pos[a] - q.pos[b]) / 4, 0) / (both.length || 1) * 100);
    const same = both.filter((q) => q.pos[a] === q.pos[b]);
    const opp = both.filter((q) => sideOf(q.pos[a]) && sideOf(q.pos[b]) && sideOf(q.pos[a]) !== sideOf(q.pos[b])).sort((x, y) => Math.abs(y.pos[a] - y.pos[b]) - Math.abs(x.pos[a] - x.pos[b]));
    const estN = both.filter((q) => q.est.includes(a) || q.est.includes(b)).length;
    const posShort = (q, v) => (q.type === "dilema" ? (v === 3 ? "las dos por igual" : `${DIL[v - 1].toLowerCase()} («${v < 3 ? q.A : q.B}»)`) : LIK[v - 1].toLowerCase());
    const qrow = (q) => `<li><a href="/preguntas/${q.id.toLowerCase()}/"><b>${esc(q.short)}</b></a><span class="small">${esc(A.ab)}: ${esc(posShort(q, q.pos[a]))}${q.est.includes(a) ? " (estimada)" : ""}</span><span class="small">${esc(Bp.ab)}: ${esc(posShort(q, q.pos[b]))}${q.est.includes(b) ? " (estimada)" : ""}</span></li>`;
    const dimRows = B.dims.map((d) => { const x = da[d.id], y = db[d.id]; if (x === undefined || y === undefined) return "";
      const px = ((x + 100) / 2).toFixed(2), py = ((y + 100) / 2).toFixed(2);
      return `<div class="sp-dim"><span><b>${esc(d.name)}</b> <span class="muted">· ${esc(A.ab)} ${signed(x)} · ${esc(Bp.ab)} ${signed(y)}</span></span><span class="mini" role="img" aria-label="${esc(d.name)}: ${esc(A.ab)} ${signed(x)}, ${esc(Bp.ab)} ${signed(y)}, en una escala de −100 (${esc(d.a)}) a +100 (${esc(d.b)})"><span class="c"></span><span class="d" style="left:${px}%;background:${A.color}"></span><span class="d" style="left:${py}%;background:${Bp.color}"></span></span><span class="poles small muted"><span>${esc(d.a)}</span><span>${esc(d.b)}</span></span></div>`; }).join("");
    const others = PAIRS.filter((x) => x[0] !== a || x[1] !== b).map(([x, y]) => `<a href="${pairPath(x, y)}">${esc(P[x].ab)} y ${esc(P[y].ab)}</a>`).join(" · ");
    page({
      path: pairPath(a, b),
      title: tt(`${A.ab} y ${Bp.ab}: diferencias y coincidencias para el 29N · Mirada Política`),
      desc: `Comparativa neutral de ${A.name} y ${Bp.name} en ${both.length} cuestiones del 29N: dónde coinciden, dónde chocan y su posición en siete dimensiones.`,
      crumbs: [{ name: "Comparar", url: `${SITE}comparar/` }, { name: `${A.ab} y ${Bp.ab}`, url: `${SITE}comparar/${a}-${b}/` }],
      body: `<header class="sp-head"><div class="phead"><span class="pair">${logo(a)}${logo(b)}</span><div style="display:grid;gap:4px;min-width:0"><p class="label">Elecciones generales del 29 de noviembre de 2026</p><h1 class="h1">${esc(A.ab)} y ${esc(Bp.ab)}: en qué coinciden y en qué se diferencian</h1></div></div>
  <p class="lede">Con los mismos datos que usa el test: ${both.length} cuestiones en las que conocemos la postura de las dos candidaturas${estN ? ` (en ${estN}, al menos una es estimada)` : ""}. Su grado de coincidencia es del ${agree} %.</p></header>
<section aria-labelledby="h-diff"><h2 class="h2" id="h-diff">Donde chocan (${opp.length})</h2>${opp.length ? `<ul class="cmp-list">${opp.map(qrow).join("")}</ul>` : '<p class="small muted">No hay cuestiones en las que estén en lados opuestos.</p>'}</section>
<section aria-labelledby="h-same"><h2 class="h2" id="h-same">Donde coinciden del todo (${same.length})</h2>${same.length ? `<ul class="cmp-list">${same.map(qrow).join("")}</ul>` : '<p class="small muted">No hay cuestiones con la misma postura exacta.</p>'}</section>
<section aria-labelledby="h-dims2"><h2 class="h2" id="h-dims2">En siete dimensiones</h2><p class="small muted">Media de sus posturas en cada dimensión, de −100 a +100. Las estimadas pesan menos.</p><div class="sp-dims">${dimRows}</div></section>
${method}
${cta(`¿Estás más cerca de ${esc(A.ab)} o de ${esc(Bp.ab)}?`)}
<p class="small muted">Ver todas sus posturas: <a href="/partidos/${a}/">${esc(A.name)}</a> · <a href="/partidos/${b}/">${esc(Bp.name)}</a></p>
<p class="small muted">Otras comparativas: ${others}</p>`
    });
  }
  page({
    path: "/comparar/",
    title: "Comparar partidos del 29N, dos a dos · Mirada Política",
    desc: "En qué coinciden y en qué se diferencian las principales candidaturas de las elecciones generales del 29N, con los mismos datos y fuentes que el test.",
    crumbs: [{ name: "Comparar", url: `${SITE}comparar/` }],
    body: `<header class="sp-head"><p class="label">Elecciones generales del 29 de noviembre de 2026</p><h1 class="h1">Comparar partidos, dos a dos</h1>
  <p class="lede">Comparativas neutrales entre candidaturas cercanas o rivales, con las posturas que usa el test político. En el test puedes comparar cualquier pareja con tus propias respuestas.</p></header>
<ul class="sp-cards">${PAIRS.map(([a, b]) => `<li><a href="${pairPath(a, b)}">${logo(a)}${logo(b)}<span><b>${esc(P[a].ab)} y ${esc(P[b].ab)}</b><span class="small muted">${esc(P[a].name)} · ${esc(P[b].name)}</span></span></a></li>`).join("")}</ul>
${cta("Compárate tú con cualquier candidatura")}`
  });

  // ── Datos abiertos: todas las posturas en CSV y JSON, con licencia CC BY 4.0
  const csvCell = (v) => { const t = String(v ?? ""); return /[",\n;]/.test(t) ? `"${t.replace(/"/g, '""')}"` : t; };
  const rowsOpen = [];
  for (const q of B.questions) for (const pid of PD.order) {
    const v = q.pos[pid]; if (!v) continue;
    const src = q.src?.[pid];
    rowsOpen.push({ pregunta_id: q.id, area: AREA[q.area].name, pregunta: q.text, tipo: q.type === "dilema" ? "dilema" : "afirmacion", opcion_a: q.A || "", opcion_b: q.B || "", partido_id: pid, partido: P[pid].name, postura: v, postura_texto: posText(q, v), estimada: q.est.includes(pid), nota: q.notes?.[pid] || "", justificacion: q.why?.[pid] || "", fuente_url: src?.[0] || "", fuente_titulo: src?.[1] || "", fuente_tipo: src?.[2] || "", fuente_fecha: src?.[3] || "" });
  }
  const cols = Object.keys(rowsOpen[0]);
  mkdirSync(`${OUT}/datos`, { recursive: true });
  writeFileSync(`${OUT}/datos/posturas.csv`, "\ufeff" + [cols.join(","), ...rowsOpen.map((r) => cols.map((c) => csvCell(r[c])).join(","))].join("\r\n") + "\r\n");
  writeFileSync(`${OUT}/datos/posturas.json`, JSON.stringify({ titulo: "Posturas de las candidaturas del test político", licencia: "CC BY 4.0 (https://creativecommons.org/licenses/by/4.0/deed.es)", atribucion: `Mirada Política (${SITE.replace(/\/$/, "")})`, actualizado: B.updated, escala: "1 = totalmente en desacuerdo … 5 = totalmente de acuerdo; en los dilemas, 1 = claramente A … 5 = claramente B", posturas: rowsOpen }, null, 1));
  const nSrcOpen = rowsOpen.filter((r) => r.fuente_url).length, nSrcInfOpen = rowsOpen.filter((r) => r.fuente_url && r.estimada).length, nEstOpen = rowsOpen.filter((r) => r.estimada).length;
  page({
    path: "/datos/",
    title: "Datos abiertos: posturas de los partidos del 29N en CSV y JSON · Mirada Política",
    desc: `Descarga gratis las ${rowsOpen.length} posturas de las candidaturas del test político en CSV y JSON, con fuentes y licencia CC BY 4.0, para periodistas, docentes e investigadores.`,
    crumbs: [{ name: "Datos abiertos", url: `${SITE}datos/` }],
    body: `<header class="sp-head"><p class="label">Para periodistas, docentes e investigadores</p><h1 class="h1">Datos abiertos</h1>
  <p class="lede">Todas las posturas que usa el test político, listas para descargar y reutilizar: ${rowsOpen.length} posturas de ${PD.order.length} candidaturas${PD.order.some((pid) => P[pid].out) ? ` (incluidas ${PD.order.filter((pid) => P[pid].out).length} que han anunciado que no se presentan)` : ""} en ${B.questions.length} cuestiones.</p></header>
<section aria-labelledby="h-dl"><h2 class="h2" id="h-dl">Descargas</h2>
<p><a class="btn btn-primary" href="/datos/posturas.csv" download>Descargar CSV</a> <a class="btn btn-ghost" href="/datos/posturas.json" download>Descargar JSON</a></p>
<p class="small muted">Datos actualizados el ${esc(updated)}. El CSV usa comas como separador y codificación UTF-8, y se abre en Excel, LibreOffice o Google Sheets.</p></section>
<section aria-labelledby="h-cont"><h2 class="h2" id="h-cont">Qué contiene</h2>
<ul class="dots"><li>Una fila por cada postura conocida: pregunta, área, candidatura y postura de 1 a 5 (en los dilemas, de «claramente A» a «claramente B»).</li>
<li>Si la postura es <b>estimada</b> (${nEstOpen} de ${rowsOpen.length}) o documentada, y su nota cuando la hay.</li>
<li>La fuente enlazada, con título, tipo y fecha, cuando existe. Por ahora la tienen ${nSrcOpen} posturas: ${srcSplit(nSrcOpen - nSrcInfOpen, nSrcInfOpen)} (la fuente no basta para documentarlas). Para reproducir el recuento: filas con <code>fuente_url</code> y <code>estimada</code> = false, frente a <code>estimada</code> = true. El resto de las documentadas se basa en programas, votaciones y declaraciones que se irán enlazando una a una.</li>
<li>Las posturas desconocidas no aparecen: no se rellenan ni se toman como neutrales.</li></ul></section>
<section aria-labelledby="h-lic"><h2 class="h2" id="h-lic">Licencia</h2>
<p>Los datos se publican con licencia <a href="https://creativecommons.org/licenses/by/4.0/deed.es" target="_blank" rel="noopener noreferrer">Creative Commons Atribución 4.0 (CC BY 4.0)</a>: puedes copiarlos, adaptarlos y usarlos, también con fines comerciales, siempre que cites la fuente, por ejemplo «Fuente: Mirada Política (${HOST})», y no des a entender que Mirada Política respalda tu uso.</p>
<p class="small muted">Las posturas son una interpretación documentada de programas, votaciones y declaraciones, no un dato oficial de los partidos. Si ves un error, escribe a <a href="mailto:test29n.es@gmail.com">test29n.es@gmail.com</a>.</p></section>
${method}`
  });

  // ── Mini test insertable (5 preguntas) para otras webs: sin cookies, sin almacenamiento y sin contador dentro del marco
  const STATEWIDE = PD.order.filter((pid) => !P[pid].out && P[pid].scope?.all && B.questions.filter((q) => q.pos[pid]).length > 60);
  const discQ = (q) => { const v = STATEWIDE.map((pid) => q.pos[pid]).filter(Boolean); const m = v.reduce((x, y) => x + y, 0) / v.length; return v.reduce((x, y) => x + (y - m) ** 2, 0) / v.length; };
  const miniQs = [];
  for (const q of [...B.questions].filter((q) => q.prio === 1 && STATEWIDE.every((pid) => q.pos[pid])).sort((x, y) => discQ(y) - discQ(x))) {
    if (miniQs.length < 5 && !miniQs.some((m) => m.area === q.area || (q.dim && m.dim === q.dim))) miniQs.push(q);
  }
  const miniData = { site: SITE, qs: miniQs.map((q) => ({ id: q.id, text: q.text, type: q.type, A: q.A || "", B: q.B || "" })), parties: STATEWIDE.map((pid) => ({ ab: P[pid].ab, name: P[pid].name, color: P[pid].color, pos: Object.fromEntries(miniQs.map((q) => [q.id, q.pos[pid]])) })) };
  mkdirSync(`${OUT}/insertar`, { recursive: true });
  writeFileSync(`${OUT}/insertar/mini.js`, `// Mini test del test político: todo se calcula aquí, sin cookies, sin guardar nada y sin enviar respuestas.
(() => {
const D = ${JSON.stringify(miniData)};
const LIK = ["Totalmente en desacuerdo", "En desacuerdo", "Ni de acuerdo ni en desacuerdo", "De acuerdo", "Totalmente de acuerdo"];
const DIL = ["Claramente A", "Más bien A", "Las dos por igual", "Más bien B", "Claramente B"];
const el = document.getElementById("mini"), ans = {};
let i = 0;
const esc = (t) => String(t).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
function q() {
  const x = D.qs[i], L = x.type === "dilema" ? DIL : LIK;
  el.innerHTML = '<p class="mini-prog">Pregunta ' + (i + 1) + ' de ' + D.qs.length + '</p><h2 class="mini-q" tabindex="-1">' + esc(x.text) + '</h2>' + (x.type === "dilema" ? '<p class="mini-ab">A: ' + esc(x.A) + '<br>B: ' + esc(x.B) + '</p>' : '') + '<div class="mini-opts">' + L.map((t, k) => '<button type="button" data-v="' + (k + 1) + '"><b>' + (k + 1) + '</b> ' + esc(t) + '</button>').join("") + '<button type="button" data-v="0" class="ns">No lo sé</button></div>';
  el.querySelector("h2").focus({ preventScroll: true });
}
function res() {
  const rows = D.parties.map((p) => { const ids = D.qs.map((x) => x.id).filter((id) => ans[id] > 0 && p.pos[id]); const pct = ids.length ? Math.round(ids.reduce((s, id) => s + 1 - Math.abs(ans[id] - p.pos[id]) / 4, 0) / ids.length * 100) : null; return { p, pct }; }).filter((r) => r.pct !== null).sort((a, b) => b.pct - a.pct || a.p.name.localeCompare(b.p.name, "es"));
  el.innerHTML = '<h2 class="mini-q" tabindex="-1">Tu coincidencia con las candidaturas de ámbito estatal</h2>' + (rows.length ? '<ol class="mini-res">' + rows.map((r) => '<li><span><i style="background:' + r.p.color + '"></i>' + esc(r.p.name) + '</span><b>' + r.pct + ' %</b></li>').join("") + '</ol>' : '<p>Has respondido «No lo sé» a todo: no hay con qué comparar.</p>') + '<p class="mini-note">Orientativo, con solo 5 preguntas. No es una recomendación de voto. Los empates se ordenan alfabéticamente. El test completo compara tus respuestas con las candidaturas de tu provincia.</p><p><a class="mini-cta" href="' + D.site + '" target="_blank" rel="noopener">Haz el test completo en ${HOST}</a> <button type="button" class="mini-again">Volver a empezar</button></p>';
  el.querySelector("h2").focus({ preventScroll: true });
}
el.addEventListener("click", (e) => {
  const b = e.target.closest("button"); if (!b) return;
  if (b.classList.contains("mini-again")) { i = 0; for (const k in ans) delete ans[k]; q(); return; }
  if (b.dataset.v === undefined) return;
  ans[D.qs[i].id] = Number(b.dataset.v); i++;
  if (i < D.qs.length) q(); else res();
});
q();
})();
`);
  writeFileSync(`${OUT}/insertar/index.html`, `${head("Mini test de 5 preguntas · Mirada Política", "Mini test político de 5 preguntas del test político para insertar en otras webs, sin cookies ni rastreo.", '<meta name="robots" content="noindex">\n', "/")}
<body class="mini-body">
<main class="mini-wrap"><h1 class="mini-brand"><a href="${SITE}" target="_blank" rel="noopener"><b>Test</b> 29N</a> · Mini test político · Elecciones generales del 29N</h1>
<div id="mini" aria-live="polite"><noscript><p>El mini test necesita JavaScript. <a href="${SITE}" target="_blank" rel="noopener">Haz el test completo en ${HOST}</a>.</p></noscript></div>
</main>
<script src="/insertar/mini.js" defer></script>
</body>
</html>
`);
  const iframeCode = `<iframe src="${SITE}insertar/" title="Mini test político del test político" width="100%" height="560" style="border:1px solid #D2D5CC;border-radius:12px;max-width:640px" loading="lazy"></iframe>`;

  // ── Provincias: escaños del real decreto y candidaturas que se presentan según los datos del test
  const provRegion = Object.fromEntries(PD.regions.flatMap((r) => r.provs.map((x) => [x.id, r.id])));
  const runsIn = (pid, prov) => { const sc = P[pid].scope, r = provRegion[prov]; if ((sc.except || []).includes(prov)) return false; if (sc.all) return !(sc.except || []).includes(r); if (sc.regions) return sc.regions.includes(r); if (sc.provinces) return sc.provinces.includes(prov); return false; };
  const localName = (pid, prov) => P[pid].local?.[prov] || P[pid].local?.[provRegion[prov]] || P[pid].name;
  const provList = PD.regions.flatMap((r) => r.provs.map((x) => ({ ...x, region: r })));
  const missingSeats = provList.filter((x) => !SEATS[x.id]).map((x) => x.id);
  if (missingSeats.length) throw new Error(`Faltan escaños para: ${missingSeats.join(", ")}`);
  const inName = (pr) => (pr.id === "baleares" ? "las Illes Balears" : pr.name);
  // ── Resultados de 2023 por circunscripción (src/resultados2023.src.mjs, BOE de la Junta Electoral Central). Se comprueba la suma
  for (const pr of provList) { const r = RES2023.provs[pr.id]; if (!r) throw new Error(`Faltan resultados de 2023 para ${pr.id}`);
    const sv = r.cands.reduce((a, c) => a + c[1], 0), se = r.cands.reduce((a, c) => a + c[2], 0);
    if (sv + r.blanco !== r.validos || se !== r.escanos) throw new Error(`Resultados 2023 de ${pr.id}: las sumas no cuadran`); }
  const n2 = (x) => String(x).replace(/\B(?=(\d{3})+(?!\d))/g, ".");  // 1.234 y también 5.027 (como el BOE)
  const pc2 = (a, b) => (Math.round((a / b) * 1000) / 10).toFixed(1).replace(".", ",");
  const r23Name = (c) => { const m = c.match(/^(.*?)\s*\(([^()]+)\)$/), full = m ? m[1] : c, sg = m ? m[2] : ""; return sg && sg.toLowerCase() !== full.toLowerCase() ? `<b>${esc(sg)}</b> <span class="small muted">${esc(full)}</span>` : `<b>${esc(full)}</b>`; };
  const r23Row = (c, v) => `<tr><td>${r23Name(c[0])}</td><td class="num">${n2(c[1])}<span class="r23-p">${pc2(c[1], v)} %</span></td><td class="num">${c[2] || "–"}</td></tr>`;
  const res23 = (pr) => { const r = RES2023.provs[pr.id], main = r.cands.filter((c) => c[2] > 0 || c[1] / r.validos >= 0.01), rest = r.cands.filter((c) => !main.includes(c)), rv = rest.reduce((a, c) => a + c[1], 0);
    const head = `<thead><tr><th scope="col">Candidatura</th><th scope="col" class="num">Votos <span class="r23-h">y % válidos</span></th><th scope="col" class="num">Escaños</th></tr></thead>`;
    return `<section class="r23-sec" aria-labelledby="h-r23"><h2 class="h2" id="h-r23">Resultados de 2023 en ${esc(inName(pr))}</h2>
<p>En las elecciones al Congreso del 23 de julio de 2023 votó el <b>${pc2(r.votantes, r.electores)} %</b> del censo (${n2(r.votantes)} de ${n2(r.electores)} electores). Se repartieron ${r.escanos} ${r.escanos === 1 ? "escaño" : "escaños"}.</p>
<div class="tbl-wrap r23"><table class="tbl"><caption class="sr">Votos y escaños por candidatura en ${esc(pr.name)}, elecciones generales de 2023</caption>${head}<tbody>${main.map((c) => r23Row(c, r.validos)).join("")}${rest.length ? `<tr class="r23-rest"><td>Otras ${rest.length} ${rest.length === 1 ? "candidatura" : "candidaturas"}</td><td class="num">${n2(rv)}<span class="r23-p">${pc2(rv, r.validos)} %</span></td><td class="num">–</td></tr>` : ""}<tr class="r23-rest"><td>Votos en blanco</td><td class="num">${n2(r.blanco)}<span class="r23-p">${pc2(r.blanco, r.validos)} %</span></td><td class="num"></td></tr></tbody></table></div>
${rest.length ? `<details class="more r23-more"><summary>Ver las ${rest.length} candidaturas con menos del 1 % y sin escaño</summary><div class="tbl-wrap r23"><table class="tbl">${head}<tbody>${rest.map((c) => r23Row(c, r.validos)).join("")}</tbody></table></div></details>` : ""}
<p class="small muted">Porcentajes sobre los votos válidos (a candidaturas y en blanco); votos nulos: ${n2(r.nulos)}. Nombres de las candidaturas tal como figuran en el BOE. Son los resultados oficiales de 2023, no una previsión: las candidaturas del 29N no son las mismas (algunas cambian de nombre o de coalición). Fuente: <a href="${RES2023.fuente.url}" target="_blank" rel="noopener noreferrer">${esc(RES2023.fuente.label)}</a>.</p></section>`; };
  // ── Resultados provisionales del 29N por circunscripción (src/resultados2029.src.mjs, Ministerio del Interior). Solo si hay datos.
  const res29 = (pr) => { const R = RES2029, r = R.provs?.[pr.id]; if (!r || R.estado === "sin" || !r.cands?.length) return "";
    const tv = r.validos || r.cands.reduce((a, c) => a + c[1], 0), main = r.cands.filter((c) => c[2] > 0 || c[1] / tv >= 0.01), hora = R.hora ? R.hora.replace(/^(\d{4})-(\d{2})-(\d{2})T(\d{2}:\d{2}).*/, "$3/$2/$1 a las $4") : "";
    return `<section class="r23-sec" aria-labelledby="h-r29"><h2 class="h2" id="h-r29">Resultados del 29N en ${esc(inName(pr))}${R.estado === "provisional" ? " (provisionales)" : ""}</h2>
<p>${R.estado === "provisional" ? `Escrutado el <b>${String(r.escrutado).replace(".", ",")} %</b>${hora ? ` (dato del ${hora})` : ""}. ` : ""}${r.participacion ? `Participación: <b>${String(r.participacion).replace(".", ",")} %</b>.` : ""}</p>
<div class="tbl-wrap r23"><table class="tbl"><caption class="sr">Votos y escaños por candidatura en ${esc(pr.name)}, elecciones generales del 29 de noviembre de 2026</caption><thead><tr><th scope="col">Candidatura</th><th scope="col" class="num">Votos <span class="r23-h">y % válidos</span></th><th scope="col" class="num">Escaños</th></tr></thead><tbody>${main.map((c) => `<tr><td><b>${esc(c[0])}</b></td><td class="num">${n2(c[1])}<span class="r23-p">${pc2(c[1], tv)} %</span></td><td class="num">${c[2] || "–"}</td></tr>`).join("")}</tbody></table></div>
<p class="small muted">${R.estado === "provisional" ? "Recuento provisional de la noche electoral: no es oficial. Los resultados oficiales salen del escrutinio general de la junta electoral provincial (del 4 al 7 de diciembre). " : ""}Fuente: <a href="${R.fuente.url}" target="_blank" rel="noopener noreferrer">${esc(R.fuente.label)}</a>.</p></section>`; };
  const r23Css = `<style>.r23-sec { min-width: 0; } .r23 { max-width: 760px; } .r23 .tbl { table-layout: auto; } .r23 .tbl th, .r23 .tbl td { padding: 9px 10px; vertical-align: top; } .r23 .tbl td:first-child { white-space: normal; width: 100%; } .r23 .tbl td:first-child .small { display: block; margin-top: 1px; } .r23 .tbl th.num, .r23 .tbl td.num { white-space: nowrap; } .r23-p { display: block; font-size: 13px; color: var(--ink-2); } .r23-h { text-transform: none; letter-spacing: 0; font-weight: 600; } .r23-rest td { color: var(--ink-2); } .r23-more { margin-top: 10px; max-width: 760px; } .r23-more > summary { min-height: 44px; } @media (max-width: 420px) { .r23 .tbl th, .r23 .tbl td { padding: 8px 7px; } .r23-h { display: block; } }</style>`;
  for (const pr of provList) {
    const cands = live.filter((pid) => runsIn(pid, pr.id)), tbd = cands.filter((pid) => P[pid].tbd), n = SEATS[pr.id];
    const boe = CANDS.provs[pr.id] || [], cabOf = (pid) => boe.find((c) => c.pid === pid)?.cab;
    const boeLink = `<a href="${CANDS.fuente.url}" target="_blank" rel="noopener noreferrer">proclamación de candidaturas del BOE del ${fmtDate(CANDS.fuente.fecha)}</a>`;
    page({
      path: `/provincias/${pr.id}/`,
      // Título corto (≤ 62 caracteres, lo que Google muestra entero) con los datos que se buscan: candidatos, listas y escaños
      title: [`Elecciones 29N ${pr.name}: candidatos, ${boe.length} listas y ${n} ${n === 1 ? "escaño" : "escaños"}`, `Elecciones 29N ${pr.name}: candidatos y ${boe.length} listas`, `Elecciones 29N ${pr.name}: candidatos`].find((t) => t.length <= 62) || `Elecciones 29N ${pr.name}`,
      desc: `Quién se presenta el 29N en ${inName(pr)}: las ${boe.length} listas del BOE con su cabeza de lista, ${n === 1 ? "quién se lleva su escaño" : `cómo se reparten sus ${n} escaños`} y con cuál coincides más.`,
      crumbs: [{ name: "Provincias", url: `${SITE}provincias/` }, { name: pr.name, url: `${SITE}provincias/${pr.id}/` }],
      body: `<header class="sp-head"><p class="label">${esc(pr.region.name)} · Elecciones generales del 29 de noviembre de 2026</p><h1 class="h1">Elecciones del 29N en ${esc(inName(pr))}</h1>
  <dl class="sp-facts"><div><dt>Diputados que elige</dt><dd><b>${n}</b> de 350</dd></div><div><dt>Senadores</dt><dd>${esc(SENATE[pr.id] || "4 senadores.")}</dd></div><div><dt>Candidaturas proclamadas</dt><dd><b>${boe.length}</b></dd></div><div><dt>Candidaturas en el test</dt><dd>${cands.length}</dd></div></dl>
  <p class="small muted">Escaños: <a href="${SEATS_SOURCE.url}" target="_blank" rel="noopener noreferrer">${esc(SEATS_SOURCE.label)}</a>.</p></header>
${cta(`¿Con qué candidatura de ${esc(pr.name)} coincides más?`, `/test/?prov=${pr.id}`)}
<section aria-labelledby="h-cand"><h2 class="h2" id="h-cand">Listas y candidaturas que se presentan en ${esc(pr.name)}</h2>
<p class="small muted">Las ${cands.length} que tienen sus posturas en el test, con su cabeza de lista según la ${boeLink}${tbd.length ? `; las marcadas «por confirmar» aún no han confirmado que se presentan` : ""}.</p>
<ul class="sp-cards">${cands.map((pid) => `<li><a href="/partidos/${pid}/">${logo(pid)}<span><b>${esc(localName(pid, pr.id))}</b><span class="small muted">${cabOf(pid) ? `Cabeza de lista: ${esc(cabOf(pid))}` : esc(P[pid].tag)}${P[pid].tbd ? " · por confirmar" : ""}</span></span></a></li>`).join("")}</ul></section>
<section aria-labelledby="h-boe"><h2 class="h2" id="h-boe">Todas las candidaturas proclamadas (${boe.length})</h2>
<p class="small muted">En el orden y con los nombres de la ${boeLink}. ${boe.length > cands.length ? `Las ${boe.length - cands.length} sin enlace no están en el test.` : ""}</p>
<style>.boe-list { margin: 0; padding-left: 1.6em; display: grid; gap: 8px; max-width: 820px; } .boe-list li { padding: 6px 0; border-bottom: 1px solid var(--rule); } .boe-list li > span { display: block; overflow-wrap: anywhere; } .boe-list a { color: var(--ink); text-underline-offset: 3px; }</style>
<ol class="boe-list">${boe.map((c) => `<li><span>${c.pid ? `<a href="/partidos/${c.pid}/">${esc(c.c)}</a>` : esc(c.c)}</span><span class="small muted">Cabeza de lista: ${esc(c.cab)}</span></li>`).join("")}</ol></section>
${r23Css}${res29(pr)}${res23(pr)}
<section aria-labelledby="h-sim"><h2 class="h2" id="h-sim">¿Cómo se reparten sus ${n} ${n === 1 ? "escaño" : "escaños"}?</h2>
<p>${n === 1 ? `En ${esc(pr.name)} se elige un solo diputado: lo gana la candidatura más votada.` : `Con la ley D'Hondt, entre las candidaturas que superan el 3 % de los votos válidos de ${esc(pr.name)}.`} Puedes probarlo con los votos que tú quieras en el <a href="/escanos/?p=${pr.id}">simulador de escaños</a>. No usa encuestas ni estimaciones.</p></section>
<section aria-labelledby="h-mesa"><h2 class="h2" id="h-mesa">¿Te ha tocado mesa electoral en ${esc(pr.name)}?</h2>
<ul class="dots"><li>Cada mesa la forman un presidente y dos vocales, con dos suplentes cada uno, designados por <b>sorteo público</b> entre los electores de esa mesa que sepan leer y escribir y sean menores de 70 años (a partir de los 65 se puede renunciar en siete días). El cargo es obligatorio.</li>
<li>La designación se notifica en un plazo de tres días. Quien la recibe tiene <b>siete días</b> para alegar ante la Junta Electoral de Zona una causa justificada y documentada que se lo impida; la Junta resuelve en cinco días y su decisión no admite recurso. Si el impedimento aparece después, hay que avisar a la Junta de Zona al menos 72 horas antes o, si surge más tarde, de inmediato y antes de que se constituya la mesa.</li>
<li>Para saber en qué mesa y local te toca votar, usa la <a href="https://sede.ine.gob.es/ce-mesas/?lang=es_ES" target="_blank" rel="noopener noreferrer">consulta del INE</a>. Más datos prácticos en la <a href="/votar/">guía para votar</a>.</li></ul>
<p class="small muted">Fuente: <a href="https://www.boe.es/buscar/act.php?id=BOE-A-1985-11672" target="_blank" rel="noopener noreferrer">Ley Orgánica del Régimen Electoral General, arts. 25 a 27 (BOE)</a>.</p></section>
<p class="small muted">${pr.region.provs.length > 1 ? `Otras provincias de ${esc(pr.region.name)}: ${pr.region.provs.filter((x) => x.id !== pr.id).map((x) => `<a href="/provincias/${x.id}/">${esc(x.name)}</a>`).join(" · ")} · ` : ""}<a href="/provincias/">Todas las provincias</a></p>`
    });
  }
  page({
    path: "/provincias/",
    title: "Las 52 circunscripciones del 29N: escaños y candidaturas · Mirada Política",
    desc: "Cuántos diputados elige cada provincia en las elecciones generales del 29 de noviembre de 2026 y qué candidaturas se presentan en cada una.",
    crumbs: [{ name: "Provincias", url: `${SITE}provincias/` }],
    body: `<header class="sp-head"><p class="label">Elecciones generales del 29 de noviembre de 2026</p><h1 class="h1">Las 52 circunscripciones</h1>
  <p class="lede">Cada provincia elige un mínimo de dos diputados más los que le corresponden según su población; Ceuta y Melilla, uno cada una. En total, 350.</p>
  <p class="small muted">Escaños: <a href="${SEATS_SOURCE.url}" target="_blank" rel="noopener noreferrer">${esc(SEATS_SOURCE.label)}</a>.</p></header>
${PD.regions.map((r) => `<section aria-labelledby="pr-${r.id}"><h2 class="h3" id="pr-${r.id}">${esc(r.name)}</h2><ul class="prov-list">${r.provs.map((x) => `<li><a href="/provincias/${x.id}/">${esc(x.name)}</a><span class="small muted">${SEATS[x.id]} ${SEATS[x.id] === 1 ? "diputado" : "diputados"}</span></li>`).join("")}</ul></section>`).join("")}
${cta("Compara tus ideas con las candidaturas de tu provincia")}`
  });

  // ── Simulador del reparto de escaños (ley D'Hondt), con los votos que introduce cada persona
  const simData = { provs: provList.map((x) => ({ id: x.id, name: x.name, seats: SEATS[x.id], parties: live.filter((pid) => runsIn(pid, x.id)).map((pid) => ({ ab: P[pid].ab, name: localName(pid, x.id), color: P[pid].color })) })) };
  mkdirSync(`${OUT}/escanos`, { recursive: true });
  writeFileSync(`${OUT}/escanos/escanos.js`, `// Simulador del reparto de escaños (art. 163 LOREG). Todo se calcula en el navegador; no guarda ni envía nada.
(() => {
const D = ${JSON.stringify(simData)};
const $ = (s) => document.querySelector(s), esc = (t) => String(t).replace(/[&<>"]/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));
const fmt = (n) => n.toLocaleString("es-ES");
// Reparto D'Hondt con barrera del 3 % de los votos válidos (votos a candidaturas + votos en blanco).
// Empates de cociente: a favor de la candidatura con más votos; si también empatan en votos, la ley manda sortear (art. 163.1.d): se avisa.
function dhondt(votes, blank, seats) {
  const valid = votes.reduce((a, v) => a + v, 0) + blank, min = valid * 0.03;
  const res = votes.map((v) => ({ v, in: v > 0 && v >= min, seats: 0 }));
  let tie = false;
  for (let k = 0; k < seats; k++) {
    let best = -1, bq = -1;
    res.forEach((r, i) => { if (!r.in) return; const q = r.v / (r.seats + 1); if (q > bq || (q === bq && r.v > res[best].v)) { bq = q; best = i; } });
    if (best < 0) break;
    if (res.some((r, i) => i !== best && r.in && r.v === res[best].v && r.v / (r.seats + 1) === bq)) tie = true;
    res[best].seats++;
  }
  return { res, valid, min, tie };
}
window.TEST29N_DHONDT = dhondt;
const sel = $("#sim-prov"), form = $("#sim-form"), out = $("#sim-out");
sel.innerHTML = D.provs.map((p) => '<option value="' + p.id + '">' + esc(p.name) + " (" + p.seats + ")</option>").join("");
const qp = new URLSearchParams(location.search).get("p"); if (qp && D.provs.some((p) => p.id === qp)) sel.value = qp; else sel.value = "madrid";
function rows(list) {
  $("#sim-rows").innerHTML = list.map((p, i) => '<div class="sim-row"><label for="v' + i + '"><i style="background:' + p.color + '"></i>' + esc(p.name) + '</label><input id="v' + i + '" type="number" inputmode="numeric" min="0" step="1" placeholder="0" data-name="' + esc(p.name) + '" data-color="' + p.color + '"></div>').join("") +
    '<div class="sim-row sim-extra"><label for="v-otros">Otras candidaturas</label><input id="v-otros" type="number" inputmode="numeric" min="0" step="1" placeholder="0" data-name="Otras candidaturas" data-color="#9AA0A6"></div>';
  out.innerHTML = ""; 
}
function prov() { return D.provs.find((p) => p.id === sel.value); }
function render(over) {
  const p = over || prov(), ins = [...$("#sim-rows").querySelectorAll("input")];
  const votes = ins.map((i) => Math.max(0, Math.floor(Number(i.value) || 0))), blank = Math.max(0, Math.floor(Number($("#v-blanco").value) || 0));
  if (!votes.some((v) => v > 0)) { out.innerHTML = '<p class="small muted">Escribe los votos de al menos una candidatura.</p>'; return; }
  const r = dhondt(votes, blank, p.seats);
  const list = ins.map((i, k) => ({ name: i.dataset.name, color: i.dataset.color, ...r.res[k] })).filter((x) => x.v > 0).sort((a, b) => b.seats - a.seats || b.v - a.v);
  out.innerHTML = '<h3 class="h3">Reparto de los ' + p.seats + ' escaños de ' + esc(p.name) + '</h3><p class="small muted">Votos válidos: ' + fmt(r.valid) + ' (incluidos ' + fmt(blank) + ' en blanco). Barrera del 3 %: ' + fmt(Math.ceil(r.min)) + ' votos.</p><table class="sim-table"><thead><tr><th scope="col">Candidatura</th><th scope="col">Votos</th><th scope="col">%</th><th scope="col">Escaños</th></tr></thead><tbody>' +
    list.map((x) => '<tr' + (x.in ? "" : ' class="out"') + '><td><i style="background:' + x.color + '"></i>' + esc(x.name) + (x.in ? "" : " <span class='small'>(no llega al 3 %)</span>") + '</td><td>' + fmt(x.v) + '</td><td>' + (x.v / r.valid * 100).toFixed(1).replace(".", ",") + '</td><td><b>' + x.seats + '</b></td></tr>').join("") + '</tbody></table>' + (r.tie ? '<p class="small"><b>Hay un empate exacto en votos.</b> La ley lo resuelve por sorteo; aquí el escaño aparece asignado provisionalmente.</p>' : '') + '<p class="small muted">Simulación matemática con tus datos: no es una estimación ni un resultado oficial.</p>';
}
sel.addEventListener("change", () => { rows(prov().parties); });
form.addEventListener("submit", (e) => { e.preventDefault(); render(); out.querySelector("h3")?.setAttribute("tabindex", "-1"); out.querySelector("h3")?.focus(); });
$("#sim-example").addEventListener("click", () => {
  // Ejemplo del propio art. 163 de la LOREG: 480.000 votos válidos y 8 escaños
  const ex = [["A", 168000], ["B", 104000], ["C", 72000], ["D", 64000], ["E", 40000], ["F", 32000]];
  $("#sim-rows").innerHTML = ex.map(([n, v], i) => '<div class="sim-row"><label for="v' + i + '">Candidatura ' + n + '</label><input id="v' + i + '" type="number" min="0" value="' + v + '" data-name="Candidatura ' + n + '" data-color="#676D79"></div>').join("");
  $("#v-blanco").value = 0;
  render({ name: "el ejemplo", seats: 8 });
  out.insertAdjacentHTML("afterbegin", '<p class="small"><b>Ejemplo de la ley electoral</b> (art. 163): 480.000 votos válidos y 8 escaños. Resultado: A, 4; B, 2; C y D, 1 cada una.</p>');
});
rows(prov().parties);
})();
`);
  page({
    path: "/escanos/",
    title: "Simulador de elecciones 29N: escaños con la ley D'Hondt · Mirada Política",
    desc: "Calcula cómo se reparten los diputados de cada provincia con la ley D'Hondt y la barrera del 3 %, con los votos que tú quieras. Sin encuestas ni estimaciones.",
    crumbs: [{ name: "Simulador de escaños", url: `${SITE}escanos/` }],
    body: `<header class="sp-head"><p class="label">Elecciones generales del 29 de noviembre de 2026</p><h1 class="h1">Simulador de escaños</h1>
  <p class="lede">Elige una provincia, escribe los votos que quieras para cada candidatura y mira cómo se repartirían sus diputados. No usa encuestas ni estimaciones: solo los números que introduces.</p></header>
<form id="sim-form" class="sheet sim" novalidate>
  <div class="field"><label class="label" for="sim-prov">Provincia (diputados que elige)</label><select id="sim-prov"></select></div>
  <div id="sim-rows" class="sim-rows"></div>
  <div class="sim-row sim-extra"><label for="v-blanco">Votos en blanco</label><input id="v-blanco" type="number" inputmode="numeric" min="0" step="1" placeholder="0"></div>
  <div class="actions"><button class="btn btn-primary" type="submit">Calcular el reparto</button><button class="btn btn-ghost" type="button" id="sim-example">Ver el ejemplo de la ley</button></div>
  <noscript><p>El simulador necesita JavaScript.</p></noscript>
</form>
<div id="sim-out" class="sim-out" aria-live="polite"></div>
<section aria-labelledby="h-reglas"><h2 class="h2" id="h-reglas">Cómo funciona el reparto</h2>
<ul class="dots"><li>Cada provincia elige los diputados que fija el real decreto de convocatoria (Madrid, 38; Soria, 2; Ceuta y Melilla, 1 cada una).</li>
<li>Solo entran en el reparto las candidaturas que obtienen al menos el <b>3 % de los votos válidos</b> de la provincia. Los votos válidos incluyen los votos en blanco, por eso el voto en blanco hace un poco más alta esa barrera.</li>
<li>Los votos de cada candidatura se dividen entre 1, 2, 3… hasta el número de escaños, y los escaños se asignan a los cocientes más altos (<b>ley D'Hondt</b>).</li>
<li>Si dos cocientes empatan, el escaño va a la candidatura con más votos en total; si también empatan en votos, el primer empate se resuelve por sorteo y los siguientes, de forma alternativa. El simulador te avisa si ocurre.</li>
<li>En las circunscripciones de un solo escaño, gana la candidatura más votada.</li></ul>
<p class="small muted">Reglas: <a href="${LOREG_URL}" target="_blank" rel="noopener noreferrer">Ley Orgánica del Régimen Electoral General, arts. 162 y 163</a>. Escaños: <a href="${SEATS_SOURCE.url}" target="_blank" rel="noopener noreferrer">${esc(SEATS_SOURCE.label)}</a>. Es una simulación matemática: no reproduce un resultado oficial.</p></section>
<script src="/escanos/escanos.js" defer></script>`
  });

  // ── Tests por tema: 6 o 7 preguntas de un asunto; el test se hace en /test/?tema=<id>
  const Q = Object.fromEntries(B.questions.map((q) => [q.id, q]));
  for (const [k, t] of Object.entries(TOPICS)) { const miss = t.ids.filter((id) => !Q[id]); if (miss.length) throw new Error(`Test de ${t.label}: no existen ${miss.join(", ")}`); }
  const topicEntries = Object.entries(TOPICS);
  for (const [k, t] of topicEntries) {
    const qs = t.ids.map((id) => Q[id]);
    const lc = t.label.toLowerCase();
    page({
      path: `/tests/${k}/`,
      title: tt(`Test de ${lc} para el 29N: ¿con qué partido coincides? · Mirada Política`),
      desc: `${qs.length} preguntas sobre ${lc} para comparar tus ideas con las candidaturas del 29N. Gratis, en 2 minutos y sin registro.`,
      crumbs: [{ name: "Tests por tema", url: `${SITE}tests/` }, { name: t.label, url: `${SITE}tests/${k}/` }],
      body: `<header class="sp-head"><p class="label">Elecciones generales del 29 de noviembre de 2026</p><h1 class="h1">Test de ${esc(lc)}</h1>
  <p class="lede">${qs.length} preguntas sobre ${esc(lc)} para ver con qué candidaturas de tu provincia coincides en este tema. Tardas unos 2 minutos y después puedes seguir con el test completo sin perder tus respuestas.</p>
  <p><a class="btn btn-primary" href="/test/?tema=${k}">Empezar el test de ${esc(lc)}</a></p></header>
<section aria-labelledby="h-qs"><h2 class="h2" id="h-qs">Las preguntas</h2>
<ul class="dots">${qs.map((q) => `<li>${esc(q.text)}${q.type === "dilema" ? ` <span class="small muted">(A: ${esc(q.A)} · B: ${esc(q.B)})</span>` : ""} <a class="small" href="/preguntas/${q.id.toLowerCase()}/">Qué piensa cada partido</a></li>`).join("")}</ul>
<p class="small muted">El resultado de un test por tema solo tiene en cuenta estas preguntas: es orientativo y no es una recomendación de voto. Para una visión de conjunto, haz el test completo.</p></section>
<p class="small muted">Otros tests por tema: ${topicEntries.filter(([x]) => x !== k).map(([x, o]) => `<a href="/tests/${x}/">${esc(o.label)}</a>`).join(" · ")}</p>
${cta("¿Prefieres el test completo?")}`
    });
  }
  page({
    path: "/tests/",
    title: "Tests políticos por tema: vivienda, inmigración, impuestos y más · Mirada Política",
    desc: "Tests cortos de 6 o 7 preguntas sobre vivienda, inmigración, impuestos y economía, sanidad, energía o territorio para comparar tus ideas con las candidaturas del 29N.",
    crumbs: [{ name: "Tests por tema", url: `${SITE}tests/` }],
    body: `<header class="sp-head"><p class="label">Elecciones generales del 29 de noviembre de 2026</p><h1 class="h1">Tests políticos por tema</h1>
  <p class="lede">¿Solo te interesa un asunto? Responde unas pocas preguntas sobre él y mira con qué candidaturas de tu provincia coincides. Después puedes seguir con el test completo sin perder tus respuestas.</p></header>
<ul class="sp-cards">${topicEntries.map(([k, t]) => `<li><a href="/tests/${k}/"><span><b>Test de ${esc(t.label.toLowerCase())}</b><span class="small muted">${t.ids.length} preguntas · 2 minutos</span></span></a></li>`).join("")}</ul>
${cta("O responde el test completo")}`
  });

  // ── Confianza (T8): sobre el proyecto y metodología
  // /correcciones/ ya no es pública (28 oct 2026): aviso sin indexar que lleva a /sobre/
  mkdirSync(`${OUT}/correcciones`, { recursive: true });
  writeFileSync(`${OUT}/correcciones/index.html`, `${head("Página trasladada · Mirada Política", "Esta página se ha trasladado a «Sobre el proyecto» del test político.", `<meta name="robots" content="noindex">\n<meta http-equiv="refresh" content="0; url=/sobre/">\n`, "/")}<body><main class="wrap"><h1>Página trasladada</h1><p><a href="/sobre/">Ir a «Sobre el proyecto»</a></p></main></body></html>\n`);
  page({
    path: "/sobre/",
    title: "Quién hace Mirada Política: responsable, financiación y correcciones",
    desc: "Quién está detrás de Mirada Política, por qué existe, cómo se financia, por qué es independiente y cómo se corrigen los errores.",
    crumbs: [{ name: "Sobre el proyecto", url: `${SITE}sobre/` }],
    body: `<header class="sp-head"><p class="label">Transparencia</p><h1 class="h1">Sobre el proyecto</h1>
  <p class="lede">Mirada Política es una web gratuita de información política de España: las noticias de la semana explicadas, el Gobierno, los partidos y sus líderes, y un test político para comparar tus ideas con las de las candidaturas. Neutral, con la fuente de cada dato, y no te dice a quién votar.</p></header>
<section aria-labelledby="h-nombre"><h2 class="h2" id="h-nombre">Mirada Política</h2><p>Desde la noche electoral del 29 de noviembre de 2026, la web se llama <b>Mirada Política</b> y está en ${esc(HOST)}. Es la misma web, con los mismos datos, las mismas reglas de neutralidad y el test político del 29N, que sigue disponible. Las direcciones antiguas de ${DOMINIO_ANTERIOR} llevan a la página equivalente.</p></section>
<section aria-labelledby="h-quien"><h2 class="h2" id="h-quien">Quién lo hace</h2><p>Responsable editorial: <b>David Rey</b>. Lo hace a título particular, sin vínculo con ningún partido, medio, empresa ni institución, y se financia con sus fondos propios. Escribe y revisa las noticias de «La semana en política» y comprueba cada fuente antes de enlazarla.</p></section>
<section aria-labelledby="h-porque"><h2 class="h2" id="h-porque">Por qué existe</h2><p>Porque es difícil saber qué propone cada partido en cada tema. El test reúne las posturas de las candidaturas, explica el contexto de cada pregunta de forma neutral y enlaza las fuentes para que cualquiera pueda comprobarlas.</p></section>
<section aria-labelledby="h-dinero"><h2 class="h2" id="h-dinero">Cómo se financia</h2><p>Es gratuito y no tiene publicidad. No tiene financiación externa: lo ha pagado su autor con su propio dinero. Si quieres apoyarlo, aportar es opcional y no cambia ningún resultado. No recibe dinero de partidos ni de instituciones.</p></section>
<section aria-labelledby="h-indep"><h2 class="h2" id="h-indep">Independencia y privacidad</h2><ul class="dots"><li>Las mismas reglas para todas las candidaturas: posturas de 1 a 5 basadas en programas, votaciones, leyes y declaraciones, marcadas como «estimadas» cuando no hay una fuente directa.</li><li>Sin registro ni cookies. Tus respuestas se quedan en tu navegador; el contador de visitas no registra lo que respondes.</li><li>No es una encuesta ni una recomendación de voto.</li></ul></section>
<section aria-labelledby="h-corr"><h2 class="h2" id="h-corr">Cómo se corrigen los errores</h2><p>Cada postura tiene un enlace «¿Ves un error?» que abre un correo con la pregunta y el partido. Cada aviso se revisa con fuentes y, si hay que cambiar algo, se corrige la postura y su fuente. Contacto: <a href="mailto:test29n.es@gmail.com?subject=${encodeURIComponent("Mirada Política")}">escribe un correo</a>.</p>
<p class="small muted">Más detalles en la <a href="/metodologia/">metodología</a> y en la página de <a href="/prensa/">prensa</a>.</p></section>`
  });
  const M = METH, pN = (pid) => esc(P[pid]?.name || pid);
  const pctN = (a, b) => Math.round((a / b) * 100);
  page({
    path: "/metodologia/",
    title: "Metodología del test político: cómo se calcula y sus límites",
    desc: "Cómo calcula el test político de Mirada Política tu coincidencia con cada candidatura, con pruebas reproducibles: perfiles que imitan a cada partido, perfiles aleatorios, sesgo hacia el centro y posturas con fuente por partido.",
    crumbs: [{ name: "Metodología", url: `${SITE}metodologia/` }],
    body: `<header class="sp-head"><p class="label">Transparencia</p><h1 class="h1">Metodología</h1>
  <p class="lede">Cómo se calcula tu coincidencia, cómo lo comprobamos y qué límites tiene. Las cifras de esta página las genera un programa con el mismo cálculo que usa el test (datos del ${esc(fmtDate(M.datos))}).</p></header>
<section aria-labelledby="h-calc"><h2 class="h2" id="h-calc">Cómo se calcula</h2><ul class="dots"><li>Cada candidatura tiene una postura de 1 a 5 en cada una de las ${M.preguntas} preguntas. Las estimadas pesan menos que las documentadas, y si no conocemos una postura no se inventa.</li><li>Tu coincidencia con cada candidatura compara tus respuestas con sus posturas, pregunta a pregunta. Las preguntas que marcas como importantes y las áreas que eliges como prioritarias pesan más; «ni de acuerdo ni en desacuerdo» pesa menos.</li><li>Solo se comparan las candidaturas que se presentan en tu provincia.</li></ul></section>
<section aria-labelledby="h-imit"><h2 class="h2" id="h-imit">Prueba 1: responder como cada partido</h2><p>Si alguien responde exactamente como una candidatura (y «ni de acuerdo ni en desacuerdo» donde no conocemos su postura), esa candidatura sale primera en <b>${M.imitacion.primero} de ${M.imitacion.total}</b> casos, cada una en una provincia donde se presenta.</p></section>
<section aria-labelledby="h-rand"><h2 class="h2" id="h-rand">Prueba 2: perfiles aleatorios y sesgo hacia el centro</h2><p>Con ${M.aleatorios.n} perfiles de respuestas al azar en la provincia de Madrid, la coincidencia media con la primera candidatura es del ${M.aleatorios.mediaPrimero} % y la distancia media con la segunda, de ${String(M.aleatorios.mediaDistancia).replace(".", ",")} puntos porcentuales. Las que más veces salen primeras son:</p>
<ol class="dots">${M.aleatorios.ganadores.slice(0, 5).map((g) => `<li>${pN(g.pid)}: ${g.n} de ${M.aleatorios.n} (${pctN(g.n, M.aleatorios.n)} %)</li>`).join("")}</ol>
<p class="small"><b>Estos porcentajes no son una encuesta ni miden intención de voto:</b> salen de respuestas generadas al azar por un programa.</p>
<p>Un perfil que responde «ni de acuerdo ni en desacuerdo» a todo coincide sobre todo con ${M.neutral.slice(0, 3).map((x) => `${pN(x.pid)} (${x.pct} %)`).join(", ")}.</p>
<p><b>Qué significa:</b> las respuestas al azar se compensan y quedan cerca del punto medio de la escala (3), así que tienden a coincidir más con las candidaturas cuyas posturas están más cerca de ese punto medio. No es una preferencia del test: es un efecto habitual de los cálculos por distancias. Por eso mostramos la solidez del resultado y las coincidencias y discrepancias concretas, no solo un porcentaje.</p></section>
<section aria-labelledby="h-pos"><h2 class="h2" id="h-pos">Posturas con fuente, por candidatura</h2><div class="sim-table-wrap"><table class="sim-table"><thead><tr><th>Candidatura</th><th>Conocidas</th><th>Estimadas</th><th>Documentadas con fuente</th><th>Estimadas con enlace de referencia</th></tr></thead><tbody>${M.posturas.map((r) => { const inf = B.questions.filter((q) => q.src?.[r.pid] && q.est.includes(r.pid)).length; return `<tr><td>${pN(r.pid)}</td><td>${r.conocidas}</td><td>${r.estimadas}</td><td>${r.conFuente - inf}</td><td>${inf}</td></tr>`; }).join("")}</tbody></table></div><p class="small muted">Documentada con fuente: la fuente enlazada recoge la postura de esa candidatura; su tipo se indica en cada caso (programa propio o de la coalición con la que concurrió, votación, decisión de gobierno, declaración o información de prensa), así que no toda es un documento del propio partido. Estimada con enlace de referencia: inferencia apoyada en un documento que no basta para documentarla; pesa como estimada.${srcTypes} Sin enlace: documentada sin fuente pregunta a pregunta, o desconocida (no se rellena). Total: ${srcSplit(SRCX.dir, SRCX.inf)}. ${covText()}</p></section>
<section aria-labelledby="h-lim"><h2 class="h2" id="h-lim">Límites</h2><ul class="dots">${B.questions.filter((q) => q.noscore).map((q) => `<li><b>Pregunta sin peso: ${esc(q.id)} («${esc(q.short)}»).</b> ${esc(q.noscore)} <a href="/preguntas/${q.id.toLowerCase()}/">Ver la pregunta y sus fuentes</a>.</li>`).join("")}<li>Las posturas resumen en una cifra de 1 a 5 posiciones que a veces tienen matices; por eso cada una lleva su justificación y su fuente cuando la hay.</li><li>${(() => { const n = live.filter((pid) => PROG[pid]).length; return n === live.length ? "Todas las candidaturas han publicado su programa para el 29N; cada postura cita su fuente." : `${n} de ${live.length} candidaturas han publicado su programa para el 29N (<a href="/programas/">ver cuáles</a>). Para las demás usamos sus programas de 2023, votaciones, leyes y declaraciones, y las actualizamos cuando salen.`; })()}</li><li>Los partidos pequeños tienen más posturas estimadas.</li><li>«Documentada» sin enlace significa que la postura se basa en programas, votaciones o declaraciones conocidos, pero aún sin una fuente enlazada pregunta a pregunta; seguimos enlazándolas, empezando por los partidos con más votos.</li><li>El test no mide la confianza en los candidatos, la gestión ni el voto útil: solo la coincidencia de ideas.</li></ul>
<p class="small muted" id="como-calculamos"><b>Cómo calculamos las cifras: método y datos abiertos.</b> Las genera un programa con el mismo cálculo que usa el test; es público y cualquiera puede revisarlo y repetir las pruebas. <a href="https://github.com/menendezpeoe-maker/menendezpeoe-maker.github.io/blob/fuente/qa/metodologia.mjs" rel="noopener">Ver el programa del cálculo (metodologia.mjs)</a> · <a href="/datos/">Descargar los datos abiertos</a></p></section>
${cta("Haz el test")}`
  });

  // ── Glosario electoral
  page({
    path: "/glosario/",
    title: "Glosario electoral del 29N: términos explicados · Mirada Política",
    desc: "Qué es la ley D'Hondt, la barrera del 3 %, el voto en blanco, la jornada de reflexión o la investidura: explicados de forma sencilla y con su base legal.",
    crumbs: [{ name: "Glosario", url: `${SITE}glosario/` }],
    body: `<header class="sp-head"><p class="label">Elecciones generales del 29 de noviembre de 2026</p><h1 class="h1">Glosario electoral</h1>
  <p class="lede">Los términos que más se oyen en campaña, explicados en pocas palabras y con el artículo de la ley que los regula.</p></header>
<dl class="gloss">${GLOSARIO.map((g) => `<div id="${slug(g.t)}"><dt>${esc(g.t)}</dt><dd>${esc(g.d)} <span class="small muted">(<a href="${g.f[0]}" target="_blank" rel="noopener noreferrer">${esc(g.f[1])}</a>)</span></dd></div>`).join("")}</dl>
<p class="small muted">Más información práctica en <a href="/votar/">Cómo votar el 29N</a>, el <a href="/calendario/">calendario electoral</a> y el <a href="/escanos/">simulador de escaños</a>. Y cómo funcionan la investidura, la moción de censura o las leyes en <a href="/explicado/">Explicado en 1 minuto</a>.</p>
${cta("Pon a prueba tus ideas")}`
  });

  // ── Explicado en 1 minuto: cómo funcionan las instituciones, paso a paso y con el artículo que lo regula (src/explicadores.src.mjs)
  const exSrc = (src) => src.map(([l, u]) => `<a href="${u}" target="_blank" rel="noopener noreferrer">${esc(l)}</a>`).join(" · ");
  page({
    path: "/explicado/",
    title: "Explicado en 1 minuto: investidura, moción de censura, D'Hondt… · Mirada Política",
    desc: "Cómo funcionan la investidura, la moción de censura, la cuestión de confianza, la ley D'Hondt, las leyes, los decretos-ley y los presupuestos, paso a paso y con su artículo.",
    crumbs: [{ name: "Explicado en 1 minuto", url: `${SITE}explicado/` }],
    body: `<header class="sp-head"><p class="label">Política española, sin tecnicismos</p><h1 class="h1">Explicado en 1 minuto</h1>
  <p class="lede">Lo que pasa después de votar: cómo se elige al presidente, cómo se hace una ley o cuándo puede haber elecciones anticipadas. Paso a paso y con el artículo de la ley que lo regula.</p></header>
<ul class="sp-cards ex-cards">${EXPLICADORES.map(([id, t, sub, , , k]) => `<li><a href="/explicado/${id}/"><span><b>${esc(t)}</b><span class="small muted">${esc(sub)} · ${esc(k)}</span></span></a></li>`).join("")}</ul>
<p class="small muted">Más términos en el <a href="/glosario/">glosario electoral</a>.</p>
${cta("Pon a prueba tus ideas")}`
  });
  EXPLICADORES.forEach(([id, t, sub, , steps, k, src], i) => {
    const nx = EXPLICADORES[(i + 1) % EXPLICADORES.length];
    page({
      path: `/explicado/${id}/`,
      title: /^Cómo/.test(t) ? `${t}, explicado en 1 minuto · Mirada Política` : `${t}: cómo funciona, explicado en 1 minuto · Mirada Política`,
      desc: `${sub}: ${steps[0]}`.slice(0, 158),
      crumbs: [{ name: "Explicado en 1 minuto", url: `${SITE}explicado/` }, { name: t, url: `${SITE}explicado/${id}/` }],
      ld: { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: [{ "@type": "Question", name: /^Cómo/.test(t) ? `¿${t}?` : `${t}: ¿cómo funciona?`, acceptedAnswer: { "@type": "Answer", text: steps.join(" ") } }] },
      body: `<header class="sp-head"><p class="label"><a href="/explicado/">Explicado en 1 minuto</a> · ${i + 1} de ${EXPLICADORES.length}</p><h1 class="h1">${esc(t)}</h1>
  <p class="lede">${esc(sub)}.</p></header>
<p class="ex-key"><b>${esc(k)}</b></p>
<ol class="ex-steps">${steps.map((x) => `<li>${esc(x)}</li>`).join("")}</ol>
<p class="small muted">Fuente: ${exSrc(src)}.${id === "ley-dhondt" ? ' Pruébalo con el <a href="/escanos/">simulador de escaños</a>.' : ""}</p>
<p><a class="btn" href="/explicado/${nx[0]}/">Siguiente: ${esc(nx[1])} →</a></p>
${cta("Pon a prueba tus ideas")}`
    });
  });

  // ── Noticias de «La semana»: una página permanente por noticia y el archivo por semanas (noticias.mjs)
  // Desde el 22 dic 2026 las dibuja la aplicación (mirada.mjs, con el mismo diseño que el resto de la web); aquí solo se
  // registran las URL nuevas en src/noticias-urls.json. Las de Quién es quién y Elecciones 2027, también en mirada.mjs.
  noticias({ write: true });

  // ── Índices
  page({
    path: "/partidos/",
    title: "Partidos y candidaturas del 29N: sus posturas, tema a tema · Mirada Política",
    desc: `Qué proponen las ${live.length} candidaturas de las elecciones generales del 29 de noviembre de 2026 en vivienda, impuestos, inmigración, sanidad y otros temas, con fuentes.`,
    crumbs: [{ name: "Partidos", url: `${SITE}partidos/` }],
    body: `<header class="sp-head"><p class="label">Elecciones generales del 29 de noviembre de 2026</p><h1 class="h1">Las candidaturas y sus posturas</h1>
  <p class="lede">Qué piensa cada candidatura sobre las ${B.questions.length} cuestiones del test político, con sus propuestas destacadas y las fuentes de sus posturas. ¿Han publicado ya su programa? Consulta los <a href="/programas/">programas electorales del 29N</a>.</p></header>
${cta("¿Con cuál coincides más?")}
<ul class="sp-cards">${live.map((pid) => { const p = P[pid]; return `<li><a href="/partidos/${pid}/">${logo(pid)}<span><b>${esc(p.name)}</b><span class="small muted">${esc(p.tag)} · ${esc(scopeText(p))}</span></span></a></li>`; }).join("")}</ul>
${(() => { // Candidaturas proclamadas en el BOE que no están en el test (sin posturas verificadas): agrupadas por siglas
  const key = (c) => (c.match(/\(([^()]+)\)\s*$/)?.[1] || c).normalize("NFD").replace(/[\u0300-\u036f.]/g, "").toUpperCase().trim();
  const g = new Map(); Object.entries(CANDS.provs).forEach(([prov, l]) => l.filter((c) => !c.pid).forEach((c) => { const k = key(c.c); if (!g.has(k)) g.set(k, { n: c.c, l: [] }); g.get(k).l.push({ prov, cab: c.cab }); }));
  const o = [...g.values()].sort((a, b) => b.l.length - a.l.length || a.n.localeCompare(b.n, "es"));
  if (!o.length) return "";
  const nm = (n) => n.replace(/\s*\([^()]+\)\s*$/, "").toLowerCase().replace(/(^|[\s-])(\p{L})/gu, (m, a, b) => a + b.toUpperCase()).replace(/\b(De|Del|La|Las|Los|El|Y|Para|En|Al|Con)\b/g, (w) => w.toLowerCase());
  const sig = (n) => n.match(/\(([^()]+)\)\s*$/)?.[1] || "";
  return `<section class="sp-sec" aria-labelledby="otras-h"><h2 class="h2" id="otras-h">Otras ${o.length} candidaturas proclamadas</h2>
<p class="small muted">También se presentan en alguna provincia, según la ${`<a href="${CANDS.fuente.url}" target="_blank" rel="noopener noreferrer">proclamación del BOE del ${fmtDate(CANDS.fuente.fecha)}</a>`}, pero no están en el test porque no hay posturas suyas verificables en las 107 preguntas. Se listan con su cabeza de lista para que puedas conocerlas igual.</p>
<ul class="otras">${o.map((x) => `<li><b>${esc(nm(x.n))}</b>${sig(x.n) && sig(x.n).toLowerCase() !== nm(x.n).toLowerCase() ? ` <span class="small muted">(${esc(sig(x.n))})</span>` : ""}<span class="small">${x.l.length === 1 ? "1 provincia" : `${x.l.length} provincias`}: ${x.l.map((y) => `<a href="/provincias/${y.prov}/">${esc(provName[y.prov])}</a> <span class="muted">· ${esc(y.cab)}</span>`).join("; ")}</span></li>`).join("")}</ul></section>`; })()}
${PD.order.some((pid) => P[pid].out) ? `<p class="small muted">Han anunciado que no se presentan: ${PD.order.filter((pid) => P[pid].out).map((pid) => `<a href="/partidos/${pid}/">${esc(P[pid].name)}</a>`).join(", ")}.</p>` : ""}`
  });
  // ── Debates y entrevistas del 29N: agenda (por fecha) y archivo de emitidos (el más reciente primero), con fuente (src/debates.src.mjs)
  const dbRev = fmtDate(DEBATES.revisado);
  const dbToday = new Intl.DateTimeFormat("en-CA", { timeZone: "Europe/Madrid" }).format(new Date());  // AAAA-MM-DD en Madrid, al generar
  const DB_EST = { propuesta: "Propuesta", confirmado: "Confirmado", emitido: "Emitido" }, DB_TIPO = { debate: "Debate", entrevista: "Entrevista" };
  const DB_GRAB = { completa: "grabación completa", programa: "programa emitido", fragmento: "fragmento" };
  const WD = ["domingo", "lunes", "martes", "miércoles", "jueves", "viernes", "sábado"];
  const dbFecha = (d) => d.fecha ? `${WD[new Date(d.fecha + "T12:00:00Z").getUTCDay()]} ${fmtDate(d.fecha).replace(/ de 2026$/, "")}` : (d.fechaTexto || "Por confirmar");
  const pc = (x) => x ? esc(x) : '<span class="muted">Por confirmar</span>';
  // Partidos que participan (campo opcional «partidos»): enlace a su ficha con posturas y fuentes; si son dos y hay comparativa, «Comparar»
  for (const d of DEBATES.lista) for (const pid of d.partidos || []) if (!P[pid]) throw new Error(`Debate ${d.id}: partido desconocido ${pid}`);
  const dbPair = (d) => { const x = d.partidos || []; if (x.length !== 2) return ""; const f = PAIRS.find(([a, b]) => (a === x[0] && b === x[1]) || (a === x[1] && b === x[0])); return f ? pairPath(f[0], f[1]) : ""; };
  const dbParts = (d) => (d.partidos || []).length ? `<p class="db-parts"><span class="db-parts-l">${d.partidos.length === 1 ? "Sus posturas, con fuente" : "Posturas de cada partido, con fuente"}</span> ${d.partidos.map((pid) => `<a class="db-party" href="/partidos/${pid}/"><i style="background:${P[pid].color}" aria-hidden="true"></i>${esc(P[pid].name)}</a>`).join(" ")}</p>` : "";
  // Buscador (19 nov, petición del titular): texto plano por ficha en data-q (sin acentos) y posición por fecha en data-o
  const dbFold = (s) => String(s || "").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "").replace(/\s+/g, " ").trim();
  const dbKeys = (d) => dbFold([DB_TIPO[d.tipo], d.titulo, d.medio, d.organiza, d.ambito, d.participantes, d.contexto, dbFecha(d), ...(d.partidos || []).flatMap((pid) => [P[pid].name, P[pid].ab])].join(" "));
  const dbRow = (d, o) => { const g = d.grabacion, late = d.estado !== "emitido" && d.fecha && d.fecha < dbToday;
    return `<li class="db-item db-${esc(d.tipo)}" id="${esc(d.id)}" data-o="${o}" data-q="${esc(dbKeys(d))}"><div class="db-head"><p class="db-tags"><span class="db-kind">${DB_TIPO[d.tipo]}</span><span class="pg-tag${d.estado === "propuesta" ? "" : " ok"}">${late ? "Por comprobar si se celebró" : DB_EST[d.estado]}</span>${g ? `<span class="db-rec">${g.formato === "audio" ? "Audio" : "Vídeo"} · ${DB_GRAB[g.alcance]}</span>` : ""}</p><h3 class="h3">${esc(d.titulo)}</h3></div>
    <dl class="db-facts"><div><dt>Fecha</dt><dd>${esc(dbFecha(d).replace(/^./, (c) => c.toUpperCase()))}${d.hora ? `, ${esc(d.hora)} h (hora peninsular)` : d.estado === "emitido" ? "" : ' <span class="muted">· hora por confirmar</span>'}</dd></div><div><dt>Medio</dt><dd>${esc(d.medio)}</dd></div>${d.organiza ? `<div><dt>Organiza</dt><dd>${esc(d.organiza)}</dd></div>` : ""}<div><dt>Ámbito</dt><dd>${esc(d.ambito)}</dd></div><div class="db-wide"><dt>Participantes</dt><dd>${esc(d.participantes)}</dd></div>${d.estado !== "emitido" ? `<div><dt>Dónde verlo</dt><dd>${pc(d.donde)}</dd></div>` : ""}</dl>
    <p class="db-ctx">${esc(d.contexto)}</p>
    ${dbParts(d)}
    ${g || dbPair(d) ? `<p class="db-btns">${g ? `<a class="btn btn-primary btn-sm" href="${esc(g.url)}" target="_blank" rel="noopener noreferrer">${g.alcance === "fragmento" ? (g.formato === "audio" ? "Escuchar extracto" : "Ver extracto") : g.formato === "audio" ? "Escuchar" : "Ver grabación"}<span class="sr">: ${esc(d.titulo)} (se abre en otra pestaña)</span></a>` : ""}${dbPair(d) ? `<a class="btn btn-ghost btn-sm db-cmp" href="${dbPair(d)}">Comparar ${esc(P[d.partidos[0]].ab)} y ${esc(P[d.partidos[1]].ab)}</a>` : ""}</p>` : ""}
    <p class="small muted">Comprobado el ${esc(fmtDate(d.verificado))} · Fuente: ${d.fuentes.map(([u, l]) => `<a href="${esc(u)}" target="_blank" rel="noopener noreferrer">${esc(l)}</a>`).join(" · ")}</p></li>`; };
  // 24 nov: las fichas con fecha pasada que aún no son «emitido» (falta la grabación) salen de «Próximos» a su propio bloque
  const dbLate = (d) => d.estado !== "emitido" && d.fecha && d.fecha < dbToday;
  const dbNext = DEBATES.lista.filter((d) => d.estado !== "emitido").sort((a, b) => (a.fecha || "9999").localeCompare(b.fecha || "9999") || (a.hora || "99").localeCompare(b.hora || "99"));
  const dbPast = DEBATES.lista.filter((d) => d.estado === "emitido").sort((a, b) => b.fecha.localeCompare(a.fecha) || (b.hora || "").localeCompare(a.hora || ""));
  const dbHeld = dbNext.filter(dbLate).reverse(); dbNext.splice(0, dbNext.length, ...dbNext.filter((d) => !dbLate(d)));
  const dbSnip = dbNext.filter((d) => d.tipo === "debate" && d.ambito === "Estatal" && d.fecha && d.fecha >= dbToday).slice(0, 2)
    .map((d) => `${+d.fecha.slice(8)} ${["ene", "feb", "mar", "abr", "may", "jun", "jul", "ago", "sep", "oct", "nov", "dic"][+d.fecha.slice(5, 7) - 1]}${d.hora ? ` (${d.hora} h)` : ""}, ${d.titulo.replace(/^./, (c) => c.toLowerCase())}`);
  const dbN = (t) => DEBATES.lista.filter((d) => d.tipo === t).length;
  // Orden por importancia (por defecto; 19 nov, petición del titular). Criterio objetivo y igual para todas las candidaturas,
  // solo con datos de la ficha: 1) ámbito estatal antes que autonómico o de circunscripción; 2) debate antes que entrevista;
  // 3) más candidaturas que participan (campo «partidos»); a igualdad, por fecha (sort estable sobre el orden por fecha).
  const dbImp = (a, b) => (b.ambito === "Estatal") - (a.ambito === "Estatal") || (b.tipo === "debate") - (a.tipo === "debate") || (b.partidos || []).length - (a.partidos || []).length;
  const dbList = (L) => [...L].sort(dbImp).map((d) => dbRow(d, L.indexOf(d))).join("");
  mkdirSync(`${OUT}/debates`, { recursive: true });
  writeFileSync(`${OUT}/debates/debates.js`, `// /debates/: buscador y orden (importancia o fecha). Todo en el navegador; no guarda ni envía nada.
(() => {
  const q = document.getElementById("db-q"), ord = document.getElementById("db-ord"), out = document.getElementById("db-n"), none = document.getElementById("db-none");
  const box = document.getElementById("db-tools"), lists = [...document.querySelectorAll(".db-sec .db-list")];
  if (!q || !ord || !lists.length) return; box.hidden = false;
  const fold = (s) => s.toLowerCase().normalize("NFD").replace(/[\\u0300-\\u036f]/g, "").replace(/\\s+/g, " ").trim();
  const imp = lists.map((ul) => [...ul.children]);  // orden por importancia, tal como llega del servidor
  const run = () => {
    const t = fold(q.value).split(" ").filter(Boolean); let n = 0;
    lists.forEach((ul, i) => {
      const rows = ord.value === "fecha" ? [...imp[i]].sort((a, b) => a.dataset.o - b.dataset.o) : imp[i];
      let k = 0; for (const li of rows) { const ok = t.every((w) => li.dataset.q.includes(w)); li.hidden = !ok; if (ok) k++; ul.appendChild(li); }
      ul.closest(".db-sec").hidden = t.length > 0 && !k; n += k;
    });
    none.hidden = n > 0;
    out.textContent = t.length ? \`\${n} \${n === 1 ? "resultado" : "resultados"}.\` : "";
  };
  q.addEventListener("input", run); ord.addEventListener("change", run);
  document.getElementById("db-clear").addEventListener("click", () => { q.value = ""; ord.value = "imp"; run(); q.focus(); });
  const h = new URLSearchParams(location.search).get("q"); if (h) q.value = h;
  run();
})();
`);
  page({
    path: "/debates/",
    title: "Debates electorales 29N: fechas, horarios y dónde verlos",
    // Lo que se busca va delante: los próximos debates de ámbito estatal con fecha (salen de los datos, en orden de fecha)
    desc: `${dbSnip.length ? `Próximos debates: ${dbSnip.join("; ")}. ` : ""}Agenda con hora, cadena y participantes, y grabaciones de los ya emitidos con su fuente.`,
    crumbs: [{ name: "Debates y entrevistas", url: `${SITE}debates/` }],
    body: `<header class="sp-head"><p class="label">Elecciones generales del 29 de noviembre de 2026</p><h1 class="h1">Debates y entrevistas del 29N</h1>
  <p class="lede">La agenda de debates de la campaña y el archivo de debates y entrevistas ya emitidos, con su grabación cuando la cadena la publica. Cada dato lleva su fuente; lo que no se ha anunciado aparece «por confirmar».</p></header>
<p class="pg-sum">Revisado el ${esc(dbRev)} · ${dbN("debate")} debates y ${dbN("entrevista")} entrevistas · <a href="#h-db-next">Próximos (${dbNext.length})</a> · ${dbHeld.length ? `<a href="#h-db-held">Fecha pasada, sin grabación (${dbHeld.length})</a> · ` : ""}<a href="#h-db-past">Ya emitidos (${dbPast.length})</a></p>
<p class="small muted" id="db-orden">Ordenados por importancia: primero los de ámbito estatal; después, los debates antes que las entrevistas, y los que reúnen más candidaturas. A igualdad, por fecha. El orden no depende de qué partidos participan ni de audiencias. <a href="#h-db-crit">Criterios</a></p>
<div class="pg-tools" id="db-tools" role="search" hidden><label class="pg-f"><span>Buscar un debate o entrevista</span><input type="search" id="db-q" autocomplete="off" spellcheck="false" placeholder="Ej.: Feijóo, vivienda, Galicia, RTVE"></label><label class="pg-f"><span>Ordenar</span><select id="db-ord"><option value="imp">Por importancia</option><option value="fecha">Por fecha</option></select></label><button type="button" class="btn btn-ghost btn-sm" id="db-clear">Borrar búsqueda</button><p class="small muted pg-n" id="db-n" role="status" aria-live="polite"></p></div>
<p class="small" id="db-none" hidden>Ningún debate ni entrevista coincide. Prueba con el nombre de un partido, un candidato, una cadena o una comunidad.</p>
<style>/* Solo en esta página (así no pesa en la portada) */ .db-list { list-style: none; margin: 0; padding: 0; display: grid; gap: 12px; } .db-item { display: grid; gap: 10px; padding: 16px 18px; background: var(--sheet); border: 1px solid var(--rule); border-radius: var(--r2); min-width: 0; } .db-head { display: grid; gap: 6px; } .db-head .h3 { margin: 0; } .db-tags { display: flex; flex-wrap: wrap; gap: 6px; margin: 0; align-items: center; } .db-kind { font-size: 12.5px; font-weight: 800; letter-spacing: .06em; text-transform: uppercase; color: var(--ink); } .db-rec { display: inline-block; padding: 2px 9px; border-radius: 999px; border: 1px solid var(--ink); font-size: 12.5px; font-weight: 700; color: var(--ink); } .db-facts { display: grid; gap: 6px 18px; margin: 0; grid-template-columns: 1fr; } @media (min-width: 640px) { .db-facts { grid-template-columns: repeat(2, minmax(0, 1fr)); } .db-facts .db-wide { grid-column: 1 / -1; } } .db-facts div { display: grid; gap: 1px; min-width: 0; } .db-facts dt { font-size: 14px; font-weight: 700; color: var(--ink-2); letter-spacing: .02em; } .db-facts dd { margin: 0; overflow-wrap: anywhere; } .db-ctx { margin: 0; } .db-btns { margin: 0; } .db-btns .btn { min-height: 44px; white-space: normal; text-align: center; } .db-sec { display: grid; gap: 12px; margin-top: 8px; } .db-parts { display: flex; flex-wrap: wrap; gap: 6px 8px; align-items: center; margin: 0; } .db-parts-l { font-size: 14px; font-weight: 700; color: var(--ink-2); flex-basis: 100%; } .db-party { display: inline-flex; align-items: center; gap: 6px; min-height: 40px; padding: 4px 13px; border: 1px solid var(--rule); border-radius: 999px; color: var(--ink); font-size: 14.5px; font-weight: 600; text-decoration: none; } .db-party:hover, .db-party:focus-visible { border-color: var(--ink); } .db-party i { width: 10px; height: 10px; border-radius: 50%; flex: none; } .db-btns { display: flex; flex-wrap: wrap; gap: 8px; } .db-list > li[hidden], .db-sec[hidden] { display: none; }</style>
<section class="db-sec" aria-labelledby="h-db-next"><h2 class="h2" id="h-db-next">Próximos y por confirmar</h2>
${dbNext.length ? `<ul class="db-list">${dbList(dbNext)}</ul>` : `<p>No hay más debates anunciados.</p>`}</section>
${dbHeld.length ? `<section class="db-sec" aria-labelledby="h-db-held"><h2 class="h2" id="h-db-held">Fecha pasada, sin grabación todavía</h2>
<p class="small muted">Su fecha ya ha pasado, pero aún no hemos localizado la grabación oficial de la cadena. En cada ficha se indica lo que sabemos; cuando la grabación se publique, pasa a «Ya emitidos» con su enlace.</p>
<ul class="db-list">${dbList(dbHeld)}</ul></section>
` : ""}<section class="db-sec" aria-labelledby="h-db-past"><h2 class="h2" id="h-db-past">Ya emitidos</h2>
${dbPast.length ? `<ul class="db-list">${dbList(dbPast)}</ul>` : `<p>Aún no se ha emitido ninguno.</p>`}</section>
<section aria-labelledby="h-db-crit"><h2 class="h3" id="h-db-crit">Qué recogemos y cómo</h2><ul class="dots">
<li>Debates de cadenas estatales, autonómicas y locales, y entrevistas a cabezas de lista o portavoces en medios de amplia audiencia. El criterio es el mismo para todas las candidaturas; si falta alguno, escríbenos (<a href="/sobre/">contacto</a>).</li>
<li>Orden por importancia (el predeterminado): 1) ámbito estatal antes que autonómico o de circunscripción, porque afecta a todo el electorado; 2) debates antes que entrevistas, porque reúnen a varias candidaturas; 3) más candidaturas participantes antes que menos; a igualdad, por fecha (los próximos, el más cercano primero; los emitidos, el más reciente). Solo usa datos de cada ficha y es igual para todas las candidaturas. El buscador y «Por fecha» funcionan en tu navegador y no guardan nada.</li>
<li>«Confirmado» quiere decir que la cadena o el organizador han anunciado fecha y medio; «Propuesta», que aún no. La hora solo aparece cuando la ha anunciado la cadena, en hora peninsular.</li>
<li>«Grabación completa» solo cuando la cadena o el canal la publican entera; «programa emitido» es el programa tal como se emitió, sin afirmar que la entrevista no esté editada; «fragmento» es un extracto publicado por el medio, con su crónica.</li>
<li>El contexto resume de qué se habló según la fuente. No valoramos los debates ni decimos quién gana, y lo que se dice en una entrevista no cambia por sí solo las posturas del test: estas salen de programas, votaciones y declaraciones con fuente (<a href="/metodologia/">metodología</a>).</li>
<li>Los enlaces llevan a la web de cada medio; no incrustamos vídeos para que la página cargue rápido y no comparta datos con terceros.</li><li>Revisamos esta página a diario hasta el 27 de noviembre. El 28 (jornada de reflexión) y el 29 no se actualiza; lo de esos días se añadirá el 30.</li></ul></section>
${cta("Compara tus ideas con las candidaturas")}
<script src="/debates/debates.js" defer></script>`
  });

  // ── Programas electorales del 29N: estado de cada candidatura, con enlace oficial cuando existe
  const nPub = live.filter((pid) => PROG[pid]).length;
  // Búsqueda (nombre, sigla, nombres locales y cabeza de lista, sin tildes) y filtro por circunscripción: datos en cada fila,
  // filtrado en /programas/programas.js. Sin JS se ve la lista completa. Las circunscripciones salen de `scope` (proclamación del BOE).
  const fold = (s) => String(s || "").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
  const pgKeys = (pid) => fold([P[pid].name, P[pid].ab, P[pid].lead, ...Object.values(P[pid].local || {})].filter(Boolean).join(" · "));
  const pgProvs = (pid) => provList.filter((x) => runsIn(pid, x.id)).map((x) => x.id).join(" ");
  const progBtns = (pid, pub) => `<span class="pg-btns"><a class="btn btn-primary btn-sm" href="${esc(pub.url)}" target="_blank" rel="noopener noreferrer">Abrir programa oficial<span class="sr"> de ${esc(P[pid].name)} (se abre en otra pestaña)</span></a><a class="btn btn-ghost btn-sm" href="/partidos/${pid}/#h-pos">${progReviewed(pid) ? "Ver posturas revisadas" : "Ver sus posturas actuales"}<span class="sr"> de ${esc(P[pid].name)}</span></a></span>`;
  // Tres pasos por separado (petición de Codex, 14 nov): localizado, si es completo o un avance, y cuántas posturas ya se revisaron con él
  const progStages = (pid) => { const pub = PROG[pid], n = progReviewed(pid), k = B.questions.filter((q) => q.pos[pid]).length;
    return `<ul class="pg-steps small"><li><b>Localizado</b> en su web oficial</li><li><b>${pub.tipo === "avance" ? "Avance o documento breve" : "Programa completo"}</b>${pub.nota ? ` (${esc(pub.nota)})` : ""}</li><li><b>${n ? `${n} de ${k} posturas revisadas con él` : "Posturas aún sin revisar con él"}</b>${n ? "" : " (en cola; mientras, valen las fuentes anteriores)"}</li></ul>`; };
  const progRow = (pid) => { const p = P[pid], pub = PROG[pid], noList = PROGRAMAS.sinLista.includes(pid);
    return `<li data-q="${esc(pgKeys(pid))}" data-p="${pgProvs(pid)}" data-pub="${pub ? 1 : 0}"><a class="pg-party" href="/partidos/${pid}/">${logo(pid)}<span><b>${esc(p.name)}</b><span class="small muted">${esc(p.ab !== p.name ? `${p.ab} · ` : "")}${esc(scopeText(p))}</span></span></a><div class="pg-st">${pub
      ? `<span class="pg-tag ok">Publicado</span><span class="small">${esc(pub.titulo)}, ${esc(fmtDate(pub.fecha))}.</span>${progStages(pid)}${progBtns(pid, pub)}`
      : `<span class="pg-tag">Sin programa localizado</span>${noList ? `<span class="small">No figura en la proclamación de candidaturas al Congreso (<a href="${esc(PROGRAMAS.boe.url)}" target="_blank" rel="noopener noreferrer">${esc(PROGRAMAS.boe.label)}</a>).</span>` : `<span class="small"><a href="/partidos/${pid}/#h-pos">Ver sus posturas actuales</a></span>`}`}</div></li>`; };
  const pgKey = (pid) => { const d = PROG[pid].alta || PROG[pid].fecha; return d.length === 7 ? `${d}-00` : d; };
  const latest = live.filter((pid) => PROG[pid]).sort((a, b) => pgKey(b).localeCompare(pgKey(a)) || live.indexOf(a) - live.indexOf(b)).slice(0, 4);
  mkdirSync(`${OUT}/programas`, { recursive: true });
  writeFileSync(`${OUT}/programas/programas.js`, `// /programas/: búsqueda por nombre o sigla y filtro por circunscripción. Todo en el navegador; no guarda ni envía nada.
(() => {
  const q = document.getElementById("pg-q"), pr = document.getElementById("pg-prov"), out = document.getElementById("pg-n"), none = document.getElementById("pg-none");
  const box = document.getElementById("pg-tools"), rows = [...document.querySelectorAll("#pg-all > li")];
  if (!q || !pr || !rows.length) return; box.hidden = false;
  const fold = (s) => s.toLowerCase().normalize("NFD").replace(/[\\u0300-\\u036f]/g, "").trim();
  const run = () => {
    const t = fold(q.value), p = pr.value, name = p ? pr.options[pr.selectedIndex].text : "";
    let n = 0, pub = 0;
    for (const li of rows) { const ok = (!t || li.dataset.q.includes(t)) && (!p || li.dataset.p.split(" ").includes(p)); li.hidden = !ok; if (ok) { n++; pub += +li.dataset.pub; } }
    none.hidden = n > 0;
    const c = n === 1 ? "candidatura" : "candidaturas";
    out.textContent = !t && !p ? "" : p ? \`En \${name}: \${n} \${c}\${t ? " con ese nombre" : ""}, \${pub} con programa publicado.\` : \`\${n} \${c} \${n === 1 ? "coincide" : "coinciden"}, \${pub} con programa publicado.\`;
  };
  q.addEventListener("input", run); pr.addEventListener("change", run);
  document.getElementById("pg-clear").addEventListener("click", () => { q.value = ""; pr.value = ""; run(); q.focus(); });
  const h = new URLSearchParams(location.search).get("circ"); if (h && [...pr.options].some((o) => o.value === h)) pr.value = h;
  run();
})();
`);
  page({
    path: "/programas/",
    title: "Programas electorales del 29N: cuáles se han publicado · Mirada Política",
    desc: `Estado del programa electoral de cada candidatura del 29N: ${nPub ? `${nPub} publicados` : "ninguno publicado aún"}, con el enlace oficial y las posturas revisadas con él. Comprobado el ${progChecked}.`,
    crumbs: [{ name: "Programas electorales", url: `${SITE}programas/` }],
    ld: { "@context": "https://schema.org", "@type": "ItemList", name: "Programas electorales del 29N", itemListElement: live.map((pid, i) => ({ "@type": "ListItem", position: i + 1, name: `Programa electoral de ${P[pid].name}`, url: PROG[pid]?.url || `${SITE}partidos/${pid}/` })) },
    body: `<header class="sp-head"><p class="label">Elecciones generales del 29 de noviembre de 2026</p><h1 class="h1">Programas electorales del 29N</h1>
  <p class="lede">Qué candidaturas han publicado ya su programa para el 29N, con el enlace oficial. Cuando sale uno, revisamos con él las posturas de ese partido en el test. Hasta entonces, sus posturas salen de sus votaciones, declaraciones y documentos anteriores, con la fuente enlazada cuando la hay.</p></header>
<p class="pg-sum" id="pg-sum"><b>${nPub} de ${live.length}</b> candidaturas han publicado su programa · comprobado el ${esc(progChecked)}</p>
<p class="small muted">Las ${live.length} son las candidaturas que incluye el test, todas con lista proclamada en el <a href="${esc(PROGRAMAS.boe.url)}" target="_blank" rel="noopener noreferrer">BOE del 3 de noviembre</a>. Para cada programa indicamos por separado si lo hemos localizado, si es completo o un avance, y cuántas posturas del test ya se han revisado con él.</p>
${latest.length ? `<section aria-labelledby="h-pg-new" class="pg-new"><h2 class="h3" id="h-pg-new">Últimas incorporaciones</h2><ul class="pg-list">${latest.map((pid) => `<li><a class="pg-party" href="/partidos/${pid}/">${logo(pid)}<span><b>${esc(P[pid].name)}</b><span class="small muted">Publicado: ${esc(fmtDate(PROG[pid].fecha))}${PROG[pid].alta ? ` · en esta web desde el ${esc(fmtDate(PROG[pid].alta))}` : ""}</span></span></a><div class="pg-st">${progBtns(pid, PROG[pid])}</div></li>`).join("")}</ul></section>` : ""}
<style>/* Solo en esta página */ .pg-steps { list-style: none; margin: 4px 0 0; padding: 0; display: grid; gap: 2px; } .pg-steps li::before { content: "· "; }</style>
<section aria-labelledby="h-pg-all"><h2 class="h3" id="h-pg-all">Todas las candidaturas</h2>
<div class="pg-tools" id="pg-tools" role="search" hidden><label class="pg-f"><span>Buscar por nombre o sigla</span><input type="search" id="pg-q" autocomplete="off" spellcheck="false" placeholder="Ej.: PNV, Bildu, Frente Amplio"></label><label class="pg-f"><span>Circunscripción</span><select id="pg-prov"><option value="">Todas</option>${PD.regions.map((r) => `<optgroup label="${esc(r.name)}">${r.provs.map((x) => `<option value="${x.id}">${esc(x.name)}</option>`).join("")}</optgroup>`).join("")}</select></label><button type="button" class="btn btn-ghost btn-sm" id="pg-clear">Borrar filtros</button><p class="small muted pg-n" id="pg-n" role="status" aria-live="polite"></p></div>
<ul class="pg-list" id="pg-all">${[...live.filter((pid) => PROG[pid]), ...live.filter((pid) => !PROG[pid])].map(progRow).join("")}</ul>
<p class="small" id="pg-none" hidden>Ninguna candidatura coincide. Prueba con la sigla (por ejemplo, PSC o PNV) o quita el filtro de circunscripción.</p>
<p class="small muted">Por circunscripción se muestran las candidaturas que presentan lista allí según la proclamación definitiva (<a href="${esc(PROGRAMAS.boe.url)}" target="_blank" rel="noopener noreferrer">${esc(PROGRAMAS.boe.label)}</a>). Para ver los escaños y todas las listas, consulta <a href="/provincias/">Mi circunscripción</a>.</p></section>
<p class="small muted">Solo enlazamos el programa publicado por el propio partido, en su web o en PDF. Los partidos suelen publicarlo en las semanas previas a la campaña (del 13 al 27 de noviembre). Esta página se revisa a diario hasta el 23 de noviembre.</p>
${cta("Compara tus ideas con las de cada candidatura")}
<script src="/programas/programas.js" defer></script>`
  });
  page({
    path: "/temas/",
    title: "Los grandes temas de las elecciones del 29N, partido a partido · Mirada Política",
    desc: `Vivienda, impuestos, inmigración, sanidad, modelo territorial y más: ${B.questions.length} cuestiones con contexto neutral y la postura de cada partido para el 29N.`,
    crumbs: [{ name: "Temas", url: `${SITE}temas/` }],
    body: `<header class="sp-head"><p class="label">Elecciones generales del 29 de noviembre de 2026</p><h1 class="h1">Los temas del 29N, partido a partido</h1>
  <p class="lede">${B.areas.length} áreas y ${B.questions.length} cuestiones con contexto neutral y la postura de cada candidatura.</p></header>
${cta("Responde tú y compara")}
<ul class="sp-cards">${B.areas.map((a) => `<li><a href="/temas/${slug(a.name)}/"><span class="al">${esc(a.letter)}</span><span><b>${esc(a.name)}</b><span class="small muted">${B.questions.filter((q) => q.area === a.id).length} preguntas: ${esc(B.questions.filter((q) => q.area === a.id).slice(0, 3).map((q) => q.short.toLowerCase()).join(", "))}…</span></span></a></li>`).join("")}</ul>`
  });

  // ── Guía para votar y calendario oficial: solo datos de fuentes oficiales, con su enlace (src/votar.src.mjs)
  const srcA = (f) => `<a href="${esc(f.url)}" target="_blank" rel="noopener noreferrer">${esc(f.label)}</a>`;
  const reviewed = fmtDate(VOTAR.revisado);
  const officialNote = `<p class="small muted">Información de fuentes oficiales, revisada el ${esc(reviewed)}. Ante cualquier duda, prevalece lo que digan la Junta Electoral Central y el Ministerio del Interior. Esta información no sustituye a sus comunicaciones.</p>`;
  page({
    path: "/votar/",
    title: "Cómo votar el 29N: documentos, dónde votar y voto por correo · Mirada Política",
    desc: "Guía práctica para votar el 29N: quién puede votar, qué llevar, dónde te toca, voto por correo, desde el extranjero y accesible. Con enlaces oficiales.",
    crumbs: [{ name: "Cómo votar", url: `${SITE}votar/` }],
    body: `<header class="sp-head"><p class="label">Elecciones generales del 29 de noviembre de 2026</p><h1 class="h1">Cómo votar el 29N</h1>
  <p class="lede">Lo esencial para votar, explicado de forma sencilla y con el enlace a la fuente oficial de cada dato. Las fechas completas están en el <a href="/calendario/">calendario electoral</a>.</p></header>
<p class="note-box" role="note"><b>Las elecciones del 29 de noviembre ya se han celebrado.</b> Esta guía queda como referencia de cómo se votó. Los resultados están en <a href="/resultados/">Resultados del 29N</a> y el calendario de lo que viene, en el <a href="/calendario/">calendario electoral</a>.</p>
${officialNote}
<nav class="sp-toc small" aria-label="En esta página">${VOTAR.secciones.map((x) => `<a href="#${x.id}">${esc(x.titulo)}</a>`).join(" · ")}</nav>
${VOTAR.secciones.map((x) => `<section id="${x.id}" aria-labelledby="h-${x.id}"><h2 class="h2" id="h-${x.id}">${esc(x.titulo)}</h2>${x.pasos.map((t) => `<p>${esc(t)}</p>`).join("")}${x.fuentes.length ? `<p class="small muted">Fuente oficial: ${x.fuentes.map(srcA).join(" · ")}</p>` : ""}</section>`).join("")}
${cta("¿Aún no sabes con quién coincides?")}`
  });
  page({
    path: "/calendario/",
    title: "Calendario electoral del 29N: fechas oficiales · Mirada Política",
    desc: "Fechas oficiales del 29N: voto por correo, candidaturas, campaña, jornada de reflexión, votación y constitución de las Cortes, con su fuente.",
    crumbs: [{ name: "Calendario electoral", url: `${SITE}calendario/` }],
    body: `<header class="sp-head"><p class="label">Elecciones generales del 29 de noviembre de 2026</p><h1 class="h1">Calendario electoral del 29N</h1>
  <p class="lede">Las fechas del proceso, tal y como las fijan el real decreto de convocatoria y la normativa electoral. Cada una enlaza a su fuente oficial. Las que ya han pasado salen en gris; lo que viene ahora es el escrutinio general (4 a 7 de diciembre) y la constitución de las Cortes (23 de diciembre).</p></header>
${officialNote}
<ol class="cal">${VOTAR.calendario.map((c) => `<li${c.fecha <= "2026-11-29" ? ' class="past"' : ""}><time datetime="${esc(c.fecha)}">${esc(c.cuando)}</time><div><b>${esc(c.hito)}</b>${c.nota ? `<span class="small">${esc(c.nota)}</span>` : ""}<span class="small muted">Fuente: ${srcA(c.fuente)}${c.fuente2 ? ` · ${srcA(c.fuente2)}` : ""}</span></div></li>`).join("")}</ol>
<p class="small muted">Más detalles prácticos en <a href="/votar/">Cómo votar el 29N</a>. Fechas de los debates de la campaña en <a href="/debates/">Debates electorales del 29N</a>.</p>
${cta("Compara tus ideas con las candidaturas")}`
  });

  // ── Prensa y difusión
  const nSrc = B.questions.reduce((n, q) => n + Object.keys(q.src || {}).length, 0);
  const embed = `<a href="${SITE}" title="Mirada Política: información política de España y test político"><img src="${SITE}boton-test29n.png" alt="Haz el test político: ¿con qué partido coincides el 29N?" width="320" height="100"></a>`;
  const embedText = `<a href="${SITE}">Mirada Política</a>: información política de España, neutral y con fuentes, y un test político gratuito. Compara tus respuestas con las candidaturas de tu provincia, tema a tema.`;
  page({
    path: "/prensa/",
    title: "Prensa y difusión · Mirada Política",
    desc: "Información sobre Mirada Política para medios, creadores y docentes: qué es, cómo funciona, imágenes y un botón para enlazarla desde tu web.",
    crumbs: [{ name: "Prensa", url: `${SITE}prensa/` }],
    body: `<header class="sp-head"><p class="label">Para medios, creadores y docentes</p><h1 class="h1">Prensa y difusión</h1>
  <p class="lede">Mirada Política es una web gratuita e independiente de información política de España, con un test político para comparar tus ideas con las de las candidaturas. Puedes citarla, enlazarla y usar sus imágenes libremente.</p></header>
<section aria-labelledby="h-que"><h2 class="h2" id="h-que">En pocas palabras</h2>
<ul class="dots">
  <li><b>${B.questions.length} preguntas</b> en ${B.areas.length} áreas, cada una con contexto neutral: hechos, conceptos y los argumentos de ambos lados.</li>
  <li><b>${live.length} candidaturas</b> comparadas, con las que se presentan en la provincia de cada persona.</li>
  <li><b>Perfil en siete dimensiones</b> (economía, valores, libertades, modelo territorial, inmigración, Europa y medioambiente), no una sola escala izquierda-derecha.</li>
  <li><b>Explica su resultado</b>: qué respuestas pesan, en qué coincides y discrepas con cada partido y en qué se diferencian dos partidos parecidos.</li>
  <li><b>Transparente</b>: todas las posturas son públicas, las estimadas se marcan y ${nSrc} enlazan ya una fuente (programas, votaciones, decisiones de gobierno o declaraciones): ${srcSplit(SRCX.dir, SRCX.inf)}. ${covText()}</li>
  <li><b>Privado</b>: sin registro ni cookies. Las respuestas no salen del navegador de cada persona.</li>
  <li><b>Independiente</b>: sin vínculo con ningún partido ni institución. No es una recomendación de voto.</li>
</ul></section>
<section aria-labelledby="h-guia"><h2 class="h2" id="h-guia">Guía para votar y calendario</h2>
<p>Para acompañar una noticia o un vídeo sobre las elecciones: <a href="/votar/">Cómo votar el 29N</a> (documentos, dónde votar, voto por correo, desde el extranjero y accesible) y el <a href="/calendario/">calendario electoral</a>, con enlaces a las fuentes oficiales.</p></section>
<section aria-labelledby="h-desc"><h2 class="h2" id="h-desc">Descripción para citarlo</h2>
<p class="dinfo"><b>Corta:</b> Mirada Política, una web gratuita e independiente de información política de España: las noticias de la semana explicadas, el Gobierno, los partidos y un test político para comparar tus ideas con las candidaturas.</p>
<p class="dinfo"><b>Larga:</b> Mirada Política explica cada semana las noticias políticas de España con su fuente, sigue al Gobierno, los partidos y sus líderes, y ofrece un test político que plantea ${B.questions.length} cuestiones de la actualidad política española con contexto neutral y calcula, pregunta a pregunta, cuánto coinciden tus respuestas con las posturas de las candidaturas de tu provincia. Muestra tu perfil en siete dimensiones, explica qué respuestas pesan más y enlaza las fuentes de las posturas. Es gratuito, no pide registro y no guarda las respuestas fuera del navegador.</p></section>
<section aria-labelledby="h-img"><h2 class="h2" id="h-img">Imágenes</h2>
<p><a href="/og.png">Imagen de presentación (1200 × 630, PNG)</a> · <a href="/boton-test29n.png">Botón para enlazar (640 × 200, PNG)</a> · <a href="/icon-512.png">Logotipo (512 × 512, PNG)</a></p>
<p><img src="/boton-test29n.png" alt="Botón del test político" width="320" height="100" loading="lazy"></p></section>
<section aria-labelledby="h-embed"><h2 class="h2" id="h-embed">Enlázalo desde tu web o blog</h2>
<p>Copia este código y pégalo en tu web. Solo es un enlace con imagen: no carga ningún script ni recoge datos de tus lectores.</p>
<pre class="embed" tabindex="0"><code>${esc(embed)}</code></pre>
<p>O inserta el <b>mini test de 5 preguntas</b>, que funciona dentro de tu página sin cookies, sin guardar nada y sin enviar las respuestas a ningún sitio (<a href="/insertar/">ver cómo queda</a>):</p>
<pre class="embed" tabindex="0"><code>${esc(iframeCode)}</code></pre>
<p>O, si prefieres un enlace de texto:</p>
<pre class="embed" tabindex="0"><code>${esc(embedText)}</code></pre></section>
<section aria-labelledby="h-met"><h2 class="h2" id="h-met">Metodología y límites</h2>
<p>La coincidencia mide cuánto se parecen las respuestas de una persona a las posturas de cada partido; no es una probabilidad de voto ni una encuesta, y el test no publica resultados agregados. Las posturas se basan en programas electorales, votaciones y declaraciones; ${nPub} de ${live.length} candidaturas han publicado ya su programa del 29N (<a href="/programas/">ver programas</a>) y sus posturas se revisan con él. La metodología completa está en la sección «Cómo funciona» del test.</p></section>
${owner ? `<section aria-labelledby="h-con"><h2 class="h2" id="h-con">Contacto</h2><p>${owner.name ? `Responsable: ${esc(owner.name)}. ` : ""}${owner.email ? `Correo: <a href="mailto:${esc(owner.email)}">${esc(owner.email)}</a>.` : ""}</p></section>` : ""}
${cta("Pruébalo")}`
  });
  return urls;
}
