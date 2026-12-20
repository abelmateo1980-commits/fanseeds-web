/* Recomendación por zona y ambiente (prueba). Datos: «Texto para la web» de los dossiers de muestra
   (Cuenca del Salado, Oeste y Norte, Sudeste y Sudoeste de Buenos Aires). Lo marcado BORRADOR no se muestra: va «Sin dato todavía».
   Zonas y partidos: estudio/zonas.md (aprobado por Abel el 20/12). */
(function(){
const raiz=document.getElementById('rz');if(!raiz)return;
const WA='https://wa.me/5492352525552';
const NB='\u00a0';
const kg=s=>s+NB+'kg/ha';
const esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const norm=s=>s.normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase().replace(/\s+/g,' ').trim();

const ZONAS={nba:'Norte de Buenos Aires',oeste:'Oeste arenoso',salado:'Cuenca del Salado',se:'Sudeste',so:'Sudoeste'};
/* qué datos usa cada zona; las que no tienen, dicen «Estamos preparando esta zona» */
const DATOS={salado:'S',nba:'ON',oeste:'ON',se:'SE',so:'SO'};
const PARTIDOS={};[
 ['nba','Pergamino,Arrecifes,Bolívar,Bragado,Chacabuco,Chivilcoy,Junín,Mercedes,Nueve de Julio,Rojas,San Antonio de Areco,Leandro N. Alem,Carlos Casares,Salto,Colón,San Nicolás,Ramallo,San Pedro,Baradero,Capitán Sarmiento,Carmen de Areco,San Andrés de Giles,Alberti,General Arenales,General Viamonte,Suipacha,Exaltación de la Cruz,Zárate,Campana,Luján,General Rodríguez,Marcos Paz,General Las Heras'],
 ['oeste','Carlos Tejedor,Daireaux,Florentino Ameghino,General Pinto,General Villegas,Hipólito Yrigoyen,Lincoln,Pehuajó,Pellegrini,Rivadavia,Salliqueló,Trenque Lauquen,Tres Lomas'],
 ['salado','Rauch,Chascomús,Ayacucho,Maipú,General Madariaga,Las Flores,Azul,Saladillo,General Alvear,Dolores,La Costa,Pinamar,Villa Gesell,Mar Chiquita,Magdalena,Punta Indio,General Belgrano,Tapalqué,General Lavalle,Tordillo,San Miguel del Monte,Castelli,25 de Mayo,Lobos,Brandsen,Navarro,Roque Pérez,General Paz,Pila,General Guido,Lezama,Cañuelas,San Vicente'],
 ['se','Necochea,Lobería,General Pueyrredon,General Alvarado,Balcarce,Tandil,Olavarría,Benito Juárez,Laprida,General La Madrid'],
 ['so','Puan,Tornquist,Bahía Blanca,Coronel Rosales,Saavedra,Coronel Pringles,Tres Arroyos,Adolfo Gonzales Chaves,San Cayetano,Coronel Dorrego,Guaminí,Adolfo Alsina,Coronel Suárez,Monte Hermoso,Villarino,Patagones']
].forEach(([z,l])=>l.split(',').forEach(p=>PARTIDOS[p]=z));
const NORM={};Object.keys(PARTIDOS).forEach(p=>NORM[norm(p)]=p);
const AMBS=[['loma','Loma','Lugar alto, no se encharca'],['media','Media loma','Se humedece en años lluviosos'],['dulce','Bajo dulce','Se encharca y no tiene sales'],['alc','Bajo alcalino','Se encharca, deja costra blanca y el pH es mayor de 7,8']];

/* fuentes; solo se enlaza el repositorio del INTA y la revista que publica el trabajo */
const RI='https://repositorio.inta.gob.ar/handle/20.500.12123/';
const F={
 lauric14:['INTA AER Bahía Blanca y EEA Bordenave. Lauric, A.; Torres Carbonell, C. y De Leo, G., «Implantación de pasturas de pasto llorón y agropiro alargado en zona semiárida», Desafío 21 n.º 38, 2014, pp. 14–16.',RI+'3500'],
 arroquy19:['INTA AER Coronel Suárez, EEA Bordenave. Arroquy, G., marzo de 2019.'],
 forjan17:['Chacra Experimental Integrada Barrow (MDA–INTA). Forján, H. J.; Istilart, C. y Manso, L., «La siembra asociada de pasturas con trigo», Agro Barrow n.º 60, julio de 2017.',RI+'3123'],
 wehrhahne13:['Chacra Experimental Integrada Barrow (MDA–INTA). Wehrhahne, Agro Barrow n.º 52, mayo de 2013, p. 14.'],
 tranier14:['INTA EEA Bordenave. Tranier Pérez, E. A. y Mayo, A., «Sorgos para pastoreo: criterios a tener en cuenta para la realización de este recurso forrajero», Desafío 21 n.º 38, 2014.',RI+'3515'],
 vasicek19:['INTA EEA Hilario Ascasubi. Vasicek, J. P., «Manual de recomendaciones para la implantación y manejo de pasturas perennes cultivadas en el extremo austral bonaerense», 2019.','https://www.argentina.gob.ar/sites/default/files/guia_manejo_pasturas_perennes.pdf'],
 quintana20:['INTA EEA Hilario Ascasubi y UNS. Quintana, M.; Reinoso, O. J. y Renzi, J. P., «Efecto del momento de aprovechamiento forrajero sobre el banco de semillas de Vicia villosa Roth», póster, 2020.','https://repositorio.inta.gob.ar/bitstream/handle/20.500.12123/10581/INTA_CRBsAsSur_EEAHilarioAscasubi_Quintana_M_efecto_momento_aprovechamiento_forrajero_banco_semillas.pdf?sequence=1&isAllowed=y'],
 marino25:['INTA EEA Balcarce. Marino, A.; Cicore, P. L. y Berone, G. D., «La “raíz del éxito”: una buena pastura comienza en la siembra», Visión Rural, mayo de 2025.',RI+'23786'],
 guido24:['INTA EEA Balcarce. Guido, S. R. y Urcola, H. A., febrero de 2024.'],
 tosi18:['INTA EEA Balcarce. Tosi, J. C., marzo de 2018.'],
 grasa22:['INTA EEA Balcarce y FCA-UNMdP. Grasa, O.; Marino, A.; Urcola, H. A. y Berone, G. D., Visión Rural, mayo de 2022.'],
 iturralde20:['INTA AER Olavarría y EEA Balcarce. Iturralde Elortegui, M. R.; Berone, G. D. y otros, «¿Qué puede pasar si se inunda un potrero durante la implantación de agropiro alargado?», Visión Rural, mayo de 2020.',RI+'10102'],
 beroneF21:['Unidad Integrada Balcarce. Berone, G. D.; Recavarren, P. M. y Marino, M. A., «¿Cada cuánto damos la vuelta en pastoreos de festuca?», Visión Rural 137, 2021.','https://repositorio.inta.gob.ar/bitstream/handle/20.500.12123/9704/INTA_CRBsAsSur_EEABalcarce_Berone_GD_Cada_cu%c3%a1nto_vuelta_pastoreos_festucas.pdf?sequence=1&isAllowed=y'],
 tunon22:['Unidad Integrada Balcarce. Tuñón, G. y Berone, G. D., «Manejo del pastoreo: una herramienta para calcular cuál debería ser la cobertura promedio en cada momento del año», Visión Rural 142, 2022.','https://repositorio.inta.gob.ar/bitstream/handle/20.500.12123/12229/INTA_CRBsAsSur_EEABalcarce_Berone_GD_Manejo_pastoreo_herramienta_calcular.pdf?sequence=1&isAllowed=y'],
 berone20:['Unidad Integrada Balcarce. Berone, G. D., «Manejo de pasturas por stock y tasa de crecimiento», Visión Rural 135, 2020.','https://repositorio.inta.gob.ar/bitstream/handle/20.500.12123/9367/INTA_CRBsAsSur_EEABalcarce_Berone_GD_Manejo_pastura_stock_tasa.pdf?sequence=1&isAllowed=y'],
 petigrosso22:['INTA EEA Balcarce. Petigrosso, L. R. y Cantón, G. J., «Estrategias de manejo de festuca tóxica», ALPA Campo 1(3), octubre de 2022.'],
 petigrosso20:['Unidad Integrada Balcarce. Petigrosso, L. R.; Colabelli, M. y Poo, J. I., «¿Cómo muestrear pasturas de festuca infectadas con hongo endófito?», Visión Rural 132, 2020.','https://repositorio.inta.gob.ar/bitstream/handle/20.500.12123/10101/INTA_CRBsAsSur_EEABalcarce_Petigrosso_LR_Muestrear_pasturas_festuca_infectadas.pdf?sequence=1&isAllowed=y'],
 borrajo26:['INTA EEA Cuenca del Salado. Borrajo, C. I., «Implantación de pastura para sistemas ganaderos sustentables: estrategias desde la siembra al primer pastoreo», marzo de 2026.',RI+'26055'],
 borrajoFi:['INTA EEA Cuenca del Salado. Borrajo, C. I. y otros, «Manejo forrajero de festuca infectada con el hongo causante de festucosis», informe técnico, diciembre de 2024.','https://repositorio.inta.gob.ar/bitstream/handle/20.500.12123/23321/INTA_CRBsAsSur_EEACuenca%20del%20Salado_Borrajo_CI_Manejo_forrajero_festuca.pdf?sequence=1&isAllowed=y'],
 borrajoFs:['INTA EEA Cuenca del Salado. Borrajo, C. I., «Festuca alta y festucosis en la Cuenca del Salado: alternativas de manejo», Revista Argentina de Producción Animal 44(2), 2024.','https://repositorio.inta.gob.ar/bitstream/handle/20.500.12123/22751/INTA_CRBsAsSur_EEACuencadelSalado_Borrajo_CI_Festuca_alta_y_festucosis_en_la_Cuenca_del_Salado.pdf?sequence=1&isAllowed=y'],
 berone21:['INTA EEA Balcarce y EEA General Villegas. Berone, G. y Sardiña, C., «Pastoreo de alfalfa: nuevas ideas para optimizar producción y persistencia», Visión Rural 139, 2021, pp. 36–38.','https://repositorio.inta.gob.ar/bitstream/20.500.12123/10814/1/INTA_CRBsAs_EEABalcarce_Berone_GD_Pastoreo_alfalfa_nuevas_ideas.pdf'],
 mendez21:['INTA EEA General Villegas. Méndez, D. y otros, «La utilización de alfalfa en verano con mayor frecuencia de defoliación generó incrementos en la producción animal», Memoria Técnica 2020–2021, p. 60.','https://repositorio.inta.gob.ar/bitstream/20.500.12123/19628/1/INTA_CRBsAsNorte_EEAGeneralVillegas_Mendez_D_Utilizacion_alfalfa_verano_frecuencia_defoliacion.pdf'],
 medina24:['UNNOBA e INTA EEA Pergamino. Medina, E.; Pacente, E.; Beribe, M. J. y Scheneiter, Ó., «Respuesta a la altura de pastoreo de festuca alta defoliada según la vida media foliar», RTA 12(44), abril de 2024, pp. 54–60.'],
 kussrow19:['UNNOBA e INTA EEA Pergamino. Kussrow, N. y Scheneiter, J. O., «Control de la floración en agropiro alargado: ¿compromiso entre cantidad y calidad del forraje?», RTA 10(39), abril de 2019, pp. 69–72.','https://repositorio.inta.gob.ar/bitstream/20.500.12123/5148/1/INTA_CRBsAsNorte_EEAPergamino_Kussrow_Nahuel_Control_de_la_floracion_en_agropiro_alargado_compromiso_entre_cantidad_y_calidad_del_forraje.pdf'],
 barletta13:['INTA. Barletta, P. y otros, «Abundancia de trébol rojo y trébol blanco en pasturas del centro y norte de la provincia de Buenos Aires», RIA 39(1), 2013, pp. 95–104.','https://repositorio.inta.gob.ar/bitstream/20.500.12123/605/1/RIA_2013_VOLUMEN%2039_N%c2%ba1_p.95-104.pdf'],
 borrajoAg:['INTA EEA Cuenca del Salado. Borrajo, C. I., «Agropiro para la Cuenca del Salado», sin fecha.'],
 castano:['INTA EEA Balcarce. Castaño, J., «Pasturas y mezclas más adecuadas para la Cuenca del Salado», 2001.'],
 agnusdei:['INTA EEA Balcarce. Agnusdei, M. y otros, «Más producción de carne, menos riesgo y más flexibilidad con pasturas perennes en suelos bajos. Guía práctica para su implementación», sin fecha.'],
 criado:['INTA EEA Cuenca del Salado. Criado, C. A., Publicación Técnica, marzo de 2014.'],
 vignolio:['Unidad Integrada FCA-UNMdP / INTA Balcarce. Vignolio, O. R.; Cambareri, G. S. y Maceira, N. O., «Lotus tenuis (Waldst. & Kit.): productividad y manejo agronómico», Revista Argentina de Producción Animal 30(1): 97–116, 2010.','https://www.aapa.org.ar/rapa/30/1/009-819RBVignolio.pdf'],
 mattera:['INTA EEA Pergamino y EEA Rafaela. Mattera, J.; Camarasa, J.; Pacente, E. y Gastaldi, L., «Siembra de pasturas: ¿cuánto, cuándo y cómo?», 2019.',RI+'4674'],
 lavarello:['INTA EEA Pergamino. Lavarello Herbín, Mattera y Pacente, «Forrajes post sequía», junio de 2023.',RI+'14923'],
 estelrrich:['INTA AER Bolívar y EEA Pergamino. Estelrrich, Pérez y Giles García, «Pensando en la siembra de pasturas y verdeos en el centro oeste bonaerense», marzo de 2025.',RI+'21717'],
 scheneiter:['INTA EEA Pergamino. Scheneiter, Camarasa, Mattera y Pacente, «Identificación de ambientes para la siembra de pasturas en el norte de la provincia de Buenos Aires», febrero de 2020.',RI+'6983'],
 kent:['INTA EEA Anguil. Kent y Ruiz, «Tréboles de olor», en «Forrajeras cultivadas para la provincia de La Pampa», Ediciones INTA, 2019.',RI+'6099'],
 borrajoMer:['INTA EEA Mercedes. Borrajo, C. I., «Cuidados para la siembra de raigrás anual», 2010.']};
const FAN='Criterio técnico de FAN Seeds';

/* especie → producto de la página (null: hay más de un producto o ninguno) */
const PROD={'Alfalfa':null,'Festuca alta':'festuca','Cebadilla criolla':'cebadilla','Pasto ovillo':'pasto-ovillo','Raigrás perenne':'raigras-perenne','Trébol rojo':'trebol-rojo','Trébol blanco':'trebol-blanco-zapican','Lotus corniculatus':'lotus-corniculatus','Lotus tenuis':'lotus-tenuis','Agropiro alargado':'agropiro','Melilotus':'melilotus','Raigrás anual':null,'Vicia villosa':'vicia-villosa'};

const SAL='Dato de la Cuenca del Salado, otra zona';
const IMPL_S=[{t:'El INTA aconseja no pasar de 3 especies por mezcla.',f:['borrajo26']},{t:'El nitrógeno se aplica una vez implantada la pastura, según cuánto forraje extra necesites.',f:['borrajo26']}];
const CUANDO_ON=[{t:'Marzo y abril son los mejores meses.',f:['mattera']},{t:'Evitá sembrar después de mediados de junio.',f:['lavarello']}];
const TRES={t:'Esta mezcla tiene 4 especies y el INTA aconseja no pasar de 3. Si querés simplificarla, escribinos y un técnico de FAN Seeds te orienta sobre cuál sacar.',f:['borrajo26']};
/* Cómo pastorear: dossier-salado-manejo.md y dossier-oeste-norte-ba-manejo.md (solo datos de la zona) */
const P1={t:'Primer pastoreo: antes de entrar, hacé la prueba de anclaje. Agarrá un puñado de pasto como lo haría la lengua de la vaca y dale un tirón seco: si se cortan las hojas y la planta queda, está lista; si sale con raíz, esperá. Que sea un despunte liviano y corto, dejando remanente para que rebrote rápido.',f:['borrajo26']};
const FEST_S=[{t:'Festuca alta: pastoreala cuando cada macollo tenga 3 hojas vivas y dejá hoja verde de remanente para que rebrote.',f:['borrajoFi','borrajoFs']},{t:'Para controlar la floración, en un ensayo en la zona funcionaron mejor dos pastoreos intensos (5 cm de remanente) separados por 15 días, entre agosto y septiembre.',f:['borrajoFs']},{t:'Festucosis: un análisis de laboratorio dice si tu festuca tiene el hongo, pero no mide la toxina. Si lo tiene, vigilá a la hacienda y sacala del lote al primer síntoma.',f:['borrajoFi','borrajoFs']}];
const ALF_ON=[{t:'Alfalfa: empezá a pastorear antes de que aparezca cualquier flor. En general, que ninguna franja pase de 30–40 cm al entrar; en primavera, empezá con las primeras franjas a 15–20 cm, así las últimas llegan a 35–40 cm como máximo.',f:['berone21']},{t:'Sacá la hacienda cuando queden 5–7 cm y no la dejes más de 3–5 días por franja.',f:['berone21']},{t:'Volvé a cada franja cada 15–25 días, según cómo crezca el pasto. En verano, cada 15 días como máximo, para entrar con menos de 35 cm.',f:['berone21','mendez21']}];
const FEST_ON={t:'Festuca alta: entre un pastoreo y el siguiente, dejala descansar el tiempo que tarda una hoja nueva en empezar a amarillear (vida media foliar). En un ensayo en Pergamino, ese descanso fue más corto a principios de la primavera que en otoño y a fines de la primavera.',f:['medina24']};
const KCALC={t:'El INTA da la densidad en semillas viables por m²; los kilos son una cuenta de FAN Seeds, con el peso de semilla de referencia de la Universidad de Buenos Aires y un valor cultural de 85–100 %. Valor cultural: el porcentaje de semilla pura que germina; usá el que dice el rótulo de tu bolsa; si tu bolsa dice menos, hacen falta más kilos.',lbl:'Kilos: cálculo de FAN Seeds.'};

/* Cuenca del Salado */
const S={
 loma:{resumen:'Para la loma, el INTA propone dos mezclas: una con alfalfa y otra sin alfalfa.',
  que:['Alfalfa','Festuca alta','Cebadilla criolla','Pasto ovillo','Raigrás perenne','Trébol rojo'],fq:['borrajo26'],
  cuanto:[
   {g:'Mezcla con alfalfa',filas:[{q:'Alfalfa',d:kg('8–10'),f:['castano'],n:'la fuente no indica si es semilla peleteada'},{q:'Pasto ovillo',d:kg('4–6'),f:['castano']},{q:'Cebadilla criolla',d:kg('6–8'),f:['castano']}]},
   {g:'Mezcla sin alfalfa',filas:[{q:'Raigrás perenne',d:null},{q:'Cebadilla criolla',d:kg('4–8'),f:['castano']},{q:'Pasto ovillo',d:kg('4–5'),f:['castano']},{q:'Trébol rojo',d:kg('3–4'),f:['castano']}],nota:TRES}],
  sin:['Festuca alta'],
  cuando:[{t:'Otoño temprano: marzo es el mejor mes.',f:['borrajo26']}],implantar:IMPL_S,pastorear:{l:[P1],sin:'Alfalfa, cebadilla criolla, pasto ovillo, raigrás perenne y trébol rojo'}},
 media:{resumen:'Para la media loma, el INTA propone dos mezclas, según cómo drena el suelo.',
  que:['Festuca alta','Cebadilla criolla','Pasto ovillo','Trébol rojo','Trébol blanco','Lotus corniculatus'],fq:['borrajo26'],
  notas:[{t:'La alfalfa también va en media loma.',fan:true}],
  cuanto:[
   {g:'Media loma fértil y bien drenada',filas:[{q:'Festuca alta',d:kg('8–10'),f:['castano']},{q:'Trébol blanco',d:kg('0,5–1'),f:['castano']},{q:'Trébol rojo',d:kg('2–3'),f:['castano']}],nota:{t:'La mezcla del INTA lleva además raigrás perenne. FAN Seeds lo indica para loma; en media loma también puede ir: consultá al técnico.',fan:true}},
   {g:'Drenaje difícil y pH de 7–7,5 o más',filas:[{q:'Festuca alta',d:kg('8–10'),f:['castano']},{q:'Agropiro alargado',d:kg('15–20'),f:['castano']},{q:'Lotus tenuis',d:kg('2–3'),f:['castano']},{q:'Trébol blanco',d:kg('1'),f:['castano']}],nota:TRES}],
  sin:['Alfalfa','Cebadilla criolla','Pasto ovillo','Lotus corniculatus'],
  cuando:[{t:'Marzo es el mejor mes. En Rauch, cuanto más se atrasa la siembra de festuca entre marzo y junio, más tarda el primer pastoreo.',f:['borrajo26']}],implantar:IMPL_S,pastorear:{l:[P1,...FEST_S],sin:'Trébol blanco y trébol rojo'}},
 dulce:{resumen:'En el bajo dulce van la festuca alta y leguminosas como el trébol blanco y el Lotus tenuis.',
  que:['Festuca alta','Trébol blanco','Lotus corniculatus','Lotus tenuis'],fq:['borrajo26'],
  notas:[{t:'Donde domina el gramón, un pasto nativo de los bajos, el ambiente es apto para festuca alta.',f:['agnusdei']},
   {t:'Cuidá lo que ya tiene el bajo dulce: sus especies de verano, como el pasto miel y el Lotus tenuis, son de alto valor forrajero. Para el INTA, «resulta extraño» usar estos bajos para raigrás anual, porque se pierden esas ventajas, y propone usar para eso pasturas o pastizales de media loma degradados.',f:['castano']}],
  cuanto:[{g:'Pura o en mezcla',filas:[{q:'Festuca alta, pura',d:kg('15'),f:['agnusdei']},{q:'Lotus tenuis, puro',d:kg('8'),f:['criado']},{q:'Lotus tenuis, en mezcla',d:kg('2–4'),f:['criado']}]}],
  sin:['Trébol blanco','Lotus corniculatus'],
  cuando:[{t:'Templadas: marzo es el mejor mes.',f:['borrajo26']},{t:'Lotus tenuis: sembralo en agosto–setiembre. No conviene en febrero–abril: con el frío del otoño se pierde semilla por insectos y pájaros.',f:['criado']},{t:'Para intersembrar Lotus tenuis en un pastizal natural, en la Pampa Deprimida se ha hecho preferentemente en otoño.',f:['vignolio']}],
  implantar:IMPL_S,pastorear:{l:[P1,...FEST_S,{t:'Según el INTA, con la festuca conviene sumar leguminosas como el Lotus tenuis, que dan forraje en primavera y verano.',f:['borrajoFs']}],sin:'Lotus tenuis y trébol blanco'}},
 alc:{resumen:'En el bajo con sales y pH alto, la base es el agropiro alargado, acompañado de Lotus tenuis o de melilotus.',
  que:['Agropiro alargado','Lotus tenuis','Melilotus'],fq:['borrajo26','castano'],
  notas:[{t:'Donde domina el pelo de chancho, un pasto nativo que indica suelo alcalino (pH de 8–9), el ambiente es apropiado para agropiro alargado.',f:['agnusdei','vignolio']}],
  cuanto:[{g:'Con agropiro',filas:[{q:'Agropiro alargado',d:kg('25–35'),f:['borrajoAg','agnusdei']},{q:'Lotus tenuis',d:kg('2–3'),f:['castano','vignolio']},{q:'Melilotus',d:kg('4–5'),f:['castano','vignolio']}]}],
  cuando:[{t:'Agropiro: marzo es el mejor mes.',f:['borrajo26']},{t:'Lotus tenuis: agosto–setiembre.',f:['criado']},{t:'Para intersembrar Lotus tenuis en un pastizal natural, en la Pampa Deprimida se ha hecho en otoño.',f:['vignolio']}],
  implantar:IMPL_S,pastorear:{l:[P1,{t:'Agropiro alargado: si en invierno ves pocos macollos y suelo desnudo, según el INTA las causas suelen ser el sobrepastoreo, la falta de nitrógeno o fallas en la implantación.',f:['borrajoFs']}],sin:'Lotus tenuis y melilotus'}}};

/* Oeste y Norte de Buenos Aires */
const ON={
 loma:{resumen:'En la loma agrícola va la alfalfa, que necesita suelo fértil y bien drenado, con gramíneas templadas.',
  que:['Alfalfa','Festuca alta','Cebadilla criolla','Pasto ovillo','Trébol blanco'],fq:['scheneiter'],
  notas:[{t:'La alfalfa necesita suelo fértil y muy buen drenaje para producir y persistir.',f:['estelrrich']},
   {t:'Si la loma es arcillosa, otra opción sin alfalfa ni pasto ovillo: trébol rojo, trébol blanco, festuca alta, cebadilla criolla y raigrás perenne.',f:['scheneiter']},
   {t:'Si la loma es arenosa: agropiro alargado y melilotus, entre las especies de nuestra línea.',f:['scheneiter']}],
  cuanto:[
   {g:'Lo que recomienda el INTA de la zona (INTA Pergamino)',filas:[{q:'Alfalfa pura',d:kg('9–10,5'),n:'semilla desnuda; 11,5–13,5 peleteada',f:['mattera']},{q:'Alfalfa con festuca alta: alfalfa',d:kg('6,5–8,5'),n:'desnuda; 8,5–11 peleteada',f:['mattera']},{q:'Alfalfa con festuca alta: festuca',d:kg('4–6'),n:'desnuda',f:['mattera']},{q:'Alfalfa con cebadilla criolla: alfalfa',d:kg('7–9'),n:'desnuda; 9–12 peleteada',f:['mattera']},{q:'Alfalfa con cebadilla criolla: cebadilla',d:'tec'}],nota:KCALC},
   {g:'Otra referencia · Mezcla con alfalfa',filas:[{q:'Alfalfa',d:kg('8–10'),f:['castano'],n:'la fuente no indica si es semilla peleteada',otra:SAL},{q:'Pasto ovillo',d:kg('4–6'),f:['castano'],otra:SAL},{q:'Cebadilla criolla',d:kg('6–8'),f:['castano'],otra:SAL}]},
   {g:'Otra referencia · Mezcla sin alfalfa',filas:[{q:'Raigrás perenne',d:null},{q:'Cebadilla criolla',d:kg('4–8'),f:['castano'],otra:SAL},{q:'Pasto ovillo',d:kg('4–5'),f:['castano'],otra:SAL},{q:'Trébol rojo',d:kg('3–4'),f:['castano'],otra:SAL}],nota:TRES},
   {g:'Loma arenosa',filas:[{q:'Melilotus, puro',d:kg('10–15'),f:['kent'],n:'semilla escarificada',otra:'Dato de la provincia de La Pampa, otra zona'}]}],
  sin:['Trébol blanco','Agropiro alargado en loma arenosa','Alfalfa en loma arenosa'],
  cuando:CUANDO_ON,implantar:null,pastorear:{l:[...ALF_ON,FEST_ON],sin:'Cebadilla criolla, pasto ovillo y trébol blanco'}},
 media:{resumen:'En la media loma de suelo degradado o que a veces se encharca, donde la alfalfa no prospera, va festuca alta con trébol rojo y trébol blanco.',
  que:['Festuca alta','Trébol rojo','Trébol blanco'],fq:['mattera'],
  notas:[{t:'La alfalfa también va en media loma.',fan:true}],
  cuanto:[
   {g:'Lo que recomienda el INTA de la zona (INTA Pergamino)',filas:[{q:'Festuca alta',d:kg('8,5–10'),n:'semilla desnuda',f:['mattera']},{q:'Trébol rojo',d:kg('3–3,5'),n:'semilla desnuda',f:['mattera']},{q:'Trébol blanco',d:'tec'}],nota:KCALC},
   {g:'Otra referencia · Media loma fértil y bien drenada',filas:[{q:'Festuca alta',d:kg('8–10'),f:['castano'],otra:SAL},{q:'Trébol blanco',d:kg('0,5–1'),f:['castano'],otra:SAL},{q:'Trébol rojo',d:kg('2–3'),f:['castano'],otra:SAL}],nota:{t:'La mezcla del INTA lleva además raigrás perenne. FAN Seeds lo indica para loma; en media loma también puede ir: consultá al técnico.',fan:true}},
   {g:'Otra referencia · Drenaje difícil y pH de 7–7,5 o más',filas:[{q:'Festuca alta',d:kg('8–10'),f:['castano'],otra:SAL},{q:'Agropiro alargado',d:kg('15–20'),f:['castano'],otra:SAL},{q:'Lotus tenuis',d:kg('2–3'),f:['castano'],otra:SAL},{q:'Trébol blanco',d:kg('1'),f:['castano'],otra:SAL}]}],
  sin:['Alfalfa'],
  cuando:CUANDO_ON,implantar:null,pastorear:{l:[FEST_ON,{t:'Controlá la floración de la festuca con un pastoreo intenso cuando empieza a encañar, a fin de invierno, o con un corte después de un pastoreo, al principio de la floración.',f:['medina24']},{t:'Trébol rojo: según el INTA, el pastoreo continuo, una mala implantación y las enfermedades de raíz reducen su persistencia. Para revisar la sanidad, sacá plantas y mirá las raíces: los nódulos rosados indican que fijan nitrógeno; buscá también daño de insectos y podredumbres.',f:['barletta13']},{t:'Si sembrás alfalfa también en media loma: entrá antes de que aparezca cualquier flor, que ninguna franja pase de 30–40 cm, y sacá la hacienda con 5–7 cm de remanente.',f:['berone21']}],sin:'Cuándo entrar y cuánto dejar en los tréboles'}},
 dulce:{resumen:'En el bajo que se encharca pero no tiene sales van festuca alta, trébol blanco y Lotus tenuis.',
  que:['Festuca alta','Trébol blanco','Lotus tenuis','Raigrás anual'],fq:['scheneiter'],
  notas:[{t:'El Lotus tenuis va donde la humedad está garantizada.',f:['scheneiter']},
   {t:'Raigrás anual: dos fuentes del INTA no coinciden. El INTA de Pergamino lo incluye entre las especies del bajo dulce. Para el INTA de Balcarce, en cambio, «resulta extraño» sembrarlo en bajos dulces, porque se pierden las especies de verano que ya tiene el bajo, y propone usar para eso pasturas o pastizales de media loma degradados.',f:['scheneiter','castano']}],
  cuanto:[{g:'Pura o en mezcla',filas:[{q:'Festuca alta, pura',d:kg('15'),f:['agnusdei'],otra:SAL},{q:'Lotus tenuis, puro',d:kg('8'),f:['criado'],otra:SAL},{q:'Lotus tenuis, en mezcla',d:kg('2–4'),f:['criado'],otra:SAL},{q:'Raigrás anual diploide',d:kg('20'),f:['borrajoMer'],otra:'Dato de Corrientes, otra zona'},{q:'Raigrás anual tetraploide',d:kg('25'),f:['borrajoMer'],otra:'Dato de Corrientes, otra zona'}]}],
  sin:['Trébol blanco'],
  cuando:[{t:'Otoño. Como el bajo se puede anegar, el momento exacto de la siembra es difícil de prever.',f:['mattera']},{t:'Lotus tenuis: sembralo en agosto–setiembre y no en febrero–abril, por las pérdidas de semilla con el frío del otoño.',f:['criado'],otra:SAL}],
  implantar:null,pastorear:{l:[FEST_ON,{t:'Trébol blanco: persiste por resiembra natural y por estolones.',f:['barletta13']}],sin:'Lotus tenuis y raigrás anual'}},
 alc:{resumen:'En el bajo que se encharca y tiene sales o sodio, la base es el agropiro alargado.',
  que:['Agropiro alargado','Melilotus'],fq:['scheneiter'],
  notas:[{t:'El agropiro es la gramínea mejor adaptada a los suelos bajos con mucho sodio, donde otras especies no persisten.',f:['estelrrich']},
   {t:'El INTA de Balcarce propone acompañar el agropiro con Lotus tenuis o con melilotus (dato de la Cuenca del Salado).',f:['castano']},
   {t:'La festuca alta no prospera en los sectores muy alcalinos.',f:['scheneiter']}],
  cuanto:[{g:'Con agropiro',filas:[{q:'Agropiro alargado',d:kg('25–35'),f:['borrajoAg','agnusdei'],otra:SAL},{q:'Lotus tenuis',d:kg('2–3'),f:['castano'],otra:SAL},{q:'Melilotus',d:kg('4–5'),f:['castano'],otra:SAL}]}],
  cuando:CUANDO_ON,implantar:null,pastorear:{l:[{t:'Agropiro alargado: en un ensayo en un bajo de Rancagua (Pergamino), entre 2013 y 2015, cortar las cañas florales en plena floración logró un compromiso entre la cantidad y la calidad del pasto.',f:['kussrow19']}],sin:'Lotus tenuis y melilotus'}}};
/* Sudeste: dossier-sudeste.md (kilos de tablas de costos del INTA Balcarce, sin precios) y dossier-sudeste-manejo.md */
const COSTO={t:'Kilos de cada especie dentro de la mezcla que el INTA Balcarce usa para estimar cuánto cuesta implantar la pastura. No incluimos precios.'};
const COSTO_A={t:COSTO.t+' Entre paréntesis, los años que dura la pastura.'};
const CUANDO_SE=[{t:'De fines de febrero a fines de marzo.',f:['marino25']},{t:'No te atrases: cada semana de atraso en la siembra puede postergar dos semanas o más el primer pastoreo.',f:['marino25']}];
const AGRO_FECHA={t:'Agropiro alargado: del 20 de febrero al 31 de marzo.',f:['iturralde20']};
const IMPL_SE=[{t:'Si el análisis de suelo da menos de 12 ppm de fósforo, fertilizá con fósforo.',f:['marino25']},{t:'Lográ 300–400 plantas por m², en pasturas mezcla y en alfalfa pura.',f:['marino25']},{t:'Sembrá a 1,5 cm como máximo las gramíneas y a 1 cm las leguminosas.',f:['marino25']}];
const GEN_SE={t:'Ajustá la carga para que la hacienda coma por día más o menos lo que crece el pasto por día: si come más, la pastura se debilita; si come menos, el pasto se pasa y se pierde.',f:['berone20']};
const PRIM_SE={t:'Primer pastoreo de gramíneas: con animales livianos, cuando las plantas de una fila tocan las de la fila vecina, con las plantas bien arraigadas y el piso firme.',f:['marino25']};
const ALF_SE=[{t:'Primer pastoreo de alfalfa pura: esperá a que junte 3.000–4.000 kg de materia seca por hectárea, en general una planta de 40–50 cm. Con gramíneas, demorá la entrada lo más posible, sin dejar que las gramíneas tapen a la alfalfa.',f:['marino25']},{t:'Después, empezá a pastorear antes de que aparezca cualquier flor. En general, que ninguna franja pase de 30–40 cm al entrar; en primavera, empezá con las primeras franjas a 15–20 cm, así las últimas llegan a 35–40 cm como máximo.',f:['berone21']},{t:'Sacá la hacienda cuando queden 5–7 cm, no la dejes más de 3–5 días por franja y volvé a cada franja cada 15–25 días, según cómo crezca el pasto.',f:['berone21']}];
const FEST_SE=[{t:'Festuca alta: pastoreala cuando cada macollo tenga 2,5 hojas vivas; entre agosto y noviembre, con 1,5 hojas, para que no encañe ni florezca. Dejá 4–6 cm de remanente.',f:['beroneF21','tunon22']},{t:'Como guía de descanso de la festuca: 35–50 días en marzo y abril, 50–70 días de mayo a julio y 25–35 días de agosto a febrero.',f:['beroneF21']},{t:'Festucosis: el porcentaje de hongo de tu festuca se sabe con un análisis de laboratorio, con una muestra que represente todo el lote. Si tiene el hongo, evitá pastorearla en verano, cuando el calor sube la toxina; si no podés, dale a la hacienda agua y sombra.',f:['petigrosso20','petigrosso22']}];
const GRAM_SE={t:'Cebadilla criolla y pasto ovillo: pastorealos con 4 hojas vivas por macollo; el raigrás perenne, con 3. Remanente: 4–6 cm en pasto ovillo y 3 cm en raigrás perenne fertilizado.',f:['beroneF21','tunon22']};
const AGRO_SE={t:'Agropiro alargado: pastorealo con 2,5 hojas vivas por macollo. Cuando empieza a encañar, pastoreos frecuentes y severos, por ejemplo cada 20–28 días dejando 3–4 cm, reducen el encañado y que forme matas.',f:['beroneF21']};
const BAJO_SE={resumen:'El INTA Balcarce da dos mezclas para los bajos: la de «bajo overo» y la de «bajo salado».',
  que:['Agropiro alargado','Festuca alta','Trébol blanco','Lotus tenuis'],fq:['guido24','tosi18','grasa22'],
  notas:[{t:'El INTA Balcarce divide los bajos en “bajo overo” y “bajo salado”, sin decir cuál es dulce y cuál alcalino. Te mostramos las dos: el técnico de FAN Seeds te ayuda a ver cuál se parece a tu lote.'},{t:'Para el bajo salado, tres tablas del INTA Balcarce dan para el agropiro 20 o 35 kg/ha. Ponemos las tres, sin promediar.'},{t:'Si el lote mezcla ambientes y no se puede dividir, el INTA propone una pastura con varias especies, como festuca, agropiro y lotus, para que cada una se adapte a su parte del lote.',f:['marino25']}],
  cuanto:[
   {g:'Bajo overo (10 años) · INTA Balcarce, 2024',filas:[{q:'Agropiro alargado',d:kg('20'),f:['guido24']},{q:'Festuca alta',d:kg('8'),f:['guido24']},{q:'Trébol blanco',d:kg('1'),f:['guido24']},{q:'Lotus tenuis',d:kg('2,5'),f:['guido24']}]},
   {g:'Bajo salado · INTA Balcarce, 2024',filas:[{q:'Agropiro alargado',d:kg('20'),f:['guido24']},{q:'Lotus tenuis',d:kg('2,5'),f:['guido24']}]},
   {g:'Bajo salado · INTA Balcarce, 2018',filas:[{q:'Agropiro alargado',d:kg('35'),f:['tosi18']},{q:'Lotus tenuis',d:kg('2,5'),f:['tosi18']}]},
   {g:'Pastura de bajo · INTA Balcarce, 2022',filas:[{q:'Agropiro alargado',d:kg('35'),f:['grasa22']},{q:'Lotus tenuis',d:kg('4'),f:['grasa22']}]}],pre:COSTO_A,
  cuando:[AGRO_FECHA,{t:'Las demás especies: de fines de febrero a fines de marzo.',f:['marino25']},{t:'Lotus tenuis: sin dato todavía.'},{t:'No siembres tarde en bajos que se encharcan: las plantas llegan muy chicas al invierno y el agua las afecta.',f:['marino25']}],
  implantar:IMPL_SE,pastorear:{l:[GEN_SE,PRIM_SE,AGRO_SE,...FEST_SE],sin:'Trébol blanco y Lotus tenuis'}};
const SE={
 loma:{resumen:'En los mejores suelos de loma va la alfalfa, pura o con gramíneas perennes. Cuantas más limitantes tenga el suelo para la alfalfa, mejor festuca alta o agropiro alargado, con leguminosas.',
  que:['Alfalfa','Festuca alta','Agropiro alargado','Trébol blanco','Trébol rojo','Lotus','Melilotus'],fq:['marino25'],
  cuanto:[
   {g:'Base alfalfa (5 años)',filas:[{q:'Alfalfa',d:kg('15'),n:'la fuente no indica si es semilla peleteada',f:['guido24']},{q:'Festuca alta',d:kg('8'),f:['guido24']}]},
   {g:'Base gramíneas, duración larga (6 años)',filas:[{q:'Festuca alta',d:kg('12'),f:['guido24']},{q:'Trébol rojo',d:kg('3'),f:['guido24']},{q:'Trébol blanco',d:kg('1'),f:['guido24']}]},
   {g:'Base gramíneas, duración corta (4 años)',filas:[{q:'Raigrás perenne',d:kg('9'),f:['guido24']},{q:'Pasto ovillo',d:kg('4,5'),f:['guido24']},{q:'Cebadilla criolla',d:kg('5'),f:['guido24']},{q:'Trébol rojo',d:kg('2,5'),f:['guido24']}]},
   {g:'Otras mezclas del INTA Balcarce, de 2018',plegar:1,filas:[{q:'Alfalfa con festuca alta: alfalfa',d:kg('8'),f:['tosi18']},{q:'Alfalfa con festuca alta: festuca',d:kg('15'),f:['tosi18']},{q:'Alfalfa con pasto ovillo: alfalfa',d:kg('8'),f:['tosi18']},{q:'Alfalfa con pasto ovillo: pasto ovillo',d:kg('6'),f:['tosi18']},{q:'Pasto ovillo con trébol rojo: pasto ovillo',d:kg('6'),n:'la fuente no dice en qué ambiente',f:['tosi18']},{q:'Pasto ovillo con trébol rojo: trébol rojo',d:kg('4'),f:['tosi18']}],nota:[{t:'Las dos tablas son de mezclas distintas: la de 2024 lleva más alfalfa (15 kg/ha con 8 de festuca) y la de 2018, más festuca (8 kg/ha de alfalfa con 15 de festuca).'}]}],
  sin:['Lotus y melilotus'],pre:COSTO_A,
  cuando:CUANDO_SE,implantar:IMPL_SE,pastorear:{l:[GEN_SE,PRIM_SE,...ALF_SE,FEST_SE[0],GRAM_SE],sin:'Tréboles, lotus y melilotus'}},
 media:{resumen:'En la media loma, el INTA Balcarce usa festuca alta con trébol blanco y trébol rojo, o festuca alta con Lotus corniculatus y trébol blanco.',
  que:['Festuca alta','Trébol blanco','Trébol rojo','Lotus corniculatus'],fq:['guido24','grasa22'],
  cuanto:[
   {g:'Media loma (10 años) · INTA Balcarce, 2024',filas:[{q:'Festuca alta',d:kg('8'),f:['guido24']},{q:'Trébol blanco',d:kg('1'),f:['guido24']},{q:'Trébol rojo',d:kg('2,5'),f:['guido24']}],nota:[{t:'La mezcla del INTA Balcarce lleva además raigrás; la fuente no dice de qué tipo. FAN Seeds indica el raigrás perenne para loma; en media loma también puede ir: consultá al técnico.',fan:1}]},
   {g:'Media loma, otra mezcla · INTA Balcarce, 2022',filas:[{q:'Festuca alta',d:kg('14'),f:['grasa22']},{q:'Lotus corniculatus',d:kg('3'),f:['grasa22']},{q:'Trébol blanco',d:kg('2'),f:['grasa22']}]}],pre:COSTO_A,
  sin:['Alfalfa en media loma'],
  cuando:CUANDO_SE,implantar:IMPL_SE,pastorear:{l:[GEN_SE,PRIM_SE,...FEST_SE],sin:'Tréboles y lotus'}},
 dulce:BAJO_SE,alc:BAJO_SE};
/* Sudoeste: dossier-sudoeste.md (v2) y dossier-sudoeste-manejo.md. Cada partido usa la tarjeta de su región (decisión del gerente, 20/12) */
const REG_SO={'Bahía Blanca':{r:'bb'},'Coronel Rosales':{r:'bb'},'Puan':{r:'sur'},'Villarino':{r:'sur'},'Patagones':{r:'sur'},'Coronel Suárez':{r:'cs'},'Guaminí':{r:'cs',v:1},'Adolfo Alsina':{r:'cs',v:1},'Tres Arroyos':{r:'barrow'},'Adolfo Gonzales Chaves':{r:'barrow'},'San Cayetano':{r:'barrow'},'Coronel Dorrego':{r:'barrow'}};
const REGN={bb:'Semiárido: Bahía Blanca y Coronel Rosales',sur:'Semiárido del sur: Puan, Villarino y Patagones',cs:'Subhúmedo: Coronel Suárez',barrow:'Tres Arroyos, Gonzales Chaves, San Cayetano y Coronel Dorrego'};
const VECINO='Para tu partido todavía no tenemos datos propios del INTA. Los más cercanos son los del INTA de Coronel Suárez. Las condiciones de tu partido pueden ser distintas.';
const NOAMB={t:'La fuente no separa por ambiente; el dato es el mismo para loma, media loma, bajo dulce y bajo alcalino.'};
const COSTO_CS={t:'Kilos de cada especie dentro de la mezcla que el INTA Bordenave usa para estimar cuánto cuesta implantar la pastura en Coronel Suárez. No incluimos precios.'};
const VERD_SO={g:'Verdeos',filas:[{q:'Avena (dato de la Chacra Experimental Integrada Barrow)',d:kg('70–120'),n:'según el cultivar, la calidad de la semilla y el peso del grano; para forraje, desde febrero o marzo',f:['wehrhahne13']},{q:'Sorgo forrajero, para pastoreo (dato del INTA Bordenave)',d:'unas 35 plantas por m²',n:'un 30 % más si es para rollos; entre principios y mediados de noviembre; kilos: sin dato todavía',f:['tranier14']}],nota:{t:'La fuente no indica el ambiente.'}};
const ROT_SO=[{t:'Pastoreo rotativo: el pastoreo continuo es el mayor enemigo de las pasturas implantadas. Lo más eficiente es cambiar la hacienda de parcela todos los días; si no podés, cada 3–4 días, semanal o quincenal, según lo que permita el campo.',f:['lauric14']},{t:'Con lluvia, sacá la hacienda de la pastura implantada: el pisoteo con el suelo húmedo puede destruirla.',f:['lauric14']}];
const AGRO_P_SO={t:'Primer pastoreo del agropiro: no entres antes de tiempo, porque la planta se puede descalzar si la raíz no está bien desarrollada. Tirá de las plantas con la mano para probar que están bien ancladas.',f:['lauric14']};
const SORGO_SO={t:'Sorgo forrajero (verdeo de verano): para pastoreo, el tipo sudán es el más adaptado al pastoreo directo. Sembralo con 40 cm o más entre hileras, orientadas hacia las aguadas, para que la hacienda pierda menos pasto.',f:['tranier14']};
const VICIA_SO={t:'Vicia villosa con avena: en un ensayo de una campaña (2019) en la EEA Hilario Ascasubi (Villarino), pastorear en octubre dejó semillas de vicia en el suelo para que resiembre sola; cortar en noviembre dejó el lote sin semilla de vicia.',f:['quintana20']};
const BB={resumen:'En el semiárido de Bahía Blanca y Coronel Rosales, entre las especies de nuestra línea va el agropiro alargado.',
  que:['Agropiro alargado'],fq:['lauric14'],notas:[NOAMB],
  cuanto:[{g:'Agropiro alargado, puro',filas:[{q:'Agropiro alargado',d:kg('25–30'),n:'400–500 semillas por m², para lograr pasturas densas de 40–80 plantas por m²',f:['lauric14']}]},VERD_SO],
  cuando:[{t:'Agropiro: en otoño, del 10 de marzo al 10 de abril.',f:['lauric14']}],
  implantar:[{t:'Sembralo solo: en estas siembras densas del semiárido, el INTA no recomienda cereal acompañante, para que no compita.',f:['lauric14']},{t:'Surcos juntos: la menor distancia posible entre surcos, 17,5 cm.',f:['lauric14']},SORGO_SO],
  pastorear:{l:[AGRO_P_SO,...ROT_SO],sin:'Remanente y descanso del agropiro'}};
const SUR={resumen:'En el semiárido del sur, entre las especies de nuestra línea va el agropiro alargado; para mejorar el forraje, vicia villosa en intersiembra.',
  que:['Agropiro alargado','Vicia villosa'],fq:['vasicek19'],notas:[{t:'Según el INTA, Puan, Villarino y Patagones están en la región semiárida de la provincia de Buenos Aires.',f:['vasicek19']},NOAMB],
  cuanto:[{g:'Agropiro alargado',filas:[{q:'Agropiro alargado',d:kg('20–30'),n:'según la calidad de la semilla; en algunas situaciones alcanza con 15 kg/ha',f:['vasicek19']}]},{g:'Vicia villosa, en intersiembra',filas:[{q:'Vicia villosa',d:kg('15–20'),f:['vasicek19']}]},VERD_SO],
  cuando:[{t:'Agropiro: de marzo a julio. En general se prefieren las siembras tempranas, para aprovechar mejor la humedad y la temperatura.',f:['vasicek19']},{t:'Vicia villosa en intersiembra: marzo o abril.',f:['vasicek19']}],
  implantar:[{t:'Si usás un cereal acompañante con el agropiro, usá muy poca densidad del cereal, menos de 15 kg/ha, y sembrá temprano (marzo–abril).',f:['vasicek19']},SORGO_SO],
  pastorear:{l:[AGRO_P_SO,...ROT_SO,VICIA_SO],sin:'Remanente y descanso del agropiro'}};
const CS_ALTO={resumen:'En la loma y la media loma de Coronel Suárez, el INTA usa una mezcla de alfalfa, cebadilla criolla y pasto ovillo.',
  que:['Alfalfa','Cebadilla criolla','Pasto ovillo'],fq:['arroquy19'],
  cuanto:[{g:'Loma y media loma',filas:[{q:'Alfalfa',d:kg('8'),n:'la fuente no indica si es semilla peleteada',f:['arroquy19']},{q:'Cebadilla criolla',d:kg('6'),f:['arroquy19']},{q:'Pasto ovillo',d:kg('5'),f:['arroquy19']}],nota:[COSTO_CS,{t:'Los kilos son los mismos en labranza convencional y en siembra directa.',f:['arroquy19']}]},VERD_SO],
  cuando:null,implantar:[SORGO_SO],pastorear:{l:[...ROT_SO],sin:'Alfalfa, cebadilla criolla y pasto ovillo'}};
const CS_BAJO={resumen:'En los bajos de Coronel Suárez, el INTA usa agropiro alargado con Lotus tenuis.',
  que:['Agropiro alargado','Lotus tenuis'],fq:['arroquy19'],notas:[{t:'La fuente dice «suelos bajos», sin separar bajo dulce de bajo alcalino.'}],
  cuanto:[{g:'Suelos bajos',filas:[{q:'Agropiro alargado',d:kg('25'),f:['arroquy19']},{q:'Lotus tenuis',d:kg('2'),f:['arroquy19']}],nota:COSTO_CS},VERD_SO],
  cuando:null,implantar:[SORGO_SO],pastorear:{l:[AGRO_P_SO,...ROT_SO],sin:'Remanente y descanso del agropiro, y Lotus tenuis'}};
const BW_LOMA={resumen:'En la zona de la Chacra Barrow, las mezclas se siembran a fines del verano y principios del otoño. El INTA de Barrow da los kilos para sembrar la pastura junto con el trigo.',
  que:['Alfalfa','Trébol rojo','Festuca alta','Pasto ovillo'],fq:['forjan17'],notas:[{t:'La fuente no indica el ambiente. Lo mostramos en loma.',fan:1}],
  cuanto:[{g:'Pastura sembrada con el trigo',filas:[{q:'Alfalfa pura',d:kg('8'),n:'inoculada',f:['forjan17']},{q:'Trébol rojo puro',d:kg('6'),n:'inoculado',f:['forjan17']},{q:'Alfalfa con festuca alta o pasto ovillo: alfalfa',d:kg('8'),f:['forjan17']},{q:'Alfalfa con festuca alta o pasto ovillo: festuca alta o pasto ovillo',d:kg('5–6'),f:['forjan17']}]},VERD_SO],
  sin:['Mezclas en siembra normal (fines del verano)'],
  cuando:[{t:'Las mezclas se siembran normalmente a fines del verano y principios del otoño.',f:['forjan17']},{t:'Sembrada con el trigo: desde mediados de junio con trigos de ciclo largo hasta fines de agosto con trigos de ciclo corto. El INTA de Barrow aconseja no bajar las densidades habituales.',f:['forjan17']}],
  implantar:[SORGO_SO],pastorear:{l:[...ROT_SO],sin:'Alfalfa, trébol rojo, festuca alta y pasto ovillo'}};
const BW_OTRO={resumen:'Abajo van los verdeos y las pautas de pastoreo de la zona. La fuente no indica para qué ambiente.',que:[],notas:[{t:'Sin dato todavía en tu zona para este ambiente. Los datos del INTA de Barrow no indican el ambiente; los mostramos en loma.',fan:1}],
  cuanto:[VERD_SO],cuando:null,implantar:[SORGO_SO],pastorear:{l:[...ROT_SO]}};
const SO={bb:{loma:BB,media:BB,dulce:BB,alc:BB},sur:{loma:SUR,media:SUR,dulce:SUR,alc:SUR},cs:{loma:CS_ALTO,media:CS_ALTO,dulce:CS_BAJO,alc:CS_BAJO},barrow:{loma:BW_LOMA,media:BW_OTRO,dulce:BW_OTRO,alc:BW_OTRO}};
const REC={S,ON,SE,SO};

raiz.innerHTML=`<form class="rz-form" onsubmit="return false">
 <div class="rz-campo"><label class="rz-l" for="rz-partido"><span class="rz-paso" aria-hidden="true">1</span>¿Dónde está el lote?</label>
  <input id="rz-partido" list="rz-partidos" autocomplete="off" placeholder="Escribí tu partido, por ejemplo Chascomús">
  <datalist id="rz-partidos">${Object.keys(PARTIDOS).sort((a,b)=>a.localeCompare(b,'es')).map(p=>`<option value="${p}">`).join('')}</datalist>
  <div id="rz-nohay" aria-live="polite"></div></div>
 <fieldset class="rz-campo"><legend class="rz-l"><span class="rz-paso" aria-hidden="true">2</span>¿Cómo es el ambiente del lote?</legend>
  <div class="rz-amb" id="rz-amb">${AMBS.map(([v,t,a])=>`<button type="button" data-a="${v}" aria-pressed="false"><b>${t}</b><small>${a}</small></button>`).join('')}</div></fieldset>
</form><div id="rz-res" aria-live="polite"></div>`;

const $=id=>document.getElementById(id);
const st={zona:'',amb:(()=>{try{return localStorage.getItem('rz-amb')||''}catch(e){return''}})()};
const buscar=()=>NORM[norm($('rz-partido').value)]||'';
const btnWA=(msg,txt)=>`<div class="acciones rz-acc"><a class="boton" href="${WA}?text=${encodeURIComponent(msg)}" target="_blank" rel="noopener">${txt}</a></div>`;

function nohay(){
 const v=$('rz-partido').value.trim();
 if(!v||buscar()){$('rz-nohay').innerHTML='';return}
 const at=st.amb?AMBS.find(a=>a[0]===st.amb)[1].toLowerCase():'';
 $('rz-nohay').innerHTML=`<p class="rz-aviso">No tenemos «${esc(v)}» en la lista. <span class="rz-tec">Consultá al técnico de FAN Seeds</span>: decinos en qué partido y provincia está el lote y cómo es, y te orientamos.</p>`+btnWA(`Hola, tengo un lote en ${v}${at?`, en ambiente ${at}`:''}. ¿Qué me recomiendan sembrar?`,'Escribinos por WhatsApp');
}

function pintar(){
 try{localStorage.setItem('rz-amb',st.amb)}catch(e){}
 raiz.querySelectorAll('#rz-amb button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.a===st.amb));
 const res=$('rz-res');
 if(!st.zona||!st.amb){res.innerHTML='';return}
 const zt=ZONAS[st.zona],at=AMBS.find(a=>a[0]===st.amb)[1],pt=buscar();
 const msg=`Hola, tengo un lote en ${pt?`${pt} (zona ${zt})`:`la zona ${zt}`}, en ambiente ${at.toLowerCase()}. ¿Qué me recomiendan sembrar?`;
 let datos=REC[DATOS[st.zona]],reg=null;
 if(st.zona==='so'){reg=REG_SO[pt];if(!reg){res.innerHTML=`<section class="rz-tarj rz-vacio"><h3>${zt} · ${at}</h3><p>Para tu partido todavía no tenemos datos propios del INTA. <span class="rz-tec">Consultá al técnico de FAN Seeds</span>.</p>${btnWA(msg,'Escribinos por WhatsApp')}</section>`;return}datos=REC.SO[reg.r]}
 if(!datos){res.innerHTML=`<section class="rz-tarj rz-vacio"><h3>${zt} · ${at}</h3><p>Todavía no tenemos una recomendación confirmada para esta zona. Escribinos por WhatsApp y un técnico de FAN Seeds te orienta.</p>${btnWA(msg,'Escribinos por WhatsApp')}</section>`;return}
 const r=datos[st.amb],tit=reg?`${zt} · ${REGN[reg.r]} · ${at}`:`${zt} · ${at}`,vec=reg&&reg.v?`<p class="rz-aviso">${VECINO}</p>`:'';
 const orden=[];const n=k=>{let i=orden.indexOf(k);if(i<0){orden.push(k);i=orden.length-1}return i+1};
 const sup=f=>f&&f.length?`<sup>${f.map(k=>`<a href="#rz-f-${k}" aria-label="fuente ${n(k)}">${n(k)}</a>`).join(' ')}</sup>`:'';
 const nota=x=>`<p class="rz-nota">${x.t}${x.fan?` <i class="rz-fan">${FAN}.</i>`:x.lbl?` <i class="rz-fan">${x.lbl}</i>`:sup(x.f)}${x.otra?` <span class="rz-otra">${x.otra}</span>`:''}</p>`;
 const sin='<span class="rz-sin">Sin dato todavía</span>';
 const lista=arr=>arr&&arr.length?arr.map(nota).join(''):sin;
 const chips=r.que.map(q=>PROD[q]?`<a class="rz-chip" href="#${PROD[q]}">${q}</a>`:`<span class="rz-chip">${q}</span>`).join('');
 const que=`<div class="rz-chips">${chips}${sup(r.fq)}</div>${(r.notas||[]).map(nota).join('')}`;
 /* si todas las filas con dato del grupo son de otra zona, la etiqueta va una sola vez, junto al título */
 const otraG=g=>{const o=g.filas.filter(x=>x.d&&x.d!=='tec').map(x=>x.otra||'');return o.length&&o.every(v=>v&&v===o[0])?o[0]:''};
 const min=(s,i)=>i&&!/^Lotus/.test(s)?s[0].toLowerCase()+s.slice(1):s;
 const cuanto=(r.pre?nota(r.pre):'')+r.cuanto.map(g=>{const og=otraG(g);return ` ${g.plegar?"<details class=\"rz-mas\"><summary>Ver más mezclas</summary>":""}<p class="rz-grupo">${g.g}${og?` <span class="rz-otra">${og}</span>`:''}</p><ul class="rz-dosis">${g.filas.map(x=>`<li>${x.q} ${x.d==='tec'?`<span class="rz-tec">Consultá al técnico</span>`:x.d?`<b>${x.d}</b>${x.n?` <span class="rz-n">(${x.n})</span>`:''}${sup(x.f)}${x.otra&&!og?` <span class="rz-otra">${x.otra}</span>`:''}`:sin}</li>`).join('')}</ul>${g.nota?[].concat(g.nota).map(nota).join(''):''}${g.plegar?"</details>":""}`}).join('')+(r.sin&&r.sin.length?`<p class="rz-nota">${r.sin.map(min).join(', ')}: ${sin.replace('Sin','sin')}.</p>`:'');
 const tec=lista(r.pastorear.l)+(r.pastorear.sin?`<p class="rz-nota">${r.pastorear.sin}: ${sin.replace('Sin','sin')} de la zona.</p>`:'');
 res.innerHTML=`<section class="rz-tarj"><h3>${tit}</h3><p class="rz-resumen">${r.resumen}</p>${vec}
 <dl>
  <div class="rz-fila"><dt>Qué sembrar</dt><dd>${que}</dd></div>
  <div class="rz-fila"><dt>Cuánta semilla</dt><dd>${cuanto}</dd></div>
  <div class="rz-fila"><dt>Cuándo sembrar</dt><dd>${lista(r.cuando)}</dd></div>
  <div class="rz-fila"><dt>Cómo implantar</dt><dd>${lista(r.implantar)}</dd></div>
  <div class="rz-fila"><dt>Cómo pastorear</dt><dd>${tec}</dd></div>
 </dl>
 <div class="rz-fuentes"><p><b>Fuente:</b></p><ol>${orden.map(k=>`<li id="rz-f-${k}">${F[k][0]}${F[k][1]?` <a href="${F[k][1]}" target="_blank" rel="noopener">Ver documento</a>`:''}</li>`).join('')}</ol></div>
 <p class="rz-cierre">Estas dosis salen de las fuentes citadas arriba.</p>
 ${btnWA(msg,'Pedí la recomendación por WhatsApp')}
 </section>`;
}

$('rz-partido').addEventListener('input',()=>{const p=buscar();if(p){st.zona=PARTIDOS[p];$('rz-nohay').innerHTML='';pintar()}});
$('rz-partido').addEventListener('change',()=>{const p=buscar();if(p){$('rz-partido').value=p;st.zona=PARTIDOS[p]}else if($('rz-partido').value.trim()){st.zona=''}pintar();nohay()});
$('rz-amb').addEventListener('click',e=>{const b=e.target.closest('button');if(b){st.amb=b.dataset.a;pintar();nohay()}});
pintar();
})();
