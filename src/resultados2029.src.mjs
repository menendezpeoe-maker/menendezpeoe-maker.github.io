// Resultados de las elecciones al Congreso del 29 de noviembre de 2026.
// SOLO datos oficiales del Ministerio del Interior (web de resultados provisionales) o, después, del BOE (Junta Electoral Central).
// estado: "sin" (aún sin datos), "provisional" (recuento de la noche electoral, Interior) o "definitivo" (escrutinio general / BOE).
// Los resultados provisionales no son oficiales: el escrutinio general lo hacen las juntas electorales provinciales del 4 al 7 de diciembre.
// total: { escrutado (%), participacion (%), escanos (asignados) } · parties: [siglas, nombre como en Interior, escaños, votos, % de votos válidos]
// provs: { <id de provincia>: { escrutado, participacion, validos, cands: [[siglas, votos, escaños]] } }, con los mismos id que resultados2023.
export const RES2029 = {
 "estado": "provisional",
 "hora": "2026-11-29T23:18",
 "fuente": {
  "url": "https://resultados.29neleccionesgenerales.es/",
  "label": "Ministerio del Interior: resultados provisionales del 29N"
 },
 "total": {
  "escrutado": 96.81,
  "participacion": 79.57,
  "escanos": 350
 },
 "parties": [
  [
   "PP",
   "Partido Popular",
   133,
   8882104,
   32.54
  ],
  [
   "PSOE",
   "Partido Socialista Obrero Español",
   115,
   7882594,
   28.88
  ],
  [
   "VOX",
   "Vox",
   52,
   4383348,
   16.06
  ],
  [
   "FA",
   "Frente Amplio",
   10,
   1390955,
   5.09
  ],
  [
   "ERC",
   "Esquerra Republicana de Catalunya",
   11,
   826152,
   3.02
  ],
  [
   "ADELANTE ANDALUCÍA",
   "Adelante Andalucía",
   4,
   519877,
   1.9
  ],
  [
   "EH BILDU",
   "Euskal Herria Bildu",
   7,
   511099,
   1.87
  ],
  [
   "JxCat",
   "Junts per Catalunya",
   5,
   418216,
   1.53
  ],
  [
   "COMPROMIS-EUPV-PODEM-ERPV",
   "Compromís: Front Valencià",
   3,
   387912,
   1.42
  ],
  [
   "BNG",
   "Bloque Nacionalista Galego",
   3,
   276059,
   1.01
  ],
  [
   "EAJ-PNV",
   "Euzko Alderdi Jeltzalea-Partido Nacionalista Vasco",
   3,
   255844,
   0.93
  ],
  [
   "UPN-PP",
   "Unión del Pueblo Navarro en coalición con el Partido Popular",
   2,
   115118,
   0.42
  ],
  [
   "CCa-1ºCAN",
   "Coalición Canaria-Municipalistas Primero Canarias",
   2,
   102826,
   0.37
  ]
 ],
 "provs": {}
};
