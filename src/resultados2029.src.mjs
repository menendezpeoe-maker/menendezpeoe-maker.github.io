// Resultados de las elecciones al Congreso del 29 de noviembre de 2026.
// SOLO datos oficiales del Ministerio del Interior (web de resultados provisionales) o, después, del BOE (Junta Electoral Central).
// estado: "sin" (aún sin datos), "provisional" (recuento de la noche electoral, Interior) o "definitivo" (escrutinio general / BOE).
// Los resultados provisionales no son oficiales: el escrutinio general lo hacen las juntas electorales provinciales del 4 al 7 de diciembre.
// total: { escrutado (%), participacion (%), escanos (asignados) } · parties: [siglas, nombre como en Interior, escaños, votos, % de votos válidos]
// provs: { <id de provincia>: { escrutado, participacion, validos, cands: [[siglas, votos, escaños]] } }, con los mismos id que resultados2023.
export const RES2029 = {
 "estado": "provisional",
 "hora": "2026-11-29T23:30",
 "fuente": {
  "url": "https://resultados.29neleccionesgenerales.es/",
  "label": "Ministerio del Interior: resultados provisionales del 29N"
 },
 "total": {
  "escrutado": 97.92,
  "participacion": 79.56,
  "escanos": 350
 },
 "parties": [
  [
   "PP",
   "Partido Popular",
   133,
   8999680,
   32.54
  ],
  [
   "PSOE",
   "Partido Socialista Obrero Español",
   115,
   7983459,
   28.87
  ],
  [
   "VOX",
   "Vox",
   52,
   4443069,
   16.06
  ],
  [
   "FA",
   "Frente Amplio",
   10,
   1409068,
   5.09
  ],
  [
   "ERC",
   "Esquerra Republicana de Catalunya",
   11,
   834916,
   3.01
  ],
  [
   "ADELANTE ANDALUCÍA",
   "Adelante Andalucía",
   4,
   526583,
   1.9
  ],
  [
   "EH BILDU",
   "Euskal Herria Bildu",
   7,
   512547,
   1.85
  ],
  [
   "JxCat",
   "Junts per Catalunya",
   5,
   422820,
   1.52
  ],
  [
   "COMPROMIS-EUPV-PODEM-ERPV",
   "Compromís: Front Valencià",
   3,
   390820,
   1.41
  ],
  [
   "BNG",
   "Bloque Nacionalista Galego",
   3,
   280504,
   1.01
  ],
  [
   "EAJ-PNV",
   "Euzko Alderdi Jeltzalea-Partido Nacionalista Vasco",
   3,
   256729,
   0.92
  ],
  [
   "UPN-PP",
   "Unión del Pueblo Navarro en coalición con el Partido Popular",
   2,
   116170,
   0.42
  ],
  [
   "CCa-1ºCAN",
   "Coalición Canaria-Municipalistas Primero Canarias",
   2,
   109659,
   0.39
  ]
 ],
 "provs": {}
};
