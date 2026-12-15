/* Lista Productor USD (FS Capital, lista 14): nombres, bolsas y precios de respaldo al 15/12/2026.
   La web pide los precios vigentes a la plataforma (función precios-web) cada vez que se abre;
   estos precios solo se usan si la plataforma no responde. Si se agrega un producto a la lista, sumarlo acá.
   id = producto del sitio; kg = kilos por bolsa; sem = semillas por bolsa (si se vende por semillas). */
window.FS_PRECIOS = {
  lista: 'Productor USD',
  leida: '2026-12-15',
  iva: 21,
  items: [
    {cod:'011', id:'fan-6125-plus', nom:'FAN 6125 PLUS (banda 1)', bolsa:'Bolsa de 80.000 semillas', sem:80000, precio:125},
    {cod:'012', id:'fan-6125-plus', nom:'FAN 6125 PLUS (banda 2)', bolsa:'Bolsa de 80.000 semillas', sem:80000, precio:113},
    {cod:'018', id:'fan-173', nom:'FAN 173 AT SP', bolsa:'Bolsa de 600.000 semillas (14 kg)', kg:14, precio:110},
    {cod:'019', id:'fan-274-dp', nom:'FAN 274 DP', bolsa:'Bolsa de 20 kg', kg:20, precio:87},
    {cod:'020', id:'fan-276', nom:'FAN 276 DP SP', bolsa:'Bolsa de 600.000 semillas (14 kg)', kg:14, precio:113},
    {cod:'021', id:'fan-379-s', nom:'FAN 379 S', bolsa:'Bolsa de 20 kg', kg:20, precio:75},
    {cod:'022', id:'fan-4120-fs', nom:'FAN 4120 FS', bolsa:'Bolsa de 20 kg', kg:20, precio:32},
    {cod:'023', id:'fan-4220-fs-bmr', nom:'FAN 4220 FSBMR', bolsa:'Bolsa de 20 kg', kg:20, precio:55},
    {cod:'024', id:'fan-470', nom:'FAN 470', bolsa:'Bolsa de 20 kg', kg:20, precio:22},
    {cod:'025', id:'fan-475-bmr', nom:'FAN 475 BMR', bolsa:'Bolsa de 20 kg', kg:20, precio:37},
    {cod:'013', id:'moha', nom:'Moha identificada', bolsa:'Bolsa de 25 kg', kg:25, precio:19},
    {cod:'008', id:'festuca', nom:'Festuca alta Balerón (pelleteada)', bolsa:'Bolsa de 20 kg', kg:20, precio:118},
    {cod:'007', id:'festuca', nom:'Festuca alta Baguala INTA', bolsa:'Bolsa de 20 kg', kg:20, precio:120},
    {cod:'001', id:'agropiro', nom:'Agropiro alargado', bolsa:'Bolsa de 15 kg', kg:15, precio:52},
    {cod:'014', id:'pasto-ovillo', nom:'Pasto ovillo Facón', bolsa:'Bolsa de 20 kg', kg:20, precio:125},
    {cod:'032', id:'pasto-ovillo', nom:'Pasto ovillo Oberon', bolsa:'Bolsa de 20 kg', kg:20, precio:120},
    {cod:'031', id:'cebadilla', nom:'Cebadilla criolla Fierro Plus', bolsa:'Bolsa de 25 kg', kg:25, precio:44},
    {cod:'017', id:'raigras-perenne', nom:'Raigrás perenne Infinity', bolsa:'Bolsa de 20 kg', kg:20, precio:69},
    {cod:'015', id:'raigras-diploide', nom:'Raigrás anual diploide E284', bolsa:'Bolsa de 20 kg', kg:20, precio:29},
    {cod:'033', id:'raigras-diploide', nom:'Raigrás anual diploide Bolt', bolsa:'Bolsa de 20 kg', kg:20, precio:34},
    {cod:'016', id:'raigras-tetraploide', nom:'Raigrás anual tetraploide Lazo', bolsa:'Bolsa de 20 kg', kg:20, precio:38},
    {cod:'004', id:'avenas', nom:'Avena FU15', bolsa:'Bolsa de 30 kg', kg:30, precio:19},
    {cod:'005', id:'avenas', nom:'Avena U16', bolsa:'Bolsa de 30 kg', kg:30, precio:19},
    {cod:'028', id:'tricepiro', nom:'Tricepiro', bolsa:'Bolsa de 30 kg', kg:30, precio:21},
    {cod:'006', id:'centeno', nom:'Centeno Don Enrique', bolsa:'Bolsa de 30 kg', kg:30, precio:19},
    {cod:'034', id:'triticale', nom:'Triticale Barbor', bolsa:'Bolsa de 40 kg', kg:40, precio:26},
    {cod:'029', id:'vicia-villosa', nom:'Vicia villosa', bolsa:'Bolsa de 25 kg', kg:25, precio:49},
    {cod:'036', id:'melilotus', nom:'Melilotus alba', bolsa:'Bolsa de 25 kg', kg:25, precio:84},
    {cod:'030', id:'alfalfa-monarca', nom:'Alfalfa Monarca (G8)', bolsa:'Bolsa de 25 kg', kg:25, precio:180},
    {cod:'002', id:'alfalfa-aurora', nom:'Alfalfa Aurora (G7)', bolsa:'Bolsa de 25 kg', kg:25, precio:202},
    {cod:'003', id:'alfalfa-victoria', nom:'Alfalfa Victoria (G6)', bolsa:'Bolsa de 25 kg', kg:25, precio:216},
    {cod:'035', id:null, nom:'Alfalfa AR370 (G10)', bolsa:'Bolsa de 25 kg', kg:25, precio:216},
    {cod:'026', id:'trebol-blanco-zapican', nom:'Trébol blanco Zapicán (pelleteado)', bolsa:'Bolsa de 25 kg', kg:25, precio:182},
    {cod:'027', id:'trebol-rojo', nom:'Trébol rojo (pelleteado)', bolsa:'Bolsa de 25 kg', kg:25, precio:158},
    {cod:'009', id:'lotus-corniculatus', nom:'Lotus corniculatus (pelleteado)', bolsa:'Bolsa de 25 kg', kg:25, precio:191},
    {cod:'010', id:'lotus-tenuis', nom:'Lotus tenuis (pelleteado)', bolsa:'Bolsa de 25 kg', kg:25, precio:212}
  ]
};
