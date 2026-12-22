// Páginas estáticas con el diseño de la aplicación (petición del titular, 22 dic 2026: «todas las páginas indexadas con
// la estética de la web nueva»). Cada página de pages.mjs conserva su URL, título, descripción, canonical y datos
// estructurados, pero se sirve dentro de la aplicación (menú lateral, barra superior, barra inferior, tipografías y
// colores de Mirada Política): su contenido va en <template id="pg-src"> y la vista «pagina» lo dibuja en el marco.
// Los estilos del contenido (assets/papeleta.css) se acotan a .pg y toman los colores y letras de la aplicación.
// No se envuelven las páginas con código propio (simulador de escaños, debates, programas, insertar): siguen como estaban.
import { readFileSync, writeFileSync } from "node:fs";

// ── Acotar una hoja de estilos a .pg (sin dependencias: lector de bloques {} con @media/@supports anidados)
const SKIP_VARS = /^--(paper|sheet|sheet-2|ink|ink-2|ink-3|rule|rule-2|mark|mark-2|mark-ink|f-disp|f-ui|f-read|shadow|hl-ink|hl-top)$/;
function splitTop(s) { const out = []; let d = 0, cur = ""; for (const ch of s) { if (ch === "(" || ch === "[") d++; if (ch === ")" || ch === "]") d--; if (ch === "," && !d) { out.push(cur); cur = ""; } else cur += ch; } out.push(cur); return out.map((x) => x.trim()).filter(Boolean); }
function scopeSel(sel) {
  if (/data-theme="light"/.test(sel)) return null; // modo oscuro del sistema: lo decide la aplicación (.app.dark)
  if (/data-theme="dark"/.test(sel)) return sel.replace(/^:root\[data-theme="dark"\]|^html\[data-theme="dark"\]/, ".app.dark .pg");
  const m = /^(:root|html|body)(?![\w-])/.exec(sel);
  if (m) { const rest = sel.slice(m[0].length).replace(/^\s*>?\s*body\b/, ""); return ".pg" + rest; }
  return ".pg " + sel;
}
function scope(css, inDark = false) {
  let out = "", i = 0;
  css = css.replace(/\/\*[\s\S]*?\*\//g, "");
  while (i < css.length) {
    const ob = css.indexOf("{", i); if (ob < 0) break;
    const pre = css.slice(i, ob).trim();
    let d = 1, j = ob + 1; while (j < css.length && d) { if (css[j] === "{") d++; else if (css[j] === "}") d--; j++; }
    const inner = css.slice(ob + 1, j - 1);
    if (pre.startsWith("@")) {
      if (/^@(media|supports|container|layer)\b/.test(pre)) {
        const dark = /prefers-color-scheme:\s*dark/.test(pre);
        const sub = scope(inner, dark); if (sub.trim() && !dark) out += `${pre}{${sub}}`;
      } else if (!/^@font-face/.test(pre)) out += `${pre}{${inner}}`; // @keyframes y demás, tal cual
    } else if (!inDark) {
      const sels = splitTop(pre).map(scopeSel).filter(Boolean);
      if (sels.length) {
        let body = inner;
        if (sels.every((x) => x === ".pg" || x === ".app.dark .pg")) body = inner.split(";").filter((dcl) => { const k = dcl.split(":")[0].trim(); return !SKIP_VARS.test(k); }).join(";");
        if (body.trim()) out += `${sels.join(",")}{${body}}`;
      }
    }
    i = j;
  }
  return out;
}
// Colores, letras y fondos de la aplicación dentro del contenido de las páginas
const PUENTE = `.pg{--paper:var(--bg);--sheet:var(--sf);--sheet-2:var(--bg);--ink-2:var(--ink2);--ink-3:var(--ink3);--rule:var(--line);--rule-2:var(--line2);--mark:#f5c400;--mark-2:#fdf3c4;--mark-ink:#12151c;--shadow:var(--sh);--hl-ink:var(--ink);--hl-top:58%;--f-disp:Fraunces,Georgia,serif;--f-ui:Onest,system-ui,sans-serif;--f-read:Onest,system-ui,sans-serif;--nw-s:Fraunces,Georgia,serif;font-family:Onest,system-ui,sans-serif;color:var(--ink);background:transparent;max-width:1000px}
.pg .wrap{max-width:none;padding-left:0;padding-right:0}.pg h1,.pg .h1,.pg .h2,.pg .nw-t{font-family:Fraunces,Georgia,serif;font-stretch:normal;letter-spacing:-.01em}.pg h1,.pg h2,.pg .h1,.pg .h2,.pg .h3{font-weight:600!important;font-stretch:normal!important}.pg .h1{font-size:clamp(30px,4vw,44px)!important;line-height:1.1}.pg .h2{font-size:clamp(22px,2.6vw,30px)!important;line-height:1.15;margin:30px 0 10px}.pg section{margin-top:8px}
.pg a{color:inherit}.pg .crumbs{margin-bottom:10px}.pg .cta-box{border-radius:14px}
.app.dark .pg{--mark-2:#3b3616}`;

export function hojaPg() { return scope(readFileSync("assets/papeleta.css", "utf8")) + "\n" + PUENTE; }

// ── Envolver una página: devuelve el HTML nuevo o null si no se puede (se deja como estaba)
export function envolver(html, shell) {
  if (/<script src="\/(debates|escanos|insertar|programas)\//.test(html)) return null;
  const mi = html.indexOf('<main id="main"'), mo = html.lastIndexOf("</main>");
  if (mi < 0 || mo < 0) return null;
  const main = html.slice(html.indexOf(">", mi) + 1, mo);
  const head = html.slice(html.indexOf("<head>") + 6, html.indexOf("</head>"));
  const pick = (re) => [...head.matchAll(re)].map((m) => m[0]).join("\n");
  const title = /<title>([\s\S]*?)<\/title>/.exec(head)?.[1] || "Mirada Política";
  const meta = [
    pick(/<meta name="description"[^>]*>/g), pick(/<meta name="robots"[^>]*>/g), pick(/<meta http-equiv="refresh"[^>]*>/g),
    pick(/<link rel="canonical"[^>]*>/g), pick(/<meta (property|name)="(og|twitter|article):[^>]*>/g),
    pick(/<script type="application\/ld\+json">[\s\S]*?<\/script>/g),
  ].filter(Boolean).join("\n");
  return shell({ title, meta, body: `<template id="pg-src">${main.replace(/<\/template>/g, "")}</template>` });
}

// ── Recorre las páginas estáticas ya escritas en dist/ y las envuelve
export function envolverTodas({ OUT, urls, SITE, shell, skip }) {
  const done = [];
  for (const u of urls) {
    const rel = u.slice(SITE.length); if (skip.has(rel)) continue;
    const f = `${OUT}/${rel}index.html`; let html; try { html = readFileSync(f, "utf8"); } catch (_) { continue; }
    const out = envolver(html, shell); if (!out) continue;
    writeFileSync(f, out); done.push(rel);
  }
  return done;
}
