/* Mezclas recomendadas: borrador para que lo revise el equipo técnico.
   Cada componente lleva la dosis EN MEZCLA (kg/ha) solo con el dato del INTA para esa mezcla (decisión de Abel, 20/12);
   si no hay dato, dosis:null y la pantalla pide cargarla («consultá al técnico»).
   amb: Loma, Media loma, Bajo dulce, Bajo alcalino (tabla de ambientes del catálogo), o Verdeo / Cobertura.
   dosis: lo que se precarga en el presupuesto (punto medio del rango, o el dato que indica ref); rango y ref se muestran al lado.
   Las recomendaciones técnicas salen del manejo de cada producto del sitio. */
window.FS_MEZCLAS = {
  revisado: '2026-12-20',
  estado: 'Propuesta a validar por el equipo técnico',
  mezclas: [
    {id:'alfalfa-gramineas', nom:'Alfalfa con pasto ovillo y cebadilla', amb:['Loma','Media loma'], uso:'Pastura de pampa húmeda, de 4 a 6 años, para pastoreo y reservas',
     comp:[{p:'alfalfa-monarca',dosis:9,rango:'8–10',fuente:'8–10 kg/ha en mezcla con pasto ovillo y cebadilla. INTA EEA Balcarce · Castaño, «Pasturas y mezclas más adecuadas para la Cuenca del Salado», 2001. Dato de la Cuenca del Salado'},
           {p:'pasto-ovillo',dosis:5,rango:'4–6',fuente:'4–6 kg/ha en mezcla con alfalfa y cebadilla. INTA EEA Balcarce · Castaño, «Pasturas y mezclas más adecuadas para la Cuenca del Salado», 2001. Dato de la Cuenca del Salado'},
           {p:'cebadilla',dosis:7,rango:'6–8',fuente:'6–8 kg/ha en mezcla con alfalfa. INTA EEA Balcarce · Castaño, «Pasturas y mezclas más adecuadas para la Cuenca del Salado», 2001. Dato de la Cuenca del Salado'}],
     base:'INTA EEA Balcarce · Castaño, «Pasturas y mezclas más adecuadas para la Cuenca del Salado», 2001 (mezcla de loma con alfalfa). Alfalfa también en media loma: criterio técnico de FAN Seeds',
     recs:['Elegí la alfalfa por grado de reposo según tu zona y el uso previsto.','Inoculá las leguminosas con su rizobio y sembrá superficial.','Corregí pH y fósforo antes de sembrar.','Prevení el empaste: no entres con hacienda hambrienta y mantené las gramíneas en la mezcla.']},
    {id:'ovillo-cebadilla', nom:'Pasto ovillo, cebadilla y trébol rojo', amb:['Loma'], uso:'Pastura de gramíneas templadas con leguminosas',
     comp:[{p:'pasto-ovillo',dosis:4.5,rango:'4–5',fuente:'4–5 kg/ha en mezcla sin alfalfa. INTA EEA Balcarce · Castaño, «Pasturas y mezclas más adecuadas para la Cuenca del Salado», 2001. Dato de la Cuenca del Salado'},
           {p:'cebadilla',dosis:6,rango:'4–8',fuente:'4–8 kg/ha en mezcla sin alfalfa. INTA EEA Balcarce · Castaño, «Pasturas y mezclas más adecuadas para la Cuenca del Salado», 2001. Dato de la Cuenca del Salado'},
           {p:'trebol-rojo',dosis:3.5,rango:'3–4',fuente:'3–4 kg/ha en mezcla sin alfalfa. INTA EEA Balcarce · Castaño, «Pasturas y mezclas más adecuadas para la Cuenca del Salado», 2001. Dato de la Cuenca del Salado'}],
     base:'INTA EEA Balcarce · Castaño, «Pasturas y mezclas más adecuadas para la Cuenca del Salado», 2001: mezcla para lomas sin alfalfa, sin el raigrás perenne, porque el INTA aconseja no pasar de 3 especies (INTA EEA Cuenca del Salado · Borrajo, 2026)',
     recs:['Sembrá en otoño temprano para que las gramíneas se implanten antes del frío.','Semillas chicas: no más de 1,5 a 2 cm de profundidad.','Inoculá el trébol rojo con su rizobio.']},
    {id:'bajo-dulce', nom:'Festuca alta con trébol blanco y lotus', amb:['Bajo dulce','Media loma'], uso:'Pastura persistente para bajos sin sales', aviso:'Kilos del INTA para media loma con drenaje difícil, el ambiente más cercano a bajo dulce.',
     comp:[{p:'festuca',dosis:9,rango:'8–10',fuente:'8–10 kg/ha en mezcla de media loma con drenaje difícil. INTA EEA Balcarce · Castaño, «Pasturas y mezclas más adecuadas para la Cuenca del Salado», 2001. Dato de la Cuenca del Salado'},
           {p:'trebol-blanco-zapican',dosis:1,fuente:'1 kg/ha en mezcla de media loma con drenaje difícil. INTA EEA Balcarce · Castaño, «Pasturas y mezclas más adecuadas para la Cuenca del Salado», 2001. Dato de la Cuenca del Salado'},
           {p:'lotus-tenuis',dosis:2.5,rango:'2–3',fuente:'2–3 kg/ha en mezcla de media loma con drenaje difícil. INTA EEA Balcarce · Castaño, «Pasturas y mezclas más adecuadas para la Cuenca del Salado», 2001. Dato de la Cuenca del Salado'}],
     base:'INTA EEA Balcarce · Castaño, «Pasturas y mezclas más adecuadas para la Cuenca del Salado», 2001 (mezcla de media loma con drenaje difícil, la más cercana a bajo dulce, sin el agropiro, que es para suelos con pH alto)',
     recs:['Pedí semilla de festuca analizada por festucosis (endófito).','Si el agua queda muchas semanas, el lotus tenuis sostiene la pastura.','Implantación lenta del lotus: controlá malezas el primer año.']},
    {id:'bajo-alcalino', nom:'Agropiro con lotus tenuis', amb:['Bajo alcalino'], uso:'Pastura para bajos salinos o alcalinos',
     comp:[{p:'agropiro',dosis:25,rango:'25–35',ref:'Borrajo: 25 · Agnusdei: 30–35 kg/ha. Precargado: 25, el dato de Borrajo',fuente:'25–35 kg/ha. INTA EEA Cuenca del Salado · Borrajo, «Agropiro para la Cuenca del Salado», sin fecha (25 kg/ha); INTA EEA Balcarce · Agnusdei y otros, «Más producción de carne, menos riesgo y más flexibilidad con pasturas perennes en suelos bajos. Guía práctica», sin fecha (30–35 kg/ha). Dato de la Cuenca del Salado'},
           {p:'lotus-tenuis',dosis:2.5,rango:'2–3',fuente:'2–3 kg/ha con agropiro. INTA EEA Balcarce · Castaño, «Pasturas y mezclas más adecuadas para la Cuenca del Salado», 2001. Dato de la Cuenca del Salado'}],
     base:'INTA EEA Balcarce · Castaño, «Pasturas y mezclas más adecuadas para la Cuenca del Salado», 2001 (bajos salinos); INTA EEA Cuenca del Salado · Borrajo, sin fecha (agropiro)',
     recs:['Hacé un análisis de suelo: conductividad y pH definen la especie que va a persistir.','Pastoreá el agropiro antes de que encañe para mantener la calidad.']},
    {id:'cobertura-vicia', nom:'Vicia villosa con avena', amb:['Cobertura'], uso:'Cultivo de servicio: cobertura y nitrógeno para el cultivo siguiente',
     comp:[{p:'vicia-villosa',dosis:20,fuente:'20 kg/ha en mezcla con avena (ensayo). INTA EEA Balcarce · Edwards Molina y otros, «Ensayo de protección foliar de Vicia villosa», Visión Rural 27(136), 2021. Dato del sudeste bonaerense'},
           {p:'avenas',dosis:20,fuente:'20 kg/ha en mezcla con vicia (ensayo). INTA EEA Balcarce · Edwards Molina y otros, «Ensayo de protección foliar de Vicia villosa», Visión Rural 27(136), 2021. Dato del sudeste bonaerense'}],
     base:'INTA EEA Balcarce · Edwards Molina y otros, 2021: densidad de siembra del lote donde se hizo un ensayo de fungicida, no una recomendación general',
     recs:['Inoculá la vicia con su rizobio.','Definí la fecha y la forma de secado antes de sembrar: es parte de la decisión.','Con poca agua, adelantá el secado para recargar el perfil.']}
  ]
};
