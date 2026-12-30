/* La Materia · Datos y formato.
   Masas atómicas estándar abreviadas: IUPAC/CIAAW 2021 (doi:10.1515/pac-2019-0603). null = sin isótopos estables.
   Vidas medias redondeadas: NUBASE2020 (doi:10.1088/1674-1137/abddae). */
'use strict';
const _T = [[1,'H','hidrógeno',1.008],[2,'He','helio',4.0026],[3,'Li','litio',6.94],[4,'Be','berilio',9.0122],[5,'B','boro',10.81],[6,'C','carbono',12.011],[7,'N','nitrógeno',14.007],[8,'O','oxígeno',15.999],[9,'F','flúor',18.998],[10,'Ne','neón',20.180],
 [11,'Na','sodio',22.990],[12,'Mg','magnesio',24.305],[13,'Al','aluminio',26.982],[14,'Si','silicio',28.085],[15,'P','fósforo',30.974],[16,'S','azufre',32.06],[17,'Cl','cloro',35.45],[18,'Ar','argón',39.95],[19,'K','potasio',39.098],[20,'Ca','calcio',40.078],
 [21,'Sc','escandio',44.956],[22,'Ti','titanio',47.867],[23,'V','vanadio',50.942],[24,'Cr','cromo',51.996],[25,'Mn','manganeso',54.938],[26,'Fe','hierro',55.845],[27,'Co','cobalto',58.933],[28,'Ni','níquel',58.693],[29,'Cu','cobre',63.546],[30,'Zn','zinc',65.38],
 [31,'Ga','galio',69.723],[32,'Ge','germanio',72.630],[33,'As','arsénico',74.922],[34,'Se','selenio',78.971],[35,'Br','bromo',79.904],[36,'Kr','kriptón',83.798],[38,'Sr','estroncio',87.62],[39,'Y','itrio',88.906],[43,'Tc','tecnecio',null],[44,'Ru','rutenio',101.07],
 [47,'Ag','plata',107.87],[50,'Sn','estaño',118.71],[53,'I','yodo',126.90],[54,'Xe','xenón',131.29],[55,'Cs','cesio',132.91],[56,'Ba','bario',137.33],[78,'Pt','platino',195.08],[79,'Au','oro',196.97],[80,'Hg','mercurio',200.59],[82,'Pb','plomo',207.2],
 [83,'Bi','bismuto',208.98],[84,'Po','polonio',null],[86,'Rn','radón',null],[88,'Ra','radio',null],[90,'Th','torio',232.04],[92,'U','uranio',238.03],[93,'Np','neptunio',null],[94,'Pu','plutonio',null],[95,'Am','americio',null]];
const ELEM = {}, ELEM_Z = {}, POR_Z = {};
for (const [z,s,n,m] of _T){ ELEM[s] = [n, m]; ELEM_Z[s] = z; POR_Z[z] = s; }
const am = e => ({Ne:'20.180',Na:'22.990',Ge:'72.630',I:'126.90'}[e] || (ELEM[e][1] === null ? 'radiactivo' : String(ELEM[e][1])));
const nomE = e => ELEM[e][0];
/* Isótopos estables hasta Z = 20 */
const ESTABLES = {1:[1,2],2:[3,4],3:[6,7],4:[9],5:[10,11],6:[12,13],7:[14,15],8:[16,17,18],9:[19],10:[20,21,22],11:[23],12:[24,25,26],13:[27],14:[28,29,30],15:[31],16:[32,33,34,36],17:[35,37],18:[36,38,40],19:[39,41],20:[40,42,43,44,46]};
/* Sustancias: k = 'mol' compuesto molecular, 'ion' compuesto iónico, 'dia' elemento molecular, 'mono' elemento atómico */
const SUST = [
 {f:'H2O',n:'agua',k:'mol'},{f:'CO2',n:'dióxido de carbono',k:'mol'},{f:'CO',n:'monóxido de carbono',k:'mol'},{f:'CH4',n:'metano',k:'mol'},{f:'NH3',n:'amoníaco',k:'mol'},{f:'C3H8',n:'propano',k:'mol'},{f:'H2O2',n:'peróxido de hidrógeno',k:'mol'},
 {f:'C2H5OH',n:'etanol',k:'mol'},{f:'C6H12O6',n:'glucosa',k:'mol'},{f:'H2SO4',n:'ácido sulfúrico',k:'mol'},{f:'HNO3',n:'ácido nítrico',k:'mol'},{f:'C12H22O11',n:'sacarosa',k:'mol'},{f:'SO2',n:'dióxido de azufre',k:'mol'},{f:'SO3',n:'trióxido de azufre',k:'mol'},
 {f:'NaCl',n:'cloruro de sodio',k:'ion'},{f:'CaCO3',n:'carbonato de calcio',k:'ion'},{f:'MgO',n:'óxido de magnesio',k:'ion'},{f:'KBr',n:'bromuro de potasio',k:'ion'},{f:'CaCl2',n:'cloruro de calcio',k:'ion'},{f:'FeS',n:'sulfuro de hierro(II)',k:'ion'},
 {f:'O2',n:'oxígeno',k:'dia',dia:1},{f:'N2',n:'nitrógeno',k:'dia',dia:1},{f:'H2',n:'hidrógeno',k:'dia',dia:1},{f:'Cl2',n:'cloro',k:'dia',dia:1},{f:'O3',n:'ozono',k:'dia'},
 {f:'He',n:'helio',k:'mono'},{f:'Ne',n:'neón',k:'mono'},{f:'Fe',n:'hierro',k:'mono'},{f:'Cu',n:'cobre',k:'mono'},{f:'Au',n:'oro',k:'mono'}];
const S = f => SUST.find(s => s.f === f);
/* Composición a partir de la fórmula; admite paréntesis e hidratos. */
function composicion(f){
  const tot = {};
  for (const parte of f.split('·')){
    const m0 = parte.match(/^(\d+)(.*)$/);
    const mult = m0 ? +m0[1] : 1, s = m0 ? m0[2] : parte;
    const pila = [{}]; let i = 0;
    const num = () => { let t=''; while (/\d/.test(s[i]||'')) t += s[i++]; return t ? +t : 1; };
    while (i < s.length){
      if (s[i] === '('){ pila.push({}); i++; }
      else if (s[i] === ')'){ i++; const k = num(), g = pila.pop(), d = pila[pila.length-1]; for (const e in g) d[e] = (d[e]||0) + g[e]*k; }
      else { let e = s[i++]; while (/[a-z]/.test(s[i]||'')) e += s[i++]; if (!ELEM[e]) throw Error('Elemento desconocido: '+e); const k = num(), d = pila[pila.length-1]; d[e] = (d[e]||0) + k; }
    }
    for (const e in pila[0]) tot[e] = (tot[e]||0) + pila[0][e]*mult;
  }
  return tot;
}
/* Los decimales se redondean a los que sostienen las masas abreviadas. */
function masaMolar(f){ let m = 0; const c = composicion(f); for (const e in c) m += c[e]*ELEM[e][1]; return Math.round(m*1000)/1000; }

/* ---------- Formato ---------- */
/* Espacio duro entre número y unidad, y en la notación científica */
const nb = h => h.replace(/(\d) (°C|g|mol|L|atm|K|u|kPa|mmHg|mL|kg|mg|km|m|cm)(?![\wáéíóúñ])/g, '$1\u00a0$2').replace(/ × 10<sup>/g, '\u00a0×\u00a010<sup>');
const fx = f => f.replace(/([A-Za-z)])(\d+)/g, '$1<sub>$2</sub>');
function num(x, sig = 3){
  if (x === 0) return '0';
  const a = Math.abs(x);
  if (a >= 1e5 || a < 1e-2){
    const [m, e] = x.toExponential(sig-1).split('e');
    return `${m}\u00a0×\u00a010<sup>${(+e < 0 ? '−' : '') + Math.abs(+e)}</sup>`;
  }
  const p = x.toPrecision(sig);
  return p.includes('e') ? String(Math.round(+p)) : p;
}
const fr = (a, b) => `<span class="fr"><span>${a}</span><span>${b}</span></span>`;
const tach = u => `<s>${u}</s>`;
const az = a => a[Math.floor(Math.random()*a.length)];
const baraja = a => { a = a.slice(); for (let i=a.length-1;i>0;i--){ const j=Math.floor(Math.random()*(i+1)); [a[i],a[j]]=[a[j],a[i]]; } return a; };
/* Núclidos e iones; data-v es lo que dice la voz */
const cargaT = q => (Math.abs(q) > 1 ? Math.abs(q) : '') + (q > 0 ? '+' : '−');
const nuc = (A, s, q = 0) => `<span class="nu" data-v="${nomE(s)}-${A}"><span class="nx"><span>${A}</span><span>${ELEM_Z[s]}</span></span>${s}${q ? `<sup>${cargaT(q)}</sup>` : ''}</span><!--nu-->`;
const vozCarga = q => `con carga ${q > 0 ? 'más' : 'menos'} ${Math.abs(q)}`;
const ANION = {O:'óxido',S:'sulfuro',N:'nitruro',P:'fosfuro',F:'fluoruro',Cl:'cloruro',Br:'bromuro',I:'yoduro'};
const ion = (s, q) => `<span class="io" data-v="ion ${q < 0 && ANION[s] || nomE(s)}, ${vozCarga(q)}">${s}<sup>${cargaT(q)}</sup></span><!--nu-->`;
const POLI = {NO3:['nitrato',-1],NH4:['amonio',1],SO4:['sulfato',-2],OH:['hidróxido',-1],CO3:['carbonato',-2],PO4:['fosfato',-3]};
const poli = f => `<span class="io" data-v="ion ${POLI[f][0]}">${fx(f)}<sup>${cargaT(POLI[f][1])}</sup></span><!--nu-->`;
const ALFA = '<span class="nu" data-v="una partícula alfa"><span class="nx"><span>4</span><span>2</span></span>He</span><!--nu-->', BETA = '<span class="nu" data-v="una partícula beta"><span class="nx"><span>0</span><span>−1</span></span>e</span><!--nu-->';
const may = t => t[0].toUpperCase() + t.slice(1), pl = (n, s, p) => `${n} ${n === 1 ? s : p}`;
if (typeof module !== 'undefined') Object.assign(globalThis, {ELEM,ELEM_Z,POR_Z,am,nomE,ESTABLES,SUST,S,composicion,masaMolar,fx,nb,num,fr,tach,az,baraja,cargaT,nuc,ion,poli,POLI,ALFA,BETA,may,pl,vozCarga});
