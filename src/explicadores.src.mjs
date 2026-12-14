// Explicado en 1 minuto: cómo funcionan las instituciones, paso a paso y con el artículo que lo regula.
// Formato: [id (URL /explicado/<id>/), título, subtítulo, icono, pasos, dato clave, fuentes [[etiqueta, url]]]. Solo texto de la ley.
const CE = "https://www.boe.es/buscar/act.php?id=BOE-A-1978-31229";
const LOREG = "https://www.boe.es/buscar/act.php?id=BOE-A-1985-11672";
const LG = "https://www.boe.es/buscar/act.php?id=BOE-A-1997-25336";
export const EXPLICADORES = [
  ["gobierno-en-funciones", "Gobierno en funciones", "Qué puede y qué no puede hacer el Gobierno saliente", "glos", [
    "Tras unas elecciones generales, el Gobierno cesa, pero sigue «en funciones» hasta que toma posesión el nuevo.",
    "Se limita al despacho ordinario de los asuntos públicos. Solo puede ir más allá por urgencia o interés general, y debe justificarlo expresamente.",
    "No puede aprobar el proyecto de Presupuestos ni presentar proyectos de ley al Congreso o al Senado.",
    "El presidente en funciones no puede proponer la disolución de las Cortes, plantear una cuestión de confianza ni proponer un referéndum consultivo.",
    "Debe facilitar la formación del nuevo Gobierno y el traspaso de poderes."],
    "Solo gestión ordinaria hasta que tome posesión el nuevo Gobierno", [["CE, art. 101", CE + "#a101"], ["Ley 50/1997 del Gobierno, art. 21", LG + "#a21"]]],
  ["sesion-constitutiva", "Sesión constitutiva de las Cortes", "El primer día de la nueva legislatura", "cal", [
    "El Congreso elegido tiene que reunirse dentro de los 25 días siguientes a las elecciones. Tras el 29N, el 23 de diciembre de 2026.",
    "Ese día, el Congreso y el Senado eligen a su presidente y a los demás miembros de su Mesa.",
    "Los diputados y senadores juran o prometen acatar la Constitución para tomar posesión de su escaño.",
    "Después, el Rey abre la ronda de consultas con los representantes de los partidos para proponer un candidato a la investidura."],
    "Congreso y Senado se constituyen el 23 de diciembre de 2026", [["CE, arts. 68.6, 72 y 99", CE + "#a68"], ["LOREG, art. 108", LOREG + "#a108"], ["Real Decreto 806/2026", "https://www.boe.es/diario_boe/txt.php?id=BOE-A-2026-20742"]]],
  ["investidura", "Investidura", "Cómo se elige al presidente del Gobierno", "elec", [
    "El Rey consulta a los representantes de los grupos políticos y propone un candidato a través de la presidencia del Congreso.",
    "El candidato expone su programa ante el Congreso y pide la confianza de la Cámara.",
    "En la 1.ª votación necesita mayoría absoluta: 176 síes de 350.",
    "Si no la logra, 48 horas después basta con mayoría simple: más síes que noes.",
    "Si a los dos meses de la primera votación nadie la ha obtenido, se disuelven las Cortes y se repiten las elecciones."],
    "176 síes en la 1.ª votación, o más síes que noes en la 2.ª", [["CE, art. 99", CE + "#a99"]]],
  ["como-se-forma-el-gobierno", "Cómo se forma el Gobierno", "Del presidente investido a los ministros", "test", [
    "Cuando un candidato gana la investidura, el Rey lo nombra presidente del Gobierno.",
    "El presidente propone a los ministros y el Rey los nombra. También los separa del cargo a propuesta del presidente.",
    "El Gobierno lo forman el presidente, los vicepresidentes si los hay, los ministros y los demás miembros que diga la ley.",
    "Un Gobierno de coalición tiene ministros de más de un partido. La Constitución no lo regula: depende de los acuerdos entre partidos.",
    "Un pacto de investidura o de legislatura compromete votos en el Congreso, pero no ministros.",
    "Los nombramientos se publican en el BOE y el nuevo Gobierno toma posesión. Desde ese momento, el anterior deja de estar en funciones."],
    "El presidente elige a sus ministros", [["CE, arts. 98, 99, 100 y 101", CE + "#a98"]]],
  ["mocion-de-censura", "Moción de censura", "Cómo el Congreso puede cambiar de presidente", "cmp", [
    "La presenta al menos una décima parte de los diputados: 35.",
    "Es «constructiva»: tiene que incluir un candidato a presidente.",
    "No se puede votar hasta que pasen cinco días desde que se presenta.",
    "Si logra mayoría absoluta (176 síes), el candidato pasa a ser presidente.",
    "Si no prospera, quienes la firmaron no pueden presentar otra en el mismo periodo de sesiones."],
    "176 síes · desde 1978 solo ha prosperado una, en 2018", [["CE, arts. 113 y 114", CE + "#a113"]]],
  ["cuestion-de-confianza", "Cuestión de confianza", "Cuando el presidente pide el apoyo del Congreso", "test", [
    "La plantea el presidente, tras deliberarlo con el Consejo de Ministros.",
    "Es sobre su programa o sobre una declaración de política general.",
    "La gana con mayoría simple: más síes que noes.",
    "Si la pierde, el Gobierno dimite y se elige un nuevo presidente por el procedimiento de investidura."],
    "Basta con mayoría simple", [["CE, arts. 112 y 114", CE + "#a112"]]],
  ["ley-dhondt", "Ley D'Hondt", "Cómo se reparten los escaños de cada provincia", "data", [
    "Solo entran las candidaturas con al menos el 3 % de los votos válidos de la provincia.",
    "Los votos de cada candidatura se dividen entre 1, 2, 3… hasta el número de escaños en juego.",
    "Los escaños van a los cocientes más altos, uno a uno.",
    "Ejemplo con 3 escaños: A 100 votos, B 60 y C 30. Cocientes: A 100 y 50, B 60, C 30 y B 30. Resultado: A 2 escaños, B 1, C 0."],
    "Barrera del 3 % en cada provincia", [["LOREG, art. 163", LOREG]]],
  ["como-se-hace-una-ley", "Cómo se hace una ley", "Del proyecto al BOE", "prog", [
    "La propone el Gobierno (proyecto de ley), los grupos del Congreso o el Senado, un parlamento autonómico o 500.000 ciudadanos con su firma.",
    "El Congreso la debate, la enmienda y la aprueba.",
    "El Senado tiene dos meses para aprobarla, enmendarla o vetarla (el veto requiere mayoría absoluta).",
    "El Congreso puede levantar el veto: con mayoría absoluta enseguida o con mayoría simple pasados dos meses.",
    "El Rey la sanciona en 15 días y se publica en el BOE. Las leyes orgánicas necesitan mayoría absoluta del Congreso en una votación final."],
    "Leyes orgánicas: 176 síes en el Congreso", [["CE, arts. 81 y 87–91", CE + "#a87"]]],
  ["decreto-ley", "Decreto-ley", "La norma urgente del Gobierno", "glos", [
    "Lo dicta el Gobierno solo en caso de «extraordinaria y urgente necesidad».",
    "No puede tocar las instituciones básicas del Estado, los derechos del Título I, el régimen de las comunidades ni el derecho electoral general.",
    "El Congreso tiene 30 días para convalidarlo o derogarlo.",
    "Además, puede tramitarlo como proyecto de ley para cambiarlo con enmiendas."],
    "30 días para que el Congreso lo convalide", [["CE, art. 86", CE + "#a86"]]],
  ["presupuestos-generales", "Presupuestos del Estado", "Las cuentas del año", "data", [
    "El Gobierno los elabora y los presenta al Congreso al menos tres meses antes de que acaben los del año anterior.",
    "Las Cortes los examinan, los enmiendan y los aprueban.",
    "Si el 1 de enero no hay presupuestos nuevos, se prorrogan automáticamente los anteriores."],
    "Sin presupuestos nuevos se prorrogan los anteriores", [["CE, art. 134", CE + "#a134"]]],
  ["adelanto-electoral", "Adelanto electoral", "Cuándo puede el presidente convocar elecciones", "cal", [
    "El presidente puede disolver las Cortes, bajo su exclusiva responsabilidad y tras deliberarlo con el Consejo de Ministros.",
    "No puede hacerlo si hay una moción de censura en trámite.",
    "Tampoco antes de un año desde la disolución anterior, salvo si fracasa la investidura.",
    "Las elecciones se celebran el día 54 después de publicarse el decreto de convocatoria en el BOE."],
    "Elecciones 54 días después de la convocatoria", [["CE, art. 115", CE + "#a115"], ["LOREG, art. 42", LOREG + "#a42"]]],
  ["escrutinio-y-proclamacion", "Del recuento a los electos", "Escrutinio general, reclamaciones y proclamación", "data", [
    "La noche electoral solo hay un recuento provisional. El oficial es el escrutinio general de cada junta electoral provincial, que empieza el quinto día después de la votación.",
    "Es un acto público: la junta no puede anular actas ni votos, y debe terminar como muy tarde el octavo día.",
    "Ese mismo día se cuentan los votos de los españoles que viven en el extranjero (CERA).",
    "Los partidos tienen un día para reclamar. La junta resuelve en un día y se puede recurrir a la Junta Electoral Central.",
    "Después, la junta proclama a los diputados y senadores electos.",
    "La proclamación se puede recurrir ante el Tribunal Supremo en tres días (recurso contencioso-electoral), y su sentencia, ante el Constitucional en amparo."],
    "Escrutinio oficial: del 5.º al 8.º día después de votar", [["LOREG, arts. 103–108", LOREG + "#a103"], ["LOREG, arts. 109–114", LOREG + "#a109"]]],
  ["voto-exterior", "Voto desde el extranjero", "Cómo votan los españoles que viven fuera (CERA)", "elec", [
    "Votan los españoles inscritos como residentes en el extranjero (censo CERA). Desde 2022 no hace falta pedir el voto: la documentación llega de oficio.",
    "Pueden votar en urna en su consulado o embajada, entre el octavo y el tercer día antes de las elecciones.",
    "O por correo, enviando el sobre al consulado. Tiene que llegar como tarde el quinto día antes de las elecciones.",
    "El consulado sella y remite los votos, que llegan a las juntas electorales provinciales.",
    "Se meten en la urna y se cuentan el día del escrutinio general, unos días después de las elecciones. Por eso pueden cambiar algún escaño respecto a la noche electoral."],
    "Se cuenta en el escrutinio general, no la noche electoral", [["LOREG, art. 75", LOREG + "#a75"]]],
  ["como-se-elige-el-senado", "Cómo se elige el Senado", "Senadores por provincia, islas y comunidades", "data", [
    "Cada provincia elige 4 senadores. Gran Canaria, Mallorca y Tenerife eligen 3; Ceuta y Melilla, 2; y el resto de islas, 1 cada una.",
    "Desde 2026, Ibiza y Formentera eligen un senador cada una por separado: en total, 209 senadores de elección directa.",
    "En una provincia se puede votar hasta a 3 candidatos, de cualquier partido. Salen los 4 más votados.",
    "Además, cada parlamento autonómico designa 1 senador más otro por cada millón de habitantes.",
    "El Senado se elige para cuatro años y es la Cámara de representación territorial."],
    "209 senadores elegidos en las urnas, más los autonómicos", [["CE, art. 69", CE + "#a69"], ["LOREG, arts. 165 y 166", LOREG + "#a165"]]],
];
