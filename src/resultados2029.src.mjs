// Resultados de las elecciones al Congreso del 29 de noviembre de 2026.
// SOLO datos oficiales del Ministerio del Interior (web de resultados provisionales) o, después, del BOE (Junta Electoral Central).
// estado: "sin" (aún sin datos), "provisional" (recuento de la noche electoral, Interior) o "definitivo" (escrutinio general / BOE).
// Los resultados provisionales no son oficiales: el escrutinio general lo hacen las juntas electorales provinciales del 4 al 7 de diciembre.
// total: { escrutado (%), participacion (%), escanos (asignados) } · parties: [siglas, nombre como en Interior, escaños, votos, % de votos válidos]
// provs: { <id de provincia>: { escrutado, participacion, validos, cands: [[siglas, votos, escaños]] } }, con los mismos id que resultados2023.
export const RES2029 = {
 "estado": "provisional",
 "hora": "2026-11-30T03:12",
 "fuente": {
  "url": "https://resultados.29neleccionesgenerales.es/",
  "label": "Ministerio del Interior: resultados provisionales del 29N"
 },
 "total": {
  "escrutado": 99.99,
  "participacion": 79.52,
  "escanos": 350
 },
 "parties": [
  [
   "PP",
   "Partido Popular",
   132,
   9203551,
   32.53
  ],
  [
   "PSOE",
   "Partido Socialista Obrero Español",
   116,
   8168941,
   28.87
  ],
  [
   "VOX",
   "Vox",
   52,
   4555225,
   16.1
  ],
  [
   "ERC",
   "Esquerra Republicana de Catalunya",
   11,
   849520,
   3
  ],
  [
   "FA",
   "Frente Amplio",
   10,
   1434767,
   5.07
  ],
  [
   "EH BILDU",
   "Euskal Herria Bildu",
   7,
   514281,
   1.81
  ],
  [
   "JxCat",
   "Junts per Catalunya",
   5,
   428895,
   1.51
  ],
  [
   "ADELANTE ANDALUCÍA",
   "Adelante Andalucía",
   4,
   541427,
   1.91
  ],
  [
   "COMPROMIS-EUPV-PODEM-ERPV",
   "Compromís: Front Valencià",
   3,
   395727,
   1.39
  ],
  [
   "BNG",
   "Bloque Nacionalista Galego",
   3,
   287072,
   1.01
  ],
  [
   "EAJ-PNV",
   "Euzko Alderdi Jeltzalea-Partido Nacionalista Vasco",
   3,
   257067,
   0.9
  ],
  [
   "CCa-1ºCAN",
   "Coalición Canaria-Municipalistas Primero Canarias",
   2,
   129066,
   0.45
  ],
  [
   "UPN-PP",
   "Unión del Pueblo Navarro en coalición con el Partido Popular",
   2,
   118540,
   0.41
  ]
 ],
 "provs": {
  "coruna": {
   "escrutado": 100,
   "participacion": 79.73,
   "validos": 733009,
   "cands": [
    [
     "PP",
     304829,
     4
    ],
    [
     "PSdeG-PSOE",
     201429,
     2
    ],
    [
     "B.N.G.",
     135365,
     2
    ],
    [
     "VOX",
     59774,
     0
    ],
    [
     "FRENTE AMPLIO-FRONTE AMPLA",
     12507,
     0
    ]
   ]
  },
  "alicante": {
   "escrutado": 100,
   "participacion": 79.56,
   "validos": 1025774,
   "cands": [
    [
     "PP",
     372744,
     5
    ],
    [
     "PSOE",
     283722,
     3
    ],
    [
     "VOX",
     215610,
     3
    ],
    [
     "COMPROMIS-EUPV-PODEM-ERPV",
     101615,
     1
    ],
    [
     "SALF",
     23405,
     0
    ]
   ]
  },
  "albacete": {
   "escrutado": 100,
   "participacion": 82.12,
   "validos": 242635,
   "cands": [
    [
     "PP",
     98758,
     2
    ],
    [
     "PSOE",
     77440,
     1
    ],
    [
     "VOX",
     50556,
     1
    ],
    [
     "FA",
     5808,
     0
    ],
    [
     "SALF",
     3318,
     0
    ]
   ]
  },
  "almeria": {
   "escrutado": 100,
   "participacion": 77.85,
   "validos": 376992,
   "cands": [
    [
     "PP",
     146997,
     2
    ],
    [
     "PSOE",
     103836,
     2
    ],
    [
     "VOX",
     98326,
     2
    ],
    [
     "ADELANTE ANDALUCÍA",
     8007,
     0
    ],
    [
     "SALF",
     7914,
     0
    ],
    [
     "FA",
     5128,
     0
    ]
   ]
  },
  "alava": {
   "escrutado": 100,
   "participacion": 79.98,
   "validos": 203852,
   "cands": [
    [
     "PSE-EE (PSOE)",
     59970,
     2
    ],
    [
     "EH BILDU",
     54179,
     1
    ],
    [
     "PP",
     40739,
     1
    ],
    [
     "EAJ-PNV",
     26726,
     0
    ],
    [
     "VOX",
     10632,
     0
    ],
    [
     "FRENTE AMPLIO-FRONTE ZABALA",
     5062,
     0
    ]
   ]
  },
  "asturias": {
   "escrutado": 100,
   "participacion": 78.91,
   "validos": 652181,
   "cands": [
    [
     "PP",
     220870,
     3
    ],
    [
     "PSOE",
     214851,
     3
    ],
    [
     "VOX",
     115804,
     1
    ],
    [
     "FA",
     71496,
     0
    ]
   ]
  },
  "avila": {
   "escrutado": 100,
   "participacion": 81.76,
   "validos": 102388,
   "cands": [
    [
     "PP",
     46088,
     2
    ],
    [
     "PSOE",
     29989,
     1
    ],
    [
     "VOX",
     20561,
     0
    ],
    [
     "FA",
     1892,
     0
    ],
    [
     "SALF",
     1213,
     0
    ]
   ]
  },
  "badajoz": {
   "escrutado": 100,
   "participacion": 79.79,
   "validos": 421943,
   "cands": [
    [
     "PP",
     164729,
     2
    ],
    [
     "PSOE",
     158903,
     2
    ],
    [
     "VOX",
     70863,
     1
    ],
    [
     "FA",
     9473,
     0
    ],
    [
     "SALF",
     6159,
     0
    ]
   ]
  },
  "barcelona": {
   "escrutado": 100,
   "participacion": 78.25,
   "validos": 3207147,
   "cands": [
    [
     "PSC",
     951757,
     10
    ],
    [
     "ERC",
     621012,
     7
    ],
    [
     "PP",
     550894,
     6
    ],
    [
     "VOX",
     328180,
     3
    ],
    [
     "COMUNS-FRONT AMPLI",
     312642,
     3
    ],
    [
     "JxCat",
     282308,
     3
    ],
    [
     "SALF",
     53423,
     0
    ],
    [
     "ALHORA",
     40980,
     0
    ]
   ]
  },
  "bizkaia": {
   "escrutado": 100,
   "participacion": 80.04,
   "validos": 722818,
   "cands": [
    [
     "PSE-EE (PSOE)",
     205995,
     3
    ],
    [
     "EH Bildu",
     204017,
     2
    ],
    [
     "EAJ-PNV",
     149914,
     2
    ],
    [
     "PP",
     103256,
     1
    ],
    [
     "VOX",
     25208,
     0
    ],
    [
     "FA",
     19310,
     0
    ]
   ]
  },
  "burgos": {
   "escrutado": 100,
   "participacion": 80.33,
   "validos": 220961,
   "cands": [
    [
     "PP",
     88831,
     2
    ],
    [
     "PSOE",
     77382,
     2
    ],
    [
     "VOX",
     37819,
     0
    ],
    [
     "FA",
     6593,
     0
    ],
    [
     "SALF",
     2781,
     0
    ]
   ]
  },
  "caceres": {
   "escrutado": 100,
   "participacion": 79.67,
   "validos": 251261,
   "cands": [
    [
     "PSOE",
     96047,
     2
    ],
    [
     "PP",
     95708,
     2
    ],
    [
     "VOX",
     43715,
     0
    ],
    [
     "FA",
     5268,
     0
    ],
    [
     "SALF",
     3176,
     0
    ]
   ]
  },
  "cadiz": {
   "escrutado": 100,
   "participacion": 75.82,
   "validos": 756604,
   "cands": [
    [
     "PP",
     241889,
     3
    ],
    [
     "PSOE",
     195205,
     2
    ],
    [
     "VOX",
     149781,
     2
    ],
    [
     "ADELANTE ANDALUCÍA",
     117288,
     1
    ],
    [
     "SALF",
     21244,
     0
    ],
    [
     "FA",
     14768,
     0
    ]
   ]
  },
  "cantabria": {
   "escrutado": 100,
   "participacion": 81.19,
   "validos": 378554,
   "cands": [
    [
     "PP",
     164195,
     2
    ],
    [
     "PSOE",
     131289,
     2
    ],
    [
     "VOX",
     62788,
     1
    ],
    [
     "FA",
     9612,
     0
    ]
   ]
  },
  "castellon": {
   "escrutado": 100,
   "participacion": 80.96,
   "validos": 348174,
   "cands": [
    [
     "PP",
     117506,
     2
    ],
    [
     "PSOE",
     103030,
     2
    ],
    [
     "VOX",
     70908,
     1
    ],
    [
     "COMPROMIS-EUPV-PODEM-ERPV",
     40258,
     0
    ],
    [
     "SALF",
     7287,
     0
    ]
   ]
  },
  "ceuta": {
   "escrutado": 100,
   "participacion": 74.03,
   "validos": 45701,
   "cands": [
    [
     "PP",
     20407,
     1
    ],
    [
     "PSOE",
     17221,
     0
    ],
    [
     "VOX",
     6921,
     0
    ]
   ]
  },
  "ciudadreal": {
   "escrutado": 100,
   "participacion": 81.01,
   "validos": 306955,
   "cands": [
    [
     "PP",
     130827,
     2
    ],
    [
     "PSOE",
     100872,
     2
    ],
    [
     "VOX",
     60371,
     1
    ],
    [
     "FA",
     7259,
     0
    ]
   ]
  },
  "cordoba": {
   "escrutado": 100,
   "participacion": 80.62,
   "validos": 499549,
   "cands": [
    [
     "PP",
     183775,
     3
    ],
    [
     "PSOE",
     138949,
     2
    ],
    [
     "VOX",
     89237,
     1
    ],
    [
     "ADELANTE ANDALUCÍA",
     48715,
     0
    ],
    [
     "FA",
     17172,
     0
    ],
    [
     "SALF",
     10362,
     0
    ]
   ]
  },
  "cuenca": {
   "escrutado": 100,
   "participacion": 82.23,
   "validos": 119685,
   "cands": [
    [
     "PP",
     47174,
     1
    ],
    [
     "PSOE",
     41932,
     1
    ],
    [
     "VOX",
     23917,
     1
    ],
    [
     "FA",
     2187,
     0
    ],
    [
     "SALF",
     1333,
     0
    ]
   ]
  },
  "gipuzkoa": {
   "escrutado": 100,
   "participacion": 79.08,
   "validos": 442035,
   "cands": [
    [
     "EH BILDU",
     170527,
     3
    ],
    [
     "PSE-EE (PSOE)",
     111646,
     2
    ],
    [
     "EAJ-PNV",
     80427,
     1
    ],
    [
     "PP",
     48664,
     0
    ],
    [
     "VOX",
     11602,
     0
    ],
    [
     "FA",
     9497,
     0
    ]
   ]
  },
  "girona": {
   "escrutado": 100,
   "participacion": 74.03,
   "validos": 398261,
   "cands": [
    [
     "PSC",
     113122,
     2
    ],
    [
     "ERC",
     81338,
     1
    ],
    [
     "JxCat",
     70905,
     1
    ],
    [
     "PP",
     49878,
     1
    ],
    [
     "VOX",
     49119,
     1
    ],
    [
     "COMUNS-FRONT AMPLI",
     16773,
     0
    ],
    [
     "ALHORA",
     6959,
     0
    ]
   ]
  },
  "granada": {
   "escrutado": 100,
   "participacion": 80.22,
   "validos": 578347,
   "cands": [
    [
     "PP",
     201709,
     3
    ],
    [
     "PSOE",
     172788,
     2
    ],
    [
     "VOX",
     121281,
     2
    ],
    [
     "ADELANTE ANDALUCÍA",
     46051,
     0
    ],
    [
     "FA",
     13363,
     0
    ],
    [
     "SALF",
     11504,
     0
    ]
   ]
  },
  "guadalajara": {
   "escrutado": 100,
   "participacion": 82.34,
   "validos": 164375,
   "cands": [
    [
     "PP",
     59291,
     1
    ],
    [
     "PSOE",
     52797,
     1
    ],
    [
     "VOX",
     37405,
     1
    ],
    [
     "FA",
     6020,
     0
    ],
    [
     "SALF",
     3721,
     0
    ]
   ]
  },
  "huelva": {
   "escrutado": 100,
   "participacion": 77.15,
   "validos": 303873,
   "cands": [
    [
     "PP",
     103287,
     2
    ],
    [
     "PSOE",
     97525,
     2
    ],
    [
     "VOX",
     61988,
     1
    ],
    [
     "ADELANTE ANDALUCÍA",
     21972,
     0
    ],
    [
     "SALF",
     7620,
     0
    ],
    [
     "FA",
     5188,
     0
    ]
   ]
  },
  "huesca": {
   "escrutado": 100,
   "participacion": 78.67,
   "validos": 129270,
   "cands": [
    [
     "PP",
     49058,
     2
    ],
    [
     "PSOE",
     44357,
     1
    ],
    [
     "VOX",
     21930,
     0
    ],
    [
     "CHA-IU-MS-FRENTE AMPLIO",
     7844,
     0
    ],
    [
     "SALF",
     1684,
     0
    ]
   ]
  },
  "baleares": {
   "escrutado": 100,
   "participacion": 72.67,
   "validos": 595456,
   "cands": [
    [
     "PP",
     205728,
     3
    ],
    [
     "PSIB-PSOE",
     163370,
     2
    ],
    [
     "VOX",
     120627,
     2
    ],
    [
     "ARAMÉS-EU-MS",
     76139,
     1
    ],
    [
     "SALF",
     16065,
     0
    ]
   ]
  },
  "jaen": {
   "escrutado": 100,
   "participacion": 81.04,
   "validos": 400275,
   "cands": [
    [
     "PP",
     145634,
     2
    ],
    [
     "PSOE",
     136908,
     2
    ],
    [
     "VOX",
     80313,
     1
    ],
    [
     "ADELANTE ANDALUCÍA",
     14798,
     0
    ],
    [
     "FA",
     8009,
     0
    ],
    [
     "SALF",
     6429,
     0
    ]
   ]
  },
  "rioja": {
   "escrutado": 100,
   "participacion": 81.99,
   "validos": 193011,
   "cands": [
    [
     "PP",
     75654,
     2
    ],
    [
     "PSOE",
     71070,
     2
    ],
    [
     "VOX",
     34072,
     0
    ],
    [
     "FA",
     4387,
     0
    ]
   ]
  },
  "laspalmas": {
   "escrutado": 100,
   "participacion": 73.38,
   "validos": 634288,
   "cands": [
    [
     "PSOE",
     183235,
     3
    ],
    [
     "PP",
     178195,
     2
    ],
    [
     "VOX",
     121091,
     2
    ],
    [
     "1.ºCAN-CCa",
     69624,
     1
    ],
    [
     "NC-BC, PODEMOS, IU, SUMAR",
     47309,
     0
    ],
    [
     "SALF",
     18102,
     0
    ]
   ]
  },
  "leon": {
   "escrutado": 100,
   "participacion": 79.25,
   "validos": 290425,
   "cands": [
    [
     "PP",
     115155,
     2
    ],
    [
     "PSOE",
     106084,
     2
    ],
    [
     "VOX",
     49233,
     0
    ],
    [
     "FA",
     6045,
     0
    ],
    [
     "SALF",
     3053,
     0
    ]
   ]
  },
  "lleida": {
   "escrutado": 99.82,
   "participacion": 73.19,
   "validos": 219963,
   "cands": [
    [
     "PSC",
     60244,
     1
    ],
    [
     "ERC",
     51467,
     1
    ],
    [
     "PP",
     37510,
     1
    ],
    [
     "JxCat",
     34823,
     1
    ],
    [
     "VOX",
     22493,
     0
    ],
    [
     "COMUNS-FRONT AMPLI",
     5517,
     0
    ],
    [
     "ALHORA",
     2632,
     0
    ]
   ]
  },
  "lugo": {
   "escrutado": 100,
   "participacion": 78.97,
   "validos": 205879,
   "cands": [
    [
     "PP",
     102807,
     3
    ],
    [
     "PSdeG-PSOE",
     61268,
     1
    ],
    [
     "BNG",
     24284,
     0
    ],
    [
     "VOX",
     11447,
     0
    ]
   ]
  },
  "madrid": {
   "escrutado": 100,
   "participacion": 83.03,
   "validos": 4146288,
   "cands": [
    [
     "PP",
     1660453,
     17
    ],
    [
     "PSOE",
     1044641,
     10
    ],
    [
     "VOX",
     669480,
     6
    ],
    [
     "FA",
     513897,
     5
    ],
    [
     "SALF",
     62033,
     0
    ],
    [
     "D21",
     41878,
     0
    ],
    [
     "PODEMOS",
     41526,
     0
    ]
   ]
  },
  "malaga": {
   "escrutado": 100,
   "participacion": 77.45,
   "validos": 934443,
   "cands": [
    [
     "PP",
     332746,
     4
    ],
    [
     "PSOE",
     219759,
     3
    ],
    [
     "VOX",
     204825,
     3
    ],
    [
     "ADELANTE ANDALUCÍA",
     103562,
     1
    ],
    [
     "FA",
     26617,
     0
    ],
    [
     "SALF",
     25630,
     0
    ]
   ]
  },
  "melilla": {
   "escrutado": 100,
   "participacion": 70.61,
   "validos": 39972,
   "cands": [
    [
     "PSOE",
     19990,
     1
    ],
    [
     "PP",
     15308,
     0
    ],
    [
     "VOX",
     3681,
     0
    ],
    [
     "SALF",
     423,
     0
    ]
   ]
  },
  "murcia": {
   "escrutado": 100,
   "participacion": 80.23,
   "validos": 872788,
   "cands": [
    [
     "PP",
     352523,
     4
    ],
    [
     "PSOE",
     229612,
     3
    ],
    [
     "VOX",
     217539,
     3
    ],
    [
     "FA",
     32263,
     0
    ],
    [
     "SALF",
     18881,
     0
    ]
   ]
  },
  "navarra": {
   "escrutado": 100,
   "participacion": 79.96,
   "validos": 396061,
   "cands": [
    [
     "PSN-PSOE",
     125518,
     2
    ],
    [
     "UPN-PP",
     118540,
     2
    ],
    [
     "EH BILDU",
     85558,
     1
    ],
    [
     "VOX",
     32022,
     0
    ],
    [
     "FRENTE AMPLIO-FRONTE ZABALA",
     13789,
     0
    ],
    [
     "GBAI",
     6090,
     0
    ]
   ]
  },
  "ourense": {
   "escrutado": 100,
   "participacion": 78.05,
   "validos": 192385,
   "cands": [
    [
     "PP",
     96775,
     3
    ],
    [
     "PSdeG-PSOE",
     56507,
     1
    ],
    [
     "BNG",
     22282,
     0
    ],
    [
     "VOX",
     11065,
     0
    ]
   ]
  },
  "palencia": {
   "escrutado": 100,
   "participacion": 81.1,
   "validos": 103062,
   "cands": [
    [
     "PP",
     43753,
     2
    ],
    [
     "PSOE",
     35412,
     1
    ],
    [
     "VOX",
     17426,
     0
    ],
    [
     "FA",
     2102,
     0
    ],
    [
     "SALF",
     1157,
     0
    ]
   ]
  },
  "pontevedra": {
   "escrutado": 100,
   "participacion": 80.19,
   "validos": 615373,
   "cands": [
    [
     "PP",
     240551,
     3
    ],
    [
     "PSdeG-PSOE",
     195824,
     3
    ],
    [
     "BNG",
     105141,
     1
    ],
    [
     "VOX",
     42628,
     0
    ],
    [
     "FRENTE AMPLIO - FRONTE AMPLA",
     13161,
     0
    ]
   ]
  },
  "salamanca": {
   "escrutado": 100,
   "participacion": 80.94,
   "validos": 214495,
   "cands": [
    [
     "PP",
     101267,
     2
    ],
    [
     "PSOE",
     64277,
     1
    ],
    [
     "VOX",
     37424,
     1
    ],
    [
     "FA",
     3843,
     0
    ]
   ]
  },
  "tenerife": {
   "escrutado": 100,
   "participacion": 74.03,
   "validos": 588253,
   "cands": [
    [
     "PSOE",
     176703,
     3
    ],
    [
     "PP",
     175015,
     2
    ],
    [
     "VOX",
     114649,
     1
    ],
    [
     "CCa-1ºCAN",
     59442,
     1
    ],
    [
     "NC-BC, PODEMOS, IU, SUMAR",
     30048,
     0
    ],
    [
     "SALF",
     16137,
     0
    ]
   ]
  },
  "segovia": {
   "escrutado": 100,
   "participacion": 82.55,
   "validos": 95291,
   "cands": [
    [
     "PP",
     41541,
     2
    ],
    [
     "PSOE",
     30262,
     1
    ],
    [
     "VOX",
     16867,
     0
    ],
    [
     "FA",
     2636,
     0
    ],
    [
     "SALF",
     1108,
     0
    ]
   ]
  },
  "sevilla": {
   "escrutado": 99.96,
   "participacion": 80.79,
   "validos": 1248144,
   "cands": [
    [
     "PP",
     398405,
     4
    ],
    [
     "PSOE",
     359476,
     4
    ],
    [
     "VOX",
     209966,
     2
    ],
    [
     "ADELANTE ANDALUCÍA",
     181034,
     2
    ],
    [
     "FA",
     38043,
     0
    ],
    [
     "SALF",
     32498,
     0
    ]
   ]
  },
  "soria": {
   "escrutado": 100,
   "participacion": 79.49,
   "validos": 53569,
   "cands": [
    [
     "PP",
     23794,
     1
    ],
    [
     "PSOE",
     17191,
     1
    ],
    [
     "VOX",
     6107,
     0
    ],
    [
     "SY",
     4248,
     0
    ],
    [
     "FA",
     753,
     0
    ]
   ]
  },
  "tarragona": {
   "escrutado": 100,
   "participacion": 75.31,
   "validos": 446589,
   "cands": [
    [
     "PSC",
     131612,
     2
    ],
    [
     "ERC",
     95703,
     2
    ],
    [
     "PP",
     69946,
     1
    ],
    [
     "VOX",
     65835,
     1
    ],
    [
     "JxCat",
     40859,
     0
    ],
    [
     "COMUNS-FRONT AMPLI",
     19167,
     0
    ],
    [
     "SALF",
     9321,
     0
    ]
   ]
  },
  "teruel": {
   "escrutado": 100,
   "participacion": 80.88,
   "validos": 80190,
   "cands": [
    [
     "PP",
     28983,
     1
    ],
    [
     "PSOE",
     26138,
     1
    ],
    [
     "VOX",
     15196,
     1
    ],
    [
     "TERUEL EXISTE",
     6865,
     0
    ],
    [
     "SALF",
     947,
     0
    ]
   ]
  },
  "toledo": {
   "escrutado": 100,
   "participacion": 81.21,
   "validos": 442221,
   "cands": [
    [
     "PP",
     166392,
     3
    ],
    [
     "PSOE",
     140454,
     2
    ],
    [
     "VOX",
     104622,
     1
    ],
    [
     "FA",
     12093,
     0
    ],
    [
     "SALF",
     8103,
     0
    ]
   ]
  },
  "valencia": {
   "escrutado": 100,
   "participacion": 82.05,
   "validos": 1611059,
   "cands": [
    [
     "PP",
     531535,
     6
    ],
    [
     "PSOE",
     425685,
     5
    ],
    [
     "VOX",
     317072,
     3
    ],
    [
     "COMPROMIS-EUPV-PODEM-ERPV",
     253854,
     2
    ],
    [
     "SALF",
     33280,
     0
    ]
   ]
  },
  "valladolid": {
   "escrutado": 100,
   "participacion": 83.07,
   "validos": 347263,
   "cands": [
    [
     "PP",
     151515,
     2
    ],
    [
     "PSOE",
     114075,
     2
    ],
    [
     "VOX",
     55915,
     1
    ],
    [
     "FA",
     9669,
     0
    ],
    [
     "SALF",
     3778,
     0
    ]
   ]
  },
  "zamora": {
   "escrutado": 100,
   "participacion": 78.74,
   "validos": 107311,
   "cands": [
    [
     "PP",
     47724,
     2
    ],
    [
     "PSOE",
     35018,
     1
    ],
    [
     "VOX",
     18601,
     0
    ],
    [
     "FA",
     1830,
     0
    ],
    [
     "SALF",
     1166,
     0
    ]
   ]
  },
  "zaragoza": {
   "escrutado": 100,
   "participacion": 80.78,
   "validos": 584141,
   "cands": [
    [
     "PP",
     212539,
     3
    ],
    [
     "PSOE",
     156554,
     2
    ],
    [
     "VOX",
     110733,
     1
    ],
    [
     "CHA-IU-MS-FRENTE AMPLIO",
     77083,
     1
    ],
    [
     "SALF",
     8584,
     0
    ]
   ]
  }
 }
};
