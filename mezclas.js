/* Mezclas recomendadas: borrador para que lo revise el equipo técnico.
   Cada componente lleva la dosis EN MEZCLA (kg/ha) solo si figura en el catálogo o en la ficha;
   si no hay dato, dosis:null y la pantalla pide cargarla («consultá al técnico»).
   amb: Loma, Media loma, Bajo dulce, Bajo alcalino (tabla de ambientes del catálogo), o Verdeo / Cobertura.
   Las recomendaciones técnicas salen del manejo de cada producto del sitio. */
window.FS_MEZCLAS = {
  revisado: '2026-12-18',
  estado: 'Propuesta a validar por el equipo técnico',
  mezclas: [
    {id:'alfalfa-gramineas', nom:'Alfalfa con festuca, cebadilla y trébol blanco', amb:['Loma','Media loma'], uso:'Pastura de pampa húmeda, de 4 a 6 años, para pastoreo y reservas',
     comp:[{p:'alfalfa-monarca',dosis:16.5,rango:'15–18',sem:'de semilla peleteada',fuente:'15–18 kg/ha de semilla peleteada. Equipo técnico FAN Seeds, 2026'},
           {p:'festuca',dosis:10,fuente:'10 kg/ha. INTA EEA Balcarce · Castaño, «Pasturas y mezclas más adecuadas para la Cuenca del Salado», 2001'},
           {p:'cebadilla',dosis:5,fuente:'5 kg/ha. INTA EEA Paraná · Rodríguez y otros, «Pasturas y verdeos de invierno: costo de implantación y protección 2006», 2006'},
           {p:'trebol-blanco-zapican',dosis:1,fuente:'1 kg/ha. INTA EEA Paraná · Rodríguez y otros, «Pasturas y verdeos de invierno: costo de implantación y protección 2006», 2006'}],
     base:'Recomendación del equipo técnico de FAN Seeds para la pampa húmeda, y tabla de ambientes del catálogo (Loma y Media loma)',
     recs:['Elegí la alfalfa por grado de reposo según tu zona y el uso previsto.','Inoculá las leguminosas con su rizobio y sembrá superficial.','Corregí pH y fósforo antes de sembrar.','Prevení el empaste: no entres con hacienda hambrienta y mantené las gramíneas en la mezcla.']},
    {id:'ovillo-cebadilla', nom:'Pasto ovillo, cebadilla y tréboles', amb:['Loma','Media loma'], uso:'Pastura de gramíneas templadas con leguminosas',
     comp:[{p:'pasto-ovillo',dosis:4.5,rango:'4–5',fuente:'4–5 kg/ha en mezcla sin alfalfa (4–6 con alfalfa). INTA EEA Balcarce · Castaño, «Pasturas y mezclas más adecuadas para la Cuenca del Salado», 2001'},
           {p:'cebadilla',dosis:5,fuente:'5 kg/ha en mezcla. INTA EEA Paraná · Rodríguez y otros, «Pasturas y verdeos de invierno: costo de implantación y protección 2006», 2006'},
           {p:'trebol-blanco-zapican',dosis:1,fuente:'1 kg/ha en mezcla. INTA EEA Paraná · Rodríguez y otros, «Pasturas y verdeos de invierno: costo de implantación y protección 2006», 2006'},
           {p:'trebol-rojo',dosis:3,rango:'2–4',fuente:'2–4 kg/ha en mezcla. INTA EEA Balcarce · Castaño, «Pasturas y mezclas más adecuadas para la Cuenca del Salado», 2001'}],
     base:'Catálogo, «Mezclas recomendadas» de Pasto ovillo, y tabla de ambientes (Loma y Media loma)',
     recs:['Sembrá en otoño temprano para que las gramíneas se implanten antes del frío.','Semillas chicas: no más de 1,5 a 2 cm de profundidad.','Inoculá los tréboles con su rizobio.']},
    {id:'bajo-dulce', nom:'Festuca alta con trébol blanco y lotus', amb:['Bajo dulce','Media loma'], uso:'Pastura persistente para bajos sin sales',
     comp:[{p:'festuca',dosis:10,fuente:'10 kg/ha con leguminosas. INTA EEA Balcarce · Castaño, «Pasturas y mezclas más adecuadas para la Cuenca del Salado», 2001'},
           {p:'trebol-blanco-zapican',dosis:1,fuente:'0,5–2 kg/ha en mezcla. INTA EEA Balcarce · Castaño, «Pasturas y mezclas más adecuadas para la Cuenca del Salado», 2001'},
           {p:'lotus-tenuis',dosis:3,rango:'2–4',fuente:'2–4 kg/ha en mezcla. INTA EEA Cuenca del Salado · Criado, «Lotus "Pampa" INTA», Publicación Técnica, 2014'}],
     base:'Catálogo, «Mezclas recomendadas» de Festuca alta Balerón, y tabla de ambientes (Bajo dulce)',
     recs:['Pedí semilla de festuca analizada por festucosis (endófito).','Si el agua queda muchas semanas, el lotus tenuis sostiene la pastura.','Implantación lenta del lotus: controlá malezas el primer año.']},
    {id:'bajo-alcalino', nom:'Agropiro con lotus tenuis y melilotus', amb:['Bajo alcalino'], uso:'Pastura para bajos salinos o alcalinos',
     comp:[{p:'agropiro',dosis:null,fuente:'Sin dato de dosis en mezcla'},
           {p:'lotus-tenuis',dosis:3,rango:'2–4',fuente:'2–4 kg/ha en mezcla. INTA EEA Cuenca del Salado · Criado, «Lotus "Pampa" INTA», Publicación Técnica, 2014'},
           {p:'melilotus',dosis:null,fuente:'Dosis en mezcla: consultá al técnico'}],
     base:'Tabla de ambientes del catálogo (Bajo alcalino)',
     recs:['Hacé un análisis de suelo: conductividad y pH definen la especie que va a persistir.','Pastoreá el agropiro antes de que encañe para mantener la calidad.']},
    {id:'verdeo-invierno', nom:'Avena con raigrás anual', amb:['Verdeo'], uso:'Verdeo de invierno para pastoreo de otoño a primavera',
     comp:[{p:'avenas',dosis:null,fuente:'Sin dato de dosis en mezcla'},
           {p:'raigras-diploide',dosis:null,fuente:'Sin dato de dosis en mezcla'}],
     base:'Catálogo, «Mezclas recomendadas» de Raigrás anual E284',
     recs:['La avena da el pasto temprano y el raigrás estira el verdeo hacia la primavera.','Fertilizá con nitrógeno al macollaje para sostener el rebrote.']},
    {id:'cobertura-vicia', nom:'Vicia villosa con centeno', amb:['Cobertura'], uso:'Cultivo de servicio: cobertura y nitrógeno para el cultivo siguiente',
     comp:[{p:'vicia-villosa',dosis:null,fuente:'Sin dato de dosis en mezcla'},
           {p:'centeno',dosis:null,fuente:'Sin dato de dosis en mezcla'}],
     base:'Guía de siembra: mezcla de vicia con gramínea para cobertura y nitrógeno',
     recs:['Inoculá la vicia con su rizobio.','Definí la fecha y la forma de secado antes de sembrar: es parte de la decisión.','Con poca agua, adelantá el secado para recargar el perfil.']}
  ]
};
