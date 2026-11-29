// Resultados de las elecciones al Congreso del 29 de noviembre de 2026.
// SOLO datos oficiales del Ministerio del Interior (web de resultados provisionales) o, después, del BOE (Junta Electoral Central).
// estado: "sin" (aún sin datos), "provisional" (recuento de la noche electoral, Interior) o "definitivo" (escrutinio general / BOE).
// Los resultados provisionales no son oficiales: el escrutinio general lo hacen las juntas electorales provinciales del 4 al 7 de diciembre.
// total: { escrutado (%), participacion (%), escanos (350) } · parties: [siglas, nombre como en Interior, escaños, votos, % de votos válidos]
// provs (opcional): { <id de provincia>: { escrutado, cands: [[siglas, votos, escaños]] } }, con los mismos id que resultados2023.
export const RES2029 = {
  estado: "sin",
  hora: "", // fecha y hora del dato, «2026-11-29T23:00» (hora peninsular)
  fuente: { url: "https://resultados.29neleccionesgenerales.es/", label: "Ministerio del Interior: resultados provisionales del 29N" },
  total: null,
  parties: [],
  provs: {},
};
