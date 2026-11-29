// Resultados de las elecciones al Congreso del 29 de noviembre de 2026.
// SOLO datos oficiales del Ministerio del Interior (web de resultados provisionales) o, después, del BOE (Junta Electoral Central).
// estado: "sin" (aún sin datos), "provisional" (recuento de la noche electoral, Interior) o "definitivo" (escrutinio general / BOE).
// Los resultados provisionales no son oficiales: el escrutinio general lo hacen las juntas electorales provinciales del 4 al 7 de diciembre.
// total: { escrutado (%), participacion (%), escanos (asignados) } · parties: [siglas, nombre como en Interior, escaños, votos, % de votos válidos]
// provs: { <id de provincia>: { escrutado, participacion, validos, cands: [[siglas, votos, escaños]] } }, con los mismos id que resultados2023.
export const RES2029 = {
 "estado": "provisional",
 "hora": "2026-11-29T21:09",
 "fuente": {
  "url": "https://resultados.29neleccionesgenerales.es/",
  "label": "Ministerio del Interior: resultados provisionales del 29N"
 },
 "total": {
  "escrutado": 13.14,
  "participacion": 78.43,
  "escanos": 334
 },
 "parties": [
  [
   "PSOE",
   "Partido Socialista Obrero Español",
   114,
   731507,
   30.63
  ],
  [
   "PP",
   "Partido Popular",
   126,
   713901,
   29.89
  ],
  [
   "VOX",
   "Vox",
   47,
   325965,
   13.65
  ],
  [
   "EH BILDU",
   "Euskal Herria Bildu",
   8,
   175060,
   7.33
  ],
  [
   "EAJ-PNV",
   "Euzko Alderdi Jeltzalea-Partido Nacionalista Vasco",
   3,
   102178,
   4.27
  ],
  [
   "FA",
   "Frente Amplio",
   10,
   79891,
   3.34
  ],
  [
   "ERC",
   "Esquerra Republicana de Catalunya",
   11,
   49232,
   2.06
  ],
  [
   "ADELANTE ANDALUCÍA",
   "Adelante Andalucía",
   4,
   28700,
   1.2
  ],
  [
   "COMPROMIS-EUPV-PODEM-ERPV",
   "Compromís: Front Valencià",
   3,
   26921,
   1.12
  ],
  [
   "JxCat",
   "Junts per Catalunya",
   5,
   26687,
   1.11
  ],
  [
   "BNG",
   "Bloque Nacionalista Galego",
   2,
   26422,
   1.1
  ],
  [
   "UPN-PP",
   "Unión del Pueblo Navarro en coalición con el Partido Popular",
   1,
   7834,
   0.32
  ]
 ],
 "provs": {}
};
