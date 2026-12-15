/* Guía interactiva de siembra y aprovechamiento · REGLAS Y FUENTES
   Este archivo es el que edita el equipo agronómico. La interfaz (index.html) solo lo lee.
   - fuentes: de dónde sale cada regla. «verificado:false» = falta que un agrónomo confirme cita, enlace y vigencia.
   - alternativas: especie o tipo de material. «productos» = ids del catálogo FAN cuya ficha respalda esa aptitud.
     Si una alternativa no tiene producto con ficha, la guía muestra solo la especie.
   - reglas: «cuando» compara con las respuestas (cada clave acepta una lista de valores).
     efecto: sumar (puntaje), excluir, porque, limita, verificar, alerta, diagnostico.
   Valores posibles de las respuestas:
     obj: pastoreo | silaje | heno | grano | cobertura
     epoca: oi | pv | todo | nose          (pastoreo)
     dur: verdeo | perenne | nose          (pastoreo)
     cultivo: maiz | sorgo | comparar | nose   (silaje y grano)
     servicio: suelo | nitrogeno | descompactar | nose   (cobertura)
     sucesor: maiz | sorgo | soja | otro | nose          (cobertura)
     amb: loma | media | bajo | salino | nose
     drenaje: bueno | aveces | seguido | nose
     sal: no | si | nose
     agua: buena | limitada | nose
     antecesor: maiz | sorgo | soja | trigo | pastura | otro | nose
     estres: si | no | nose               (sorgo destinado al ganado)
     mes: 1..12 | nose
   No cargar rindes, densidades ni fechas exactas sin una fuente que las respalde para ese caso. */
window.GUIA_REGLAS = {
 version: '0.1 · borrador para revisión agronómica',
 revisado: '2026-12-15',

 fuentes: {
  ficha: {titulo:'Fichas técnicas FAN Seeds (sorgos actuales) y Catálogo FAN Seeds 2024: fichas por especie y tabla de ambientes', autor:'FAN Seeds', anio:'2024–2026', region:'Región pampeana', verificado:true},
  alfalfa: {titulo:'El cultivo de la alfalfa en la Argentina (Basigalup, ed.)', autor:'INTA', anio:'2007', region:'Argentina', verificado:false},
  bajos: {titulo:'Pasturas e implantación en ambientes de bajos: festuca alta, agropiro alargado y Lotus tenuis', autor:'INTA Cuenca del Salado y EEA Balcarce (publicaciones técnicas)', anio:'a confirmar', region:'Cuenca del Salado y sudeste de Buenos Aires', verificado:false},
  verdeos: {titulo:'Verdeos de invierno: avena, raigrás anual, centeno y triticale', autor:'INTA (publicaciones técnicas regionales)', anio:'a confirmar', region:'Región pampeana', verificado:false},
  sorgotox: {titulo:'Sorgos forrajeros: riesgo de intoxicación por ácido cianhídrico y nitratos en rebrotes, después de heladas o con estrés hídrico', autor:'INTA (sanidad animal y producción de forrajes)', anio:'a confirmar', region:'Región pampeana', verificado:false},
  silajes: {titulo:'Silajes de maíz y sorgo: producción de materia seca, almidón y digestibilidad; comportamiento con déficit hídrico', autor:'INTA Rafaela y EEA Manfredi (publicaciones técnicas)', anio:'a confirmar', region:'Centro de Santa Fe y Córdoba', verificado:false},
  cobertura: {titulo:'Cultivos de servicio antes de maíz: consumo de agua, momento de secado, aporte de nitrógeno de la vicia e inmovilización tras gramíneas', autor:'INTA Pergamino y EEA General Villegas (ensayos de larga duración)', anio:'a confirmar', region:'Norte y oeste de Buenos Aires', verificado:false},
  granos: {titulo:'Maíz y sorgo granífero: elección por ambiente, ciclo y fecha de siembra (temprana o tardía)', autor:'INTA (red de ensayos regionales)', anio:'a confirmar', region:'Región pampeana', verificado:false}
 },

 alternativas: [
  // --- Pastoreo: verdeos de invierno ---
  {id:'avena', nombre:'Avena', grupo:'Verdeo de invierno', obj:['pastoreo'], epoca:['oi','nose'], dur:['verdeo','nose'], productos:['avenas'], fuente:'verdeos',
   aporta:'Pasto de calidad en otoño e invierno, cuando las pasturas perennes ofrecen poco.', base:2},
  {id:'raigras', nombre:'Raigrás anual', grupo:'Verdeo de invierno', obj:['pastoreo'], epoca:['oi','nose'], dur:['verdeo','nose'], productos:['raigras-diploide','raigras-tetraploide'], fuente:'verdeos',
   aporta:'Pasto tierno de invierno y primavera, con buena recuperación entre pastoreos.', base:2},
  {id:'tricepiro', nombre:'Tricepiro', grupo:'Verdeo de invierno', obj:['pastoreo'], epoca:['oi','nose'], dur:['verdeo','nose'], productos:['tricepiro'], fuente:'verdeos',
   aporta:'Verdeo rústico para otoño e invierno.', base:1},
  // --- Pastoreo: verdeos de verano ---
  {id:'sorgo-forrajero', nombre:'Sorgo forrajero de pastoreo', grupo:'Verdeo de verano', obj:['pastoreo'], epoca:['pv','nose'], dur:['verdeo','nose'], productos:['fan-470','fan-4120-fs','fan-475-bmr'], fuente:'ficha', sorgoGanado:true,
   aporta:'Mucho pasto en pleno verano, con rebrote para varios pastoreos.', base:2},
  {id:'moha', nombre:'Moha', grupo:'Verdeo de verano', obj:['pastoreo','heno'], epoca:['pv','nose'], dur:['verdeo','nose'], productos:[], fuente:'verdeos', planificador:'moha',
   aporta:'Verdeo de ciclo corto para el verano y para heno.', base:1},
  // --- Pastoreo: pasturas perennes ---
  {id:'alfalfa', nombre:'Alfalfa (pura o con gramínea)', grupo:'Pastura perenne', obj:['pastoreo','heno','silaje'], epoca:['pv','todo','nose'], dur:['perenne','nose'], productos:['alfalfa-monarca','alfalfa-aurora','alfalfa-victoria'], fuente:'alfalfa',
   aporta:'Forraje de alta proteína durante varios años, para pastoreo, heno o silaje.', base:2},
  {id:'festuca-mezcla', nombre:'Festuca alta con trébol blanco o lotus', grupo:'Pastura perenne', obj:['pastoreo'], epoca:['oi','todo','nose'], dur:['perenne','nose'], productos:['festuca','trebol-blanco-zapican','lotus-tenuis'], fuente:'bajos',
   aporta:'Pastura persistente que tolera mejor el exceso de agua que la alfalfa.', base:1},
  {id:'agropiro', nombre:'Agropiro alargado', grupo:'Pastura perenne', obj:['pastoreo'], epoca:['oi','todo','nose'], dur:['perenne','nose'], productos:['agropiro'], fuente:'bajos',
   aporta:'Gramínea perenne para bajos salinos o alcalinos donde otras especies no persisten.', base:0},
  {id:'lotus-tenuis', nombre:'Lotus tenuis', grupo:'Leguminosa perenne', obj:['pastoreo'], epoca:['pv','todo','nose'], dur:['perenne','nose'], productos:['lotus-tenuis'], fuente:'bajos',
   aporta:'Leguminosa para bajos anegables y alcalinos: suma calidad al forraje del bajo.', base:0},
  {id:'gramineas-loma', nombre:'Pasto ovillo, cebadilla o raigrás perenne', grupo:'Pastura perenne', obj:['pastoreo'], epoca:['oi','todo','nose'], dur:['perenne','nose'], productos:['pasto-ovillo','cebadilla','raigras-perenne'], fuente:'ficha',
   aporta:'Gramíneas para acompañar la alfalfa o armar la pastura en lomas y medias lomas.', base:1},
  // --- Silaje ---
  {id:'maiz-silo', nombre:'Maíz para silaje de planta entera', grupo:'Silaje', obj:['silaje'], cultivo:['maiz','comparar','nose'], productos:['fan-6125-plus'], fuente:'silajes',
   aporta:'Silaje de alta energía por el aporte de grano (almidón).', base:2},
  {id:'sorgo-silo', nombre:'Sorgo silero o doble propósito', grupo:'Silaje', obj:['silaje'], cultivo:['sorgo','comparar','nose'], productos:['fan-379-s','fan-274-dp','fan-276'], fuente:'silajes', sorgoGanado:true,
   aporta:'Mucho volumen de materia seca y mejor comportamiento que el maíz cuando falta agua.', base:2},
  {id:'sorgo-bmr-silo', nombre:'Sorgo forrajero BMR para silaje', grupo:'Silaje', obj:['silaje'], cultivo:['sorgo','comparar','nose'], productos:['fan-475-bmr'], fuente:'ficha', sorgoGanado:true,
   aporta:'Fibra más digestible (nervadura marrón) cuando se prioriza la calidad sobre el grano.', base:1},
  // --- Heno ---
  {id:'trebol-rojo', nombre:'Trébol rojo', grupo:'Leguminosa de vida corta', obj:['heno'], productos:['trebol-rojo'], fuente:'ficha',
   aporta:'Leguminosa para heno o silaje de 2 a 3 años en lomas y medias lomas.', base:1},
  // --- Grano ---
  {id:'maiz-grano', nombre:'Maíz para grano', grupo:'Grano', obj:['grano'], cultivo:['maiz','comparar','nose'], productos:['fan-6125-plus'], fuente:'granos',
   aporta:'Mayor potencial de rinde en ambientes con buena disponibilidad de agua.', base:2},
  {id:'sorgo-grano', nombre:'Sorgo granífero', grupo:'Grano', obj:['grano'], cultivo:['sorgo','comparar','nose'], productos:['fan-173'], fuente:'granos',
   aporta:'Grano más estable que el maíz en ambientes con limitaciones de agua o fertilidad.', base:2},
  {id:'sorgo-dp', nombre:'Sorgo doble propósito', grupo:'Grano y forraje', obj:['grano'], cultivo:['sorgo','comparar','nose'], productos:['fan-274-dp','fan-276'], fuente:'ficha',
   aporta:'Grano con opción de destinar el lote a silaje si cambia el plan.', base:1},
  // --- Cobertura ---
  {id:'cob-gramineas', nombre:'Gramíneas de cobertura: centeno, triticale o avena strigosa', grupo:'Cultivo de servicio', obj:['cobertura'], productos:['centeno','triticale','avena-strigosa'], fuente:'cobertura',
   aporta:'Mucha cobertura y control de malezas; el rastrojo dura en superficie.', base:2},
  {id:'cob-vicia', nombre:'Vicia villosa', grupo:'Cultivo de servicio', obj:['cobertura'], productos:['vicia-villosa'], fuente:'cobertura',
   aporta:'Aporta nitrógeno biológico para el cultivo siguiente.', base:1},
  {id:'cob-mezcla', nombre:'Mezcla vicia con gramínea', grupo:'Cultivo de servicio', obj:['cobertura'], productos:['vicia-villosa','centeno','avena-strigosa'], fuente:'cobertura',
   aporta:'Combina la cobertura de la gramínea con el nitrógeno de la vicia.', base:2},
  {id:'cob-cruciferas', nombre:'Rábano o mostaza', grupo:'Cultivo de servicio', obj:['cobertura'], productos:['rabano','mostaza'], fuente:'cobertura',
   aporta:'Raíz pivotante que ayuda a descompactar; ciclo corto.', base:0}
 ],

 reglas: [
  // ---------- pasturas y drenaje ----------
  {id:'R01', alt:'alfalfa', cuando:{drenaje:['aveces','seguido']}, efecto:{excluir:true}, texto:'La alfalfa no tolera el anegamiento ni la napa alta: se pierde en lotes que se inundan.', fuente:'alfalfa'},
  {id:'R02', alt:'alfalfa', cuando:{amb:['bajo','salino']}, efecto:{excluir:true}, texto:'Alfalfa fuera de bajos: la tabla de ambientes la ubica en loma y media loma.', fuente:'ficha'},
  {id:'R03', alt:'alfalfa', cuando:{amb:['loma'],drenaje:['bueno','nose']}, efecto:{sumar:3, porque:'Loma con buen drenaje: es el ambiente de la alfalfa.'}, fuente:'ficha'},
  {id:'R04', alt:'alfalfa', cuando:{amb:['loma','media']}, efecto:{verificar:'pH del suelo y fósforo disponible antes de sembrar alfalfa.'}, fuente:'alfalfa'},
  {id:'R05', alt:'festuca-mezcla', cuando:{amb:['bajo','media'],drenaje:['aveces','seguido','nose']}, efecto:{sumar:4, porque:'La festuca alta tolera el anegamiento temporario mejor que otras gramíneas templadas.'}, fuente:'bajos'},
  {id:'R06', alt:'festuca-mezcla', cuando:{drenaje:['seguido']}, efecto:{limita:'Si el agua queda muchas semanas, incluso la festuca puede ralear: el lotus tenuis acompaña mejor en esos bajos.'}, fuente:'bajos'},
  {id:'R07', alt:'festuca-mezcla', cuando:{}, efecto:{verificar:'Que la semilla de festuca sea de cultivar libre de endófito tóxico o con endófito seguro.'}, fuente:'bajos'},
  {id:'R08', alt:'lotus-tenuis', cuando:{amb:['bajo','salino']}, efecto:{sumar:4, porque:'El lotus tenuis persiste en bajos anegables y alcalinos.'}, fuente:'bajos'},
  {id:'R09', alt:'lotus-tenuis', cuando:{amb:['loma']}, efecto:{excluir:true}, texto:'En loma hay leguminosas más productivas que el lotus tenuis.', fuente:'ficha'},
  {id:'R09b', alt:'lotus-tenuis', cuando:{drenaje:['seguido']}, efecto:{sumar:2, porque:'Soporta anegamientos largos mejor que la festuca.'}, fuente:'bajos'},
  {id:'R10', alt:'lotus-tenuis', cuando:{},efecto:{limita:'Implantación lenta: compite mal con malezas el primer año.'}, fuente:'bajos'},
  {id:'R11', alt:'agropiro', cuando:{amb:['salino']}, efecto:{sumar:5, porque:'El agropiro alargado es de las pocas gramíneas que persisten en bajos salinos.'}, fuente:'bajos'},
  {id:'R12', alt:'agropiro', cuando:{sal:['si']}, efecto:{sumar:4, porque:'Tolera salinidad y alcalinidad.'}, fuente:'bajos'},
  {id:'R13', alt:'agropiro', cuando:{amb:['loma','media'],sal:['no','nose']}, efecto:{excluir:true}, texto:'Sin sales, otras gramíneas rinden más y tienen mejor calidad.', fuente:'ficha'},
  {id:'R13b', alt:'agropiro', cuando:{amb:['bajo'],sal:['no']}, efecto:{sumar:-1, limita:'En un bajo dulce, sin sales, la festuca suele dar forraje de mejor calidad.'}, fuente:'bajos'},
  {id:'R14', alt:'agropiro', cuando:{},efecto:{limita:'Calidad menor que festuca: conviene pastorearlo antes de que encañe.'}, fuente:'bajos'},
  {id:'R15', alt:'gramineas-loma', cuando:{amb:['loma','media'],drenaje:['bueno','nose']}, efecto:{sumar:2, porque:'Gramíneas ubicadas en loma y media loma en la tabla de ambientes.'}, fuente:'ficha'},
  {id:'R16', alt:'gramineas-loma', cuando:{amb:['bajo','salino']}, efecto:{excluir:true}, texto:'Pasto ovillo, cebadilla y raigrás perenne no persisten en bajos.', fuente:'ficha'},
  // ---------- verdeos ----------
  {id:'R20', alt:'raigras', cuando:{amb:['bajo','media'],drenaje:['aveces','nose']}, efecto:{sumar:2, porque:'El raigrás tolera mejor que la avena los suelos húmedos.'}, fuente:'verdeos'},
  {id:'R21', alt:'avena', cuando:{drenaje:['seguido']}, efecto:{sumar:-3, limita:'La avena sufre con anegamientos prolongados.'}, fuente:'verdeos'},
  {id:'R22', alt:'avena', cuando:{amb:['loma','media']}, efecto:{sumar:2, porque:'Verdeo de producción temprana para el bache de otoño.'}, fuente:'verdeos'},
  {id:'R23', alt:'*', cuando:{obj:['pastoreo'],epoca:['oi'],amb:['salino']}, efecto:{diagnostico:'Verdeos en bajo salino: conductividad y sodio para saber si la avena o el raigrás pueden implantarse.'}, fuente:'bajos'},
  {id:'R24', alt:'moha', cuando:{agua:['limitada']}, efecto:{sumar:2, porque:'Ciclo corto: necesita poca agua para dar pasto o heno.'}, fuente:'verdeos'},
  {id:'R25', alt:'moha', cuando:{}, efecto:{verificar:'Moha: no hay ficha FAN vigente; confirmar el material disponible con un técnico.'}, fuente:'ficha'},
  // ---------- sorgo para el ganado ----------
  {id:'R30s', alt:'sorgoGanado', cuando:{obj:['silaje']}, efecto:{alerta:'Silaje de sorgo para el ganado: si el cultivo sufrió sequía o helada puede acumular nitratos. Ante estrés, analizar el material antes de darlo.', nivel:'medio'}, fuente:'sorgotox'},
  {id:'R30', alt:'sorgoGanado', cuando:{obj:['pastoreo']},efecto:{alerta:'Sorgo para el ganado: los rebrotes jóvenes y las plantas estresadas pueden acumular ácido cianhídrico y nitratos. Consultar con un técnico la altura y el momento seguros para el pastoreo.', nivel:'medio'}, fuente:'sorgotox'},
  {id:'R31', alt:'sorgoGanado', cuando:{estres:['si']}, efecto:{alerta:'Hubo helada, sequía o granizo reciente: NO aprovechar el lote hasta que un veterinario o técnico evalúe el riesgo de intoxicación (análisis de ácido cianhídrico y nitratos).', nivel:'alto'}, fuente:'sorgotox'},
  {id:'R32', alt:'sorgoGanado', cuando:{estres:['nose']}, efecto:{verificar:'Si hubo heladas, sequía o granizo antes de entrar con la hacienda.'}, fuente:'sorgotox'},
  {id:'R33', alt:'sorgo-forrajero', cuando:{agua:['limitada']}, efecto:{sumar:2, porque:'El sorgo soporta mejor la falta de agua que otros verdeos de verano.'}, fuente:'silajes'},
  {id:'R34', alt:'sorgo-forrajero', cuando:{amb:['salino']}, efecto:{limita:'En bajos salinos la implantación del sorgo es incierta: diagnosticar antes.'}, fuente:'bajos'},
  // ---------- silaje: maíz y sorgo ----------
  {id:'R40', alt:'maiz-silo', cuando:{agua:['limitada']}, efecto:{sumar:-3, limita:'Con poca agua el maíz pierde grano en floración y el silaje baja en almidón.'}, fuente:'silajes'},
  {id:'R41', alt:'sorgo-silo', cuando:{agua:['limitada']}, efecto:{sumar:3, porque:'El sorgo tolera mejor el déficit hídrico y sostiene la producción de materia seca.'}, fuente:'silajes'},
  {id:'R42', alt:'maiz-silo', cuando:{agua:['buena'],amb:['loma','media']}, efecto:{sumar:3, porque:'Con buena disponibilidad de agua el maíz da el silaje de más energía.'}, fuente:'silajes'},
  {id:'R43', alt:'maiz-silo', cuando:{amb:['bajo','salino']}, efecto:{sumar:-3, limita:'El maíz es sensible al anegamiento y a las sales.'}, fuente:'granos'},
  {id:'R44', alt:'*', cuando:{obj:['silaje'],cultivo:['comparar','nose']}, efecto:{diagnostico:'Para comparar maíz y sorgo: materia seca por hectárea, porcentaje de almidón y digestibilidad de la fibra, de ensayos de la misma zona y campaña.'}, fuente:'silajes'},
  {id:'R45', alt:'sorgo-bmr-silo', cuando:{}, efecto:{limita:'Los BMR tienen tallos más débiles: revisar la aptitud de vuelco en la ficha.'}, fuente:'ficha'},
  // ---------- grano ----------
  {id:'R50', alt:'maiz-grano', cuando:{agua:['limitada']}, efecto:{sumar:-2, limita:'Con poca agua el rinde del maíz es más inestable que el del sorgo.'}, fuente:'granos'},
  {id:'R51', alt:'sorgo-grano', cuando:{agua:['limitada']}, efecto:{sumar:2, porque:'Más estable con déficit hídrico.'}, fuente:'granos'},
  {id:'R52', alt:'maiz-grano', cuando:{amb:['loma'],agua:['buena']}, efecto:{sumar:2, porque:'Loma con agua: ambiente de alto potencial para maíz.'}, fuente:'granos'},
  {id:'R53', alt:'*', cuando:{obj:['grano'],antecesor:['maiz']}, efecto:{verificar:'Antecesor maíz: revisar rastrojo, nitrógeno y presencia de insectos antes de repetir gramínea.'}, fuente:'granos'},
  // ---------- cobertura ----------
  {id:'R60', alt:'cob-gramineas', cuando:{servicio:['suelo']}, efecto:{sumar:3, porque:'Prioridad cobertura y malezas: las gramíneas dan más biomasa y rastrojo duradero.'}, fuente:'cobertura'},
  {id:'R61', alt:'cob-vicia', cuando:{servicio:['nitrogeno']}, efecto:{sumar:4, porque:'Prioridad nitrógeno: la vicia lo fija del aire y lo deja al cultivo siguiente.'}, fuente:'cobertura'},
  {id:'R62', alt:'cob-mezcla', cuando:{servicio:['nitrogeno','suelo','nose']}, efecto:{sumar:1, porque:'Equilibra cobertura y nitrógeno.'}, fuente:'cobertura'},
  {id:'R63', alt:'cob-cruciferas', cuando:{servicio:['descompactar']}, efecto:{sumar:5, porque:'La raíz pivotante del rábano ayuda a romper capas compactadas.'}, fuente:'cobertura'},
  {id:'R64', alt:'cob-gramineas', cuando:{sucesor:['maiz','sorgo']}, efecto:{limita:'Antes de maíz, una gramínea pura puede inmovilizar nitrógeno: ajustar la fertilización del maíz.'}, fuente:'cobertura'},
  {id:'R65', alt:'cob-vicia', cuando:{sucesor:['maiz','sorgo']}, efecto:{sumar:2, porque:'Antes de maíz o sorgo, el nitrógeno de la vicia es aprovechado por el cultivo siguiente.'}, fuente:'cobertura'},
  {id:'R66', alt:'cob-mezcla', cuando:{sucesor:['maiz','sorgo']}, efecto:{sumar:2}, fuente:'cobertura'},
  {id:'R67', alt:'*', cuando:{obj:['cobertura'],agua:['limitada']}, efecto:{alerta:'Con poca agua, adelantar el secado de la cobertura para que el cultivo siguiente encuentre el perfil recargado. La fecha de secado es parte de la decisión.', nivel:'medio'}, fuente:'cobertura'},
  {id:'R68', alt:'cob-vicia', cuando:{agua:['limitada'],sucesor:['maiz']}, efecto:{limita:'Para dar nitrógeno la vicia necesita llegar a floración; con poca agua eso choca con un secado temprano.'}, fuente:'cobertura'},
  {id:'R69', alt:'cob-gramineas', cuando:{agua:['limitada']}, efecto:{sumar:1, porque:'Se puede secar temprano y aun así dejar buena cobertura.'}, fuente:'cobertura'},
  {id:'R70', alt:'*', cuando:{obj:['cobertura']}, efecto:{verificar:'Momento y forma de terminación (secado químico o rolado) y residualidad de herbicidas del cultivo anterior.'}, fuente:'cobertura'},
  {id:'R71', alt:'cob-vicia', cuando:{}, efecto:{verificar:'Inocular la semilla de vicia con su rizobio.'}, fuente:'cobertura'},
  {id:'R72', alt:'cob-cruciferas', cuando:{sucesor:['soja']}, efecto:{sumar:1}, fuente:'cobertura'},
  // ---------- diagnóstico y datos faltantes (para todas) ----------
  {id:'R80', alt:'*', cuando:{amb:['salino']}, efecto:{diagnostico:'Análisis de suelo con pH, conductividad eléctrica y sodio intercambiable (PSI) antes de elegir especie.'}, fuente:'bajos'},
  {id:'R81', alt:'*', cuando:{sal:['si','nose'],amb:['bajo']}, efecto:{diagnostico:'Confirmar si el bajo es dulce o salino: análisis de pH y conductividad.'}, fuente:'bajos'},
  {id:'R82', alt:'*', cuando:{amb:['nose']}, efecto:{diagnostico:'Ubicar el lote en el relieve (loma, media loma o bajo) y, si se puede, una calicata o análisis de suelo.'}, fuente:'ficha'},
  {id:'R83', alt:'*', cuando:{drenaje:['seguido']}, efecto:{diagnostico:'Cuánto tiempo queda el agua, en qué época y a qué profundidad está la napa.'}, fuente:'bajos'},
  {id:'R84', alt:'*', cuando:{agua:['nose'],obj:['silaje','grano','cobertura']}, efecto:{diagnostico:'Agua útil del perfil a la siembra (muestreo o sonda) y profundidad de napa.'}, fuente:'cobertura'}
 ]
};
