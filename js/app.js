/* La Materia · Aplicación: navegación, práctica, retos, laboratorio, avance y salida. */
'use strict';
const $ = (q, r=document) => r.querySelector(q), $$ = (q, r=document) => [...r.querySelectorAll(q)];
const vista = $('#vista'), capa = $('#capa');
const IC = {
  atras:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M15 5l-7 7 7 7"/></svg>',
  sig:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M9 5l7 7-7 7"/></svg>',
  son:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9.5v5h3.5L12 18.5v-13L7.5 9.5z" fill="currentColor"/><path d="M15.5 9a4 4 0 0 1 0 6M18 6.5a8 8 0 0 1 0 11"/></svg>',
  mudo:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M4 9.5v5h3.5L12 18.5v-13L7.5 9.5z" fill="currentColor"/><path d="M16 9.5l5 5M21 9.5l-5 5"/></svg>',
  sal:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M10 4H5v16h5M14 8l4 4-4 4M18 12H9.5"/></svg>',
  av:'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M4 13h4v7H4zM10 8h4v12h-4zM16 4h4v16h-4z"/></svg>',
  info:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><circle cx="12" cy="12" r="9"/><path d="M12 11v5.5M12 7.5v.01"/></svg>'
};
/* ---------- Datos guardados en el teléfono ---------- */
const VACIO = () => ({v:1, son:true, nombre:'', pts:0, voz:true, racha:0, mejor:0, lec:{}, retos:{}, mis:{}, med:{}, ac:{teoria:[0,0],leyes:[0,0],atomo:[0,0],radio:[0,0],mole:[0,0],iones:[0,0]}, rec:[], cfg:{g:'mixto',n:1}, txt:{}});
let D = VACIO();
try { const g = JSON.parse(localStorage.getItem('lamateria')); if (g && g.v === 1) D = Object.assign(D, g); } catch(e){}
const guarda = () => { try { localStorage.setItem('lamateria', JSON.stringify(D)); } catch(e){} };
Sonido.activo = D.son;
const esc = t => t.replace(/[&<>"]/g, c => ({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;'}[c]));

const MED = {
  lec1:['Primer tema','Termina un tema'], lecT:['Tabla completa','Termina los ocho temas'], r5:['Racha de 5','Cinco aciertos seguidos al primer intento'], r10:['Racha de 10','Diez aciertos seguidos al primer intento'],
  perf:['Ronda perfecta','Todo al primer intento'], av:['Nivel avanzado','Termina una ronda avanzada'], crit:['Mente crítica','Diez retos resueltos'], lab:['Constructor de átomos','Cumple todas las misiones']
};
function medalla(k){ if (D.med[k]) return; D.med[k] = 1; guarda(); setTimeout(() => { aviso(`Nueva medalla: ${MED[k][0]}`, true); Sonido.toca('logro'); confeti(); }, 700); }
let tAv; function aviso(t, l){ clearTimeout(tAv); $('#aviso').innerHTML = `<div class="${l?'l':''}">${t}</div>`; tAv = setTimeout(() => $('#aviso').innerHTML = '', 3000); }
function confeti(){
  if (REDUCE) return; const c = document.createElement('canvas'); c.className = 'conf'; $('#app').append(c); const W = c.width = c.clientWidth, H = c.height = c.clientHeight, x = c.getContext('2d');
  const f = ['H2O','CO2','O2','NH3','CH4'], P = Array.from({length:38}, () => ({x:W/2+(Math.random()-.5)*70, y:H*.42, a:(Math.random()-.5)*9, b:-Math.random()*11-3, f:az(f), g:Math.random()*6, r:4+Math.random()*4})); let n = 0;
  (function L(){ x.clearRect(0,0,W,H); for (const p of P){ p.x+=p.a; p.y+=p.b; p.b+=.32; p.g+=.08; for (const [e,a,b] of GEO[p.f]){ x.beginPath(); x.arc(p.x+(a*Math.cos(p.g)-b*Math.sin(p.g))*p.r, p.y+(a*Math.sin(p.g)+b*Math.cos(p.g))*p.r, CPK[e][1]*p.r, 0, 6.3); x.fillStyle=CPK[e][0]; x.fill(); x.strokeStyle='#0C2C3155'; x.stroke(); } } ++n < 110 ? requestAnimationFrame(L) : c.remove(); })();
}

/* ---------- Explicación hablada ---------- */
const IC_VOZ = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M4 9.5v5h3.5L12 18.5v-13L7.5 9.5z" fill="currentColor"/><path d="M15.5 9a4 4 0 0 1 0 6M18 6.5a8 8 0 0 1 0 11"/></svg>', IC_ALTO = '<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><rect x="6" y="6" width="12" height="12" rx="2"/></svg>';
const barraVoz = () => `<div class="voz"><button class="vz" type="button"></button><label><input type="checkbox" class="va" ${D.voz?'checked':''}> Siempre con voz</label></div>`;
function explica(pasos){
  const b = $('.vz'), pinta = a => { if (b.isConnected) b.innerHTML = a ? IC_ALTO + 'Detener' : IC_VOZ + 'Escuchar'; };
  Voz.para(); Voz.alCambiar = pinta; pinta(false);
  b.onclick = () => Voz.activa ? Voz.para() : Voz.di(pasos);
  $('.va').onchange = e => { D.voz = e.target.checked; guarda(); if (!D.voz) Voz.para(); };
  if (D.voz && D.son) Voz.di(pasos, 750);
}
/* ---------- Navegación ---------- */
let limpia = null, atras = null, vigia = null;
function monta(html, volver){
  Voz.alCambiar = null; Voz.para();
  if (limpia){ limpia(); limpia = null; } cierra(true); teclado = null; $$('.conf').forEach(c => c.remove()); vista.innerHTML = nb(html); atras = volver || null;
  const c = $('.cuerpo'); if (c) c.scrollTop = 0; vista.focus({preventScroll:true});
  const v = $('[data-atras]'); if (v) v.onclick = regresa;
  vigila();
}
function regresa(){ Sonido.toca('volver'); if (!capa.hidden) return cierra(); (atras || inicio)(); }
/* El botón Atrás de Android vuelve a la pantalla anterior sin llenar el historial, para que «Salir» pueda cerrar la app. */
function vigila(){ if (!('CloseWatcher' in window)) return; const hace = !capa.hidden || atras; if (hace && !vigia){ try { vigia = new CloseWatcher(); vigia.onclose = () => { vigia = null; regresa(); vigila(); }; } catch(e){ vigia = null; } } else if (!hace && vigia){ const w = vigia; vigia = null; w.onclose = null; w.destroy(); } }
const cab = (t, ex='') => `<header class="cab"><button class="bt" data-atras aria-label="Volver">${IC.atras}</button><h2>${t}</h2>${ex}</header>`;
const btSon = () => `<button class="bt" data-son aria-label="${D.son?'Silenciar':'Activar sonido'}">${D.son?IC.son:IC.mudo}</button>`;
let foco;
function hoja(t, html){ foco = document.activeElement; capa.innerHTML = `<div class="hoja" role="dialog" aria-modal="true" aria-label="${t}"><div class="hc"><h3>${t}</h3><button class="x" data-x aria-label="Cerrar">×</button></div>${nb(html)}</div>`; capa.hidden = false; vista.inert = true; $('[data-x]').onclick = () => { Sonido.toca('volver'); cierra(); }; $('[data-x]').focus({preventScroll:true}); vigila(); return $('.hoja'); }
function cierra(m){ if (capa.hidden) return; capa.hidden = true; capa.innerHTML = ''; vista.inert = false; teclaHoja = null; if (!m){ if (foco && foco.isConnected) foco.focus({preventScroll:true}); vigila(); } }
capa.addEventListener('click', e => { if (e.target === capa) cierra(); });
document.addEventListener('click', e => { const b = e.target.closest('[data-son]'); if (!b) return; D.son = Sonido.activo = !D.son; guarda(); if (!D.son) Voz.para(); Sonido.toca('toque'); b.innerHTML = D.son ? IC.son : IC.mudo; b.setAttribute('aria-label', D.son ? 'Silenciar' : 'Activar sonido'); });
let teclado = null, teclaHoja = null;
document.addEventListener('keydown', e => { if (e.key === 'Escape' && !('CloseWatcher' in window)) { if (!capa.hidden || atras) regresa(); return; } if (/INPUT|TEXTAREA/.test(e.target.tagName) || e.ctrlKey || e.metaKey || e.altKey) return; const f = teclaHoja || (capa.hidden && teclado); if (f && f(e.key)) e.preventDefault(); });

/* ---------- Inicio: los elementos como átomos en movimiento ---------- */
const HER = [['C',12],['O',16],['Na',23],['He',4],['Cl',35],['N',14],['Ca',40],['H',1]]; let hi = 0, instala = null;
addEventListener('beforeinstallprompt', e => { e.preventDefault(); instala = e; const b = $('#ins'); if (b) b.hidden = false; });
addEventListener('appinstalled', () => { instala = null; const b = $('#ins'); if (b) b.hidden = true; });
function inicio(){
  monta(`<div class="inicio"><div class="barra">${btSon()}<button class="bt" id="av" aria-label="Mi avance">${IC.av}</button><button class="bt" id="inf" aria-label="Créditos y referencias">${IC.info}</button><button class="bt" id="ins" ${instala?'':'hidden'}>Instalar</button><span class="sep"></span><button class="bt" id="salir">${IC.sal}Salir</button></div>
  <div><h1 class="marca"><span>La</span> <b>Materia</b></h1><p class="lema">Átomos, moléculas e iones</p></div>
  <div class="heroe" id="her"><div id="ha" class="ha"></div><button class="nav-s i" aria-label="Elemento anterior">${IC.atras}</button><button class="nav-s d" aria-label="Elemento siguiente">${IC.sig}</button><div class="ley" id="ley" aria-live="polite"></div></div>
  <nav class="menu"><button class="m1" data-v="tut">Tutorial<small>Ocho temas ilustrados</small></button><button class="m2" data-v="pra">Practicar<small>Problemas al azar</small></button><button class="m3" data-v="ret">Piensa<small>Retos para razonar</small></button><button class="m4" data-v="lab">Construye<small>Arma tus átomos</small></button></nav>
  <p class="pie">Dr. Pedro González Beermann-Unachi</p></div>`);
  const ver = () => { const [s,A] = HER[hi], Z = ELEM_Z[s]; $('#ha').innerHTML = atomo(Z, A-Z, Z, {clase:'entra', recorta: Z > 2}); $('#ley').innerHTML = `${nuc(A,s)}<div><b>${may(nomE(s))}</b><span><i class="bola p"></i>${Z} <i class="bola n"></i>${A-Z} <i class="bola e"></i>${Z}</span></div>`; };
  const mueve = d => { hi = (hi+d+HER.length)%HER.length; Sonido.toca('paso'); ver(); };
  $('.nav-s.i').onclick = () => mueve(-1); $('.nav-s.d').onclick = () => mueve(1);
  let x0 = null; const h = $('#her'); h.onpointerdown = e => x0 = e.clientX; h.onpointerup = e => { if (x0 !== null && Math.abs(e.clientX-x0) > 45) mueve(e.clientX < x0 ? 1 : -1); x0 = null; }; h.style.touchAction = 'pan-y';
  ver();
  const V = {tut:tutorial, pra:practica, ret:retos, lab:laboratorio}; $$('.menu button').forEach(b => b.onclick = () => { Sonido.toca('toque'); V[b.dataset.v](); });
  $('#av').onclick = () => { Sonido.toca('toque'); avance(); }; $('#inf').onclick = () => { Sonido.toca('toque'); info(); }; $('#salir').onclick = salir;
  $('#ins').onclick = async () => { if (!instala) return; instala.prompt(); await instala.userChoice; instala = null; const b = $('#ins'); if (b) b.hidden = true; };
}
/* ---------- Salir ---------- */
function salir(){
  Sonido.toca('toque');
  const h = hoja('¿Salir de La Materia?', `<p>Tu avance queda guardado en este dispositivo.</p><div class="dosb"><button class="sec" id="no">Seguir aquí</button><button class="pri" id="si">Salir</button></div>`);
  $('#no', h).className = 'sec'; $('#no', h).style.cssText = 'background:none;color:var(--perm);border-radius:26px'; $('#si', h).style.cssText = 'background:var(--azufre);color:var(--tinta);border-radius:26px';
  $('#no', h).onclick = () => cierra();
  $('#si', h).onclick = () => { Sonido.toca('adios'); guarda();
    monta(`<div class="adios"><h1 class="marca"><span>La</span> <b>Materia</b></h1><p>Hasta pronto. Tu avance quedó guardado.</p><p id="cm" hidden>Ya puedes cerrar esta ventana.</p><button class="pri" style="flex:none" id="ot" hidden>Volver a entrar</button></div>`);
    setTimeout(() => { Sonido.silencio(); window.close(); setTimeout(() => { if ($('#cm')){ $('#cm').hidden = $('#ot').hidden = false; $('#ot').onclick = () => { Sonido.toca('toque'); inicio(); }; } }, 350); }, 750); };
}
/* ---------- Tutorial ---------- */
function tutorial(){
  const h = LECCIONES.filter(l => D.lec[l.id]).length;
  monta(cab('Tutorial', btSon()) + `<div class="cuerpo"><h3>De los átomos a los iones</h3><p>${h ? `Llevas ${h} de ${LECCIONES.length} temas.` : 'Sigue el orden si es tu primera vez.'}</p><div>${LECCIONES.map((l,i) => `<button class="lec ${D.lec[l.id]?'ok':''}" data-i="${i}"><i>${D.lec[l.id]?'✓':i+1}</i><b>${l.t}</b><span>${l.d}</span></button>`).join('')}</div></div>`, inicio);
  $$('.lec').forEach(b => b.onclick = () => { Sonido.toca('toque'); leccion(+b.dataset.i, 0); });
}
function leccion(i, j){
  const L = LECCIONES[i], P = L.p[j], fin = j === L.p.length-1;
  monta(cab(L.t, btSon()) + `<div class="prog"><i style="width:${(j+1)/L.p.length*100}%"></i></div><div class="cuerpo"><h3>${P.t}</h3>${P.q ? `<p class="enun">${P.q.p}</p><div class="ops">${P.q.o.map((o,k) => `<button data-k="${k}">${o}</button>`).join('')}</div><div id="fb" aria-live="polite"></div>` : barraVoz() + P.h}</div><footer class="pieb">${j ? '<button class="sec" id="an">Anterior</button>' : ''}<button class="pri" id="sg" ${P.q?'disabled':''}>${fin ? (LECCIONES[i+1] ? 'Siguiente tema' : 'Ir a practicar') : 'Continuar'}</button></footer>`, tutorial);
  if (P.m){ const f = P.m(vista); if (typeof f === 'function') limpia = f; }
  if (P.v) explica([{h:P.v}]);
  if (j) $('#an').onclick = () => { Sonido.toca('volver'); leccion(i, j-1); };
  $('#sg').onclick = () => { Sonido.toca('paso'); fin ? (LECCIONES[i+1] ? leccion(i+1, 0) : practica()) : leccion(i, j+1); };
  if (P.q) $$('.ops button').forEach(b => b.onclick = () => { const k = +b.dataset.k, ok = k === P.q.c;
    $$('.ops button').forEach((x,q) => { x.disabled = true; if (q === P.q.c) x.className = 'si'; else if (q === k) x.className = 'no'; });
    Sonido.toca(ok?'bien':'mal'); vibra(ok?30:[40,40,40]); $('#fb').innerHTML = `<div class="fb ${ok?'b':'m'}"><b class="t">${ok?'Correcto':'No es esa'}</b>${nb(P.q.e)}</div>${barraVoz()}`; $('#fb').scrollIntoView({block:'end',behavior:REDUCE?'auto':'smooth'}); explica([{h:(ok ? 'Correcto. ' : `No es esa. La respuesta correcta es: ${P.q.o[P.q.c]}. `) + P.q.e, el:$('#fb .fb')}]); $('#sg').disabled = false;
    if (!D.lec[L.id]){ D.lec[L.id] = 1; D.pts += 10; guarda(); medalla('lec1'); if (LECCIONES.every(l => D.lec[l.id])) medalla('lecT'); } });
}
/* ---------- Práctica ---------- */
function practica(){
  const c = D.cfg;
  monta(cab('Practicar', btSon()) + `<div class="cuerpo"><h4>¿Qué quieres practicar?</h4><div class="gr-op" id="g">${Object.keys(GRUPOS).map(k => `<button data-k="${k}" aria-pressed="${c.g===k}"><b>${GRUPOS[k].t}</b><span>${GRUPOS[k].d}</span></button>`).join('')}</div><h4>Nivel</h4><div class="gr-op" id="n">${[1,2,3].map(k => `<button data-k="${k}" aria-pressed="${c.n===k}"><b>${NIVELES[k].t}</b><span>${NIVELES[k].d}</span></button>`).join('')}</div></div><footer class="pieb"><button class="pri" id="em">Empezar ronda de 8</button></footer>`, inicio);
  const el = (id, f) => $$(`#${id} button`).forEach(b => b.onclick = () => { Sonido.toca('tecla'); $$(`#${id} button`).forEach(x => x.setAttribute('aria-pressed', x===b)); f(b.dataset.k); guarda(); });
  el('g', k => c.g = k); el('n', k => c.n = +k); $('#em').onclick = () => { Sonido.toca('toque'); ronda(new Ronda(c.g, c.n, 8, D.rec), {ok:0, pts:0, fallos:[]}); };
}
function ronda(R, T){
  if (R.i >= R.total) return resultado(R, T);
  const p = R.siguiente(); D.rec = R.rec; guarda(); const g = grupoDe(p.tipo);
  let man = '', intentos = 0, pista = false, cerrado = false, elegida = null;
  monta(cab(R.grupo === 'mixto' ? GRUPOS[g].t : NOMT[p.tipo], btSon()) + `<div class="prog"><i style="width:${(R.i-1)/R.total*100}%"></i></div><div class="cuerpo"><div class="meta"><span>Problema ${R.i} de ${R.total}</span><span>${T.pts} puntos</span></div><div class="prob">${p.texto}</div>${p.dato ? `<p class="dato">${p.dato}</p>` : ''}${p.ops ? `<div class="ops" id="po">${p.ops.map((o,i) => `<button data-i="${i}">${o.t}</button>`).join('')}</div>` : ''}<div id="ps"></div><div id="fb" aria-live="polite"></div></div><div class="muelle" id="mu"></div>`, () => {
    const h = hoja('¿Dejar la ronda?', `<p>Los puntos que ya ganaste se conservan.</p><button class="pri ancho" id="dj">Dejar la ronda</button>`); $('#dj', h).onclick = () => { Sonido.toca('volver'); practica(); }; });
  const mu = $('#mu'), tira = `<div class="tira">${p.pista ? '<button id="pi">Pista</button>' : ''}${p.ops ? '' : '<button id="ca">Calculadora</button>'}<button id="ma">Tabla</button><button id="so">Ver solución</button></div>`;
  if (p.ops){ mu.innerHTML = tira + '<button class="pri ancho" id="cm" disabled>Comprobar</button>'; $$('#po button').forEach(b => b.onclick = () => { elegida = +b.dataset.i; Sonido.toca('tecla'); $$('#po button').forEach(x => x.classList.toggle('sel', x === b)); $('#cm').disabled = false; }); $('#cm').onclick = () => { intentos++; termina(!!p.ops[elegida].ok); }; }
  else { mu.innerHTML = `<div class="resp" id="rs"><span class="v" id="rv" aria-live="polite"></span><span class="u">${p.unidad}</span></div>${tira}<div class="tec c3">${['1','2','3','4','5','6','7','8','9','.','0','<'].map(k => `<button data-t="${k}" class="${k==='<'?'f':''}" ${k==='<'?'aria-label="Borrar"':''}>${k==='<'?'⌫':k}</button>`).join('')}</div><button class="pri ancho" id="cm" style="margin-top:7px">Comprobar</button>`;
    $$('[data-t]', mu).forEach(b => b.onclick = () => tecla(b.dataset.t)); $('#cm').onclick = comprueba; $('#ca').onclick = () => { Sonido.toca('toque'); calculadora(v => { man = String(+v.toPrecision(6)); pinta(); }); };
    teclado = k => { const m = {Backspace:'<', ',':'.'}[k] || k; if (k === 'Enter'){ comprueba(); return true; } if (/^[\d.<]$/.test(m)){ tecla(m); return true; } }; }
  if ($('#pi')) $('#pi').onclick = e => { pista = true; Sonido.toca('paso'); e.currentTarget.disabled = true; $('#ps').innerHTML = `<div class="fb i"><b class="t">Pista</b>${nb(p.pista)}</div>`; $('#ps').scrollIntoView({block:'nearest',behavior:REDUCE?'auto':'smooth'}); };
  $('#ma').onclick = () => { Sonido.toca('toque'); tablaMasas(); }; $('#so').onclick = () => { Sonido.toca('toque'); termina(false, true); };
  const pinta = () => { const v = $('#rv'); if (v) v.textContent = man; };
  function tecla(k){ if (cerrado) return; Sonido.toca('tecla'); if (k === '<') man = man.slice(0,-1); else if (k === '.'){ if (!man.includes('.')) man = (man||'0')+'.'; } else if (man.length < 9) man = man === '0' ? k : man+k; pinta(); }
  function comprueba(){
    const x = +man; if (!man || !(x > 0)){ const r = $('#rs'); r.classList.remove('agita'); void r.offsetWidth; r.classList.add('agita'); aviso('Escribe un número mayor que cero'); return; }
    intentos++; const r = evaluar(p, x); if (r.ok) return termina(true);
    Sonido.toca('mal'); vibra([40,40,40]); if (intentos === 1) T.fallos.push({t:NOMT[p.tipo], m:r.m}); D.racha = 0; guarda();
    $('#fb').innerHTML = `<div class="fb m"><b class="t">Revisa: ${man} ${p.unidad}</b>${nb(r.m)}</div>${barraVoz()}`; $('#fb').scrollIntoView({block:'end',behavior:REDUCE?'auto':'smooth'}); explica([{h:'Revisa tu respuesta. ' + r.m, el:$('#fb .fb')}]); man = ''; pinta(); if (intentos >= 2) $('#so').style.background = 'var(--azufre)';
  }
  function termina(ok, visto){
    cerrado = true; teclado = null; const primero = ok && intentos === 1, o = p.ops && elegida !== null && !visto ? p.ops[elegida] : null; D.ac[g][1]++; let pts = 0;
    if (ok){ pts = (intentos === 1 ? 10 : intentos === 2 ? 6 : 3) - (pista ? 2 : 0); if (primero){ D.ac[g][0]++; T.ok++; D.racha++; D.mejor = Math.max(D.mejor, D.racha); } T.pts += pts; D.pts += pts; Sonido.toca('bien'); vibra(35); }
    else { D.racha = 0; if (o){ Sonido.toca('mal'); vibra([40,40,40]); } if (!T.fallos.length || p.ops || !intentos) T.fallos.push({t:NOMT[p.tipo], m: visto && !intentos ? 'Viste la solución sin intentarlo.' : o && o.m || p.pasos.at(-1).h}); }
    guarda(); if (D.racha >= 5) medalla('r5'); if (D.racha >= 10) medalla('r10');
    if (p.ops) $$('#po button').forEach((b,i) => { b.disabled = true; b.className = p.ops[i].ok ? 'si' : i === elegida ? 'no' : ''; });
    const R_ = p.ops ? p.ops.find(x => x.ok).t : `${p.tol ? p.resp.toFixed(2) : Number.isInteger(p.resp) ? p.resp : num(p.resp, 3)} ${p.unidad}`, tit = ok ? `Correcto, +${pts} puntos` : o ? 'No es esa' : p.ops ? 'La respuesta está marcada' : 'La respuesta es ' + R_;
    $('#ps').innerHTML = ''; $('#fb').innerHTML = `<div class="fb ${ok?'b':o?'m':'i'}"><b class="t">${nb(tit)}</b>${o && !ok && o.m ? nb(o.m) : ''}</div>${barraVoz()}<h4 style="margin:16px 0 10px">${p.pasos.length > 1 ? 'Solución paso a paso' : 'Por qué'}</h4><ol class="pasos sol${p.pasos.length > 1 ? '' : ' uno'}">${p.pasos.map((s,i) => `<li style="animation-delay:${.15+i*.3}s"><b>${s.t}</b><span>${nb(s.h)}</span></li>`).join('')}</ol>${p.unidad === 'g' ? '<p class="ojo">Se acepta un margen de 2 % por el redondeo.</p>' : ''}`;
    mu.innerHTML = `<button class="pri ancho" id="sg">${R.i < R.total ? 'Siguiente problema' : 'Ver resultado'}</button>`; $('#sg').onclick = () => { Sonido.toca('paso'); ronda(R, T); }; $('#fb').scrollIntoView({block:p.ops ? 'nearest' : 'start',behavior:REDUCE?'auto':'smooth'}); teclado = k => k === 'Enter' && ($('#sg').click(), true); vista.focus({preventScroll:true});
    const li = $$('.sol li'); explica([{h:(ok ? 'Correcto. ' : o ? `No es esa. ${o.m || ''} ` : p.ops ? '' : `La respuesta es ${R_}. `) + (p.pasos.length > 1 ? 'Veamos la solución.' : ''), el:$('#fb .fb')}, ...p.pasos.map((s,i) => ({h:s.v, el:li[i]}))].filter(x => x.h.trim()));
  }
}
function resultado(R, T){
  if (T.ok === R.total) medalla('perf'); if (R.nivel === 3) medalla('av');
  const msj = T.ok === R.total ? 'Todo al primer intento' : T.ok >= 6 ? 'Muy buen dominio' : T.ok >= 3 ? 'Vas por buen camino' : 'Vale la pena repasar el tutorial', vis = new Set(), F = T.fallos.filter(f => !vis.has(f.m) && vis.add(f.m)).slice(0,4);
  monta(cab('Resultado de la ronda') + `<div class="cuerpo"><p class="gran">${T.ok}/${R.total}</p><h3>${msj}</h3><p>Aciertos al primer intento en ${GRUPOS[R.grupo].t.toLowerCase()}, nivel ${NIVELES[R.nivel].t.toLowerCase()}. Ganaste ${T.pts} puntos.</p>${F.length ? `<h4>En qué fijarte la próxima vez</h4>${F.map(f => `<p class="ojo"><b>${f.t}.</b> ${f.m}</p>`).join('')}` : ''}${T.ok === R.total && R.nivel < 3 ? `<p class="ojo">Ya puedes probar el nivel ${NIVELES[R.nivel+1].t.toLowerCase()}.</p>` : ''}<button class="sec ancho" id="co">Compartir resultado</button></div><footer class="pieb"><button class="sec" id="in">Inicio</button><button class="pri" id="ot">Otra ronda</button></footer>`, practica);
  Sonido.toca('logro'); if (T.ok >= 6) confeti();
  $('#in').onclick = () => { Sonido.toca('volver'); inicio(); }; $('#ot').onclick = () => { Sonido.toca('toque'); ronda(new Ronda(R.grupo, R.nivel, R.total, D.rec), {ok:0, pts:0, fallos:[]}); };
  $('#co').onclick = () => comparte(`La Materia, ronda de práctica${D.nombre?`\nEstudiante: ${D.nombre}`:''}\nTema: ${GRUPOS[R.grupo].t}, nivel ${NIVELES[R.nivel].t.toLowerCase()}\nAciertos al primer intento: ${T.ok} de ${R.total}\nFecha: ${new Date().toLocaleString('es-PA')}`);
}
async function comparte(t){ Sonido.toca('toque'); try { if (navigator.share) await navigator.share({title:'La Materia', text:t}); else { await navigator.clipboard.writeText(t); aviso('Resultado copiado. Pégalo donde quieras enviarlo.'); } } catch(e){ if (e.name !== 'AbortError') aviso('Este navegador no permitió compartir. Toma una captura de pantalla.'); } }
function tablaMasas(){ hoja('Tabla de elementos', `<div class="ta">${Object.keys(ELEM).map(e => `<div><small>${ELEM_Z[e]}</small><b>${e}</b><em>${nomE(e)}</em><span>${am(e)}</span></div>`).join('')}</div><p>Arriba, el número atómico; abajo, la masa atómica en u (IUPAC, 2021).</p>`); }
/* Calculadora con precedencia, paréntesis y notación científica (sin eval) */
function calcula(t){
  let i = 0; const s = t.replace(/×/g,'*').replace(/÷/g,'/').replace(/−/g,'-');
  const E = () => { let a = T(); while (s[i] === '+' || s[i] === '-') a = s[i++] === '+' ? a + T() : a - T(); return a; };
  const T = () => { let a = F(); for (;;){ if (s[i] === '*'){ i++; a *= F(); } else if (s[i] === '/'){ i++; a /= F(); } else if (s[i] === '('){ a *= F(); } else return a; } };
  const F = () => { if (s[i] === '-'){ i++; return -F(); } if (s[i] === '('){ i++; const a = E(); if (s[i] === ')') i++; return a; } const m = s.slice(i).match(/^(\d+\.?\d*|\.\d+)(E-?\d+)?/); if (!m) throw 0; i += m[0].length; return +m[0]; };
  const r = E(); if (i < s.length || !isFinite(r)) throw 0; return r;
}
let calcT = '';
function calculadora(usa){
  const h = hoja('Calculadora', `<div class="pant"><div id="ct"></div><b id="cr"></b></div><div class="tec c5">${['7','8','9','÷','<','4','5','6','×','(','1','2','3','−',')','0','.','EXP','+','C'].map(k => `<button data-c="${k}" class="${/^\d|\.$/.test(k)?'':'f'}" ${k==='<'?'aria-label="Borrar"':''}>${k==='<'?'⌫':k}</button>`).join('')}</div><p style="font-size:14.5px">Para 6.022 × 10<sup>23</sup> escribe 6.022 EXP 23.</p><button class="pri ancho" id="us">Usar este resultado</button>`);
  let val = null; const v = () => { $('#ct').innerHTML = calcT.replace(/E/g,' EXP '); try { val = calcT ? calcula(calcT) : null; $('#cr').innerHTML = val === null ? '' : val === 0 ? '0' : num(val, 6).replace(/(\.\d*?)0+(?=$|\u00a0)/, '$1').replace(/\.(?=$|\u00a0)/, ''); } catch(e){ val = null; $('#cr').innerHTML = ''; } $('#us').disabled = !(val > 0); };
  const t = k => { Sonido.toca('tecla'); if (k === 'C') calcT = ''; else if (k === '<') calcT = calcT.slice(0,-1); else if (k === 'EXP'){ if (/\d$/.test(calcT) && !/E-?\d*$/.test(calcT)) calcT += 'E'; } else if (k === '−' && /E$/.test(calcT)) calcT += '-'; else if (calcT.length < 60) calcT += k; v(); };
  $$('[data-c]', h).forEach(b => b.onclick = () => t(b.dataset.c)); $('#us').onclick = () => { const x = val; Sonido.toca('paso'); cierra(); usa(x); };
  teclaHoja = k => { const m = {'*':'×','/':'÷','-':'−',Backspace:'<',e:'EXP',E:'EXP',',':'.'}[k] || k; if (/^[\d.()+×÷−<]$|^EXP$/.test(m)){ t(m); return true; } if (k === 'Enter' && val > 0){ $('#us').click(); return true; } }; v();
}
/* ---------- Pensamiento crítico ---------- */
const TK = {dos:'Decide y justifica', error:'Encuentra el error', abierta:'Argumenta'};
function retos(){
  const n = RETOS.filter(r => D.retos[r.id]).length;
  monta(cab('Piensa', btSon()) + `<div class="cuerpo"><h3>Aquí no basta con recordar</h3><p>Decide, justifica y detecta errores. ${n ? `Has resuelto ${n} de ${RETOS.length}.` : ''}</p>${['dos','error','abierta'].map(k => `<h4>${TK[k]}</h4><div class="ops">${RETOS.filter(r => r.k === k).map(r => `<button data-r="${r.id}" class="${D.retos[r.id]?'sel':''}"><b>${r.t}</b>${D.retos[r.id] ? ' <span style="color:var(--perm)">✓</span>' : ''}</button>`).join('')}</div>`).join('')}</div>`, inicio);
  $$('[data-r]').forEach(b => b.onclick = () => { Sonido.toca('toque'); reto(RETOS.findIndex(r => r.id === b.dataset.r)); });
}
function reto(i){
  const r = RETOS[i], sg = RETOS[i+1];
  const logra = () => { if (!D.retos[r.id]){ D.retos[r.id] = 1; D.pts += 15; } guarda(); if (Object.keys(D.retos).length >= 10) medalla('crit'); };
  const cierre = (c, t) => { $('#fb').innerHTML = `<div class="fb ${c}"><b class="t">${t}</b>${nb(r.e)}</div>${barraVoz()}`; $('#sg').disabled = false; $('#sg').textContent = sg ? 'Siguiente reto' : 'Volver a los retos'; $('#sg').onclick = () => { Sonido.toca('paso'); sg ? reto(i+1) : retos(); }; $('#fb').scrollIntoView({block:'start',behavior:REDUCE?'auto':'smooth'}); explica([{h:t + '. ' + r.e, el:$('#fb .fb')}]); };
  const cuerpo = r.k === 'abierta' ? `<textarea class="campo" id="tx" maxlength="900" placeholder="Escribe tu razonamiento" aria-label="Tu razonamiento">${esc(D.txt[r.id]||'')}</textarea>` :
    r.k === 'error' ? `<div class="ops lin" id="o1">${r.l.map((o,k) => `<button data-k="${k}">${o}</button>`).join('')}</div>` : `<div class="ops" id="o1">${r.o.map((o,k) => `<button data-k="${k}">${o}</button>`).join('')}</div><div id="jz"></div>`;
  monta(cab(TK[r.k], btSon()) + `<div class="cuerpo"><h3>${r.t}</h3>${r.il ? `<div class="ilu">${r.il()}</div>` : ''}<p class="enun">${r.p}</p>${cuerpo}<div id="fb" aria-live="polite"></div></div><footer class="pieb"><button class="pri" id="sg" disabled>${r.k === 'abierta' ? 'Comparar mi respuesta' : r.k === 'error' ? 'Comprobar' : 'Comprobar ambas'}</button></footer>`, retos);
  let a = null, b = null; const elige = (id, f) => $$(`#${id} button`).forEach(x => x.onclick = () => { Sonido.toca('tecla'); $$(`#${id} button`).forEach(y => y.classList.toggle('sel', y === x)); f(+x.dataset.k); });
  const marca = (id, c, e) => $$(`#${id} button`).forEach((x,k) => { x.disabled = true; x.className = k === c ? 'si' : k === e ? 'no' : ''; });
  if (r.k === 'error'){ elige('o1', k => { a = k; $('#sg').disabled = false; }); $('#sg').onclick = () => { const ok = a === r.c; marca('o1', r.c, a); Sonido.toca(ok?'bien':'mal'); if (ok) logra(); cierre(ok?'b':'m', ok ? 'Lo encontraste' : 'El error está en otra línea'); }; }
  else if (r.k === 'dos'){
    elige('o1', k => { a = k; if (!$('#o2')){ $('#jz').innerHTML = `<h4 style="margin:16px 0 9px">¿Por qué?</h4><div class="ops" id="o2">${r.r.map((o,k) => `<button data-k="${k}">${nb(o)}</button>`).join('')}</div>`; $('#jz').scrollIntoView({block:'nearest',behavior:REDUCE?'auto':'smooth'}); elige('o2', q => { b = q; $('#sg').disabled = false; }); } });
    $('#sg').onclick = () => { const x = a === r.c, y = b === r.rc; marca('o1', r.c, a); marca('o2', r.rc, b); Sonido.toca(x&&y?'bien':'mal'); if (x && y) logra(); cierre(x&&y?'b':x||y?'i':'m', x && y ? 'Respuesta y razón correctas' : x ? 'Acertaste, pero por otra razón' : y ? 'La razón es buena, pero no lleva a esa respuesta' : 'Ni la respuesta ni la razón'); };
  } else {
    const tx = $('#tx'), u = () => { D.txt[r.id] = tx.value; $('#sg').disabled = tx.value.trim().length < 40; $('#fb').innerHTML = $('#sg').disabled ? '<p style="color:var(--suave)">Escribe al menos un par de oraciones para poder comparar.</p>' : ''; }; tx.oninput = u; u();
    $('#sg').onclick = () => { guarda(); Sonido.toca('paso'); tx.oninput = null; tx.readOnly = true; tx.blur();
      cierre('i', 'Una respuesta posible'); $('#fb').insertAdjacentHTML('beforeend', `<h4 style="margin-top:16px">Sé honesto: ¿qué incluiste tú?</h4><ul class="crit">${r.g.map(g => `<li><label><input type="checkbox"><span>${g}</span></label></li>`).join('')}</ul><p id="nc">Marca lo que aparece en tu texto.</p>`);
      const cs = $$('.crit input'); cs.forEach(c => c.onchange = () => { const n = cs.filter(x => x.checked).length; Sonido.toca('tecla'); $('#nc').textContent = `${n} de ${cs.length} ideas. ${n === cs.length ? 'Argumento completo.' : 'Piensa cómo agregarías lo que falta.'}`; }); logra(); };
  }
}
/* ---------- Construye: arma átomos e iones ---------- */
const MIS = [
  {t:'Arma un átomo neutro de <b style="white-space:nowrap">helio-4</b>.', f:e => e.p===2 && e.n===2 && e.e===2},
  {t:'Ahora un isótopo del hidrógeno con <b>2 neutrones</b>.', f:e => e.p===1 && e.n===2},
  {t:'Construye <b>carbono-14</b> neutro, el que se usa para datar fósiles.', f:e => e.p===6 && e.n===8 && e.e===6},
  {t:'Forma el catión <b>Na<sup>+</sup></b> con número de masa 23.', f:e => e.p===11 && e.n===12 && e.e===10},
  {t:'Arma un <b>anión</b> que tenga los mismos electrones que el neón.', f:e => e.e===10 && e.p<10 && e.p>=7},
  {t:'Construye una <b>partícula alfa</b>.', f:e => e.p===2 && e.n===2 && e.e===0},
  {t:'Logra un átomo neutro de masa 40 que <b>no</b> sea calcio.', f:e => e.p+e.n===40 && e.p===e.e && e.p!==20 && e.p>=17}
];
function laboratorio(){
  let p = 1, n = 0, e = 1, mi = MIS.findIndex((_,i) => !D.mis[i]), espera = false;
  const fila = (k, t, c) => `<div class="cont"><span><i class="bola ${c}"></i>${t}</span><button data-c="${k}" data-d="-1" aria-label="Quitar ${t.toLowerCase()}">−</button><output id="q${k}"></output><button data-c="${k}" data-d="1" aria-label="Agregar ${t.toLowerCase()}">+</button></div>`;
  monta(cab('Construye un átomo', btSon()) + `<div class="cuerpo"><div id="mis"></div><div class="mesa"><div id="es"></div><div id="no" class="mesa-n"></div></div>${fila('p','Protones','p')}${fila('n','Neutrones','n')}${fila('e','Electrones','e')}<div id="de" aria-live="polite"></div><button class="sec ancho" id="ne">Dejarlo neutro</button><p style="font-size:14.5px">Modelo de capas, con distancias que no están a escala. Llega hasta el calcio, <i>Z</i> = 20.</p></div>`, inicio);
  const pm = () => { $('#mis').innerHTML = nb(mi < 0 ? '<div class="mis ok"><b>Todas las misiones cumplidas.</b> Sigue experimentando con libertad.</div>' : `<div class="mis"><b>Misión ${mi+1} de ${MIS.length}.</b> ${MIS[mi].t}</div>`); };
  const u = () => {
    $('#qp').textContent = p; $('#qn').textContent = n; $('#qe').textContent = e; const q = p-e, A = p+n; $('#es').innerHTML = atomo(p, n, e, {claro:true, recorta:false});
    $$('[data-c]').forEach(b => { const v = {p,n,e}[b.dataset.c] + +b.dataset.d; b.disabled = v < 0 || v > {p:20,n:28,e:20}[b.dataset.c]; });
    if (!p){ $('#no').innerHTML = ''; $('#de').innerHTML = '<p class="ojo">Sin protones no hay elemento. Agrega al menos uno.</p>'; return; }
    const s = POR_Z[p], est = (ESTABLES[p]||[]).includes(A); $('#no').innerHTML = `${nuc(A, s, q)}<b>${may(nomE(s))}-${A}</b>`;
    $('#de').innerHTML = `<div class="tres-d"><div><b>${q ? (q > 0 ? '+' : '−')+Math.abs(q) : '0'}</b>carga</div><div><b>${A}</b>número de masa</div><div class="${est?'si':'no'}"><b>${est ? 'Estable' : 'Inestable'}</b>núcleo</div></div><p class="ojo">${q === 0 ? 'Átomo neutro: protones y electrones son iguales.' : q > 0 ? `Catión: tiene ${pl(q,'electrón','electrones')} menos que protones.` : `Anión: tiene ${pl(-q,'electrón','electrones')} más que protones.`} ${est ? '' : 'Con esta cantidad de neutrones, el núcleo no figura entre los isótopos estables.'}</p>`;
    if (mi >= 0 && !espera && MIS[mi].f({p,n,e})){ espera = true; D.mis[mi] = 1; D.pts += 10; guarda(); Sonido.toca('bien'); vibra(35); mi = MIS.findIndex((_,i) => !D.mis[i]); $('#mis').innerHTML = nb(`<div class="mis ok"><b>Misión cumplida.</b> Es ${nuc(A,s,q)}.<br><button id="om">${mi < 0 ? 'Entendido' : 'Siguiente misión'}</button></div>`); $('.cuerpo').scrollTo({top:0,behavior:REDUCE?'auto':'smooth'}); $('#om').onclick = () => { Sonido.toca('paso'); espera = false; pm(); u(); }; if (mi < 0) medalla('lab'); }
  };
  $$('[data-c]').forEach(b => b.onclick = () => { const d = +b.dataset.d; Sonido.toca(d > 0 ? 'toque' : 'volver'); if (b.dataset.c === 'p') p += d; else if (b.dataset.c === 'n') n += d; else e += d; u(); });
  $('#ne').onclick = () => { e = p; Sonido.toca('paso'); u(); }; pm(); u();
}
/* ---------- Avance ---------- */
function avance(){
  const pc = ([a,b]) => b ? Math.round(a/b*100) : 0, G = Object.keys(D.ac);
  monta(cab('Mi avance', btSon()) + `<div class="cuerpo"><p class="gran">${D.pts}</p><p>puntos. Mejor racha: ${D.mejor}. Temas: ${Object.keys(D.lec).length} de ${LECCIONES.length}. Retos: ${Object.keys(D.retos).length} de ${RETOS.length}.</p><label><b>Tu nombre</b> (aparece al compartir)<input class="campo" id="nm" maxlength="60" autocomplete="off" value="${esc(D.nombre)}"></label><h4>Aciertos al primer intento</h4><div class="bar">${G.map(k => `<div><span>${GRUPOS[k].t}</span><span>${D.ac[k][1] ? `${pc(D.ac[k])} % de ${D.ac[k][1]}` : 'Sin practicar'}</span></div><i><u style="width:${pc(D.ac[k])}%"></u></i>`).join('')}</div><h4>Medallas</h4><div class="med">${Object.keys(MED).map(k => `<div class="${D.med[k]?'on':''}"><b>${MED[k][0]}</b>${D.med[k] ? 'Conseguida' : MED[k][1]}</div>`).join('')}</div><button class="sec ancho" id="co">Compartir mi avance</button><button class="ancho" style="min-height:48px;color:var(--mal);font-weight:700" id="bo">Borrar mi avance</button></div>`, inicio);
  $('#nm').onchange = e => { D.nombre = e.target.value.trim(); guarda(); };
  $('#co').onclick = () => { D.nombre = $('#nm').value.trim(); guarda(); comparte(`La Materia, avance${D.nombre?`\nEstudiante: ${D.nombre}`:''}\nPuntos: ${D.pts}\nTemas: ${Object.keys(D.lec).length} de ${LECCIONES.length}\nRetos de pensamiento crítico: ${Object.keys(D.retos).length} de ${RETOS.length}\n${G.map(k => `${GRUPOS[k].t}: ${D.ac[k][1] ? `${pc(D.ac[k])} % al primer intento (${D.ac[k][1]} problemas)` : 'sin practicar'}`).join('\n')}\nFecha: ${new Date().toLocaleString('es-PA')}`); };
  $('#bo').onclick = () => { const h = hoja('¿Borrar todo tu avance?', `<p>Se pierden puntos, medallas, temas y textos escritos. No se puede deshacer.</p><button class="pri ancho" id="bs">Borrar mi avance</button>`); $('#bs', h).onclick = () => { const son = D.son; D = VACIO(); D.son = son; guarda(); Sonido.toca('volver'); avance(); aviso('Avance borrado'); }; };
}
function info(){
  const doi = d => `<a href="https://doi.org/${d}" target="_blank" rel="noopener">doi.org/${d}</a>`;
  monta(cab('Créditos y referencias') + `<div class="cuerpo"><h3>La Materia</h3><p><b>Autor:</b> Dr. Pedro González Beermann<br>Universidad Autónoma de Chiriquí, Panamá, 2026<br>Versión 1.0</p><h4>Sobre los dibujos</h4><p>Los modelos ayudan a pensar, pero no son fotos. Los electrones no giran en círculos, el núcleo es muchísimo más pequeño y los colores son una convención.</p><h4>Referencias</h4><ul class="refs">
  <li>Thomson, J. J. (1897). Cathode rays. <i>Philosophical Magazine, Series 5, 44</i>(269), 293–316. ${doi('10.1080/14786449708621070')}</li>
  <li>Rutherford, E. (1911). The scattering of α and β particles by matter and the structure of the atom. <i>Philosophical Magazine, Series 6, 21</i>, 669–688. ${doi('10.1080/14786440508637080')}</li>
  <li>Chadwick, J. (1932). Possible existence of a neutron. <i>Nature, 129</i>, 312. ${doi('10.1038/129312a0')}</li>
  <li>Kondev, F. G., Wang, M., Huang, W. J., Naimi, S. y Audi, G. (2021). The NUBASE2020 evaluation of nuclear physics properties. <i>Chinese Physics C, 45</i>(3), 030001. ${doi('10.1088/1674-1137/abddae')}</li>
  <li>Prohaska, T., Irrgeher, J., Benefield, J. y otros (2022). Standard atomic weights of the elements 2021 (IUPAC Technical Report). <i>Pure and Applied Chemistry, 94</i>(5), 573–600. ${doi('10.1515/pac-2019-0603')}</li>
  <li>Harrison, A. G. y Treagust, D. F. (1996). Secondary students’ mental models of atoms and molecules: Implications for teaching chemistry. <i>Science Education, 80</i>(5), 509–534.</li></ul><p style="font-size:14.5px">Tipografía Rubik, licencia SIL OFL 1.1. Voz sintética generada con Piper, modelo es_MX-claude-high, licencia Apache 2.0; sin conexión se usa la voz del dispositivo. Tu avance queda en este dispositivo. Para crear el audio solo se envía al servidor el texto de la explicación.</p></div>`, inicio);
}
/* ---------- Presentación: las partículas se reúnen y forman un átomo de carbono ---------- */
function presentacion(){
  const sp = $('#splash'), c = $('#spc'), d = Math.min(2, devicePixelRatio||1), W = c.clientWidth, H = c.clientHeight; c.width = W*d; c.height = H*d; const x = c.getContext('2d'); x.scale(d, d);
  const cx = W/2, cy = H*.28, U = Math.min(W*.4, H*.215), P = [], r = U*.085;
  for (let i=0;i<12;i++){ const a = i*2.39996, q = r*1.12*Math.sqrt(i+.35); P.push({X:cx+Math.cos(a)*q, Y:cy+Math.sin(a)*q, c:i%2?COL.p:COL.n, r, x:Math.random()*W, y:Math.random()*H, t:Math.random()*.4}); } P.reverse();
  const E = [[.52,0],[.52,Math.PI],[1,0],[1,1.571],[1,3.142],[1,4.712]].map(([k,a]) => ({k:k*U, a, x:Math.random()*W, y:Math.random()*H, t:.5+Math.random()*.5})); const t0 = performance.now(); let vivo = true;
  const L = t => { if (!vivo) return; const s = (t-t0)/1000, K = (q,m) => { const k = REDUCE ? 1 : Math.max(0, Math.min(1, (s-q)/m)); return k*k*(3-2*k); }; x.clearRect(0,0,W,H); x.lineWidth = 1.5;
    x.strokeStyle = `rgba(169,229,211,${.55*K(1,.8)})`; for (const k of [.52,1]){ x.beginPath(); x.arc(cx,cy,k*U,0,6.3); x.stroke(); }
    for (const p of P){ const k = K(.1+p.t, 1.1); x.beginPath(); x.arc(p.x+(p.X-p.x)*k, p.y+(p.Y-p.y)*k, p.r, 0, 6.3); x.fillStyle = p.c; x.fill(); x.strokeStyle = '#062F34'; x.stroke(); }
    for (const e of E){ const k = K(e.t, 1.1), a = e.a+(REDUCE ? 0 : s*(e.k < U*.7 ? 1.1 : .7)), X = cx+Math.cos(a)*e.k, Y = cy+Math.sin(a)*e.k; x.beginPath(); x.arc(e.x+(X-e.x)*k, e.y+(Y-e.y)*k, r*.62, 0, 6.3); x.fillStyle = COL.e; x.fill(); x.strokeStyle = '#fff'; x.stroke(); }
    requestAnimationFrame(L); }; requestAnimationFrame(L);
  let ya = false; const sale = g => { if (ya) return; ya = true; if (g === true) Sonido.toca('inicio'); sp.classList.add('fuera'); setTimeout(() => { vivo = false; sp.remove(); }, 480); };
  sp.onclick = () => sale(true); setTimeout(sale, 4200);
}
document.addEventListener('visibilitychange', () => { if (document.hidden){ Voz.para(); Sonido.silencio(); } });
inicio(); presentacion();
if ('serviceWorker' in navigator && /^https?:$/.test(location.protocol)) addEventListener('load', () => navigator.serviceWorker.register('sw.js').catch(() => {}));
