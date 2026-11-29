// Dominio público de la web: ÚNICO sitio donde se escribe.
// Canónicas, sitemap, robots.txt, og:url, datos estructurados, enlaces absolutos, manifest, CNAME,
// IndexNow y los enlaces de compartir del test salen de aquí. Para cambiar de dominio: cambia DOMINIO
// y vuelve a generar (procedimiento completo en plan/ESTADO.md, «Cambio de dominio»).
// SITE_URL solo sirve para pruebas locales (p. ej. qa/dominio.mjs genera la web con otro dominio).
export const DOMINIO = "miradapolitica.es";
export const DOMINIO_ANTERIOR = "test29n.es"; // redirige con 301 (Cloudflare) desde el 29 nov de 2026
export const SITE = (process.env.SITE_URL || `https://${DOMINIO}/`).replace(/\/?$/, "/");
export const HOST = new URL(SITE).hostname;
