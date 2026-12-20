/* Recomendación por zona y ambiente (prueba). Datos: «Texto para la web» de los dossiers de muestra
   (Cuenca del Salado y Oeste y Norte de Buenos Aires). Lo marcado BORRADOR no se muestra: va «Sin dato todavía».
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
const DATOS={salado:'S',nba:'ON',oeste:'ON'};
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
 borrajo26:['INTA EEA Cuenca del Salado. Borrajo, C. I., «Implantación de pastura para sistemas ganaderos sustentables: estrategias desde la siembra al primer pastoreo», marzo de 2026.',RI+'26055'],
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
const PROD={'Alfalfa':null,'Festuca alta':'festuca','Cebadilla criolla':'cebadilla','Pasto ovillo':'pasto-ovillo','Raigrás perenne':'raigras-perenne','Trébol rojo':'trebol-rojo','Trébol blanco':'trebol-blanco-zapican','Lotus corniculatus':'lotus-corniculatus','Lotus tenuis':'lotus-tenuis','Agropiro alargado':'agropiro','Melilotus':'melilotus','Raigrás anual':null};

const SAL='Dato de la Cuenca del Salado, otra zona';
const IMPL_S=[{t:'No pases de 3 especies por mezcla.',f:['borrajo26']},{t:'El nitrógeno se aplica una vez implantada la pastura, según cuánto forraje extra necesites.',f:['borrajo26']}];
const CUANDO_ON=[{t:'Marzo y abril son los mejores meses.',f:['mattera']},{t:'Evitá sembrar después de mediados de junio.',f:['lavarello']}];
const TRES={t:'Esta mezcla tiene 4 especies y el INTA aconseja no pasar de 3. Si querés simplificarla, escribinos y un técnico de FAN Seeds te orienta sobre cuál sacar.',f:['borrajo26']};
const PAST={tec:'Depende de la mezcla, del ambiente y de tu sistema. Escribinos y un técnico de FAN Seeds te orienta.'};
const KCALC={t:'El INTA da la densidad en semillas viables por m²; los kilos son una cuenta de FAN Seeds, con el peso de semilla de referencia de la Universidad de Buenos Aires y un valor cultural de 85–100 %. Valor cultural: el porcentaje de semilla pura que germina; usá el que dice el rótulo de tu bolsa; si tu bolsa dice menos, hacen falta más kilos.',lbl:'Kilos: cálculo de FAN Seeds.'};

/* Cuenca del Salado */
const S={
 loma:{resumen:'Para la loma, el INTA propone dos mezclas: una con alfalfa y otra sin alfalfa.',
  que:['Alfalfa','Festuca alta','Cebadilla criolla','Pasto ovillo','Raigrás perenne','Trébol rojo'],fq:['borrajo26'],
  cuanto:[
   {g:'Mezcla con alfalfa',filas:[{q:'Alfalfa',d:kg('8–10'),f:['castano'],n:'la fuente no indica si es semilla peleteada'},{q:'Pasto ovillo',d:kg('4–6'),f:['castano']},{q:'Cebadilla criolla',d:kg('6–8'),f:['castano']}]},
   {g:'Mezcla sin alfalfa',filas:[{q:'Raigrás perenne',d:null},{q:'Cebadilla criolla',d:kg('4–8'),f:['castano']},{q:'Pasto ovillo',d:kg('4–5'),f:['castano']},{q:'Trébol rojo',d:kg('3–4'),f:['castano']}],nota:TRES}],
  sin:['Festuca alta'],
  cuando:[{t:'Otoño temprano: marzo es el mejor mes.',f:['borrajo26']}],implantar:IMPL_S,pastorear:PAST},
 media:{resumen:'Para la media loma, el INTA propone dos mezclas, según cómo drena el suelo.',
  que:['Festuca alta','Cebadilla criolla','Pasto ovillo','Trébol rojo','Trébol blanco','Lotus corniculatus'],fq:['borrajo26'],
  notas:[{t:'La alfalfa también va en media loma.',fan:true}],
  cuanto:[
   {g:'Media loma fértil y bien drenada',filas:[{q:'Festuca alta',d:kg('8–10'),f:['castano']},{q:'Trébol blanco',d:kg('0,5–1'),f:['castano']},{q:'Trébol rojo',d:kg('2–3'),f:['castano']}],nota:{t:'La mezcla del INTA lleva además raigrás perenne. FAN Seeds lo indica para loma; en media loma también puede ir: consultá al técnico.',fan:true}},
   {g:'Drenaje difícil y pH de 7–7,5 o más',filas:[{q:'Festuca alta',d:kg('8–10'),f:['castano']},{q:'Agropiro alargado',d:kg('15–20'),f:['castano']},{q:'Lotus tenuis',d:kg('2–3'),f:['castano']},{q:'Trébol blanco',d:kg('1'),f:['castano']}],nota:TRES}],
  sin:['Alfalfa','Cebadilla criolla','Pasto ovillo','Lotus corniculatus'],
  cuando:[{t:'Marzo es el mejor mes. En Rauch, cuanto más se atrasa la siembra de festuca entre marzo y junio, más tarda el primer pastoreo.',f:['borrajo26']}],implantar:IMPL_S,pastorear:PAST},
 dulce:{resumen:'En el bajo dulce van la festuca alta y leguminosas que soportan el encharcamiento.',
  que:['Festuca alta','Trébol blanco','Lotus corniculatus','Lotus tenuis'],fq:['borrajo26'],
  notas:[{t:'Donde domina el gramón, un pasto nativo de los bajos, el ambiente es apto para festuca alta.',f:['agnusdei']},
   {t:'Cuidá lo que ya tiene el bajo dulce: sus especies de verano, como el pasto miel y el Lotus tenuis, son de alto valor forrajero. Para el INTA, «resulta extraño» usar estos bajos para raigrás anual, porque se pierden esas ventajas, y propone usar para eso pasturas o pastizales de media loma degradados.',f:['castano']}],
  cuanto:[{g:'Pura o en mezcla',filas:[{q:'Festuca alta, pura',d:kg('15'),f:['agnusdei']},{q:'Lotus tenuis, puro',d:kg('8'),f:['criado']},{q:'Lotus tenuis, en mezcla',d:kg('2–4'),f:['criado']}]}],
  sin:['Trébol blanco','Lotus corniculatus'],
  cuando:[{t:'Templadas: marzo es el mejor mes.',f:['borrajo26']},{t:'Lotus tenuis: sembralo en agosto–setiembre. No conviene en febrero–abril: con el frío del otoño se pierde semilla por insectos y pájaros.',f:['criado']},{t:'Para intersembrar Lotus tenuis en un pastizal natural, en la Pampa Deprimida se ha hecho preferentemente en otoño.',f:['vignolio']}],
  implantar:IMPL_S,pastorear:PAST},
 alc:{resumen:'En el bajo con sales y pH alto, la base es el agropiro alargado, acompañado de Lotus tenuis o de melilotus.',
  que:['Agropiro alargado','Lotus tenuis','Melilotus'],fq:['borrajo26','castano'],
  notas:[{t:'Donde domina el pelo de chancho, un pasto nativo que indica suelo alcalino (pH de 8 a 9), el ambiente es apropiado para agropiro alargado.',f:['agnusdei','vignolio']}],
  cuanto:[{g:'Con agropiro',filas:[{q:'Agropiro alargado',d:kg('25–35'),f:['borrajoAg','agnusdei']},{q:'Lotus tenuis',d:kg('2–3'),f:['castano','vignolio']},{q:'Melilotus',d:kg('4–5'),f:['castano','vignolio']}]}],
  cuando:[{t:'Agropiro: marzo es el mejor mes.',f:['borrajo26']},{t:'Lotus tenuis: agosto–setiembre.',f:['criado']},{t:'Para intersembrar Lotus tenuis en un pastizal natural, en la Pampa Deprimida se ha hecho en otoño.',f:['vignolio']}],
  implantar:IMPL_S,pastorear:PAST}};

/* Oeste y Norte de Buenos Aires */
const ON={
 loma:{resumen:'En la loma agrícola va la alfalfa, que necesita suelo fértil y bien drenado, con gramíneas templadas.',
  que:['Alfalfa','Festuca alta','Cebadilla criolla','Pasto ovillo','Trébol blanco'],fq:['scheneiter'],
  notas:[{t:'La alfalfa necesita suelo fértil y muy buen drenaje para producir y persistir.',f:['estelrrich']},
   {t:'Si la loma es arcillosa, otra opción sin alfalfa ni pasto ovillo: trébol rojo, trébol blanco, festuca alta, cebadilla criolla y raigrás perenne.',f:['scheneiter']},
   {t:'Si la loma es arenosa: agropiro alargado y melilotus, entre las especies de nuestra línea.',f:['scheneiter']}],
  cuanto:[
   {g:'Lo que recomienda el INTA de la zona (INTA Pergamino)',filas:[{q:'Alfalfa pura',d:kg('9–10,5'),n:'semilla desnuda; 11,5–13,5 peleteada',f:['mattera']},{q:'Alfalfa con festuca alta: alfalfa',d:kg('6,5–8,5'),n:'desnuda; 8,5–11 peleteada',f:['mattera']},{q:'Alfalfa con festuca alta: festuca',d:kg('4–6'),n:'desnuda',f:['mattera']},{q:'Alfalfa con cebadilla criolla: alfalfa',d:kg('7–9'),n:'desnuda; 9–12 peleteada',f:['mattera']},{q:'Alfalfa con cebadilla criolla: cebadilla',d:'tec'}],nota:KCALC},
   {g:'Otra referencia · Mezcla con alfalfa',filas:[{q:'Alfalfa',d:kg('8–10'),f:['castano'],otra:SAL},{q:'Pasto ovillo',d:kg('4–6'),f:['castano'],otra:SAL},{q:'Cebadilla criolla',d:kg('6–8'),f:['castano'],otra:SAL}]},
   {g:'Otra referencia · Mezcla sin alfalfa',filas:[{q:'Raigrás perenne',d:null},{q:'Cebadilla criolla',d:kg('4–8'),f:['castano'],otra:SAL},{q:'Pasto ovillo',d:kg('4–5'),f:['castano'],otra:SAL},{q:'Trébol rojo',d:kg('3–4'),f:['castano'],otra:SAL}],nota:TRES},
   {g:'Loma arenosa',filas:[{q:'Melilotus, puro',d:kg('10–15'),f:['kent'],n:'semilla escarificada',otra:'Dato de la provincia de La Pampa, otra zona'}]}],
  sin:['Trébol blanco','Agropiro alargado en loma arenosa','Alfalfa en loma arenosa'],
  cuando:CUANDO_ON,implantar:null,pastorear:PAST},
 media:{resumen:'En la media loma con el suelo degradado o que se encharca a veces, donde la alfalfa no prospera, va festuca alta con trébol rojo y trébol blanco.',
  que:['Festuca alta','Trébol rojo','Trébol blanco'],fq:['mattera'],
  notas:[{t:'La alfalfa también va en media loma.',fan:true}],
  cuanto:[
   {g:'Lo que recomienda el INTA de la zona (INTA Pergamino)',filas:[{q:'Festuca alta',d:kg('8,5–10'),n:'semilla desnuda',f:['mattera']},{q:'Trébol rojo',d:kg('3–3,5'),n:'semilla desnuda',f:['mattera']},{q:'Trébol blanco',d:'tec'}],nota:KCALC},
   {g:'Otra referencia · Media loma fértil y bien drenada',filas:[{q:'Festuca alta',d:kg('8–10'),f:['castano'],otra:SAL},{q:'Trébol blanco',d:kg('0,5–1'),f:['castano'],otra:SAL},{q:'Trébol rojo',d:kg('2–3'),f:['castano'],otra:SAL}],nota:{t:'La mezcla del INTA lleva además raigrás perenne. FAN Seeds lo indica para loma; en media loma también puede ir: consultá al técnico.',fan:true}},
   {g:'Otra referencia · Drenaje difícil y pH mayor a 7–7,5',filas:[{q:'Festuca alta',d:kg('8–10'),f:['castano'],otra:SAL},{q:'Agropiro alargado',d:kg('15–20'),f:['castano'],otra:SAL},{q:'Lotus tenuis',d:kg('2–3'),f:['castano'],otra:SAL},{q:'Trébol blanco',d:kg('1'),f:['castano'],otra:SAL}]}],
  sin:['Alfalfa'],
  cuando:CUANDO_ON,implantar:null,pastorear:PAST},
 dulce:{resumen:'En el bajo que se encharca pero no tiene sales van festuca alta, trébol blanco y Lotus tenuis.',
  que:['Festuca alta','Trébol blanco','Lotus tenuis','Raigrás anual'],fq:['scheneiter'],
  notas:[{t:'El Lotus tenuis va donde la humedad está garantizada.',f:['scheneiter']},
   {t:'Raigrás anual: dos fuentes del INTA no coinciden. El INTA de Pergamino lo incluye entre las especies del bajo dulce. Para el INTA de Balcarce, en cambio, «resulta extraño» sembrarlo en bajos dulces, porque se pierden las especies de verano que ya tiene el bajo, y propone usar para eso pasturas o pastizales de media loma degradados.',f:['scheneiter','castano']}],
  cuanto:[{g:'Pura o en mezcla',filas:[{q:'Festuca alta, pura',d:kg('15'),f:['agnusdei'],otra:SAL},{q:'Lotus tenuis, puro',d:kg('8'),f:['criado'],otra:SAL},{q:'Lotus tenuis, en mezcla',d:kg('2–4'),f:['criado'],otra:SAL},{q:'Raigrás anual diploide',d:kg('20'),f:['borrajoMer'],otra:'Dato de Corrientes, otra zona'},{q:'Raigrás anual tetraploide',d:kg('25'),f:['borrajoMer'],otra:'Dato de Corrientes, otra zona'}]}],
  sin:['Trébol blanco'],
  cuando:[{t:'Otoño. Como el bajo se puede anegar, el momento exacto de la siembra es difícil de prever.',f:['mattera']},{t:'Lotus tenuis: sembralo en agosto–setiembre y no en febrero–abril, por las pérdidas de semilla con el frío del otoño.',f:['criado']}],
  implantar:null,pastorear:PAST},
 alc:{resumen:'En el bajo que se encharca y tiene sales o sodio, la base es el agropiro alargado.',
  que:['Agropiro alargado','Melilotus'],fq:['scheneiter'],
  notas:[{t:'El agropiro es la gramínea mejor adaptada a los suelos bajos con mucho sodio, donde otras especies no persisten.',f:['estelrrich']},
   {t:'El INTA de Balcarce propone acompañar el agropiro con Lotus tenuis o con melilotus (dato de la Cuenca del Salado).',f:['castano']},
   {t:'La festuca alta no prospera en los sectores muy alcalinos.',f:['scheneiter']}],
  cuanto:[{g:'Con agropiro',filas:[{q:'Agropiro alargado',d:kg('25–35'),f:['borrajoAg','agnusdei'],otra:SAL},{q:'Lotus tenuis',d:kg('2–3'),f:['castano'],otra:SAL},{q:'Melilotus',d:kg('4–5'),f:['castano'],otra:SAL}]}],
  cuando:CUANDO_ON,implantar:null,pastorear:PAST}};
const REC={S,ON};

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
 $('rz-nohay').innerHTML=`<p class="rz-aviso">No tenemos «${esc(v)}» en la lista. <span class="rz-tec"><span aria-hidden="true">⚑</span>Consultá al técnico de FAN Seeds</span>: decinos en qué partido y provincia está el lote y cómo es, y te orientamos.</p>`+btnWA(`Hola, tengo un lote en ${v}${at?`, en ambiente ${at}`:''}. ¿Qué me recomiendan sembrar?`,'Escribinos por WhatsApp');
}

function pintar(){
 try{localStorage.setItem('rz-amb',st.amb)}catch(e){}
 raiz.querySelectorAll('#rz-amb button').forEach(b=>b.setAttribute('aria-pressed',b.dataset.a===st.amb));
 const res=$('rz-res');
 if(!st.zona||!st.amb){res.innerHTML='';return}
 const zt=ZONAS[st.zona],at=AMBS.find(a=>a[0]===st.amb)[1],pt=buscar();
 const msg=`Hola, tengo un lote en ${pt} (zona ${zt}), en ambiente ${at.toLowerCase()}. ¿Qué me recomiendan sembrar?`;
 const datos=REC[DATOS[st.zona]];
 if(!datos){res.innerHTML=`<section class="rz-tarj rz-vacio"><h3>${zt} · ${at}</h3><p>Estamos preparando esta zona: <span class="rz-tec"><span aria-hidden="true">⚑</span>consultá al técnico</span>. Escribinos por WhatsApp y un técnico de FAN Seeds te orienta.</p>${btnWA(msg,'Escribinos por WhatsApp')}</section>`;return}
 const r=datos[st.amb];
 const orden=[];const n=k=>{let i=orden.indexOf(k);if(i<0){orden.push(k);i=orden.length-1}return i+1};
 const sup=f=>f&&f.length?`<sup>${f.map(k=>`<a href="#rz-f-${k}" aria-label="fuente ${n(k)}">${n(k)}</a>`).join(' ')}</sup>`:'';
 const nota=x=>`<p class="rz-nota">${x.t}${x.fan?` <i class="rz-fan">${FAN}.</i>`:x.lbl?` <i class="rz-fan">${x.lbl}</i>`:sup(x.f)}</p>`;
 const sin='<span class="rz-sin">Sin dato todavía</span>';
 const lista=arr=>arr&&arr.length?arr.map(nota).join(''):sin;
 const chips=r.que.map(q=>PROD[q]?`<a class="rz-chip" href="#${PROD[q]}">${q}</a>`:`<span class="rz-chip">${q}</span>`).join('');
 const que=`<div class="rz-chips">${chips}${sup(r.fq)}</div>${(r.notas||[]).map(nota).join('')}`;
 /* si todas las filas con dato del grupo son de otra zona, la etiqueta va una sola vez, junto al título */
 const otraG=g=>{const o=g.filas.filter(x=>x.d&&x.d!=='tec').map(x=>x.otra||'');return o.length&&o.every(v=>v&&v===o[0])?o[0]:''};
 const min=(s,i)=>i&&!/^Lotus/.test(s)?s[0].toLowerCase()+s.slice(1):s;
 const cuanto=r.cuanto.map(g=>{const og=otraG(g);return `<p class="rz-grupo">${g.g}${og?` <span class="rz-otra">${og}</span>`:''}</p><ul class="rz-dosis">${g.filas.map(x=>`<li>${x.q} ${x.d==='tec'?`<span class="rz-tec"><span aria-hidden="true">⚑</span>Consultá al técnico</span>`:x.d?`<b>${x.d}</b>${x.n?` <span class="rz-n">(${x.n})</span>`:''}${sup(x.f)}${x.otra&&!og?` <span class="rz-otra">${x.otra}</span>`:''}`:sin}</li>`).join('')}</ul>${g.nota?nota(g.nota):''}`}).join('')+(r.sin&&r.sin.length?`<p class="rz-nota">${r.sin.map(min).join(', ')}: ${sin.replace('Sin','sin')}.</p>`:'');
 const tec=`<span class="rz-tec"><span aria-hidden="true">⚑</span>Consultá al técnico</span><span class="rz-motivo">${r.pastorear.tec}</span>`;
 res.innerHTML=`<section class="rz-tarj"><h3>${zt} · ${at}</h3><p class="rz-resumen">${r.resumen}</p>
 <dl>
  <div class="rz-fila"><dt>Qué sembrar</dt><dd>${que}</dd></div>
  <div class="rz-fila"><dt>Cuánta semilla</dt><dd>${cuanto}</dd></div>
  <div class="rz-fila"><dt>Cuándo sembrar</dt><dd>${lista(r.cuando)}</dd></div>
  <div class="rz-fila"><dt>Cómo implantar</dt><dd>${lista(r.implantar)}</dd></div>
  <div class="rz-fila"><dt>Cómo pastorear</dt><dd>${tec}</dd></div>
 </dl>
 <div class="rz-fuentes"><p><b>Fuente:</b></p><ol>${orden.map(k=>`<li id="rz-f-${k}">${F[k][0]}${F[k][1]?` <a href="${F[k][1]}" target="_blank" rel="noopener">Ver documento</a>`:''}</li>`).join('')}</ol></div>
 <p class="rz-cierre">Estas dosis salen de las fuentes citadas arriba. Para ajustarlas a tu lote, escribinos.</p>
 ${btnWA(msg,'Pedí la recomendación por WhatsApp')}
 </section>`;
}

$('rz-partido').addEventListener('input',()=>{const p=buscar();if(p){st.zona=PARTIDOS[p];$('rz-nohay').innerHTML='';pintar()}});
$('rz-partido').addEventListener('change',()=>{const p=buscar();if(p){$('rz-partido').value=p;st.zona=PARTIDOS[p]}else if($('rz-partido').value.trim()){st.zona=''}pintar();nohay()});
$('rz-amb').addEventListener('click',e=>{const b=e.target.closest('button');if(b){st.amb=b.dataset.a;pintar();nohay()}});
pintar();
})();
