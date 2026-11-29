// Resultados de las elecciones al Congreso del 29 de noviembre de 2026.
// SOLO datos oficiales del Ministerio del Interior (web de resultados provisionales) o, después, del BOE (Junta Electoral Central).
// estado: "sin" (aún sin datos), "provisional" (recuento de la noche electoral, Interior) o "definitivo" (escrutinio general / BOE).
// Los resultados provisionales no son oficiales: el escrutinio general lo hacen las juntas electorales provinciales del 4 al 7 de diciembre.
// total: { escrutado (%), participacion (%), escanos (asignados) } · parties: [siglas, nombre como en Interior, escaños, votos, % de votos válidos]
// provs: { <id de provincia>: { escrutado, participacion, validos, cands: [[siglas, votos, escaños]] } }, con los mismos id que resultados2023.
export const RES2029 = {
 "estado": "provisional",
 "hora": "2026-11-29T22:27",
 "fuente": {
  "url": "https://resultados.29neleccionesgenerales.es/",
  "label": "Ministerio del Interior: resultados provisionales del 29N"
 },
 "total": {
  "escrutado": 83.18,
  "participacion": 79.56,
  "escanos": 350
 },
 "parties": [
  [
   "PP",
   "Partido Popular",
   133,
   7385818,
   32.3
  ],
  [
   "PSOE",
   "Partido Socialista Obrero Español",
   117,
   6660853,
   29.12
  ],
  [
   "VOX",
   "Vox",
   51,
   3633663,
   15.89
  ],
  [
   "FA",
   "Frente Amplio",
   10,
   1132821,
   4.95
  ],
  [
   "ERC",
   "Esquerra Republicana de Catalunya",
   11,
   723619,
   3.16
  ],
  [
   "EH BILDU",
   "Euskal Herria Bildu",
   7,
   485412,
   2.12
  ],
  [
   "ADELANTE ANDALUCÍA",
   "Adelante Andalucía",
   4,
   445432,
   1.94
  ],
  [
   "JxCat",
   "Junts per Catalunya",
   5,
   368713,
   1.61
  ],
  [
   "COMPROMIS-EUPV-PODEM-ERPV",
   "Compromís: Front Valencià",
   3,
   340340,
   1.48
  ],
  [
   "EAJ-PNV",
   "Euzko Alderdi Jeltzalea-Partido Nacionalista Vasco",
   3,
   246219,
   1.07
  ],
  [
   "BNG",
   "Bloque Nacionalista Galego",
   2,
   233774,
   1.02
  ],
  [
   "UPN-PP",
   "Unión del Pueblo Navarro en coalición con el Partido Popular",
   2,
   101085,
   0.44
  ],
  [
   "CCa-1ºCAN",
   "Coalición Canaria-Municipalistas Primero Canarias",
   2,
   36598,
   0.16
  ]
 ],
 "provs": {}
};
