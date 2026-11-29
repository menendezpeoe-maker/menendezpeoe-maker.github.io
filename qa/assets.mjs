// Genera las imágenes de marca (vista previa social e iconos) en qa/brand/.
// Uso: NODE_PATH=$(npm root -g) node qa/assets.mjs
import { createRequire } from "module";
import fs from "fs";
const require = createRequire(import.meta.url);
const { chromium } = require("playwright");
const OUT = new URL("./brand/", import.meta.url).pathname;
fs.mkdirSync(OUT, { recursive: true });

const MARK = (bg = "#FFFFFF") => `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 40 40"><path d="M7 4h20l7 7v25H7z" fill="${bg}" stroke="#111318" stroke-width="2.6" stroke-linejoin="round"/><path d="M27 4v7h7" fill="none" stroke="#111318" stroke-width="2.6" stroke-linejoin="round"/><rect x="11" y="20" width="19" height="7" rx="1.5" fill="#F6DD2F"/><path d="M12 31h14" stroke="#111318" stroke-width="2.6" stroke-linecap="round"/></svg>`;
// Desde el 29 nov de 2026 la marca es Mirada Política: favicon.svg, favicon-*.png, favicon.ico, apple-touch-icon.png e icon-512.png
// se copian de la carpeta de marca (logotipo aprobado el 25 nov) y ya están en qa/brand/. Este guion solo genera og.png.
const MARCA = `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 100 64"> <circle cx="27" cy="40" r="3.3" fill="#0f1115"/><circle cx="28.75" cy="31.2" r="3.3" fill="#0f1115"/><circle cx="33.74" cy="23.74" r="3.3" fill="#0f1115"/><circle cx="41.2" cy="18.75" r="3.3" fill="#0f1115"/><circle cx="50" cy="17" r="3.3" fill="#0f1115"/><circle cx="58.8" cy="18.75" r="3.3" fill="#0f1115"/><circle cx="66.26" cy="23.74" r="3.3" fill="#0f1115"/><circle cx="71.25" cy="31.2" r="3.3" fill="#0f1115"/><circle cx="73" cy="40" r="3.3" fill="#0f1115"/><circle cx="18.5" cy="40" r="3.3" fill="#0f1115"/><circle cx="19.78" cy="31.13" r="3.3" fill="#0f1115"/><circle cx="23.5" cy="22.97" r="3.3" fill="#0f1115"/><circle cx="29.37" cy="16.19" r="3.3" fill="#0f1115"/><circle cx="36.91" cy="11.35" r="3.3" fill="#0f1115"/><circle cx="45.52" cy="8.82" r="3.3" fill="#0f1115"/><circle cx="54.48" cy="8.82" r="3.3" fill="#0f1115"/><circle cx="63.09" cy="11.35" r="3.3" fill="#0f1115"/><circle cx="70.63" cy="16.19" r="3.3" fill="#0f1115"/><circle cx="76.5" cy="22.97" r="3.3" fill="#0f1115"/><circle cx="80.22" cy="31.13" r="3.3" fill="#0f1115"/><circle cx="81.5" cy="40" r="3.3" fill="#0f1115"/><circle cx="10" cy="40" r="3.3" fill="#0f1115"/><circle cx="11" cy="31.1" r="3.3" fill="#0f1115"/><circle cx="13.96" cy="22.64" r="3.3" fill="#0f1115"/><circle cx="18.73" cy="15.06" r="3.3" fill="#0f1115"/><circle cx="25.06" cy="8.73" r="3.3" fill="#0f1115"/><circle cx="32.64" cy="3.96" r="3.3" fill="#0f1115"/><circle cx="41.1" cy="1" r="3.3" fill="#0f1115"/><circle cx="50" cy="0" r="3.3" fill="#0f1115"/><circle cx="58.9" cy="1" r="3.3" fill="#0f1115"/><circle cx="67.36" cy="3.96" r="3.3" fill="#0f1115"/><circle cx="74.94" cy="8.73" r="3.3" fill="#0f1115"/><circle cx="81.27" cy="15.06" r="3.3" fill="#0f1115"/><circle cx="86.04" cy="22.64" r="3.3" fill="#0f1115"/><circle cx="89" cy="31.1" r="3.3" fill="#0f1115"/><circle cx="90" cy="40" r="3.3" fill="#0f1115"/> <path d="M6 44 Q50 70 94 44" fill="none" stroke="#0f1115" stroke-width="4.6" stroke-linecap="round"/> <circle cx="50" cy="42" r="12" fill="#F5D90A"/><circle cx="50" cy="42" r="5" fill="#0f1115"/></svg>`;

const FONTS = '<link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Archivo:wdth,wght@62..125,400..900&family=Newsreader:opsz,wght@6..72,400..600&display=block">';
const og = `<!doctype html><html><head><meta charset="utf-8">${FONTS}<style>
*{box-sizing:border-box;margin:0}body{width:1200px;height:630px;background:#F2F3EE;font-family:Archivo,sans-serif;color:#111318;padding:30px}
.s{height:100%;background:#fff;border:4px solid #111318;border-radius:18px;display:grid;grid-template-rows:auto 1fr auto;overflow:hidden}
.top{display:flex;justify-content:space-between;align-items:center;padding:22px 40px;border-bottom:4px solid #111318}
.b{display:flex;align-items:center;gap:12px;font-stretch:125%;font-weight:900;font-size:34px}.b svg{width:72px;height:46px}
.e{font-weight:850;font-size:18px;border:3px solid #111318;border-radius:5px;padding:2px 8px 1px;font-stretch:100%}
.k{font-stretch:85%;font-weight:700;font-size:18px;letter-spacing:.08em;text-transform:uppercase;color:#434955}
.m{padding:34px 40px 0;display:grid;grid-template-columns:1fr 330px;gap:30px;align-items:center}
h1{font-stretch:118%;font-weight:850;font-size:80px;line-height:.98;letter-spacing:-.015em}
.hl{background:linear-gradient(transparent 58%,#F6DD2F 58%,#F6DD2F 92%,transparent 92%)}
p{font-family:Newsreader,serif;font-size:27px;line-height:1.35;color:#434955;margin-top:20px}
.q{border:2px solid #D2D5CC;border-radius:10px;padding:18px;display:grid;gap:14px}
.q .t{font-family:Newsreader,serif;font-size:21px;line-height:1.25}
.sc{display:grid;grid-template-columns:repeat(5,1fr);gap:6px}.sc span{display:grid;place-items:center;height:42px;border:2px solid #D2D5CC;border-radius:8px;font-weight:900;font-stretch:115%;font-size:20px;color:#434955}.sc .on{background:#F6DD2F;border-color:#111318;color:#111318}
.c{font-size:15px;color:#434955;border-left:4px solid #F6DD2F;padding-left:10px}
.f{display:flex;gap:28px;padding:20px 40px 26px;font-size:20px;color:#434955}.f b{font-weight:900;color:#111318;font-stretch:110%;font-size:24px;margin-right:6px}
</style></head><body><div class="s">
<div class="top"><div class="b">${MARCA}<span style="font-family:Newsreader,serif;font-weight:600;font-stretch:100%;letter-spacing:-.01em">Mirada Política</span></div><div class="k">Test 29N · Generales del 29 de noviembre</div></div>
<div class="m"><div><h1>Lo que piensas, <span class="hl">tema a tema</span>.</h1><p>Tu perfil en siete dimensiones y tu coincidencia con las candidaturas de tu provincia.</p></div>
<div class="q"><div class="k" style="font-size:14px">Así es cada pregunta</div><div class="t">El Estado debería poder limitar el precio del alquiler en las zonas tensionadas.</div><div class="sc"><span>1</span><span>2</span><span>3</span><span class="on">4</span><span>5</span></div><div class="c">Con contexto neutral en cada pregunta</div></div></div>
<div class="f"><span><b>107</b>preguntas</span><span><b>12</b>áreas</span><span><b>30</b>candidaturas</span><span><b>0</b>registros</span></div>
</div></body></html>`;
const icon = (size, pad) => `<!doctype html><html><head><style>*{margin:0}body{width:${size}px;height:${size}px;background:#F2F3EE;display:grid;place-items:center}svg{width:${size - pad * 2}px;height:${size - pad * 2}px}</style></head><body>${MARK()}</body></html>`;

const browser = await chromium.launch();
const shot = async (html, w, h, file) => {
  const page = await browser.newPage({ viewport: { width: w, height: h } });
  await page.setContent(html, { waitUntil: "networkidle" });
  await page.evaluate(() => document.fonts.ready);
  await page.screenshot({ path: OUT + file, omitBackground: false });
  await page.close();
};
await shot(og, 1200, 630, "og.png");
await browser.close();
console.log("Imágenes generadas en", OUT, fs.readdirSync(OUT));
