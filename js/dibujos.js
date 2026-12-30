/* La Materia · Ilustraciones y simulaciones */
'use strict';
const REDUCE = matchMedia('(prefers-reduced-motion: reduce)').matches;
const COL = {p:'#F4584A', n:'#B9C4CC', e:'#2F9BEA'};
const anima = (de, a, ms, f, fin) => { if (REDUCE){ f(a); fin&&fin(); return ()=>{}; } let vivo=true; const t0=performance.now(); const L=t=>{ if(!vivo) return; const k=Math.min(1,Math.max(0,(t-t0)/ms)), e=1-Math.pow(1-k,3); f(de+(a-de)*e); k<1?requestAnimationFrame(L):fin&&fin(); }; requestAnimationFrame(L); return ()=>{vivo=false}; };
/* Núcleo empaquetado: protones y neutrones intercalados */
function nucleo(Z, N, R = 32){
  const A = Z+N; if (!A) return ''; const r = Math.min(10, R/(Math.sqrt(A)*.92)), o = [];
  for (let i=0;i<A;i++){ const a = i*2.39996, d = A === 1 ? 0 : r*1.12*Math.sqrt(i+.35), esP = Math.floor((i+1)*Z/A) > Math.floor(i*Z/A); o.push([Math.cos(a)*d, Math.sin(a)*d, esP]); }
  return o.reverse().map(([x,y,p]) => `<circle cx="${x.toFixed(1)}" cy="${y.toFixed(1)}" r="${r.toFixed(1)}" fill="${p?COL.p:COL.n}" stroke="#0C2C31" stroke-opacity=".45" stroke-width="1"/>${p && r > 6 ? `<path d="M${(x-r*.45).toFixed(1)} ${y.toFixed(1)}h${(r*.9).toFixed(1)}M${x.toFixed(1)} ${(y-r*.45).toFixed(1)}v${(r*.9).toFixed(1)}" stroke="#fff" stroke-width="1.6"/>` : ''}`).join('');
}
const CAPAS = [2,8,8,18], RADIO = [54,76,98,120];
function capas(e, claro){
  let q = e, o = '';
  for (let k=0;k<4 && q>0;k++){ const n = Math.min(CAPAS[k], q); q -= n; o += `<circle r="${RADIO[k]}" fill="none" stroke="${claro?'#9DBBB8':'#5E9CA0'}" stroke-width="1.5"/><g class="orb" style="animation-duration:${7+k*5}s">${Array.from({length:n}, (_,i) => { const a = i/n*6.2832 + k*.6; return `<circle cx="${(Math.cos(a)*RADIO[k]).toFixed(1)}" cy="${(Math.sin(a)*RADIO[k]).toFixed(1)}" r="6" fill="${COL.e}" stroke="${claro?'#0C2C31':'#fff'}" stroke-width="1.4"/>`; }).join('')}</g>`; }
  return o;
}
/* Modelo de capas: útil para contar partículas, no es una imagen real del átomo */
function atomo(Z, N, e, {claro = false, clase = '', recorta = true} = {}){
  let k = 0, q = e; while (q > 0 && k < 4){ q -= CAPAS[k]; k++; } const R = recorta ? (k ? RADIO[k-1]+10 : 44) : 132;
  return `<svg class="atomo ${clase}" viewBox="${-R} ${-R} ${2*R} ${2*R}" role="img" aria-label="Átomo con ${Z} protones, ${N} neutrones y ${e} electrones">${capas(e, claro)}${nucleo(Z, N)}</svg>`;
}
/* Moléculas */
const CPK = {H:['#FFFFFF',.62],O:['#E23B3B',.92],N:['#3F6BE0',.95],C:['#3A4048',1],Cl:['#7DB52A',1.2],S:['#E0BE1E',1.15],He:['#F3A6C8',.75],Ne:['#FF7A59',.85],Na:['#A66BE0',.9],Fe:['#7C8794',1.05]};
const GEO = {H2O:[['O',0,-.15],['H',-.95,.55],['H',.95,.55]],O2:[['O',-.62,0],['O',.62,0]],N2:[['N',-.58,0],['N',.58,0]],H2:[['H',-.42,0],['H',.42,0]],Cl2:[['Cl',-.8,0],['Cl',.8,0]],CO:[['C',-.6,0],['O',.62,0]],
 CO2:[['O',-1.3,0],['O',1.3,0],['C',0,0]],CH4:[['H',-1,-.6],['H',1,-.6],['H',-.75,.95],['C',0,0],['H',.75,.95]],NH3:[['H',-1,.55],['H',1,.55],['N',0,-.1],['H',0,.95]],O3:[['O',-1.1,.4],['O',1.1,.4],['O',0,-.25]],H2O2:[['H',-1.45,-.55],['O',-.62,.05],['O',.62,-.05],['H',1.45,.55]],He:[['He',0,0]],Ne:[['Ne',0,0]],Fe:[['Fe',0,0]]};
const mol = (f,x,y,r) => GEO[f].map(([e,a,b])=>`<circle cx="${(x+a*r).toFixed(1)}" cy="${(y+b*r).toFixed(1)}" r="${(CPK[e][1]*r).toFixed(1)}" fill="${CPK[e][0]}" stroke="#0C2C31" stroke-opacity=".5" stroke-width="${Math.max(.7,r*.08).toFixed(1)}"/>`).join('');
const molSvg = (f, w=80, r=15) => `<svg viewBox="0 0 ${w} ${w*.75}" width="${w}" height="${w*.75}" aria-hidden="true">${mol(f,w/2,w*.375,r)}</svg>`;
/* Modelos históricos del átomo */
function modelo(k){
  const C = '#0B4F56', c = {
    dalton:'<defs><radialGradient id="gd" cx=".35" cy=".3"><stop stop-color="#8FD6C6"/><stop offset="1" stop-color="#0B4F56"/></radialGradient></defs><circle r="70" fill="url(#gd)"/>',
    thomson:`<circle r="74" fill="#FFC9BF" stroke="${COL.p}" stroke-width="3"/>${[[0,0],[-38,-28],[36,-34],[-46,24],[44,22],[2,46],[0,-52]].map(([x,y])=>`<circle cx="${x}" cy="${y}" r="8" fill="${COL.e}" stroke="#0C2C31"/><path d="M${x-4} ${y}h8" stroke="#fff" stroke-width="2"/>`).join('')}`,
    rutherford:`<g fill="none" stroke="#7FA5A3" stroke-width="2"><ellipse rx="84" ry="30"/><ellipse rx="84" ry="30" transform="rotate(60)"/><ellipse rx="84" ry="30" transform="rotate(120)"/></g><circle r="9" fill="${COL.p}"/>${[0,60,120].map(a=>`<g transform="rotate(${a})"><circle cx="84" r="6" fill="${COL.e}"/></g>`).join('')}`,
    bohr:`<g fill="none" stroke="#7FA5A3" stroke-width="2"><circle r="34"/><circle r="58"/><circle r="84"/></g><circle r="10" fill="${COL.p}"/><g class="orb" style="animation-duration:5s"><circle cx="34" r="6" fill="${COL.e}"/></g><g class="orb" style="animation-duration:9s"><circle cx="58" r="6" fill="${COL.e}"/><circle cx="-58" r="6" fill="${COL.e}"/></g><text x="38" y="-30">n=1</text><text x="56" y="-52">n=2</text>`,
    actual:`<defs><radialGradient id="gn"><stop stop-color="${COL.e}" stop-opacity=".75"/><stop offset=".5" stop-color="${COL.e}" stop-opacity=".28"/><stop offset="1" stop-color="${COL.e}" stop-opacity="0"/></radialGradient></defs><circle r="92" fill="url(#gn)"/>${Array.from({length:150},(_,i)=>{ const a=i*2.4, r=88*Math.pow((i*.6180339)%1,1.25); return `<circle cx="${(Math.cos(a)*r).toFixed(1)}" cy="${(Math.sin(a)*r).toFixed(1)}" r="1.6" fill="#0A5FA8"/>`; }).join('')}<circle r="5" fill="${COL.p}"/>`
  }[k];
  return `<svg viewBox="-100 -96 200 192" class="mod" role="img" aria-label="Modelo atómico">${c}</svg>`;
}
/* Tubo de rayos catódicos. campo: 0 sin campo, 1 placa positiva arriba, -1 placa positiva abajo */
function tubo(campo){
  const y = 70, d = campo*-34;
  return `<svg viewBox="0 0 320 145" role="img" aria-label="Tubo de rayos catódicos"><path d="M22 52h84l110-26h62a26 26 0 0 1 26 26v36a26 26 0 0 1-26 26h-62L106 88H22z" fill="#DDF1EC" stroke="#0B4F56" stroke-width="3"/><rect x="26" y="56" width="10" height="28" fill="#0C2C31"/><path d="M62 55v11M62 74v11M82 55v11M82 74v11" stroke="#0C2C31" stroke-width="5"/>
  <rect x="122" y="50" width="62" height="6" fill="${campo>0?COL.p:campo<0?COL.e:'#8FA9A7'}"/><rect x="122" y="84" width="62" height="6" fill="${campo<0?COL.p:campo>0?COL.e:'#8FA9A7'}"/>${campo?`<text x="153" y="45" text-anchor="middle">${campo>0?'+':'−'}</text><text x="153" y="107" text-anchor="middle">${campo>0?'−':'+'}</text>`:''}
  <path class="rayo" d="M36 ${y}H122Q153 ${y} 184 ${y+d*.28}L298 ${y+d}" fill="none" stroke="#17B978" stroke-width="4"/><circle cx="298" cy="${y+d}" r="8" fill="#17B978"/><text x="31" y="104" text-anchor="middle" class="ch">cátodo</text><text x="296" y="136" text-anchor="middle" class="ch">pantalla</text></svg>`;
}
/* Lámina de oro: partículas alfa contra núcleos pequeños (Rutherford) o carga repartida (Thomson) */
class Lamina {
  constructor(cv){ this.cv = cv; this.m = 'ruth'; this.c = [0,0,0]; this.ps = []; this.vivo = true; this.t = 0; this.prox = 0;
    const L = t => { if (!this.vivo || !cv.isConnected) return; const dt = Math.min(32, t-(this.t||t)); this.t = t; this.dib(dt); requestAnimationFrame(L); }; requestAnimationFrame(L); }
  modo(m){ this.m = m; this.c = [0,0,0]; this.ps = []; }
  nucleos(W, H){ const o = []; for (let i=0;i<2;i++) for (let j=0;j<4;j++) o.push([W*.5+(i-.5)*H*.27, H*(.125+j*.25)+(i?H*.02:-H*.02)]); return o; }
  dib(dt){
    const cv = this.cv, d = Math.min(2, devicePixelRatio||1), W = cv.clientWidth, H = cv.clientHeight; if (!W) return;
    if (cv.width !== Math.round(W*d)){ cv.width = Math.round(W*d); cv.height = Math.round(H*d); }
    const c = cv.getContext('2d'); c.setTransform(d,0,0,d,0,0); c.clearRect(0,0,W,H); const Nn = this.nucleos(W,H), R = H*.125;
    for (const [x,y] of Nn){ c.beginPath(); c.arc(x,y,R,0,6.283); c.fillStyle = this.m === 'ruth' ? 'rgba(255,196,87,.22)' : 'rgba(244,88,74,.28)'; c.fill(); c.strokeStyle = '#C99A2E'; c.lineWidth = 1; c.stroke(); if (this.m === 'ruth'){ c.beginPath(); c.arc(x,y,3.2,0,6.283); c.fillStyle = COL.p; c.fill(); } }
    this.prox -= dt; if (this.prox <= 0){ this.prox = 90; this.ps.push({x:0, y:H*(.04+Math.random()*.92), a:.16, b:0, h:[]}); }
    const n = REDUCE ? 2 : 4;
    for (const p of this.ps){ for (let s=0;s<n;s++){ const q = dt/n; if (this.m === 'ruth') for (const [x,y] of Nn){ const u = p.x-x, v = p.y-y, r2 = u*u+v*v+4, r = Math.sqrt(r2); if (r < R*1.1){ const f = .052/r2*q; p.a += u/r*f; p.b += v/r*f; } } const vv = Math.hypot(p.a,p.b)/.16; p.a /= vv; p.b /= vv; p.x += p.a*q; p.y += p.b*q; } p.h.push(p.x, p.y); if (p.h.length > 70) p.h.splice(0,2);
      c.beginPath(); for (let i=0;i<p.h.length;i+=2) c.lineTo(p.h[i], p.h[i+1]); c.strokeStyle = 'rgba(11,79,86,.45)'; c.lineWidth = 1.5; c.stroke(); c.beginPath(); c.arc(p.x,p.y,3.6,0,6.283); c.fillStyle = '#0B4F56'; c.fill(); }
    this.ps = this.ps.filter(p => { if (p.x > -4 && p.x < W+4 && p.y > -4 && p.y < H+4) return true; const g = Math.abs(Math.atan2(p.b, p.a))*57.3; this.c[g > 90 ? 2 : g > 8 ? 1 : 0]++; if (this.alContar) this.alContar(this.c); return false; });
  }
}
/* Poder de penetración */
function barrera(k){
  const fin = {a:96, b:176, g:306}[k], col = {a:COL.p, b:COL.e, g:'#7A3FC0'}[k];
  return `<svg viewBox="0 0 320 150" role="img" aria-label="Penetración de la radiación"><circle cx="24" cy="66" r="15" fill="#FFB454" stroke="#0C2C31" stroke-width="2"/><path d="M24 58v16M17 62l14 8M31 62l-14 8" stroke="#0C2C31" stroke-width="2"/><rect x="96" y="18" width="5" height="96" fill="#fff" stroke="#8FA9A7" stroke-width="1.5"/><rect x="172" y="18" width="13" height="96" fill="#C3CCD4"/><rect x="246" y="18" width="30" height="96" fill="#5E6C76"/>
  <path class="rayo" d="M42 66H${k === 'g' ? 246 : fin}" stroke="${col}" stroke-width="${k==='a'?8:5}" fill="none"/>${k === 'g' ? `<path class="rayo" d="M276 66H314" stroke="${col}" stroke-width="2" fill="none"/>` : `<circle cx="${fin}" cy="66" r="7" fill="${col}"/>`}
  <text x="98" y="134" text-anchor="middle" class="ch">papel</text><text x="178" y="134" text-anchor="middle" class="ch">aluminio</text><text x="261" y="134" text-anchor="middle" class="ch">plomo</text></svg>`;
}
/* Barras proporcionales */
const barra = (t, v, max, col, u='g') => `<div class="brr"><span>${t}</span><i><u style="width:${Math.max(0,v/max*100).toFixed(1)}%;background:${col}"></u></i><b>${v.toFixed(v >= 100 ? 0 : 1)} ${u}</b></div>`;
/* Balanza sencilla para los retos */
const canica = `<svg viewBox="0 0 300 90" aria-hidden="true"><path d="M20 74h260" stroke="#0B4F56" stroke-width="3"/><path d="M40 74V40q110-34 220 0v34" fill="#DDF1EC" stroke="#0B4F56" stroke-width="3"/><circle cx="150" cy="68" r="4" fill="${COL.p}"/></svg>`;
