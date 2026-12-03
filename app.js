{
/* ================= utilidades ================= */
const $=(s,r=document)=>r.querySelector(s);
const $$=(s,r=document)=>[...r.querySelectorAll(s)];
const esc=v=>String(v??'').replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'})[c]);
const RM=matchMedia('(prefers-reduced-motion: reduce)').matches;
const NF=o=>{try{return new Intl.NumberFormat('es-ES',{style:'currency',currency:'EUR',useGrouping:'always',...o})}catch{return new Intl.NumberFormat('es-ES',{style:'currency',currency:'EUR',...o})}};
const F0=NF({maximumFractionDigits:0}),F2=NF({minimumFractionDigits:2,maximumFractionDigits:2});
// Lee importes escritos a la española («1.234,56») y también con punto decimal («139.75»)
const num=v=>{if(typeof v!=='string'){const n=Number(v);return Number.isFinite(n)?n:0}let t=v.trim().replace(/\s|€/g,'');
  if(t.includes(','))t=t.replace(/\./g,'').replace(',','.');else if(!/^[+-]?\d+\.\d{1,2}$/.test(t))t=t.replace(/\./g,'');const n=parseFloat(t);return Number.isFinite(n)?n:0};
const numIn=v=>{if(typeof v!=='string')return num(v);v=v.trim();if(/,/.test(v))return num(v);const n=parseFloat(v);return Number.isFinite(n)?n:0};
const r2=n=>Math.round(n*100)/100;
const money=n=>{n=r2(num(n));return(Number.isInteger(n)?F0:F2).format(n)};
// Importes exactos: sin decimales si son euros redondos, con céntimos si no (nunca se redondea)
const money0=n=>money(n),moneyR=n=>F0.format(Math.round(num(n)));
const m2=n=>F2.format(r2(num(n)));const s2=n=>(n>0.004?'+':n<-0.004?'−':'')+m2(Math.abs(n));const m2z=n=>Math.abs(num(n))<0.005?'—':m2(n);const s2z=n=>Math.abs(num(n))<0.005?'—':s2(n);
const signed=n=>(n>0.004?'+':n<-0.004?'−':'')+money(Math.abs(n));
const signed0=n=>signed(n),signedR=n=>(n>0.5?'+':n<-0.5?'−':'')+moneyR(Math.abs(n));
const sum=(a,f)=>a.reduce((s,x)=>s+f(x),0);
const pad=n=>String(n).padStart(2,'0');
const iso=d=>`${d.getFullYear()}-${pad(d.getMonth()+1)}-${pad(d.getDate())}`;
const parse=s=>{if(!s||typeof s!=='string')return null;const[y,m,d]=s.split('-').map(Number);if(!y||!m||!d)return null;return new Date(y,m-1,d)};
const today=()=>{const d=new Date();d.setHours(0,0,0,0);return d};
const addDays=(d,n)=>{const x=new Date(d);x.setDate(x.getDate()+n);return x};
const addMonths=(d,n)=>{const x=new Date(d.getFullYear(),d.getMonth()+n,1);const last=new Date(x.getFullYear(),x.getMonth()+1,0).getDate();x.setDate(Math.min(d.getDate(),last));return x};
const daysBetween=(a,b)=>Math.round((b-a)/864e5);
const weekStart=d=>{const x=new Date(d);x.setHours(0,0,0,0);x.setDate(x.getDate()-(x.getDay()+6)%7);return x};
const MES=['enero','febrero','marzo','abril','mayo','junio','julio','agosto','septiembre','octubre','noviembre','diciembre'];
const MES3=['ene','feb','mar','abr','may','jun','jul','ago','sep','oct','nov','dic'];
const DIA=['L','M','X','J','V','S','D'];const DIAF=['lunes','martes','miércoles','jueves','viernes','sábado','domingo'];
const cap=s=>s.charAt(0).toUpperCase()+s.slice(1);
const fmtD=s=>{const d=parse(s);if(!d)return'—';return`${d.getDate()} ${MES3[d.getMonth()]}${d.getFullYear()!==today().getFullYear()?' '+d.getFullYear():''}`};
const newId=()=>(crypto.randomUUID?crypto.randomUUID():Date.now().toString(36)+Math.random().toString(36).slice(2));
const pl=(n,a,b)=>n===1?a:b;

/* ================= iconos ================= */
const SV=(d,extra='')=>`<svg viewBox="0 0 24 24" ${extra}>${d}</svg>`;
const IC={
gridI:SV('<rect x="4" y="4" width="7" height="7" rx="2"/><rect x="13" y="4" width="7" height="7" rx="2"/><rect x="4" y="13" width="7" height="7" rx="2"/><rect x="13" y="13" width="7" height="7" rx="2"/>'),
listI:SV('<path d="M9 6h11M9 12h11M9 18h11"/><circle cx="4.5" cy="6" r="1"/><circle cx="4.5" cy="12" r="1"/><circle cx="4.5" cy="18" r="1"/>'),
chev:SV('<path d="m6 9 6 6 6-6"/>'),
left:SV('<path d="m15 5-7 7 7 7"/>'),right:SV('<path d="m9 5 7 7-7 7"/>'),
x:SV('<path d="M6 6l12 12M18 6 6 18"/>'),
plus:SV('<path d="M12 5v14M5 12h14"/>'),
search:SV('<circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/>'),
check:SV('<path d="M5 12.5l4.5 4.5L19 7.5"/>'),
bolt:'<svg viewBox="0 0 24 24" style="fill:currentColor;stroke:none"><path d="M13.5 2 4 13.5h6.5L9.5 22 20 9.5h-6.6z"/></svg>',
tag:SV('<path d="M20.6 13.4 13.4 20.6a2 2 0 0 1-2.8 0L3 13V3h10l7.6 7.6a2 2 0 0 1 0 2.8Z"/><circle cx="7.5" cy="7.5" r="1.4"/>'),
dots:SV('<circle cx="5" cy="12" r="1.3"/><circle cx="12" cy="12" r="1.3"/><circle cx="19" cy="12" r="1.3"/>'),
edit:SV('<path d="M4 20h4L19 9l-4-4L4 16z"/><path d="m14 6 4 4"/>'),
copy:SV('<rect x="8" y="8" width="12" height="12" rx="3"/><path d="M16 8V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v8a2 2 0 0 0 2 2h2"/>'),
trash:SV('<path d="M4 7h16M10 11v6M14 11v6M6 7l1 12a2 2 0 0 0 2 2h6a2 2 0 0 0 2-2l1-12M9 7V4h6v3"/>'),
dl:SV('<path d="M12 3v12M7 10l5 5 5-5M4 20h16"/>'),
up:SV('<path d="M12 20V8M7 13l5-5 5 5M4 4h16"/>'),
arrow:SV('<path d="M7 17 17 7M9 7h8v8"/>'),
clock:SV('<circle cx="12" cy="12" r="8.5"/><path d="M12 7.5V12l3 2"/>'),
batt:SV('<rect x="2.5" y="7.5" width="16" height="9" rx="2.5"/><path d="M21.5 10.5v3"/>'),
card:SV('<rect x="2.5" y="5" width="19" height="14" rx="3"/><path d="M2.5 10h19M6.5 15h4"/>'),
trendUp:SV('<path d="m3 17 6-6 4 4 8-8"/><path d="M15 7h6v6"/>'),
trendDn:SV('<path d="m3 7 6 6 4-4 8 8"/><path d="M15 17h6v-6"/>'),
box:SV('<path d="M3.5 8 12 4l8.5 4v8L12 20l-8.5-4z"/><path d="M3.5 8 12 12l8.5-4M12 12v8"/>'),
cable:SV('<path d="M9 3v4M15 3v4M7 7h10v4a5 5 0 0 1-10 0z"/><path d="M12 16v2a3 3 0 0 0 3 3h3"/>'),
caseI:SV('<rect x="6" y="2.5" width="12" height="19" rx="3.5"/><rect x="8.3" y="4.8" width="4.4" height="4.4" rx="1.4"/>'),
charger:SV('<rect x="6.5" y="7" width="11" height="12" rx="3"/><path d="M10 7V3.5M14 7V3.5M12 19v2.5"/>'),
sun:SV('<circle cx="12" cy="12" r="4"/><path d="M12 2.5v2M12 19.5v2M4.6 4.6l1.4 1.4M18 18l1.4 1.4M2.5 12h2M19.5 12h2M4.6 19.4 6 18M18 6l1.4-1.4"/>'),
moon:SV('<path d="M20 14.5A8 8 0 1 1 9.5 4a6.5 6.5 0 0 0 10.5 10.5Z"/>'),
auto:SV('<rect x="3" y="4.5" width="18" height="12.5" rx="2.5"/><path d="M8.5 20.5h7"/>'),
home:SV('<path d="M4 10.5 12 4l8 6.5V20H4z"/>'),
};
const INCL=[['caja','Caja',IC.box],['cable','Cable',IC.cable],['funda','Funda',IC.caseI],['cargador','Cargador',IC.charger]];
const inclLabel=a=>(a||[]).map(k=>INCL.find(x=>x[0]===k)?.[1]).filter(Boolean);

/* ================= catálogo de iPhones ================= */
const TI17=[['Plata','#E2E3E4'],['Naranja cósmico','#F27A2E'],['Azul profundo','#2E3A55']];
const AIR=[['Negro espacial','#2A2B2D'],['Blanco nube','#F3F2EE'],['Oro claro','#EADBB8'],['Azul cielo','#CFE0EE']];
const C17=[['Negro','#2A2B2D'],['Blanco','#F1F1EF'],['Lavanda','#D7CAE7'],['Salvia','#B7C6AC'],['Azul neblina','#B2C5DA']];
const T16=[['Titanio negro','#3B3B3D'],['Titanio blanco','#EDECE7'],['Titanio natural','#C2BCB2'],['Titanio desierto','#C9AE91']];
const C16=[['Negro','#2B2C2E'],['Blanco','#F2F2EF'],['Rosa','#F2C6D7'],['Verde azulado','#A4CEC8'],['Ultramar','#6B7EE0']];
const T15=[['Titanio natural','#BEB8AE'],['Titanio azul','#414A5B'],['Titanio blanco','#EDECE8'],['Titanio negro','#3A3A3C']];
const C15=[['Negro','#3A3B3D'],['Azul','#D3DEE6'],['Verde','#D5E2CD'],['Amarillo','#F3EAC1'],['Rosa','#F2D8DB']];
const P14=[['Negro espacial','#3B3A3C'],['Plata','#EDEDEA'],['Oro','#F2E4CA'],['Morado oscuro','#594D61']];
const C14=[['Medianoche','#2E323A'],['Luz estelar','#F2EDE4'],['Azul','#A8BCD0'],['Morado','#DBCFE7'],['Amarillo','#F5E48B'],['Rojo','#C21F30']];
const P13=[['Grafito','#545456'],['Oro','#F1E2C6'],['Plata','#EAEAE6'],['Azul sierra','#A6C0D8'],['Verde alpino','#566755']];
const C13=[['Medianoche','#2E323A'],['Luz estelar','#F2EDE4'],['Azul','#3E6D8B'],['Rosa','#F6D8D5'],['Verde','#3C5A46'],['Rojo','#BF1A2F']];
const P12=[['Grafito','#545456'],['Plata','#EAEAE6'],['Oro','#F1E2C6'],['Azul pacífico','#2F4C5B']];
const C12=[['Negro','#2B2C2E'],['Blanco','#F2F2EF'],['Azul','#2C5B8B'],['Verde','#D6EADB'],['Morado','#C6BDDC'],['Rojo','#BF1A2F']];
const P11=[['Gris espacial','#5A5C5F'],['Plata','#EBEBE8'],['Oro','#F2E3C9'],['Verde noche','#4D5750']];
const C11=[['Negro','#2B2C2E'],['Blanco','#F2F2EF'],['Verde','#C6E4D3'],['Amarillo','#F6E18C'],['Morado','#CEC4E2'],['Rojo','#BF1A2F']];
const CAT=[
 ['iPhone 17',[['iPhone 17 Pro Max',TI17],['iPhone 17 Pro',TI17],['iPhone Air',AIR],['iPhone 17',C17]]],
 ['iPhone 16',[['iPhone 16 Pro Max',T16],['iPhone 16 Pro',T16],['iPhone 16 Plus',C16],['iPhone 16',C16],['iPhone 16e',[['Negro','#2B2C2E'],['Blanco','#F2F2EF']]]]],
 ['iPhone 15',[['iPhone 15 Pro Max',T15],['iPhone 15 Pro',T15],['iPhone 15 Plus',C15],['iPhone 15',C15]]],
 ['iPhone 14',[['iPhone 14 Pro Max',P14],['iPhone 14 Pro',P14],['iPhone 14 Plus',C14],['iPhone 14',C14]]],
 ['iPhone 13',[['iPhone 13 Pro Max',P13],['iPhone 13 Pro',P13],['iPhone 13',C13],['iPhone 13 mini',C13]]],
 ['iPhone 12',[['iPhone 12 Pro Max',P12],['iPhone 12 Pro',P12],['iPhone 12',C12],['iPhone 12 mini',C12]]],
 ['iPhone 11',[['iPhone 11 Pro Max',P11],['iPhone 11 Pro',P11],['iPhone 11',C11]]],
 ['iPhone SE',[['iPhone SE (2022)',[['Medianoche','#2E323A'],['Luz estelar','#F2EDE4'],['Rojo','#BF1A2F']]],['iPhone SE (2020)',[['Negro','#2B2C2E'],['Blanco','#F2F2EF'],['Rojo','#BF1A2F']]]]],
];
const MODELS=new Map();CAT.forEach(([g,L])=>L.forEach(([m,c])=>MODELS.set(m.toLowerCase(),{name:m,group:g,colors:c})));
const ALLC=new Map();CAT.forEach(([,L])=>L.forEach(([,c])=>c.forEach(([n,h])=>{if(!ALLC.has(n.toLowerCase()))ALLC.set(n.toLowerCase(),[n,h])})));
[['Gris','#7B7D80'],['Dorado','#E5CFA5'],['Púrpura','#B9A9D6'],['Coral','#F08070']].forEach(([n,h])=>{if(!ALLC.has(n.toLowerCase()))ALLC.set(n.toLowerCase(),[n,h])});
function modelInfo(m){return MODELS.get(String(m||'').trim().toLowerCase())}
function colorHex(model,color){const c=String(color||'').trim().toLowerCase();if(!c)return'#A9AEB3';const mi=modelInfo(model);const f=mi?.colors.find(([n])=>n.toLowerCase()===c);if(f)return f[1];return ALLC.get(c)?.[1]||'#A9AEB3'}
function modelKind(m){m=String(m||'').toLowerCase();
  if(/\bair\b/.test(m))return'air';if(/17\s*pro/.test(m))return'pro17';if(/1[1-6]\s*pro/.test(m))return'pro';
  if(/16e/.test(m))return'single';if(/\bse\b|\bxr\b|\b[78]\b/.test(m))return'se';if(/\b1[67]\b/.test(m)||/\bxs?\b/.test(m))return'pill';
  if(/\b1[345]\b/.test(m))return'diag';return'vert'}
function modelSize(m){m=String(m||'').toLowerCase();if(/mini|\bse\b/.test(m))return'sm';if(/plus|max/.test(m))return'lg';if(/\bair\b/.test(m))return'air';return'md'}
const hx=h=>{h=h.replace('#','');return[0,2,4].map(i=>parseInt(h.slice(i,i+2),16))};
const mix=(h,t,a)=>{const c=hx(h),d=hx(t);return'#'+c.map((v,i)=>Math.round(v+(d[i]-v)*a).toString(16).padStart(2,'0')).join('')};
const lum=h=>{const[r,g,b]=hx(h);return(0.299*r+0.587*g+0.114*b)/255};
let artN=0;
function phoneArt(model,color,cls='art'){
  const c=colorHex(model,color),k=modelKind(model),z=modelSize(model),L=lum(c),n=++artN,titan=/pro/i.test(model)&&!/17/.test(model);
  const S={sm:[70,142],md:[78,160],lg:[86,176],air:[78,170]}[z];const w=S[0],h=S[1],x=(100-w)/2,y=(200-h)/2,rx=w*.2;
  const bump=L>.6?mix(c,'#000000',.07):mix(c,'#ffffff',.1),rim=titan?mix(c,'#ffffff',.25):mix(c,'#000000',.18),ring=L>.55?mix(c,'#000000',.22):mix(c,'#ffffff',.18);
  const lens=(cx,cy,r)=>`<circle cx="${cx}" cy="${cy}" r="${r*1.18}" fill="${ring}"/><circle cx="${cx}" cy="${cy}" r="${r}" fill="#17191C"/><circle cx="${cx}" cy="${cy}" r="${r*.58}" fill="#0A0B0D" stroke="#2A2E35" stroke-width="${r*.12}"/><circle cx="${cx-r*.28}" cy="${cy-r*.28}" r="${r*.2}" fill="#fff" opacity=".35"/>`;
  const flash=(cx,cy,r)=>`<circle cx="${cx}" cy="${cy}" r="${r}" fill="#F1EDE2" stroke="${ring}" stroke-width="${r*.3}"/>`;
  const dot=(cx,cy,r)=>`<circle cx="${cx}" cy="${cy}" r="${r}" fill="#1E2024"/>`;
  const m=w*.075;let cam='';
  if(k==='vert'||k==='diag'||k==='pro'){const s=k==='pro'?w*.52:w*.46,bx=x+m,by=y+m;cam+=`<rect x="${bx}" y="${by}" width="${s}" height="${s}" rx="${s*.27}" fill="${bump}" stroke="${rim}" stroke-width=".6" filter="url(#sd${n})"/>`;const r=s*(k==='pro'?.17:.185);
    if(k==='vert')cam+=lens(bx+s*.3,by+s*.3,r)+lens(bx+s*.3,by+s*.71,r)+flash(bx+s*.74,by+s*.3,r*.38)+dot(bx+s*.74,by+s*.55,r*.12);
    else if(k==='diag')cam+=lens(bx+s*.3,by+s*.3,r)+lens(bx+s*.7,by+s*.7,r)+flash(bx+s*.73,by+s*.27,r*.38)+dot(bx+s*.27,by+s*.73,r*.12);
    else cam+=lens(bx+s*.28,by+s*.27,r)+lens(bx+s*.28,by+s*.73,r)+lens(bx+s*.71,by+s*.5,r)+flash(bx+s*.74,by+s*.2,r*.4)+dot(bx+s*.74,by+s*.81,r*.33)}
  else if(k==='pill'){const pw=w*.24,ph=w*.5,bx=x+m*1.1,by=y+m*1.1;cam+=`<rect x="${bx}" y="${by}" width="${pw}" height="${ph}" rx="${pw/2}" fill="${bump}" stroke="${rim}" stroke-width=".6" filter="url(#sd${n})"/>`;const r=pw*.36;cam+=lens(bx+pw/2,by+pw/2,r)+lens(bx+pw/2,by+ph-pw/2,r)+flash(bx+pw+w*.08,by+pw*.4,r*.42)}
  else if(k==='single'){const r=w*.085;cam+=lens(x+m+r*1.4,y+m+r*1.4,r)+flash(x+m+r*3.6,y+m+r*1.1,r*.4)}
  else if(k==='se'){const r=w*.06;cam+=lens(x+m+r*1.2,y+m+r*1.2,r)+flash(x+m+r*3.2,y+m+r*1.2,r*.45)}
  else if(k==='pro17'){const px=x+w*.035,py=y+h*.045,pw=w*.93,ph=h*.25;cam+=`<rect x="${px}" y="${py}" width="${pw}" height="${ph}" rx="${w*.16}" fill="${bump}" stroke="${rim}" stroke-width=".6" filter="url(#sd${n})"/>`;const r=ph*.16;cam+=lens(px+pw*.2,py+ph*.29,r)+lens(px+pw*.2,py+ph*.72,r)+lens(px+pw*.43,py+ph*.5,r)+flash(px+pw*.8,py+ph*.32,r*.42)+dot(px+pw*.8,py+ph*.68,r*.36)}
  else if(k==='air'){const px=x+w*.05,py=y+h*.045,pw=w*.9,ph=h*.1;cam+=`<rect x="${px}" y="${py}" width="${pw}" height="${ph}" rx="${ph/2}" fill="${bump}" stroke="${rim}" stroke-width=".6" filter="url(#sd${n})"/>`;const r=ph*.3;cam+=lens(px+ph*.55,py+ph/2,r)+flash(px+ph*1.35,py+ph/2,r*.4)+dot(px+pw-ph*.55,py+ph/2,r*.3)}
  const ax=x+w/2,ay=y+h*(k==='pro17'?.56:.5),as=w*.0105,lc=L>.6?mix(c,'#000000',.09):mix(c,'#ffffff',.12);
  const apple=`<path transform="translate(${ax-12*as} ${ay-12*as}) scale(${as})" fill="${lc}" d="M16.4 12.6c0-2.2 1.8-3.3 1.9-3.4-1-1.5-2.6-1.7-3.2-1.7-1.4-.1-2.6.8-3.3.8-.7 0-1.7-.8-2.8-.8-1.5 0-2.8.9-3.6 2.2-1.5 2.6-.4 6.5 1.1 8.6.7 1 1.6 2.2 2.7 2.2 1.1 0 1.5-.7 2.8-.7s1.7.7 2.8.7c1.2 0 1.9-1.1 2.6-2.1.8-1.2 1.2-2.4 1.2-2.4s-2.3-.9-2.3-3.4zM14.2 6.1c.6-.7 1-1.7.9-2.7-.9 0-1.9.6-2.6 1.3-.6.6-1.1 1.6-.9 2.6 1 .1 2-.5 2.6-1.2z"/>`;
  return`<svg class="${cls}" viewBox="0 0 100 200" aria-hidden="true"><defs><linearGradient id="g${n}" x1="0" x2="1"><stop offset="0" stop-color="${mix(c,'#ffffff',.14)}"/><stop offset=".55" stop-color="${c}"/><stop offset="1" stop-color="${mix(c,'#000000',.14)}"/></linearGradient><linearGradient id="h${n}" x1="0" y1="0" x2=".6" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".32"/><stop offset=".45" stop-color="#fff" stop-opacity="0"/></linearGradient><filter id="sd${n}" x="-20%" y="-20%" width="140%" height="140%"><feDropShadow dx="0" dy=".8" stdDeviation=".8" flood-opacity=".28"/></filter></defs><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="${rx}" fill="${rim}"/><rect x="${x+1.3}" y="${y+1.3}" width="${w-2.6}" height="${h-2.6}" rx="${rx-1.2}" fill="url(#g${n})"/>${apple}<rect x="${x+1.3}" y="${y+1.3}" width="${w-2.6}" height="${h-2.6}" rx="${rx-1.2}" fill="url(#h${n})"/>${cam}</svg>`}
const sw=(model,color)=>`<span class="sw" style="background:${colorHex(model,color)}"></span>`;

/* ================= datos ================= */
let phones=[];let settings={months:3,boosts:[]};let loaded=false;
const ui={view:'resumen',mode:'month',anchor:today(),q:'',year:'all',lyear:today().getFullYear(),sf:'all',ss:'old',sv:'cards',vv:'cards',donut:'profit'};
try{const s=JSON.parse(localStorage.getItem('revendo-ui')||'{}');if(s.sv)ui.sv=s.sv;if(s.vv)ui.vv=s.vv;if(s.mode)ui.mode=s.mode;if(s.donut)ui.donut=s.donut}catch{}
const saveUI=()=>{try{localStorage.setItem('revendo-ui',JSON.stringify({sv:ui.sv,vv:ui.vv,mode:ui.mode,donut:ui.donut}))}catch{}};
const buyCost=p=>p.buy?.method==='fin'?num(p.buy.total||p.buy.price):num(p.buy?.price);
const boostCost=p=>sum(p.boosts||[],b=>num(b.cost));
const totalCost=p=>buyCost(p)+num(p.extra)+boostCost(p)+(p.sale?num(p.sale.fees):0);
const profitOf=p=>p.sale?num(p.sale.price)-totalCost(p):0;
const dts=p=>p.sale?daysBetween(parse(p.buy.date),parse(p.sale.date)):null;
const daysIn=p=>daysBetween(parse(p.buy?.date)||today(),today());
const nb=p=>(p.boosts||[]).length;
const label=p=>`${p.model||'iPhone'}${p.storage?' · '+p.storage:''}`;
function cuotasOf(p,draft){const b=draft||p.buy;if(!b||b.method!=='fin')return[];
  const n=Math.max(1,Math.min(36,Math.round(num(b.months))||3));const tot=num(b.total||b.price);const base=Math.floor(tot/n*100)/100;const first=parse(b.firstDue)||parse(b.date)||today();
  return Array.from({length:n},(_,i)=>({i,n,date:iso(addMonths(first,i)),amount:i===n-1?r2(tot-base*(n-1)):base,paid:!!(b.paid||[])[i],p}))}
const allCuotas=()=>phones.flatMap(p=>cuotasOf(p));
const soldAll=()=>phones.filter(p=>p.sale).sort((a,b)=>(b.sale.date||'').localeCompare(a.sale.date||''));
const unsold=()=>phones.filter(p=>!p.sale);
const stockValue=p=>buyCost(p)+num(p.extra)+boostCost(p);

/* ================= periodos ================= */
function range(mode,a){if(mode==='week'){const s=weekStart(a);return{s,e:addDays(s,7)}}
  if(mode==='month')return{s:new Date(a.getFullYear(),a.getMonth(),1),e:new Date(a.getFullYear(),a.getMonth()+1,1)};
  if(mode==='year')return{s:new Date(a.getFullYear(),0,1),e:new Date(a.getFullYear()+1,0,1)};return{s:new Date(1990,0,1),e:new Date(2200,0,1)}}
const shift=(mode,a,k)=>mode==='week'?addDays(a,7*k):mode==='month'?new Date(a.getFullYear(),a.getMonth()+k,1):mode==='year'?new Date(a.getFullYear()+k,0,1):a;
const inR=(str,r)=>{const d=parse(str);return!!d&&d>=r.s&&d<r.e};
const isCur=(mode,a)=>{const r=range(mode,a),t=today();return t>=r.s&&t<r.e};
function plabel(mode,a){const r=range(mode,a);if(mode==='week'){const l=addDays(r.e,-1);return`${r.s.getDate()} ${MES3[r.s.getMonth()]} – ${l.getDate()} ${MES3[l.getMonth()]}`}
  if(mode==='month')return cap(MES[r.s.getMonth()])+' '+r.s.getFullYear();if(mode==='year')return String(r.s.getFullYear());return'Desde el principio'}
function phrase(mode,a){const r=range(mode,a),cur=isCur(mode,a),ty=today().getFullYear();if(mode==='all')return'en total';
  if(mode==='week')return cur?'esta semana':`la semana del ${r.s.getDate()} de ${MES[r.s.getMonth()]}`;
  if(mode==='month')return cur?'este mes':`en ${MES[r.s.getMonth()]}${r.s.getFullYear()!==ty?' de '+r.s.getFullYear():''}`;return cur?'este año':'en '+r.s.getFullYear()}
const prevWord={week:'la semana anterior',month:'el mes anterior',year:'el año anterior'};
const DIA3=['lun','mar','mié','jue','vie','sáb','dom'];
const prevWordP={get week(){return`la semana pasada hasta el ${DIA3[(today().getDay()+6)%7]}`},get month(){return`el mes pasado a día ${today().getDate()}`},get year(){const t=today();return`el año pasado a ${t.getDate()} ${MES3[t.getMonth()]}`}};
function prevRange(mode,a){const r=range(mode,a),pr=range(mode,shift(mode,a,-1));if(!isCur(mode,a))return pr;const e=addDays(pr.s,daysBetween(r.s,today())+1);return{s:pr.s,e:e<pr.e?e:pr.e,partial:true}}
function stats(r){const L=phones.filter(p=>p.sale&&inR(p.sale.date,r));const profit=sum(L,profitOf),rev=sum(L,p=>num(p.sale.price));
  return{L,profit,rev,n:L.length,avg:L.length?profit/L.length:0,margin:rev?profit/rev:0,cost:sum(L,totalCost),boost:sum(phones,p=>sum((p.boosts||[]).filter(b=>inR(b.date,r)),b=>num(b.cost)))}}
function buckets(mode,a){const r=range(mode,a),out=[],t=today();
  if(mode==='week'){for(let i=0;i<7;i++){const s=addDays(r.s,i);out.push({s,e:addDays(s,1),lab:DIA[i],full:`${cap(DIAF[i])} ${s.getDate()} ${MES3[s.getMonth()]}`})}}
  else if(mode==='month'){const n=new Date(r.s.getFullYear(),r.s.getMonth()+1,0).getDate();for(let i=0;i<n;i++){const s=addDays(r.s,i);out.push({s,e:addDays(s,1),lab:String(i+1),full:`${cap(DIAF[(s.getDay()+6)%7])} ${i+1} ${MES3[s.getMonth()]}`})}}
  else if(mode==='year'){for(let i=0;i<12;i++){const s=new Date(r.s.getFullYear(),i,1);out.push({s,e:new Date(r.s.getFullYear(),i+1,1),lab:cap(MES3[i]),full:cap(MES[i])+' '+r.s.getFullYear()})}}
  else{const ds=phones.filter(p=>p.sale).map(p=>parse(p.sale.date)).filter(Boolean);const end=new Date(t.getFullYear(),t.getMonth()+1,1);
    let s0=ds.length?new Date(Math.min(...ds)):addMonths(t,-5);s0=new Date(s0.getFullYear(),s0.getMonth(),1);
    const m=(end.getFullYear()-s0.getFullYear())*12+end.getMonth()-s0.getMonth();if(m>24)s0=new Date(end.getFullYear(),end.getMonth()-24,1);if(m<6)s0=new Date(end.getFullYear(),end.getMonth()-6,1);
    for(let s=s0;s<end;s=new Date(s.getFullYear(),s.getMonth()+1,1))out.push({s,e:new Date(s.getFullYear(),s.getMonth()+1,1),lab:cap(MES3[s.getMonth()]),full:cap(MES[s.getMonth()])+' '+s.getFullYear()})}
  for(const b of out){const L=phones.filter(p=>p.sale&&inR(p.sale.date,b));b.v=sum(L,profitOf);b.rev=sum(L,p=>num(p.sale.price));b.cost=sum(L,totalCost);b.n=L.length;b.cur=t>=b.s&&t<b.e}
  return out}

/* ================= API (Supabase) ================= */
const AUTH={ok:false,email:''};
const SB_URL='https://ckfswopnqcimvpukhddh.supabase.co',SB_KEY='sb_publishable_WJgUYHYA-SZ4R8k7hMn7wQ_fTJh0XIi';
const sb=supabase.createClient(SB_URL,SB_KEY,{auth:{persistSession:true,autoRefreshToken:true,detectSessionInUrl:false,storageKey:'revendo-auth',
  lock:async(_name,_timeout,fn)=>await fn()}});
// Ninguna espera puede quedarse colgada: como mucho unos segundos
const TO=(p,ms=12000)=>Promise.race([p,new Promise((_,r)=>setTimeout(()=>r(Object.assign(new Error('Sin conexión'),{timeout:true})),ms))]);
const syncTxt={loading:'Conectando…',ok:'En la nube',saving:'Guardando…',err:'Sin conexión'};
function setSync(s){const el=$('#sync');el.dataset.s=s==='saving'?'loading':s;el.querySelector('span').textContent=syncTxt[s]||s;el.title=s==='err'?'No hay conexión con la nube. Revisa tu internet.':'Datos guardados en la nube (Supabase)'}
async function rpc(fn,args){let r;try{r=await TO(sb.rpc(fn,args),20000)}catch(x){const e=new Error('Sin conexión');e.status=0;throw e}
  const{data,error}=r;if(error){const net=!error.code&&/fetch|network|load failed/i.test(error.message||'');const e=new Error(net?'Sin conexión':(error.message||'Error'));
    e.status=net?0:/^(22|23|P0|25)/.test(error.code||'')?400:error.code==='42501'?403:/JWT|PGRST30/.test((error.code||'')+error.message)?401:500;e.code=error.code;e.detail=error.details;e.hint=error.hint;
    if(e.status===401||e.status===403)authLost();throw e}return data}
const qi=s=>'"'+String(s).replace(/"/g,'""')+'"';
// Misma interfaz que el antiguo servidor (/api/...), resuelta con funciones de la base de datos
async function api(path,opt={}){const m=(opt.method||'GET').toUpperCase(),body=opt.body?JSON.parse(opt.body):null,u=new URL(path,'https://x'),seg=u.pathname.split('/').filter(Boolean).map(decodeURIComponent);
  if(seg[0]==='phones'&&seg[1]==='bulk')return rpc('revendo_save_many',{p_list:body.phones});
  if(seg[0]==='phones'&&seg[1]&&m==='PUT')return rpc('revendo_save',{p_id:seg[1],p_doc:body});
  if(seg[0]==='phones'&&seg[1]&&m==='DELETE')return rpc('revendo_delete',{p_id:seg[1]});
  if(seg[0]==='settings'&&m==='PUT')return rpc('revendo_put_settings',{p_value:body});
  if(seg[0]==='demo')return rpc('revendo_delete_demo');
  if(seg[0]==='db'&&seg[1]==='schema')return rpc('revendo_db_schema');
  if(seg[0]==='db'&&seg[1]==='table'){const info=DB.info?.relations?DB.info:await rpc('revendo_db_schema');const rel=info.relations.find(r=>r.name===seg[2]);if(!rel)throw Object.assign(new Error('Esa tabla no existe'),{status:400});
    const lim=Math.max(1,Math.min(500,+u.searchParams.get('limit')||50)),off=Math.max(0,+u.searchParams.get('offset')||0),col=rel.columns.find(c=>c.name===u.searchParams.get('order'));
    const x=await rpc('revendo_db_query',{p_sql:`select * from public.${qi(rel.name)}${col?` order by ${qi(col.name)} ${u.searchParams.get('dir')==='desc'?'desc':'asc'} nulls last`:''} limit ${lim} offset ${off}`,p_write:false});
    const r=x.results[0];return{name:rel.name,kind:rel.kind,total:rel.rows,columns:rel.columns,fields:r.fields.map(f=>f.name),rows:r.rows}}
  throw new Error('Ruta desconocida: '+path)}
// Divide el texto de la consola en sentencias (respeta comillas, comentarios y $$)
function splitSQL(t){const out=[];let cur='',i=0,q=null;while(i<t.length){const c=t[i],n=t[i+1];
  if(q){cur+=c;if(q==='--'&&c==='\n')q=null;else if(q==='/*'&&c==='*'&&n==='/'){cur+=n;i++;q=null}else if((q==="'"||q==='"')&&c===q){if(n===q){cur+=n;i++}else q=null}else if(q.startsWith('$')&&t.startsWith(q,i)){cur+=q.slice(1);i+=q.length-1;q=null}i++;continue}
  if(c==='-'&&n==='-'){q='--';cur+=c}else if(c==='/'&&n==='*'){q='/*';cur+=c}else if(c==="'"||c==='"'){q=c;cur+=c}
  else if(c==='$'){const mm=t.slice(i).match(/^\$[A-Za-z_]*\$/);if(mm){q=mm[0];cur+=q;i+=q.length;continue}cur+=c}
  else if(c===';'){if(cur.trim())out.push(cur.trim());cur=''}else cur+=c;i++}
  if(cur.replace(/--[^\n]*|\/\*[\s\S]*?\*\//g,'').trim())out.push(cur.trim());return out}
async function sqlRun(sql){const j={ms:0,write:!!DB.write,results:[]};
  for(const st of splitSQL(sql)){try{const x=await rpc('revendo_db_query',{p_sql:st,p_write:!!DB.write});j.ms+=x.ms;j.results.push(...x.results)}
    catch(e){if(e.status===0)throw e;j.error=e.message;j.detail=e.detail;j.hint=e.hint;j.code=e.code;if(j.results.length)j.partial=true;break}}
  return j}
let pending=0;let chain=Promise.resolve();
function queue(fn){pending++;setSync('saving');chain=chain.then(fn).then(()=>{if(--pending===0)setSync('ok')},e=>{pending--;dbErr(e);if(!pending)reload()});return chain}
function clean(p){const o=JSON.parse(JSON.stringify(p));delete o.id;return o}
function upsertLocal(p){const i=phones.findIndex(x=>x.id===p.id);if(i>=0)phones[i]=p;else phones.push(p)}
function save(p){upsertLocal(p);render();const body=JSON.stringify(clean(p));return queue(()=>api('/phones/'+encodeURIComponent(p.id),{method:'PUT',body}))}
function removeP(id){phones=phones.filter(p=>p.id!==id);render();return queue(()=>api('/phones/'+encodeURIComponent(id),{method:'DELETE'}))}
function saveMany(L){L.forEach(upsertLocal);render();const body=JSON.stringify({phones:L.map(p=>({...clean(p),id:p.id}))});return queue(()=>api('/phones/bulk',{method:'POST',body}))}
function saveSettings(){const body=JSON.stringify(settings);return queue(()=>api('/settings',{method:'PUT',body}))}
function dbErr(e){setSync('err');toast(e?.status===400?('No se guardó: '+e.message):'No se pudo guardar. Revisa tu conexión a internet','err')}
async function reload(){if(!AUTH.ok)return;try{const d=await rpc('revendo_read');if(pending)return;phones=d.phones;settings={months:3,boosts:[],...d.settings};setSync('ok')}
  catch{setSync('err')}if(!loaded){loaded=true;render(true)}else if(scrim.hidden&&!MENU)render()}
addEventListener('focus',()=>{if(loaded&&!pending&&scrim.hidden&&!MENU)reload()});
document.addEventListener('visibilitychange',()=>{if(!document.hidden&&loaded&&!pending&&scrim.hidden&&!MENU)reload()});

/* ================= desplegables ================= */
let MENU=null;
function closeMenu(){if(!MENU)return;const m=MENU;MENU=null;m.el.classList.remove('on');m.scrim?.classList.remove('on');m.anchor?.setAttribute('aria-expanded','false');setTimeout(()=>{m.el.remove();m.scrim?.remove()},RM?0:220)}
function openMenu(anchor,cfg){
  if(MENU&&anchor&&MENU.anchor===anchor){closeMenu();return}
  closeMenu();const mobile=innerWidth<600&&!cfg.palette;
  const el=document.createElement('div');el.className='menu'+(mobile?' sheetm':'')+(cfg.palette?' palette':'');el.setAttribute('role','listbox');
  el.innerHTML=(cfg.search?`<div class="ms">${IC.search}<input placeholder="${esc(cfg.searchPh||'Buscar…')}" autocomplete="off" spellcheck="false" aria-label="Buscar"></div>`:'')+'<div class="ml"></div>';
  document.body.append(el);let scrimEl=null;
  if(mobile||cfg.palette){scrimEl=document.createElement('div');scrimEl.className='menu-scrim';document.body.insertBefore(scrimEl,el);scrimEl.addEventListener('pointerdown',e=>{e.preventDefault();closeMenu()})}
  const ml=el.querySelector('.ml'),inp=el.querySelector('input');let act=0,list=[];
  const hi=(scroll=true)=>{ml.querySelectorAll('.mi').forEach(b=>b.classList.toggle('act',+b.dataset.i===act));if(scroll)ml.querySelector('.mi.act')?.scrollIntoView({block:'nearest'})};
  const draw=()=>{const raw=(inp?.value||'').trim(),q=raw.toLowerCase();list=cfg.filter?cfg.filter(raw,cfg.items()):cfg.items().filter(i=>!q||(i.label+' '+(i.sub||'')+' '+(i.kw||'')+' '+(i.group||'')).toLowerCase().includes(q));
    if(cfg.custom&&q&&!list.some(i=>i.label.toLowerCase()===q))list.push({value:raw,label:`Usar «${raw}»`,icon:IC.plus,group:'Personalizado'});
    act=list.findIndex(i=>cfg.value!==undefined&&i.value===cfg.value&&!i.run);if(act<0||q)act=0;
    let h='',g=null;list.forEach((it,i)=>{if(it.group&&it.group!==g){g=it.group;h+=`<div class="mg">${esc(g)}</div>`}
      h+=`<button type="button" class="mi${it.danger?' dng':''}" role="option" data-i="${i}" aria-selected="${!it.run&&cfg.value!==undefined&&it.value===cfg.value}">${it.visual||(it.icon?`<span class="ico">${it.icon}</span>`:'')}<span class="mt"><span>${esc(it.label)}</span>${it.sub?`<small>${esc(it.sub)}</small>`:''}</span>${it.kbd?`<kbd>${esc(it.kbd)}</kbd>`:''}<svg class="ck" viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7.5"/></svg></button>`});
    ml.innerHTML=h||'<div class="none">Sin resultados</div>';hi(!q)};
  const pick=i=>{const it=list[i];if(!it)return;closeMenu();if(it.run)it.run();else cfg.onPick?.(it)};
  ml.addEventListener('click',e=>{const b=e.target.closest('.mi');if(b)pick(+b.dataset.i)});
  ml.addEventListener('pointermove',e=>{const b=e.target.closest('.mi');if(b&&+b.dataset.i!==act){act=+b.dataset.i;hi(false)}});
  el.addEventListener('keydown',e=>{if(e.key==='ArrowDown'){act=Math.min(list.length-1,act+1);hi();e.preventDefault()}else if(e.key==='ArrowUp'){act=Math.max(0,act-1);hi();e.preventDefault()}
    else if(e.key==='Enter'){pick(act);e.preventDefault()}else if(e.key==='Escape'){closeMenu();anchor?.focus();e.preventDefault();e.stopPropagation()}else if(e.key==='Tab')closeMenu()});
  inp?.addEventListener('input',draw);draw();
  if(!mobile&&!cfg.palette&&anchor){const r=anchor.getBoundingClientRect();const w=Math.max(r.width,cfg.width||250);el.style.width=Math.min(w,innerWidth-24)+'px';
    let left=cfg.alignRight?r.right-w:r.left;el.style.left=Math.max(12,Math.min(left,innerWidth-w-12))+'px';
    const below=innerHeight-r.bottom-16,above=r.top-16,mh=el.offsetHeight;
    if(below<Math.min(mh,260)&&above>below){el.classList.add('up');ml.style.maxHeight=Math.min(340,above-(el.offsetHeight-ml.offsetHeight)-8)+'px';el.style.top=(r.top-el.offsetHeight-8)+'px'}
    else{ml.style.maxHeight=Math.min(340,below-(el.offsetHeight-ml.offsetHeight)-8)+'px';el.style.top=(r.bottom+8)+'px'}}
  anchor?.setAttribute('aria-expanded','true');MENU={el,scrim:scrimEl,anchor};
  requestAnimationFrame(()=>{el.classList.add('on');scrimEl?.classList.add('on')});
  if(inp&&!mobile)inp.focus({preventScroll:true});else{el.tabIndex=-1;el.focus({preventScroll:true})}
}
document.addEventListener('pointerdown',e=>{if(MENU&&!MENU.el.contains(e.target)&&!MENU.anchor?.contains(e.target)&&!MENU.scrim)closeMenu()},true);
addEventListener('resize',()=>{if(MENU&&!MENU.scrim)closeMenu()});
document.addEventListener('scroll',e=>{if(MENU&&!MENU.scrim&&!MENU.el.contains(e.target))closeMenu()},true);
const DD=new Map();
function ddHTML(id){const o=DD.get(id);const it=o.items().find(i=>i.value===o.value);const lab=it?(o.short?.(it)||it.label):(o.value||'');const vis=o.visualFor?o.visualFor(o.value):(it?.visual||'');
  return`<button type="button" class="dd ${o.cls||''}" id="${id}" data-dd="${id}" aria-haspopup="listbox" aria-expanded="false"${o.aria?` aria-label="${esc(o.aria)}"`:''}><span class="dd-v">${o.value||!o.placeholder?vis:''}<span class="dd-l ${lab?'':'ph'}">${esc(lab||o.placeholder||'Elegir')}</span></span>${IC.chev}</button>`}
function dd(id,o){DD.set(id,o);return ddHTML(id)}
function ddRefresh(id,focus){const el=document.getElementById(id);if(!el)return;const t=document.createElement('div');t.innerHTML=ddHTML(id);const nb2=t.firstChild;el.replaceWith(nb2);if(focus)nb2.focus({preventScroll:true})}
const ddVal=id=>DD.get(id)?.value??'';
function openDD(id){const o=DD.get(id),btn=document.getElementById(id);openMenu(btn,{items:o.items,value:o.value,search:o.search,custom:o.custom,searchPh:o.searchPh,width:o.width,alignRight:o.alignRight,onPick:it=>{o.value=it.value;ddRefresh(id,true);o.onChange?.(it.value,it)}})}
const modelItems=()=>CAT.flatMap(([g,L])=>L.map(([m,c])=>({value:m,label:m,group:g,sub:c.map(x=>x[0]).slice(0,4).join(' · ')+(c.length>4?'…':''),visual:phoneArt(m,c[0][0],'mini-art')})));
function colorItems(model){const mi=modelInfo(model);const own=mi?mi.colors.map(([n])=>({value:n,label:n,group:`Colores del ${mi.name}`,visual:sw(model,n)})):[];
  const seen=new Set(own.map(i=>i.value.toLowerCase()));const rest=[...ALLC.values()].filter(([n])=>!seen.has(n.toLowerCase())).sort((a,b)=>a[0].localeCompare(b[0],'es')).map(([n])=>({value:n,label:n,group:own.length?'Otros colores':'Colores',visual:sw('',n)}));return[...own,...rest]}

/* ================= render ================= */
let lastView='',chartAnim=false;const chartRO=new ResizeObserver(()=>drawChart());
function render(force){if(!loaded)return;closeMenu();
  const v=ui.view,newView=v!==lastView,animate=!!force||newView;lastView=v;
  $$('#nav a').forEach(a=>{if(a.dataset.v===v)a.setAttribute('aria-current','page');else a.removeAttribute('aria-current')});
  const st=unsold().length;$('#b-stock').textContent=st||'';
  const t=today(),soon=addDays(t,4);const due=allCuotas().filter(c=>!c.paid&&parse(c.date)<soon);const over=due.filter(c=>parse(c.date)<t);
  $('#b-cuotas').textContent=due.length||'';$('#b-cuotas').classList.toggle('hot',over.length>0);document.title=(due.length?`(${due.length}) `:'')+'Revendo';
  if(v==='datos'&&!newView&&force!==true&&$('#db-pane'))return;
  const V={resumen:vResumen,stock:vStock,ventas:vVentas,cuotas:vCuotas,contabilidad:vConta,datos:vDatos}[v]||vResumen;
  document.body.dataset.view=v;const el=$('#view');const y=scrollY;el.innerHTML=(phones.some(p=>p.demo)?`<div class="demo"><span>Estás viendo <b>datos de ejemplo</b>.</span><button class="btn sm" data-act="demo-off">Quitar</button></div>`:'')+V();
  el.classList.toggle('enter',animate&&!RM);$$('#view>*,.dash>*').forEach((c,i)=>c.style.setProperty('--d',i));
  if(newView||force===true)scrollTo(0,0);else scrollTo(0,y);
  chartRO.disconnect();const fig=$('#chart');if(fig){chartAnim=chartAnim||animate;chartRO.observe(fig)}
  if(v==='ventas')fillVentas();if(v==='datos')mountDatos();if(animate)countUp()}
function countUp(){if(RM)return;$$('[data-count]').forEach(el=>{const to=Number(el.dataset.count)||0,fmt=el.dataset.fmt;const t0=performance.now(),d=900;
  // cuenta hacia arriba sin pasarse nunca: con céntimos si la cifra los tiene, y termina en la cifra exacta
  const cents=!Number.isInteger(r2(to)),tr=x=>cents?Math.trunc(x*100)/100:Math.trunc(x),fx=x=>{const v=tr(x),a=Math.abs(v),m=(cents?F2:F0).format(a);return fmt==='signed'?(v>0?'+':v<0?'−':'')+m:m},
    fr=x=>fmt==='int'?String(Math.trunc(x)):fx(x),f=x=>fmt==='int'?String(Math.round(x)):fmt==='signed'?signed(x):money(x);
  const step=now=>{const k=Math.min(1,(now-t0)/d),e=1-Math.pow(1-k,4);el.textContent=fr(to*e);if(k<1)requestAnimationFrame(step);else el.textContent=f(to)};requestAnimationFrame(step)})}
function deltaHTML(a,b,w,inv){if(b===null||b===undefined)return'';if(!b&&!a)return'';if(!b)return`<span class="delta up">${IC.trendUp}nuevo</span>`;const p=Math.round((a-b)/Math.abs(b)*100);const up=p>=0;return`<span class="delta ${up!==!!inv?'up':'dn'}">${up?IC.trendUp:IC.trendDn}${p>=0?'+':''}${p}%</span>`}

/* ----- Resumen ----- */
let chartData=[];
function vResumen(){
  if(!phones.length)return`<div class="card empty">${phoneArt('iPhone 17 Pro','Naranja cósmico')}<h2>Empieza a llevar las cuentas de tus iPhones</h2><p>Añade el primer móvil que hayas comprado. Cuando lo vendas, verás aquí tu beneficio por semana, mes y año.</p><div class="acts"><button class="btn acc" data-act="new">${IC.plus}Añadir mi primer iPhone</button><button class="btn soft" data-act="demo-on">Ver con datos de ejemplo</button></div></div>`;
  const r=range(ui.mode,ui.anchor),S=stats(r),PR=ui.mode==='all'?null:prevRange(ui.mode,ui.anchor),P=PR?stats(PR):null,w=PR?.partial?prevWordP[ui.mode]:prevWord[ui.mode];
  const ph=phrase(ui.mode,ui.anchor),st=unsold(),capi=sum(st,stockValue);
  const h1=S.n?(S.profit>=0?`Has ganado <em>${esc(money0(S.profit))}</em> ${ph}`:`Vas en negativo ${ph}: <em>${esc(signed0(S.profit))}</em>`):`Sin ventas ${ph} todavía`;
  const sub=S.n?`${S.n} ${pl(S.n,'iPhone vendido','iPhones vendidos')} · ${money0(S.rev)} en ventas · ${st.length} en stock`:`Tienes ${st.length} ${pl(st.length,'iPhone','iPhones')} en stock por valor de ${money0(capi)}`;
  chartData=buckets(ui.mode,ui.anchor);
  const tabs=['week','month','year','all'].map((m,i)=>`<button data-act="mode" data-m="${m}" aria-pressed="${ui.mode===m}">${['Semana','Mes','Año','Todo'][i]}</button>`).join('');
  const nav=ui.mode==='all'?'':`<button class="btn icon sm" data-act="prev" aria-label="Periodo anterior">${IC.left}</button><span class="plabel">${plabel(ui.mode,ui.anchor)}</span><button class="btn icon sm" data-act="next" aria-label="Periodo siguiente">${IC.right}</button>${isCur(ui.mode,ui.anchor)?'':'<button class="btn sm" data-act="now">Hoy</button>'}`;
  return`<div class="view-h"><div><h1>${h1}</h1><p>${esc(sub)}</p></div><div class="pnav"><div class="tabs" role="group" aria-label="Periodo">${tabs}</div>${nav}<button class="btn icon sm soft" id="exp-btn" data-act="export" aria-label="Exportar estadísticas" title="Exportar estadísticas">${IC.up}</button></div></div>
  <div class="dash">
    ${kpiProfit(S,P,w)}${kpiSold(S,P,w)}${kpiRev(S,P,w)}
    <div class="side-col">${cardDonut(S)}${cardBoost(S)}${cardCuotas()}</div>
    <div class="card span3"><div class="card-h"><h2>Beneficio y costes</h2><div class="legend"><span><i style="background:var(--ink)"></i>Beneficio</span><span><i style="background:repeating-linear-gradient(45deg,var(--ink) 0 1.5px,transparent 1.5px 3.5px);border:1px solid var(--ink)"></i>Coste</span><span><i style="background:var(--acc)"></i>Pérdida</span></div></div><div class="fig" id="chart"><svg></svg><div class="tip" id="tip"></div></div></div>
    ${cardStockTable(st)}
  </div>`}
function kpiProfit(S,P,w){const B=chartData,n=B.length;const curI=B.findIndex(b=>b.cur);const lim=curI>=0?curI:n-1;let acc=0;const pts=B.slice(0,lim+1).map(b=>acc+=b.v);
  const mx=Math.max(0,...pts),mn=Math.min(0,...pts);const X=k=>k/n*100,Y=v=>36+(1-(v-mn)/((mx-mn)||1))*58;
  const P0=[[0,Y(0)],...pts.map((v,i)=>[X(i+1),Y(v)])];let d=`M${P0[0][0]} ${P0[0][1]}`;
  for(let i=1;i<P0.length;i++){const[px,py]=P0[i-1],[x,y]=P0[i],cx=(px+x)/2;d+=` C${cx} ${py} ${cx} ${y} ${x} ${y}`}
  const[xc,yc]=P0[P0.length-1];const area=`${d} L${xc} 100 L0 100 Z`;
  const grid=Array.from({length:9},(_,k)=>`<line class="gl" x1="${k/8*100}" x2="${k/8*100}" y1="0" y2="100" vector-effect="non-scaling-stroke"/>`).join('');
  const L=ui.mode==='month'?[0,Math.round(n*.25),Math.round(n*.5),Math.round(n*.75),n-1]:ui.mode==='year'?[0,3,6,9,11]:ui.mode==='week'?[0,2,4,6]:[0,Math.round((n-1)/3),Math.round((n-1)*2/3),n-1];
  const labs=[...new Set(L)].map(i=>`<span>${esc(ui.mode==='month'?B[i].lab+' '+MES3[B[i].s.getMonth()]:B[i].lab)}</span>`).join('');
  const al=xc<20?' al':xc>80?' ar':'';
  return`<div class="card kpi dk"><div class="l">Beneficio neto</div><div class="v"><b data-count="${r2(S.profit)}" data-fmt="signed">${signed0(S.profit)}</b>${P?deltaHTML(S.profit,P.profit,w):''}</div><div class="sub">${P?`${signed0(P.profit)} ${esc(w)}`:'Desde tu primera venta'}</div>
  <div class="vis"><div class="spark"><svg viewBox="0 0 100 100" preserveAspectRatio="none"><defs><linearGradient id="sga" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fff" stop-opacity=".22"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient></defs>${grid}<path d="${area}" fill="url(#sga)"/>${xc<99?`<line class="dl" x1="${xc}" x2="100" y1="${yc}" y2="${yc}" vector-effect="non-scaling-stroke"/>`:''}<path class="ln" d="${d}" vector-effect="non-scaling-stroke"/></svg><span class="vl" style="left:${xc}%;top:${yc}%"></span><span class="mk" style="left:${xc}%;top:${yc}%"></span><span class="pill${al}" style="left:${xc}%;top:${yc}%">${esc(signed0(pts[pts.length-1]??0))}</span></div><div class="axis">${labs}</div></div></div>`}
function kpiSold(S,P,w){const c=S.L.filter(p=>p.buy.method!=='fin').length,f=S.n-c;const pc=S.n?Math.round(c/S.n*100):50,pf=100-pc;
  return`<div class="card kpi or"><div class="l">iPhones vendidos</div><div class="v"><b data-count="${S.n}" data-fmt="int">${S.n}</b>${P?deltaHTML(S.n,P.n,w):''}</div><div class="sub">${P?`${P.n} ${esc(w)}`:`${unsold().length} en stock ahora`}</div>
  <div class="vis"><div class="split"><div class="a" style="flex:${Math.max(pc,18)}">${S.n?pc:'—'}<small>${S.n?'%':''}</small></div><div class="b" style="flex:${Math.max(pf,18)}">${S.n?pf:'—'}<small>${S.n?'%':''}</small></div></div><div class="split-l"><span><i></i>De golpe</span><span><i></i>Financiados</span></div></div></div>`}
function kpiRev(S,P,w){const v=[0,0,0,0,0,0,0];S.L.forEach(p=>{const d=parse(p.sale.date);v[(d.getDay()+6)%7]+=num(p.sale.price)});const mx=Math.max(...v);const best=mx?v.indexOf(mx):-1;
  const cols=v.map((x,i)=>{const f=mx?Math.round(x/mx*8):0;return`<div class="col${i===best?' best':''}">${Array.from({length:8},(_,j)=>`<i class="${8-j<=f?'f':''}"></i>`).join('')}${i===best?`<span class="pill dk" style="left:50%;top:${(8-f)/8*100}%">${esc(money0(x))}</span>`:''}</div>`}).join('');
  return`<div class="card kpi gr"><div class="l">Ingresos<span class="chip">Margen ${Math.round(S.margin*100)}%</span></div><div class="v"><b data-count="${r2(S.rev)}">${money0(S.rev)}</b>${P?deltaHTML(S.rev,P.rev,w):''}</div><div class="sub">${P?`${money0(P.rev)} ${esc(w)}`:'Total vendido'}</div>
  <div class="vis"><div class="heat">${cols}</div><div class="axis">${DIA.map(d=>`<span>${d}</span>`).join('')}</div></div></div>`}
let donutData=null;
function cardDonut(S){const base=S.n?S.L:soldAll();const hist=!S.n&&base.length;const units=ui.donut==='units',key=units?'n':'v';const by={};
  base.forEach(p=>{const k=(p.model||'iPhone').replace(/^iPhone /,'');(by[k]??={n:0,v:0});by[k].n++;by[k].v+=profitOf(p)});
  let E=Object.entries(by).map(([k,o])=>({k,n:o.n,v:o.v})).sort((a,b)=>b[key]-a[key]);if(E.length>5){const rest=E.slice(4);E=E.slice(0,4);E.push({k:'Otros',n:sum(rest,x=>x.n),v:sum(rest,x=>x.v),other:true})}
  const cols=['var(--acc)','var(--ink)','var(--c3)','var(--c4)','var(--mute2)'];const pos=E.map(x=>Math.max(0,x[key]));const tot=sum(pos,x=>x);
  const fmt=v=>units?`${v} ${pl(v,'ud.','uds.')}`:signed0(v);const totAll=units?sum(E,x=>x.n):sum(E,x=>x.v);
  donutData={E,units,fmt,tot,totAll,pos,label:units?'iPhones vendidos':'beneficio total'};
  const R=72,C=2*Math.PI*R,gap=E.length>1?4:0;let off=0;
  const segs=tot>0?E.map((x,i)=>{const f=pos[i]/tot;if(f<=0)return'';const len=Math.max(.5,f*C-gap);const c=`<circle class="dseg" data-i="${i}" r="${R}" cx="100" cy="100" fill="none" stroke="${cols[i]}" stroke-width="30" stroke-dasharray="${len.toFixed(2)} ${(C-len).toFixed(2)}" stroke-dashoffset="${(-off).toFixed(2)}" style="--i:${i}"><title>${esc(x.k)}</title></circle>`;off+=f*C;return c}).join(''):'';
  const list=E.map((x,i)=>`<div class="dl" data-i="${i}"><i style="background:${cols[i]}"></i><span>${esc(x.k)}</span><b class="${!units&&x.v<0?'negc':''}">${esc(fmt(units?x.n:x.v))}</b><em>${tot?Math.round(pos[i]/tot*100):0}%</em></div>`).join('');
  return`<div class="card donutc"><div class="card-h"><h2>Por modelo</h2>${hist?'<span class="chip">Histórico</span>':''}</div>
  <div class="donut"><svg viewBox="0 0 200 200"><circle r="${R}" cx="100" cy="100" fill="none" stroke="var(--panel2)" stroke-width="30"/><g transform="rotate(-90 100 100)">${segs}</g></svg><div class="dc"><b id="dc-v">${esc(fmt(totAll))}</b><span id="dc-l">${tot?donutData.label:'Aún no hay ventas'}</span></div></div>
  <div class="dlist">${list}</div>
  <div class="tabs full on-panel"><button data-act="donut" data-k="profit" aria-pressed="${!units}">Beneficio</button><button data-act="donut" data-k="units" aria-pressed="${units}">Unidades</button></div></div>`}
function donutHover(i){const c=$('.donutc');if(!c||!donutData)return;const d=donutData;c.classList.toggle('hov',i!==null);$$('.donutc [data-i]').forEach(el=>el.classList.toggle('hl',+el.dataset.i===i));
  if(i===null){$('#dc-v').textContent=d.fmt(d.totAll);$('#dc-l').textContent=d.tot?d.label:'Aún no hay ventas';return}
  const x=d.E[i];$('#dc-v').textContent=d.fmt(d.units?x.n:x.v);$('#dc-l').textContent=`${x.other?'Otros modelos':x.k} · ${d.tot?Math.round(d.pos[i]/d.tot*100):0}%`}
document.addEventListener('pointerover',e=>{const t=e.target.closest?.('.donutc [data-i]');if(t)donutHover(+t.dataset.i);else if(e.target.closest?.('.donutc')===null&&$('.donutc.hov'))donutHover(null)});
document.addEventListener('pointerout',e=>{if(e.target.closest?.('.donutc [data-i]')&&!e.relatedTarget?.closest?.('.donutc [data-i]'))donutHover(null)});
function cardBoost(S){const bset=S.n>=2?S.L:soldAll();const W=bset.filter(p=>nb(p)>0),WO=bset.filter(p=>!nb(p));const avg=(a,f)=>a.length?sum(a,f)/a.length:null;
  const dW=avg(W,dts),dWO=avg(WO,dts),pW=avg(W,profitOf),pWO=avg(WO,profitOf);const md=Math.max(dW||0,dWO||0,1),mp=Math.max(pW||0,pWO||0,1);
  const bar=(v,m,lab,i,acc)=>v===null?`<div class="vb"><b class="nd" style="bottom:0">sin datos</b></div>`:`<div class="vb"><b style="bottom:${Math.max(2,v/m*100)}%">${lab}</b><i class="${acc?'acc':''}" style="height:${Math.max(2,v/m*100)}%;--i:${i}"></i></div>`;
  let verdict='Cuando vendas móviles destacados y sin destacar, aquí verás si te compensa.';
  if(dW!==null&&dWO!==null){const diff=Math.round(dWO-dW);verdict=diff>0?`Destacando vendes <b>${diff} ${pl(diff,'día','días')} antes</b>`:diff<0?`Los destacados tardan <b>${-diff} ${pl(-diff,'día','días')} más</b>`:'Destacar no cambia el tiempo de venta';
    const dp=r2(pW-pWO);verdict+=dp>=0?` y ganas <b>${money0(dp)} más</b> por móvil, ya contando lo que cuesta.`:` pero ganas <b>${money0(-dp)} menos</b> por móvil al pagar el destacado.`}
  return`<div class="card"><div class="card-h"><h2>¿Compensa destacar?</h2></div>
  <div class="vgroups"><div class="vg"><div class="vbars">${bar(dW,md,Math.round(dW)+' d',0,true)}${bar(dWO,md,Math.round(dWO)+' d',1)}</div><span>Días hasta vender</span></div><div class="vg"><div class="vbars">${bar(pW,mp,money0(pW),2,true)}${bar(pWO,mp,money0(pWO),3)}</div><span>Beneficio medio</span></div></div>
  <div class="legend-wrap" style="margin:12px 0 0"><span><i style="background:var(--acc)"></i>Destacados</span><span><i style="background:var(--ink)"></i>Sin destacar</span></div><p class="verdict">${verdict}</p></div>`}
function cardCuotas(){const t=today();const cu=allCuotas().filter(c=>!c.paid).sort((a,b)=>a.date.localeCompare(b.date));
  return`<div class="card"><div class="card-h"><h2>Cuotas</h2><a class="ic" href="#cuotas" aria-label="Ver cuotas">${IC.arrow}</a></div><div class="kpi" style="min-height:0;padding:0;box-shadow:none"><div class="v" style="margin-top:0"><b style="font-size:34px">${money(sum(cu,c=>c.amount))}</b></div><div class="sub mute">${cu.length} ${pl(cu.length,'cuota','cuotas')} por pagar</div></div>
  <div style="margin-top:12px">${cu.slice(0,3).map(c=>`<div class="cuota"><button class="check" data-act="pay" data-id="${esc(c.p.id)}" data-i="${c.i}" aria-label="Marcar como pagada">${IC.check}</button><div><b style="font-weight:500">${esc(String(c.p.model).replace(/^iPhone /,''))}</b><div class="small ${parse(c.date)<t?'negc':'mute'}">${c.i+1}/${c.n} · ${fmtD(c.date)}</div></div><div class="amt"><b>${m2(c.amount)}</b></div></div>`).join('')||'<p class="mute small" style="margin:0">Todo pagado.</p>'}</div></div>`}
function cardStockTable(st){const L=[...st].sort((a,b)=>(a.buy.date||'').localeCompare(b.buy.date||'')).slice(0,6);
  return`<div class="card span3"><div class="card-h"><h2>En stock</h2><span class="mute small">${st.length} ${pl(st.length,'iPhone','iPhones')} · ${money0(sum(st,stockValue))} invertidos</span><a class="ic" href="#stock" aria-label="Ver stock">${IC.arrow}</a></div>
  ${L.length?`<div class="scroll"><table class="tbl stack"><thead><tr><th>iPhone</th><th class="r">Días</th><th class="r">Coste</th><th class="r">Anuncio</th><th class="r">Ganarías</th><th class="r">Destacado</th></tr></thead><tbody>${L.map(p=>{const ask=num(p.askPrice),est=ask?ask-stockValue(p):null,d=daysIn(p);
    return`<tr class="click" data-act="edit" data-id="${esc(p.id)}"><td>${itemCell(p)}</td><td class="r n"><span class="chip ${d>45?'neg':d>25?'warn':''}">${d} d</span></td><td class="r n hide-m">${m2(stockValue(p))}</td><td class="r n hide-m">${ask?m2(ask):'—'}</td><td class="r n"><b class="${est===null?'':est<0?'negc':'pos'}" style="font-weight:500">${est===null?'—':s2(est)}</b></td><td class="r hide-m">${nb(p)?`<span class="chip acc">${IC.bolt}${nb(p)}</span>`:'<span class="mute">—</span>'}</td></tr>`}).join('')}</tbody></table></div>`:'<p class="mute" style="margin:0">No tienes nada en stock.</p>'}</div>`}
const itemCell=p=>`<div class="item"><span class="art">${phoneArt(p.model,p.color,'mini-art" style="width:30px;height:52px')}</span><div><b>${esc(label(p))}</b><small>${esc([p.color,p.grade].filter(Boolean).join(' · '))}${(p.buy.includes||[]).length?` · con ${esc(inclLabel(p.buy.includes).join(', ').toLowerCase())}`:''}</small></div></div>`;
function nice(x){if(!(x>0))return 25;const p=Math.pow(10,Math.floor(Math.log10(x))),f=x/p;return(f<=1?1:f<=2?2:f<=2.5?2.5:f<=5?5:10)*p}
function drawChart(){const fig=$('#chart');if(!fig)return;const svg=fig.querySelector('svg');const W=svg.clientWidth,H=svg.clientHeight;if(!W||!H)return;
  const B=chartData,anim=chartAnim&&!RM;chartAnim=false;const narrow=W<560;
  const pL=4,pR=4,pT=34,pB=30,iw=W-pL-pR,ih=H-pT-pB;const mx=Math.max(1,...B.map(b=>Math.max(b.rev,b.cost))),mn=Math.min(0,...B.map(b=>b.v<0?b.v:0));
  const y=v=>pT+(mx-v)/(mx-mn)*ih,y0=y(0);const bw=iw/B.length,w=Math.max(3,Math.min(narrow?16:22,bw*.42));const big=B.length<=12&&!narrow;let s=`<defs><pattern id="hz" patternUnits="userSpaceOnUse" width="6" height="6" patternTransform="rotate(45)"><line class="h-ln" x1="0" y1="0" x2="0" y2="6"/></pattern><pattern id="hza" patternUnits="userSpaceOnUse" width="6" height="6" patternTransform="rotate(45)"><line class="h-ln acc" x1="0" y1="0" x2="0" y2="6"/></pattern></defs>`;
  [.25,.5,.75,1].forEach(f=>{const yy=pT+ih*(1-f)*(mx/(mx-mn));s+=`<line class="gl" x1="${pL}" x2="${W-pR}" y1="${yy}" y2="${yy}"/>`});
  s+=`<line class="base" x1="${pL}" x2="${W-pR}" y1="${y0}" y2="${y0}"/>`;
  const k=Math.max(1,Math.ceil(B.length/Math.floor(iw/(narrow?34:44))));
  B.forEach((b,i)=>{const cx=pL+bw*i+bw/2;let g='';
    if(b.rev>0||b.cost>0){
      if(big&&b.cur&&b.rev>0){const bwB=Math.max(56,Math.min(bw*.9,150)),x=cx-bwB/2,top=y(Math.max(b.rev,b.cost)),pf=Math.max(0,b.v),ph=y0-y(pf);const mpc=b.rev?Math.round(Math.max(0,b.v)/b.rev*100):0;
        const bh=Math.max(0,y0-top-ph);g+=`<rect class="b-box" x="${x}" y="${top}" width="${bwB}" height="${bh}" rx="6"/>${bh>40?`<text x="${x+9}" y="${top+19}" style="fill:var(--ink);font-weight:600">${100-mpc}%</text><text x="${x+9}" y="${top+34}" style="font-size:11.5px">coste</text>`:''}`;
        if(ph>0)g+=`<rect class="b-acc" x="${x}" y="${y0-ph}" width="${bwB}" height="${ph}" rx="6"/>${ph>40?`<text x="${x+9}" y="${y0-ph+19}" style="fill:#fff;font-weight:600">${mpc}%</text><text x="${x+9}" y="${y0-ph+34}" style="fill:#fff;font-size:11.5px">beneficio</text>`:`<text x="${x+bwB/2}" y="${top-8}" text-anchor="middle" style="fill:var(--acc);font-weight:600">${mpc}% benef.</text>`}`}
      else{const x=cx-w/2;const tot=Math.max(b.rev,b.cost);if(b.v>=0){const ph=y0-y(b.v),th=y0-y(tot);g+=`<rect x="${x}" y="${y0-th}" width="${w}" height="${Math.max(0,th-ph)}" fill="url(#hz)" rx="2"/>`;if(ph>0)g+=`<rect class="b-ink" x="${x}" y="${y0-ph}" width="${w}" height="${ph}" rx="2"/>`}
        else{const th=y0-y(b.rev);g+=`<rect x="${x}" y="${y0-th}" width="${w}" height="${th}" fill="url(#hz)" rx="2"/><rect class="b-acc" x="${x}" y="${y0}" width="${w}" height="${y(b.v)-y0}" rx="2"/>`}}}
    else g+=`<rect x="${cx-w/2}" y="${y0-2}" width="${w}" height="2" rx="1" style="fill:var(--line2)"/>`;
    s+=`<g class="bar${anim?' a':''}" data-i="${i}" style="--i:${i}">${g}</g>`;
    if(i%k===0||b.cur)s+=`<text x="${cx}" y="${H-6}" text-anchor="middle"${b.cur?' style="fill:var(--ink);font-weight:600"':''}>${esc(b.lab)}</text>`});
  s+=`<rect id="hit" x="0" y="0" width="${W}" height="${H}" fill="transparent"/>`;svg.innerHTML=s;const tip=$('#tip');
  svg.querySelector('#hit').onpointermove=e=>{const rc=svg.getBoundingClientRect();const i=Math.max(0,Math.min(B.length-1,Math.floor((e.clientX-rc.left-pL)/bw)));const b=B[i];
    fig.classList.add('hovering');svg.querySelectorAll('.hov').forEach(n=>n.classList.remove('hov'));svg.querySelector(`.bar[data-i="${i}"]`)?.classList.add('hov');
    tip.innerHTML=`<b>${esc(b.full)}</b>`+(b.n?`<div><i class="${b.v<0?'acc':''}"></i>Beneficio ${esc(signed(b.v))}</div><div><i class="h"></i>Coste ${esc(money(b.cost))}</div><div style="opacity:.7">${b.n} ${pl(b.n,'venta','ventas')} · ${esc(money(b.rev))}</div>`:'<div style="opacity:.7">Sin ventas</div>');
    tip.style.left=Math.max(90,Math.min(W-90,pL+bw*i+bw/2))+'px';tip.style.top=Math.max(70,y(Math.max(b.rev,b.cost,0)))+'px';tip.classList.add('on')};
  svg.querySelector('#hit').onpointerleave=()=>{tip.classList.remove('on');fig.classList.remove('hovering');svg.querySelectorAll('.hov').forEach(n=>n.classList.remove('hov'))}}

/* ----- tablas de ventas ----- */
function salesTable(L,foot){if(!L.length)return'<div class="empty" style="padding:34px"><h2 style="font-size:22px">Aún no hay ventas</h2></div>';
  return`<div class="scroll"><table class="tbl stack"><thead><tr><th>iPhone</th><th>Vendido</th><th class="r">Coste total</th><th class="r">Venta</th><th>Con</th><th class="r">Días</th><th class="r">Beneficio</th></tr></thead><tbody>${L.map(p=>{const pr=profitOf(p);const inc=inclLabel(p.sale.includes);
    return`<tr class="click" data-act="edit" data-id="${esc(p.id)}"><td>${itemCell(p)}</td><td class="n mute">${fmtD(p.sale.date)}<br><span class="small">${p.buy.method==='fin'?'Financiado':'De golpe'}${nb(p)?` · <span class="bz">${IC.bolt}${nb(p)}</span>`:''}</span></td><td class="r n hide-m">${m2(totalCost(p))}</td><td class="r n hide-m">${m2(p.sale.price)}</td><td class="hide-m">${inc.length?`<div class="chips">${inc.map(x=>`<span class="chip">${esc(x)}</span>`).join('')}</div>`:'<span class="mute">Solo el iPhone</span>'}</td><td class="r n hide-m">${dts(p)} d</td><td class="r n"><b class="${pr<0?'negc':'pos'}" style="font-weight:500;font-size:16px">${s2(pr)}</b></td></tr>`}).join('')}</tbody>
  ${foot?`<tfoot><tr><td>${L.length} ${pl(L.length,'venta','ventas')}</td><td></td><td class="r n hide-m">${m2(sum(L,totalCost))}</td><td class="r n hide-m">${m2(sum(L,p=>num(p.sale.price)))}</td><td class="hide-m"></td><td class="r n hide-m">${Math.round(sum(L,dts)/L.length)} d</td><td class="r n">${s2(sum(L,profitOf))}</td></tr></tfoot>`:''}</table></div>`}

/* ----- Stock ----- */
const viewToggle=(act,cur)=>`<div class="tabs vt" role="group" aria-label="Vista"><button data-act="${act}" data-k="cards" aria-pressed="${cur==='cards'}" aria-label="Tarjetas" title="Tarjetas">${IC.gridI}<span>Tarjetas</span></button><button data-act="${act}" data-k="list" aria-pressed="${cur==='list'}" aria-label="Lista" title="Lista">${IC.listI}<span>Lista</span></button></div>`;
function vStock(){const st=unsold();const capi=sum(st,stockValue);
  let L=st.filter(p=>ui.sf==='all'||(ui.sf==='listed'&&p.listed)||(ui.sf==='unlisted'&&!p.listed)||(ui.sf==='boost'&&nb(p)));
  L.sort(ui.ss==='old'?(a,b)=>(a.buy.date||'').localeCompare(b.buy.date||''):ui.ss==='new'?(a,b)=>(b.buy.date||'').localeCompare(a.buy.date||''):ui.ss==='cost'?(a,b)=>stockValue(b)-stockValue(a):(a,b)=>(num(b.askPrice)-stockValue(b))-(num(a.askPrice)-stockValue(a)));
  const avgD=st.length?Math.round(sum(st,daysIn)/st.length):0;
  const fl=[['all','Todos'],['unlisted','Sin publicar'],['listed','Publicados'],['boost','Destacados']].map(([k,l])=>`<button data-act="sf" data-k="${k}" aria-pressed="${ui.sf===k}">${l}</button>`).join('');
  const sortDD=dd('ss',{cls:'pillish',aria:'Ordenar',width:250,value:ui.ss,items:()=>[{value:'old',label:'Más tiempo en stock',icon:IC.clock},{value:'new',label:'Comprados hace poco',icon:IC.plus},{value:'cost',label:'Mayor inversión',icon:IC.card},{value:'gain',label:'Más beneficio esperado',icon:IC.trendUp}],visualFor:()=>'',short:i=>'Orden: '+i.label.toLowerCase(),onChange:v=>{ui.ss=v;render()}});
  const viewDD=viewToggle('sv',ui.sv);
  return`<div class="view-h"><div><h1>${st.length} ${pl(st.length,'iPhone','iPhones')} esperando comprador</h1><p>${money0(capi)} invertidos · ${avgD} días de media en stock</p></div></div>
  <div class="toolbar tb-stock"><div class="tabs chipsrow" role="group" aria-label="Filtrar">${fl}</div><span class="sp"></span><div class="tb-row">${sortDD}${viewDD}</div></div>
  ${!L.length?`<div class="card empty">${phoneArt('iPhone 15','Rosa')}<h2>${st.length?'Nada con este filtro':'No tienes iPhones en stock'}</h2><p>${st.length?'Prueba con otro filtro.':'Cuando compres uno, añádelo para saber cuánto te cuesta y cuánto ganas.'}</p>${st.length?'':`<div class="acts"><button class="btn acc" data-act="new">${IC.plus}Añadir iPhone</button></div>`}</div>`
  :ui.sv==='list'?`<div class="card">${stockList(L)}</div>`:`<div class="grid">${L.map(stockCard).join('')}</div>`}`}
function stockCard(p,i){const d=daysIn(p),c=stockValue(p),cu=cuotasOf(p),paid=cu.filter(x=>x.paid).length,ask=num(p.askPrice),est=ask?ask-c:null;const inc=inclLabel(p.buy.includes);
  return`<article class="pc" style="--i:${i}"><button class="ph" data-act="edit" data-id="${esc(p.id)}" aria-label="Editar ${esc(label(p))}">${phoneArt(p.model,p.color)}<span class="tl"><span class="chip ${d>45?'neg':d>25?'warn':''}">${IC.clock}${d} ${pl(d,'día','días')}</span>${p.listed?'<span class="chip acc">Publicado</span>':''}</span></button><button class="btn icon sm more" data-act="more" data-id="${esc(p.id)}" aria-label="Más acciones">${IC.dots}</button>
  <div class="body"><div><h3>${esc(label(p))}</h3><div class="meta">${esc([p.color,p.grade,p.battery?p.battery+' % batería':''].filter(Boolean).join(' · '))||'&nbsp;'}</div></div>
  <div class="chips">${p.buy.method==='fin'?`<span class="chip warn">${IC.card}Cuotas ${paid}/${cu.length}</span>`:'<span class="chip">De golpe</span>'}${nb(p)?`<span class="chip acc">${IC.bolt}${nb(p)}</span>`:''}${inc.map(x=>`<span class="chip">${esc(x)}</span>`).join('')}</div>
  <div class="money"><div><span>Coste</span><b>${money0(c)}</b></div><div><span>Anuncio</span><b>${ask?money0(ask):'—'}</b></div><div><span>Ganarías</span><b class="${est===null?'':est<0?'negc':'pos'}">${est===null?'—':signed0(est)}</b></div></div>
  <div class="acts"><button class="btn soft boost-btn" data-act="boost" data-id="${esc(p.id)}">${IC.bolt}Destacar</button><button class="btn pri" data-act="sell" data-id="${esc(p.id)}">${IC.tag}Vendido</button></div></div></article>`}
function stockList(L){return`<div class="scroll"><table class="tbl stack"><thead><tr><th>iPhone</th><th>Compra</th><th class="r">Días</th><th class="r">Coste</th><th class="r">Anuncio</th><th class="r">Ganarías</th><th></th></tr></thead><tbody>${L.map(p=>{const ask=num(p.askPrice),est=ask?ask-stockValue(p):null,d=daysIn(p);
  return`<tr class="click" data-act="edit" data-id="${esc(p.id)}"><td>${itemCell(p)}</td><td class="mute small hide-m">${fmtD(p.buy.date)}<br>${p.buy.method==='fin'?'Financiado':'De golpe'}${nb(p)?` · <span class="bz">${IC.bolt}${nb(p)}</span>`:''}</td><td class="r"><span class="chip ${d>45?'neg':d>25?'warn':''}">${d} d</span></td><td class="r n hide-m">${m2(stockValue(p))}</td><td class="r n hide-m">${ask?m2(ask):'—'}</td><td class="r n"><b class="${est===null?'':est<0?'negc':'pos'}" style="font-weight:500">${est===null?'—':s2(est)}</b></td><td class="r hide-m"><button class="btn icon sm soft" data-act="more" data-id="${esc(p.id)}" aria-label="Más acciones">${IC.dots}</button></td></tr>`}).join('')}</tbody></table></div>`}

/* ----- Ventas ----- */
function vVentas(){const S=soldAll();const years=[...new Set(S.map(p=>p.sale.date.slice(0,4)))].sort().reverse();
  const ydd=dd('year',{cls:'pillish',aria:'Año',width:200,value:ui.year,items:()=>[{value:'all',label:'Todos los años'},...years.map(y=>({value:y,label:y}))],visualFor:()=>'',onChange:v=>{ui.year=v;fillVentas()}});
  return`<div class="view-h"><div><h1>Ventas</h1><p id="v-sub"></p></div></div>
  <div class="toolbar"><label class="searchbox"><svg viewBox="0 0 24 24" style="fill:none;stroke:currentColor;stroke-width:1.8"><circle cx="11" cy="11" r="7"/><path d="m20 20-3.5-3.5"/></svg><input id="q" data-in="q" placeholder="Buscar modelo, color, IMEI…" value="${esc(ui.q)}" type="search" enterkeyhint="search" autocomplete="off" autocorrect="off" autocapitalize="off" spellcheck="false"></label><span class="sp"></span><div class="tb-row">${ydd}${viewToggle('vv',ui.vv)}<button class="btn icon-m" data-act="csv-sales" aria-label="Exportar CSV" title="Exportar CSV">${IC.dl}<span>Exportar</span></button></div></div>
  <div id="v-table"></div>`}
function fillVentas(){const q=ui.q.trim().toLowerCase();const terms=qTerms(q);const L=soldAll().filter(p=>(ui.year==='all'||p.sale.date.startsWith(ui.year))&&phoneScore(p,terms)>=0);
  const t=$('#v-table');if(!t)return;L.sort((a,b)=>b.sale.date.localeCompare(a.sale.date));
  t.innerHTML=!L.length?`<div class="card empty">${phoneArt('iPhone 15','Rosa')}<h2>${soldAll().length?'Nada con esta búsqueda':'Aún no has vendido ningún iPhone'}</h2><p>${soldAll().length?'Prueba con otra búsqueda o con otro año.':'Cuando marques uno como vendido, aparecerá aquí con su beneficio.'}</p></div>`
    :ui.vv==='list'?`<div class="card">${salesTable(L,true)}</div>`:`<div class="grid">${L.map(soldCard).join('')}</div>`;$('#v-sub').textContent=`${L.length} ${pl(L.length,'venta','ventas')} · ${signed(sum(L,profitOf))} de beneficio`}

function soldCard(p,i){const d=Math.max(0,daysBetween(parse(p.buy.date),parse(p.sale.date))),c=totalCost(p),pr=profitOf(p),sold=num(p.sale.price);
  const roi=c>0?Math.round(pr/c*100):null,inc=inclLabel(p.sale.includes);
  return`<article class="pc sold" style="--i:${i}"><button class="ph" data-act="edit" data-id="${esc(p.id)}" aria-label="Ver ${esc(label(p))}">${phoneArt(p.model,p.color)}<span class="tl"><span class="chip pos">${IC.check}Vendido ${esc(fmtD(p.sale.date))}</span></span><span class="tr"><span class="chip">${IC.clock}${d} ${pl(d,'día','días')}</span></span></button>
  <div class="body"><div><h3>${esc(label(p))}</h3><div class="meta">${esc([p.color,p.grade,p.battery?p.battery+' % batería':''].filter(Boolean).join(' · '))||'&nbsp;'}</div></div>
  <div class="chips">${p.buy.method==='fin'?`<span class="chip warn">${IC.card}Financiado</span>`:'<span class="chip">De golpe</span>'}${nb(p)?`<span class="chip acc">${IC.bolt}${nb(p)}</span>`:''}${p.sale.channel?`<span class="chip">${esc(p.sale.channel)}</span>`:''}${inc.length?`<span class="chip">Con ${esc(inc.join(', ').toLowerCase())}</span>`:''}</div>
  <div class="money"><div><span>Coste</span><b>${money0(c)}</b></div><div><span>Venta</span><b>${money0(sold)}</b></div><div><span>Beneficio</span><b class="${pr<0?'negc':'pos'}">${signed0(pr)}</b></div></div>
  <div class="sfoot"><span>Comprado ${esc(fmtD(p.buy.date))}${p.buy.source?' · '+esc(p.buy.source):''}</span>${roi===null?'':`<span class="chip ${pr<0?'neg':'pos'}">${roi>0?'+':''}${roi} %</span>`}</div></div></article>`}

/* ----- Cuotas ----- */
function vCuotas(){const all=allCuotas().sort((a,b)=>a.date.localeCompare(b.date));const un=all.filter(c=>!c.paid),pd=all.filter(c=>c.paid).reverse();const t=today();
  const over=un.filter(c=>parse(c.date)<t),mth=un.filter(c=>c.date.slice(0,7)===iso(t).slice(0,7));const groups={};un.forEach(c=>{(groups[c.date.slice(0,7)]??=[]).push(c)});
  const row=c=>{const d=daysBetween(t,parse(c.date));const when=c.paid?'Pagada':d<0?`vencida hace ${-d} ${pl(-d,'día','días')}`:d===0?'vence hoy':`vence en ${d} ${pl(d,'día','días')}`;
    return`<div class="cuota"><button class="check${c.paid?' on':''}" data-act="pay" data-id="${esc(c.p.id)}" data-i="${c.i}" aria-label="${c.paid?'Marcar como pendiente':'Marcar como pagada'}">${IC.check}</button><div class="item"><span class="art">${phoneArt(c.p.model,c.p.color,'mini-art" style="width:24px;height:42px')}</span><div><b>${esc(label(c.p))}</b><small class="${!c.paid&&d<0?'negc':''}">Cuota ${c.i+1} de ${c.n} · ${fmtD(c.date)} · ${when}</small></div></div><div class="amt"><b>${m2(c.amount)}</b>${c.p.sale?'<span class="chip pos">Ya vendido</span>':''}</div></div>`};
  const K=(l,v,s,cls='')=>`<div class="card kpi ${cls}"><div class="l">${l}</div><div class="v"><b>${v}</b></div><div class="sub">${s}</div></div>`;
  return`<div class="view-h"><div><h1>${un.length?`Te quedan <em>${esc(money(sum(un,c=>c.amount)))}</em> por pagar`:'Estás al día con las cuotas'}</h1><p>Los iPhones que compras a plazos, cuota a cuota.</p></div></div>
  <div class="kpis">${K('Pendiente',money(sum(un,c=>c.amount)),`${un.length} ${pl(un.length,'cuota','cuotas')}`,'dk')}${K('Este mes',money(sum(mth,c=>c.amount)),`${mth.length} ${pl(mth.length,'cuota','cuotas')}`,'or')}${K('Vencidas',money(sum(over,c=>c.amount)),over.length?'Márcalas cuando las pagues':'Ninguna','gr')}${K('Ya pagado',money(sum(pd,c=>c.amount)),`${pd.length} ${pl(pd.length,'cuota','cuotas')}`)}</div>
  <div class="card">${un.length?Object.entries(groups).map(([k,L])=>{const[y,m]=k.split('-');return`<div class="mh">${cap(MES[+m-1])} ${y} · ${money(sum(L,c=>c.amount))}</div>${L.map(row).join('')}`}).join(''):`<div class="empty" style="padding:24px"><h2 style="font-size:22px">${all.length?'Sin cuotas pendientes':'Aún no has financiado ningún iPhone'}</h2><p>${all.length?'Todo pagado.':'Cuando compres uno a plazos, sus cuotas aparecerán aquí.'}</p></div>`}
  ${pd.length?`<details style="margin-top:16px"><summary>Cuotas pagadas (${pd.length})</summary>${pd.map(row).join('')}</details>`:''}</div>`}

/* ----- Contabilidad ----- */
function ledger(y){const rows=[];const AC=allCuotas();for(let m=0;m<12;m++){const r={s:new Date(y,m,1),e:new Date(y,m+1,1)};
  const S=phones.filter(p=>p.sale&&inR(p.sale.date,r)),B=phones.filter(p=>inR(p.buy.date,r));const ing=sum(S,p=>num(p.sale.price)),cogs=sum(S,totalCost);
  const compras=sum(B.filter(p=>p.buy.method!=='fin'),p=>num(p.buy.price))+sum(AC.filter(c=>inR(c.date,r)),c=>c.amount);const otros=sum(B,p=>num(p.extra))+sum(S,p=>num(p.sale.fees));
  const dest=sum(phones,p=>sum((p.boosts||[]).filter(b=>inR(b.date,r)),b=>num(b.cost)));const sal=compras+otros+dest;rows.push({m,nb:B.length,ns:S.length,ing,cogs,ben:ing-cogs,dest,sal,flujo:ing-sal})}return rows}
// Explica el flujo de caja con palabras: lo que entra, lo que sale y cuánto sigue metido en móviles sin vender
function flowSub(y,T){const st=unsold().filter(p=>String(p.buy.date).startsWith(String(y))),inv=sum(st,p=>p.buy.method==='fin'?sum(cuotasOf(p).filter(c=>c.date.startsWith(String(y))),c=>c.amount):num(p.buy.price));
  return inv>0?`${money0(inv)} los tienes en ${st.length} ${pl(st.length,'iPhone','iPhones')} sin vender`:`Entra ${money0(T('ing'))}, sale ${money0(T('sal'))}`}
function vConta(){const y=ui.lyear,R=ledger(y),T=k=>sum(R,r=>r[k]);const ys=new Set([today().getFullYear()]);phones.forEach(p=>{const by=+String(p.buy.date||'').slice(0,4);if(by)ys.add(by);if(p.sale){const sy=+String(p.sale.date||'').slice(0,4);if(sy)ys.add(sy)}});
  const years=[...ys].sort((a,b)=>b-a);const cur=y===today().getFullYear(),lastM=cur?today().getMonth():11,st=unsold(),debt=sum(allCuotas().filter(c=>!c.paid),c=>c.amount);
  const ydd=dd('lyear',{cls:'pillish',aria:'Año',width:180,value:y,items:()=>years.map(v=>({value:v,label:String(v)})),visualFor:()=>'',onChange:v=>{ui.lyear=v;render()}});
  const K=(l,v,s,cls='')=>`<div class="card kpi ${cls}"><div class="l">${l}</div><div class="v"><b>${v}</b></div><div class="sub">${s}</div></div>`;
  return`<div class="view-h"><div><h1>Cuentas de ${y}</h1><p>Beneficio, gastos y dinero que entra y sale cada mes.</p></div><div class="pnav tb-row">${ydd}<button class="btn icon-m" data-act="csv-ledger" aria-label="Exportar CSV" title="Exportar CSV">${IC.dl}<span>Exportar</span></button></div></div>
  <div class="kpis">${K('Beneficio del año',signed0(T('ben')),`${T('ns')} ${pl(T('ns'),'iPhone vendido','iPhones vendidos')}`,'dk')}${K('Dinero en el bolsillo',signed0(T('flujo')),flowSub(y,T),'or')}${K('Capital en stock',money0(sum(st,stockValue)),`${st.length} ${pl(st.length,'iPhone','iPhones')} sin vender`,'gr')}${K('Deuda en cuotas',money(debt),`Destacados ${y}: ${money(T('dest'))}`)}</div>
  <div class="card"><div class="scroll"><table class="tbl ledger"><thead><tr><th>Mes</th><th class="r">Compras</th><th class="r">Ventas</th><th class="r">Ingresos</th><th class="r">Coste vendido</th><th class="r">Beneficio</th><th class="r">Destacados</th><th class="r">Salidas</th><th class="r">Flujo de caja</th></tr></thead><tbody>${R.map(r=>`<tr${cur&&r.m>lastM?' style="opacity:.4"':''}><td>${cap(MES[r.m])}</td><td class="r n">${r.nb||'—'}</td><td class="r n">${r.ns||'—'}</td><td class="r n">${m2z(r.ing)}</td><td class="r n">${m2z(r.cogs)}</td><td class="r n"><b class="${r.ben<0?'negc':r.ben>0?'pos':''}" style="font-weight:500">${s2z(r.ben)}</b></td><td class="r n">${m2z(r.dest)}</td><td class="r n">${m2z(r.sal)}</td><td class="r n ${r.flujo<0?'negc':''}">${s2z(r.flujo)}</td></tr>`).join('')}</tbody><tfoot><tr><td>Total</td><td class="r n">${T('nb')}</td><td class="r n">${T('ns')}</td><td class="r n">${m2(T('ing'))}</td><td class="r n">${m2(T('cogs'))}</td><td class="r n">${s2(T('ben'))}</td><td class="r n">${m2(T('dest'))}</td><td class="r n">${m2(T('sal'))}</td><td class="r n">${s2(T('flujo'))}</td></tr></tfoot></table></div></div>
  <p class="note"><b>Beneficio</b>: lo que cobras por cada venta menos todo lo que te costó ese iPhone (compra o total de cuotas, otros gastos, destacados y gastos de venta), en el mes en que lo vendes. <b>Dinero en el bolsillo</b> (flujo de caja): el dinero que entra y sale de verdad cada mes. Si compras un móvil y aún no lo has vendido, baja, aunque no hayas perdido nada: ese dinero está en el móvil; las cuotas cuentan en su fecha y los destacados el día que los pagas.</p>`}

/* ================= base de datos ================= */
const DB={info:null,sel:null,tab:'console',page:0,order:null,dir:'asc',write:false,expanded:false,timing:true,hist:[],hp:-1,draft:'',last:null,term:null};
try{DB.hist=JSON.parse(localStorage.getItem('revendo-sqlhist')||'[]')}catch{}
const fmtBytes=b=>b<1024?b+' B':b<1048576?Math.round(b/1024)+' kB':(b/1048576).toFixed(1).replace('.',',')+' MB';
const IDB={table:SV('<rect x="3.5" y="4.5" width="17" height="15" rx="3"/><path d="M3.5 9.5h17M9.5 9.5v10"/>'),view:SV('<path d="M2.5 12s3.5-6.5 9.5-6.5 9.5 6.5 9.5 6.5-3.5 6.5-9.5 6.5S2.5 12 2.5 12Z"/><circle cx="12" cy="12" r="2.8"/>'),term:SV('<rect x="2.5" y="4" width="19" height="16" rx="3"/><path d="m7 10 3 2.5L7 15M12.5 15.5H17"/>')};
async function dbLoad(){try{DB.info=await api('/db/schema')}catch(e){DB.info={error:e.message}}if(ui.view==='datos'){drawDbSide();const sub=$('#db-sub');if(sub)sub.textContent=dbSubtitle()}}
function dbSubtitle(){const i=DB.info;if(!i)return'Conectando…';if(i.error)return'No se pudo leer la base de datos: '+i.error;const pgv=(i.version||'').match(/PostgreSQL [\d.]+/)?.[0]||'PostgreSQL';
  return`${pgv} · base «${i.db}» · ${i.relations.filter(r=>r.kind==='tabla').length} tablas · ${i.relations.filter(r=>r.kind==='vista').length} vistas · ${fmtBytes(i.bytes)}`}
function vDatos(){if(!DB.info||DB.info.error)dbLoad();
  return`<div class="view-h"><div><h1>Base de datos</h1><p id="db-sub">${esc(dbSubtitle())}</p></div><div class="tabs mono" id="db-mode"><button data-act="db-mode" data-k="ro" aria-pressed="${!DB.write}">Solo lectura</button><button data-act="db-mode" data-k="rw" class="rw" aria-pressed="${DB.write}">Permitir cambios</button></div></div>
  <div class="dbgrid"><aside class="card dbside" id="db-side"></aside><section class="dbmain"><div class="tabs mono" id="db-tabs"></div><div id="db-pane"></div></section></div>`}
function mountDatos(){drawDbSide();drawDbTabs();drawDbPane()}
function drawDbSide(){const el=$('#db-side');if(!el)return;const R=DB.info?.relations||[];
  const item=r=>`<button class="dbi" data-act="db-open" data-n="${esc(r.name)}" aria-current="${DB.tab==='table'&&DB.sel===r.name}">${r.kind==='tabla'?IDB.table:IDB.view}<span>${esc(r.name)}</span><span class="c">${r.rows.toLocaleString('es-ES')}</span></button>`;
  el.innerHTML=`<button class="dbi con" data-act="db-console" aria-current="${DB.tab==='console'}">${IDB.term}<span>Consola SQL</span></button>
  <h3>Tablas</h3>${R.filter(r=>r.kind==='tabla').map(item).join('')||'<p class="mute small">…</p>'}<h3>Vistas</h3>${R.filter(r=>r.kind==='vista').map(item).join('')}
  <p class="note" style="margin:16px 10px 4px">Datos en Supabase. Descarga una copia desde <b>Ajustes</b>.</p>`}
function drawDbTabs(){const el=$('#db-tabs');if(!el)return;el.innerHTML=`<button data-act="db-console" aria-pressed="${DB.tab==='console'}">${IDB.term}Consola</button>${DB.sel?`<button data-act="db-open" data-n="${esc(DB.sel)}" aria-pressed="${DB.tab==='table'}">${IDB.table}${esc(DB.sel)}</button>`:''}`}
function drawDbPane(){const pane=$('#db-pane');if(!pane)return;if(DB.tab==='console'){if(!DB.term)makeTerm();pane.innerHTML='';pane.append(DB.term);setPrompt();const o=$('#term-out');o.scrollTop=o.scrollHeight;if(innerWidth>600)$('#term-ta').focus({preventScroll:true})}else drawTable()}
async function drawTable(){const pane=$('#db-pane');const n=DB.sel;pane.innerHTML=`<div class="card"><div class="loading"><div class="spin"></div>Cargando ${esc(n)}…</div></div>`;
  let d;try{d=await api(`/db/table/${encodeURIComponent(n)}?limit=50&offset=${DB.page*50}${DB.order?`&order=${encodeURIComponent(DB.order)}&dir=${DB.dir}`:''}`)}catch(e){pane.innerHTML=`<div class="card"><p class="negc">${esc(e.message)}</p></div>`;return}
  if(DB.sel!==n||DB.tab!=='table')return;const num=d.columns.map(c=>/integer|numeric|double|real|bigint|smallint/.test(c.type));const from=d.total?DB.page*50+1:0,to=Math.min(d.total,DB.page*50+d.rows.length);
  const cell=(v,i)=>v===null||v===undefined?'<span class="null">NULL</span>':esc(typeof v==='object'?JSON.stringify(v):String(v));
  pane.innerHTML=`<div class="card"><div class="card-h"><h2 style="font-family:'JetBrains Mono',monospace;font-size:19px">${esc(d.name)}</h2><span class="chip">${d.kind}</span><span class="mute small">${d.total.toLocaleString('es-ES')} filas · ${d.columns.length} columnas</span><button class="btn sm soft" data-act="db-query-table" data-n="${esc(d.name)}">${IDB.term}Abrir en la consola</button></div>
  <div class="scroll"><table class="tbl mono"><thead><tr>${d.columns.map((c,i)=>`<th class="${num[i]?'r':''}" data-act="db-sort" data-c="${esc(c.name)}">${esc(c.name)}${DB.order===c.name?(DB.dir==='asc'?' ↑':' ↓'):''}<small>${esc(c.type)}</small></th>`).join('')}</tr></thead><tbody>${d.rows.map(r=>`<tr>${r.map((v,i)=>`<td class="${num[i]?'r':''}">${cell(v,i)}</td>`).join('')}</tr>`).join('')||`<tr><td colspan="${d.columns.length}" class="mute">Sin filas</td></tr>`}</tbody></table></div>
  <div class="pager"><span>Filas ${from.toLocaleString('es-ES')}–${to.toLocaleString('es-ES')} de ${d.total.toLocaleString('es-ES')}</span><button class="btn icon sm soft" data-act="db-page" data-k="-1" ${DB.page?'':'disabled'} aria-label="Página anterior">${IC.left}</button><button class="btn icon sm soft" data-act="db-page" data-k="1" ${to<d.total?'':'disabled'} aria-label="Página siguiente">${IC.right}</button></div></div>`}

/* ----- consola estilo psql ----- */
const QUICK=[['Ventas','SELECT * FROM v_ventas ORDER BY fecha_venta DESC;'],['Beneficio por mes','SELECT * FROM v_beneficio_mensual;'],['Stock','SELECT * FROM v_stock;'],['Cuotas pendientes','SELECT * FROM v_cuotas_pendientes;'],['Top modelos','SELECT modelo, count(*) AS ventas, sum(beneficio) AS beneficio, round(avg(dias_en_stock)) AS dias_medios\nFROM v_ventas GROUP BY modelo ORDER BY beneficio DESC;']];
function makeTerm(){const t=document.createElement('div');t.className='term'+(DB.write?' rw':'');t.id='term';
  t.innerHTML=`<div class="term-bar"><span class="dots"><i></i><i></i><i></i></span><span class="tt">psql — revendo</span>${QUICK.map(([l],i)=>`<button class="qc" data-q="${i}">${esc(l)}</button>`).join('')}<button class="qc" data-x="csv" title="Descargar el último resultado">CSV</button><button class="qc" data-x="clear" title="Limpiar (Ctrl+L)">Limpiar</button></div>
  <div class="term-out" id="term-out"></div><div class="term-in"><span class="prompt" id="term-prompt"></span><textarea id="term-ta" rows="1" spellcheck="false" autocomplete="off" autocapitalize="off" aria-label="Línea de comandos SQL"></textarea></div>`;
  DB.term=t;const ta=t.querySelector('#term-ta'),out=t.querySelector('#term-out');
  t.querySelector('.term-bar').addEventListener('click',e=>{const b=e.target.closest('.qc');if(!b)return;if(b.dataset.x==='clear'){out.innerHTML='';ta.focus();return}if(b.dataset.x==='csv'){termCSV();return}const q=QUICK[+b.dataset.q][1];ta.value=q;autosize();runInput()});
  out.addEventListener('mouseup',()=>{if(!getSelection().toString())ta.focus({preventScroll:true})});
  ta.addEventListener('input',()=>{autosize();setPrompt()});ta.addEventListener('keydown',termKey);
  tprint(`Revendo · consola SQL (al estilo de psql)\nConectado a PostgreSQL en Supabase · base de datos «revendo»\n\nEscribe una consulta terminada en ; y pulsa Intro, o \\? para ver los comandos.\n${DB.write?'Modo «Permitir cambios»: las consultas SÍ modifican los datos.':'Modo solo lectura: puedes consultar lo que quieras sin riesgo de cambiar nada.'}\n`,'info')}
function autosize(){const ta=$('#term-ta');if(!ta)return;ta.style.height='auto';ta.style.height=Math.min(200,ta.scrollHeight)+'px'}
function setPrompt(){const p=$('#term-prompt');if(!p)return;const cont=($('#term-ta').value.includes('\n'));p.textContent='revendo'+(cont?'-':'=')+(DB.write?'#':'>');DB.term?.classList.toggle('rw',DB.write)}
function tprint(text,cls='res'){const out=$('#term-out')||DB.term?.querySelector('#term-out');if(!out)return;const pre=document.createElement('pre');pre.className=cls;pre.textContent=text;out.append(pre);out.scrollTop=out.scrollHeight}
function techo(sql){const out=DB.term.querySelector('#term-out');const pre=document.createElement('pre');pre.className='cmd';sql.split('\n').forEach((l,i)=>{const b=document.createElement('b');b.textContent='revendo'+(i?'-':'=')+(DB.write?'#':'>')+' ';pre.append(b,document.createTextNode(l+'\n'))});out.append(pre)}
const KW=['SELECT','FROM','WHERE','AND','OR','NOT','NULL','IS','IN','LIKE','ILIKE','BETWEEN','ORDER BY','GROUP BY','HAVING','LIMIT','OFFSET','AS','DISTINCT','COUNT','SUM','AVG','MIN','MAX','ROUND','COALESCE','JOIN','LEFT JOIN','INNER JOIN','ON','INSERT INTO','VALUES','UPDATE','SET','DELETE FROM','RETURNING','CASE','WHEN','THEN','ELSE','END','ASC','DESC','NOW()','CURRENT_DATE','DATE_TRUNC','EXTRACT','INTERVAL','TRUE','FALSE','WITH','UNION','EXISTS','CREATE','DROP','ALTER','TABLE','VIEW','INDEX','BEGIN','COMMIT','ROLLBACK','EXPLAIN','ANALYZE'];
function termKey(e){const ta=e.target,v=ta.value,t=v.trim();
  if(e.key==='Enter'&&!e.shiftKey){const meta=t.startsWith('\\')||/^(ayuda|help|clear|limpiar|exit|quit|salir)$/i.test(t);if(e.metaKey||e.ctrlKey||meta||t.endsWith(';')||!t){e.preventDefault();runInput()}return}
  if(e.key==='ArrowUp'&&!v.slice(0,ta.selectionStart).includes('\n')&&DB.hist.length){e.preventDefault();if(DB.hp===-1){DB.draft=v;DB.hp=DB.hist.length}DB.hp=Math.max(0,DB.hp-1);ta.value=DB.hist[DB.hp];autosize();setPrompt();ta.setSelectionRange(ta.value.length,ta.value.length);return}
  if(e.key==='ArrowDown'&&!v.slice(ta.selectionEnd).includes('\n')&&DB.hp!==-1){e.preventDefault();DB.hp++;if(DB.hp>=DB.hist.length){DB.hp=-1;ta.value=DB.draft}else ta.value=DB.hist[DB.hp];autosize();setPrompt();return}
  if(e.key==='Tab'){e.preventDefault();complete(ta);return}
  if(e.key.toLowerCase()==='l'&&e.ctrlKey){e.preventDefault();DB.term.querySelector('#term-out').innerHTML='';return}
  if(e.key==='Escape'&&v){e.preventDefault();e.stopPropagation();ta.value='';autosize();setPrompt()}}
function complete(ta){const pos=ta.selectionStart,before=ta.value.slice(0,pos);const m=before.match(/[\w.]+$/);if(!m)return;const w=m[0],lw=w.toLowerCase();
  const R=DB.info?.relations||[];const words=[...new Set([...R.map(r=>r.name),...R.flatMap(r=>r.columns.map(c=>c.name)),...KW])];
  const L=words.filter(x=>x.toLowerCase().startsWith(lw)&&x.toLowerCase()!==lw);if(!L.length)return;
  const fix=x=>KW.includes(x)&&w===w.toLowerCase()?x.toLowerCase():x;
  let ins;if(L.length===1)ins=fix(L[0])+' ';else{let p=L[0];for(const x of L)while(!x.toLowerCase().startsWith(p.toLowerCase()))p=p.slice(0,-1);ins=fix(p);if(ins.length<=w.length){tprint(L.slice(0,60).map(fix).join('   '),'info');return}}
  ta.setRangeText(ins,pos-w.length,pos,'end');autosize()}
function histPush(t){if(DB.hist[DB.hist.length-1]!==t)DB.hist.push(t);DB.hist=DB.hist.slice(-200);DB.hp=-1;try{localStorage.setItem('revendo-sqlhist',JSON.stringify(DB.hist))}catch{}}
async function runInput(){const ta=$('#term-ta');const t=ta.value.trim();techo(t);ta.value='';autosize();setPrompt();if(!t)return;histPush(t);
  if(t.startsWith('\\')||/^(ayuda|help|clear|limpiar|exit|quit|salir)$/i.test(t))return meta(t);
  const danger=/\b(drop|truncate|alter)\b/i.test(t)||(/\b(delete|update)\b/i.test(t)&&!/\bwhere\b/i.test(t));
  if(DB.write&&danger&&!await ask('¿Seguro?','Esta consulta puede borrar o cambiar <b>muchos datos de golpe</b> y no se puede deshacer desde aquí:<br><code style="font:13px JetBrains Mono,monospace">'+esc(t.slice(0,300))+'</code>','Ejecutar',true)){tprint('Cancelado.','info');$('#term-ta')?.focus();return}
  await runSQL(t)}
async function runSQL(sql){const ta=$('#term-ta');ta.disabled=true;let r,j;
  try{j=await sqlRun(sql);r={ok:!j.error}}catch{ta.disabled=false;tprint('ERROR:  no hay conexión con la base de datos. Revisa tu internet.','err');return}
  ta.disabled=false;ta.focus({preventScroll:true});
  if(!r.ok&&j.partial){for(const x of j.results)tprint(x.fields.length?asciiTable(x):(x.command||'OK'),x.fields.length?'res':'ok')}
  if(!r.ok){let msg='ERROR:  '+(j.error||'error desconocido');if(j.position){const lines=sql.slice(0,j.position-1).split('\n');const ln=lines.length,col=lines[ln-1].length;const src=sql.split('\n')[ln-1];msg+=`\nLÍNEA ${ln}: ${src}\n${' '.repeat(8+String(ln).length+col)}^`}
    if(j.detail)msg+='\nDETALLE:  '+j.detail;if(j.hint)msg+='\nPISTA:  '+j.hint;if(j.code==='25006')msg+='\nPISTA:  estás en modo solo lectura. Pulsa «Permitir cambios» arriba si quieres modificar datos.';tprint(msg,'err');return}
  let changed=false;for(const x of j.results){if(x.fields.length){DB.last=x;tprint(DB.expanded?asciiExpanded(x):asciiTable(x),'res');tprint(`(${x.rowCount??x.rows.length} ${(x.rowCount??x.rows.length)===1?'fila':'filas'})${x.truncated?' · se muestran las primeras 2.000':''}${x.rows.length>500?' · en pantalla, las primeras 500 (usa CSV para todas)':''}`,'info')}
    else{const tag=(x.command||'OK')+(/^(INSERT)$/.test(x.command)?' 0 '+x.rowCount:/^(UPDATE|DELETE|MOVE|FETCH|COPY)$/.test(x.command)?' '+x.rowCount:'');tprint(tag,'ok')}
    if(/^(INSERT|UPDATE|DELETE|TRUNCATE|CREATE|DROP|ALTER)$/.test(x.command||''))changed=true}
  if(DB.timing)tprint(`Tiempo: ${j.ms.toFixed(2).replace('.',',')} ms`,'info');
  if(changed&&j.write){reload();dbLoad()}}
const cellS=v=>v===null||v===undefined?'':typeof v==='object'?JSON.stringify(v):String(v);
const isNumT=t=>/^(int|float|numeric|money|oid)/.test(t||'');
function asciiTable(x){const cols=x.fields.map(f=>f.name),num=x.fields.map(f=>isNumT(f.type));const data=x.rows.slice(0,500).map(r=>r.map(v=>{let s=cellS(v).replace(/\n/g,'↵');return s.length>60?s.slice(0,59)+'…':s}));
  const w=cols.map((c,i)=>Math.max(c.length,...data.map(r=>r[i].length),1));const ctr=(s,n)=>{const l=Math.floor((n-s.length)/2);return' '.repeat(l)+s+' '.repeat(n-s.length-l)};
  return[' '+cols.map((c,i)=>ctr(c,w[i])).join(' | '),w.map(n=>'-'.repeat(n+2)).join('+'),...data.map(r=>(' '+r.map((v,i)=>num[i]?v.padStart(w[i]):v.padEnd(w[i])).join(' | ')).replace(/\s+$/,''))].join('\n')}
function asciiExpanded(x){const cols=x.fields.map(f=>f.name),cw=Math.max(...cols.map(c=>c.length));const out=[];x.rows.slice(0,500).forEach((r,k)=>{const h=`-[ REGISTRO ${k+1} ]`;out.push(h+'-'.repeat(Math.max(4,cw+20-h.length)));r.forEach((v,i)=>out.push(cols[i].padEnd(cw)+' | '+cellS(v)))});return out.join('\n')||'(Sin filas)'}
function meta(t){const [cmd,...a]=t.trim().split(/\s+/);const arg=a.join(' ');const R=DB.info?.relations||[];const c=cmd.toLowerCase();
  const rel=(L,title)=>L.length?asciiTable({fields:[{name:'Nombre'},{name:'Tipo'},{name:'Filas',type:'int'},{name:'Tamaño'}],rows:L.map(r=>[r.name,r.kind,r.rows,fmtBytes(r.bytes)])})+`\n(${L.length} ${title})`:'No se encontró ninguna relación.';
  if(c==='\\?'||c==='ayuda'||c==='help')return tprint(`Comandos de la consola
  \\dt              lista las tablas
  \\dv              lista las vistas
  \\d               lista tablas y vistas
  \\d NOMBRE        describe una tabla o vista (columnas y tipos)
  \\x               activa/desactiva el modo expandido (una fila por bloque)
  \\timing          muestra u oculta el tiempo de cada consulta
  \\conninfo        datos de la conexión
  \\csv             descarga el último resultado en CSV
  \\clear           limpia la pantalla (también Ctrl+L)

SQL: escribe la consulta y termínala con ; (Intro la ejecuta, Mayús+Intro hace salto de línea).
Tab completa nombres de tablas, columnas y palabras SQL. ↑ y ↓ recorren el historial.
Vistas útiles: v_ventas, v_beneficio_mensual, v_stock, v_cuotas_pendientes.
Modo actual: ${DB.write?'PERMITIR CAMBIOS (las consultas modifican datos)':'solo lectura (nada se modifica)'}.`,'info');
  if(c==='\\dt')return tprint(rel(R.filter(r=>r.kind==='tabla'),'tablas'));
  if(c==='\\dv')return tprint(rel(R.filter(r=>r.kind==='vista'),'vistas'));
  if(c==='\\d'&&!arg)return tprint(rel(R,'relaciones'));
  if(c==='\\d'||c==='\\d+'){const r=R.find(x=>x.name===arg.replace(/;$/,''));if(!r)return tprint(`No se encontró ninguna relación llamada «${arg}».`,'err');
    return tprint(`${r.kind==='tabla'?'Tabla':'Vista'} «public.${r.name}» · ${r.rows} filas\n`+asciiTable({fields:[{name:'Columna'},{name:'Tipo'},{name:'Nulo'},{name:'Por defecto'}],rows:r.columns.map(x=>[x.name,x.type,x.nullable?'':'not null',x.default||''])}))}
  if(c==='\\x'){DB.expanded=!DB.expanded;return tprint(`El modo expandido está ${DB.expanded?'activado':'desactivado'}.`,'info')}
  if(c==='\\timing'){DB.timing=!DB.timing;return tprint(`Cronometraje ${DB.timing?'activado':'desactivado'}.`,'info')}
  if(c==='\\conninfo'){const i=DB.info||{};return tprint(`Conectado a la base de datos «${i.db||'revendo'}» como el usuario «${i.usr||'revendo'}».\n${(i.version||'').split(',')[0]}`,'info')}
  if(c==='\\csv')return termCSV();
  if(c==='\\clear'||c==='clear'||c==='limpiar'||c==='\\!'){DB.term.querySelector('#term-out').innerHTML='';return}
  if(c==='\\q'||c==='exit'||c==='quit'||c==='salir')return tprint('Esta consola vive dentro de Revendo: para salir, cambia de sección.','info');
  tprint(`Comando no válido «${cmd}». Escribe \\? para ver la ayuda.`,'err')}
function termCSV(){const x=DB.last;if(!x){tprint('Todavía no hay ningún resultado que descargar.','info');return}
  const rows=[x.fields.map(f=>csvS(f.name)).join(';'),...x.rows.map(r=>r.map(v=>typeof v==='number'?String(v).replace('.',','):csvS(cellS(v))).join(';'))];saveFile(`consulta-${iso(today())}.csv`,'\ufeff'+rows.join('\n'))}

/* ================= modales ================= */
const scrim=$('#scrim'),sheet=$('#sheet');let onClose=null,closeT=0;
function openModal(html,cls=''){clearTimeout(closeT);closeMenu();sheet.className='sheet '+cls;sheet.innerHTML=html;scrim.hidden=false;scrim.classList.remove('on');requestAnimationFrame(()=>requestAnimationFrame(()=>scrim.classList.add('on')));
  setTimeout(()=>{const f=sheet.querySelector('[autofocus]');if(f&&innerWidth>600)f.focus()},80)}
function closeModal(){closeMenu();scrim.classList.remove('on');closeT=setTimeout(()=>{scrim.hidden=true;sheet.innerHTML=''},RM?0:300);const c=onClose;onClose=null;c?.()}
scrim.addEventListener('pointerdown',e=>{if(e.target===scrim&&!sheet.classList.contains('lg'))closeModal()});
const mhead=t=>`<div class="sh-h"><h2>${t}</h2><button class="ic" data-act="close" aria-label="Cerrar">${IC.x}</button></div>`;
function ask(title,text,ok,danger){return new Promise(res=>{openModal(`${mhead(esc(title))}<div class="sh-b"><p style="margin:0;font-size:16px">${text}</p></div><div class="sh-f"><span class="sp"></span><button class="btn soft" id="a-no">Cancelar</button><button class="btn ${danger?'acc':'pri'}" id="a-ok">${esc(ok)}</button></div>`);
  let done=false;const fin=v=>{if(done)return;done=true;closeModal();res(v)};onClose=()=>{if(!done){done=true;res(false)}};$('#a-no').onclick=()=>fin(false);$('#a-ok').onclick=()=>fin(true)})}
const moneyIn=(id,val,ph='0',af='')=>`<div class="money-in"><input class="in" id="${id}" inputmode="decimal" value="${esc(val??'')}" placeholder="${ph}" ${af}></div>`;
const inclHTML=(id,sel)=>`<div class="incl" id="${id}">${INCL.map(([k,l,ic])=>`<button type="button" data-k="${k}" aria-pressed="${(sel||[]).includes(k)}">${ic}${l}</button>`).join('')}</div>`;
const inclRead=id=>$$(`#${id} button[aria-pressed=true]`).map(b=>b.dataset.k);
const segRead=id=>$(`#${id} [aria-pressed=true]`)?.dataset.k;

/* ----- ficha del iPhone ----- */
let draft=null;
function openPhone(p){const isNew=!p;const t=iso(today());
  p=p?JSON.parse(JSON.stringify(p)):{id:newId(),model:'',storage:'128 GB',color:'',buy:{date:t,price:'',method:'cash',months:settings.months||3,source:'Wallapop',includes:[]},boosts:[],listed:false};
  draft=p;const b=p.buy,s=p.sale;const fin=b.method==='fin';
  const mdd=dd('f-model',{value:p.model,placeholder:'Elige el modelo',search:true,custom:true,searchPh:'Buscar modelo… (ej. 13 Pro)',width:330,items:modelItems,visualFor:v=>v?phoneArt(v,ddVal('f-color')||modelInfo(v)?.colors[0][0],'mini-art'):'',
    onChange:v=>{const mi=modelInfo(v);const c=ddVal('f-color');if(mi&&(!c||!mi.colors.some(([n])=>n.toLowerCase()===c.toLowerCase()))){DD.get('f-color').value=mi.colors[0][0];ddRefresh('f-color')}updPrev(true)}});
  const cdd=dd('f-color',{value:p.color,placeholder:'Elige el color',search:true,custom:true,searchPh:'Buscar color…',width:280,items:()=>colorItems(ddVal('f-model')),visualFor:v=>v?sw(ddVal('f-model'),v):'',onChange:()=>{ddRefresh('f-model');updPrev(true)}});
  const gdd=dd('f-grade',{value:p.grade||'',placeholder:'Sin indicar',items:()=>[{value:'',label:'Sin indicar'},{value:'Como nuevo',label:'Como nuevo',sub:'Sin marcas de uso'},{value:'Muy bueno',label:'Muy bueno',sub:'Marcas mínimas, solo de cerca'},{value:'Bueno',label:'Bueno',sub:'Algún arañazo visible'},{value:'Aceptable',label:'Aceptable',sub:'Golpes o marcas evidentes'},{value:'Para piezas',label:'Para piezas',sub:'No funciona bien'}],visualFor:()=>''});
  const sdd=dd('f-source',{value:b.source||'',placeholder:'¿Dónde?',custom:true,search:true,items:()=>['Wallapop','Particular','Tienda','Vinted','Milanuncios','eBay','Back Market'].map(x=>({value:x,label:x})),visualFor:()=>''});
  const mndd=dd('f-months',{value:Math.round(num(b.months))||settings.months||3,items:()=>[2,3,4,6,9,12,18,24].map(x=>({value:x,label:`${x} cuotas`})),visualFor:()=>'',onChange:()=>drawCuotas()});
  const sch=s?dd('s-channel',{value:s.channel||'Wallapop con envío',items:()=>['Wallapop con envío','Wallapop en mano','En mano (otro)','Otra web'].map(x=>({value:x,label:x})),visualFor:()=>''}):'';
  const storages=['64 GB','128 GB','256 GB','512 GB','1 TB','2 TB'];
  openModal(`<div class="prev" id="prev"></div><div class="formcol">${mhead(isNew?'Nuevo iPhone':'Editar iPhone')}<form class="sh-b" id="pf" novalidate>
  <div class="sec"><span class="num">1</span>El móvil</div><div class="fgrid">
   <div class="f"><span class="lab">Modelo</span>${mdd}</div>
   <div class="f"><span class="lab">Color</span>${cdd}</div>
   <div class="f full"><span class="lab">Capacidad</span><div class="seg" id="f-storage">${storages.map(v=>`<button type="button" data-k="${v}" aria-pressed="${v===p.storage}">${v}</button>`).join('')}</div></div>
   <div class="f"><span class="lab">Estado</span>${gdd}</div>
   <div class="f"><label for="f-battery">Salud de batería</label><div class="money-in pct"><input class="in" id="f-battery" inputmode="numeric" value="${esc(p.battery??'')}" placeholder="89"></div></div>
   <div class="f full"><label for="f-imei">IMEI (opcional)</label><input class="in" id="f-imei" inputmode="numeric" value="${esc(p.imei||'')}" placeholder="15 dígitos"></div>
  </div>
  <div class="sec"><span class="num">2</span>La compra</div><div class="fgrid">
   <div class="f"><label for="f-bdate">Fecha de compra</label><input class="in" type="date" id="f-bdate" value="${esc(b.date)}"></div>
   <div class="f"><label for="f-bprice">Precio del móvil</label>${moneyIn('f-bprice',b.price,'350')}</div>
   <div class="f"><span class="lab">Dónde lo compraste</span>${sdd}</div>
   <div class="f"><label for="f-extra">Otros gastos</label>${moneyIn('f-extra',p.extra||'','0')}</div>
   <div class="f full"><span class="lab">Venía con</span>${inclHTML('f-incl',b.includes)}</div>
   <div class="f full"><span class="lab">Cómo lo pagaste</span><div class="seg big" id="f-method"><button type="button" data-k="cash" aria-pressed="${!fin}">De golpe<small>Todo al comprarlo</small></button><button type="button" data-k="fin" aria-pressed="${fin}">Financiado<small>A plazos, mes a mes</small></button></div></div>
  </div>
  <div id="finbox" class="${fin?'':'hide'}"><div class="fgrid" style="margin-top:14px">
   <div class="f"><span class="lab">Número de cuotas</span>${mndd}</div>
   <div class="f"><label for="f-total">Total con intereses</label>${moneyIn('f-total',b.total||'','Igual que el precio')}</div>
   <div class="f"><label for="f-first">Primera cuota</label><input class="in" type="date" id="f-first" value="${esc(b.firstDue||b.date)}"></div>
  </div><div class="list-edit" id="f-cuotas" style="margin-top:8px"></div></div>
  <div class="f" style="margin-top:14px"><label for="f-extraNote">¿En qué fueron los otros gastos?</label><input class="in" id="f-extraNote" value="${esc(p.extraNote||'')}" placeholder="Batería nueva, funda para venderlo…"></div>
  <div class="sec"><span class="num">3</span>El anuncio</div><div class="fgrid">
   <div class="f"><label for="f-ask">Precio del anuncio</label>${moneyIn('f-ask',p.askPrice??'','480')}</div>
   <div class="f"><span class="lab">Estado del anuncio</span><div class="seg" id="f-listed"><button type="button" data-k="no" aria-pressed="${!p.listed}">Sin publicar</button><button type="button" data-k="yes" aria-pressed="${!!p.listed}">Publicado</button></div></div>
  </div>
  <div class="sec"><span class="num acc">${IC.bolt}</span>Destacados</div><div class="list-edit" id="f-boosts"></div>
  ${s?`<div class="sec"><span class="num">4</span>La venta</div><div class="fgrid">
   <div class="f"><label for="s-date">Fecha de venta</label><input class="in" type="date" id="s-date" value="${esc(s.date)}"></div>
   <div class="f"><label for="s-price">Precio de venta</label>${moneyIn('s-price',s.price)}</div>
   <div class="f"><label for="s-fees">Gastos de la venta</label>${moneyIn('s-fees',s.fees||'','0')}</div>
   <div class="f"><span class="lab">Cómo lo vendiste</span>${sch}</div>
   <div class="f full"><span class="lab">Lo vendiste con</span>${inclHTML('s-incl',s.includes)}</div>
  </div>`:''}
  <div class="f" style="margin-top:14px"><label for="f-notes">Notas</label><textarea class="in" id="f-notes" rows="2" placeholder="Cualquier detalle que quieras recordar">${esc(p.notes||'')}</textarea></div>
  <div class="err" id="f-err" style="margin-top:12px"></div></form>
  <div class="sh-f">${isNew?'':`<div class="sh-x"><button class="btn dng sm" data-act="del">${IC.trash}Eliminar</button>${s?'<button class="btn ghost sm" data-act="unsell">Deshacer venta</button>':''}</div>`}<span class="sp"></span><button class="btn soft" data-act="close">Cancelar</button><button class="btn pri" id="f-save">${isNew?'Añadir al stock':'Guardar'}</button></div></div>`,'lg');
  sheet.querySelectorAll('.seg,.incl').forEach(g=>g.addEventListener('click',e=>{const bt=e.target.closest('button');if(!bt)return;if(g.classList.contains('incl'))bt.setAttribute('aria-pressed',bt.getAttribute('aria-pressed')!=='true');else{g.querySelectorAll('button').forEach(x=>x.setAttribute('aria-pressed',x===bt));if(g.id==='f-method'){draft.buy.method=bt.dataset.k;$('#finbox').classList.toggle('hide',bt.dataset.k!=='fin');drawCuotas()}}updPrev()}));
  ['f-total','f-first','f-bprice','f-bdate','f-extra','f-ask','f-battery','s-price','s-fees'].forEach(id=>$('#'+id)?.addEventListener('input',()=>{drawCuotas();updPrev()}));
  drawCuotas();drawBoosts();updPrev();
  $('#f-save').onclick=savePhone;$('#pf').onsubmit=e=>{e.preventDefault();savePhone()};
  if(isNew&&innerWidth>600)setTimeout(()=>openDD('f-model'),350)}
function updPrev(swap){const el=$('#prev');if(!el)return;const m=ddVal('f-model'),c=ddVal('f-color'),bp=readBuy();const cost=(bp.method==='fin'?(bp.total||bp.price):bp.price)+numIn($('#f-extra').value)+sum(draft.boosts||[],b=>num(b.cost));const ask=numIn($('#f-ask').value);const st=segRead('f-storage');const sp=$('#s-price')?numIn($('#s-price').value):0,sf=$('#s-fees')?numIn($('#s-fees').value):0;
  el.innerHTML=`${phoneArt(m||'iPhone 16 Pro',c||(m?'':'Titanio natural'),'art'+(swap&&!RM?' swap':''))}<div><h3>${esc(m||'Tu iPhone')}</h3><div class="pm">${esc([st,c].filter(Boolean).join(' · ')||'Elige modelo y color')}</div></div>
  ${sp?`<div class="pbox"><span class="mute">Coste total</span><b>${m2(cost+sf)}</b><span class="mute">Vendido por</span><b>${m2(sp)}</b><i class="hr"></i><span class="tot">Beneficio</span><b class="tot ${sp-cost-sf<0?'negc':'pos'}">${s2(sp-cost-sf)}</b></div>`:`<div class="pbox"><span class="mute">Coste total</span><b>${m2(cost)}</b><span class="mute">Anuncio</span><b>${ask?m2(ask):'—'}</b><i class="hr"></i><span class="tot">Ganarías</span><b class="tot ${ask?ask-cost<0?'negc':'pos':''}">${ask?s2(ask-cost):'—'}</b></div>`}`}
function readBuy(){const v=id=>$('#'+id)?.value.trim()??'';const m=draft.buy.method;
  return{...draft.buy,date:v('f-bdate'),price:numIn(v('f-bprice')),source:ddVal('f-source'),method:m,includes:inclRead('f-incl'),months:m==='fin'?Math.max(1,Math.min(36,Math.round(num(ddVal('f-months')))||3)):draft.buy.months,total:m==='fin'?(numIn(v('f-total'))||numIn(v('f-bprice'))):0,firstDue:m==='fin'?(v('f-first')||v('f-bdate')):'',paid:draft.buy.paid||[]}}
function drawCuotas(){const box=$('#f-cuotas');if(!box||draft.buy.method!=='fin')return;const cu=cuotasOf(null,readBuy());
  box.innerHTML=cu.map(c=>`<div><button type="button" class="check${c.paid?' on':''}" data-ci="${c.i}" aria-label="Cuota ${c.i+1} pagada">${IC.check}</button><span class="t">Cuota ${c.i+1} · <span class="mute">${fmtD(c.date)}</span></span><b class="n" style="font-weight:500">${money(c.amount)}</b></div>`).join('');
  box.querySelectorAll('[data-ci]').forEach(i=>i.onclick=()=>{const a=[...(draft.buy.paid||[])];a[+i.dataset.ci]=!a[+i.dataset.ci];draft.buy.paid=a;i.classList.toggle('on',a[+i.dataset.ci])})}
function drawBoosts(){const box=$('#f-boosts');if(!box)return;const L=draft.boosts||[];
  box.innerHTML=(L.length?L.map((b,i)=>`<div><span class="chip acc">${IC.bolt}</span><span class="t">${esc(b.kind||'Destacado')} · <span class="mute">${fmtD(b.date)}</span></span><b class="n" style="font-weight:500">${money(b.cost)}</b><button type="button" class="ic" data-bi="${i}" aria-label="Quitar destacado">${IC.x}</button></div>`).join(''):'<div class="mute small">Sin destacar todavía.</div>')+`<div><button type="button" class="btn sm soft boost-btn" id="f-addb">${IC.bolt}Añadir destacado</button></div>`;
  box.querySelectorAll('[data-bi]').forEach(x=>x.onclick=()=>{draft.boosts.splice(+x.dataset.bi,1);drawBoosts();updPrev()});
  $('#f-addb').onclick=()=>{const row=$('#f-addb').parentElement;const pre=settings.boosts?.[0];
    row.className='badd';row.innerHTML=`<div class="bk">${dd('nb-kind',{value:pre?.name||'Destacado',custom:true,search:true,items:boostKinds,visualFor:()=>'',onChange:(v,it)=>{if(it.cost)$('#nb-cost').value=String(it.cost).replace('.',',')}})}</div><div class="bc">${moneyIn('nb-cost',pre?String(pre.cost).replace('.',','):'')}</div><input class="in bd" type="date" id="nb-date" value="${iso(today())}" aria-label="Fecha del destacado"><button type="button" class="btn sm acc bo" id="nb-ok">Añadir</button>`;
    $('#nb-ok').onclick=()=>{const c=numIn($('#nb-cost').value);if(!c){$('#nb-cost').focus();return}(draft.boosts??=[]).push({kind:ddVal('nb-kind')||'Destacado',cost:c,date:$('#nb-date').value||iso(today())});drawBoosts();updPrev()}}}
const boostKinds=()=>{const L=(settings.boosts||[]).map(b=>({value:b.name,label:b.name,sub:money(b.cost),cost:b.cost,icon:IC.bolt}));['Destacado','Destacado 7 días','Destacado en mi ciudad','Subir al principio'].forEach(n=>{if(!L.some(x=>x.value===n))L.push({value:n,label:n,icon:IC.bolt})});return L};
function savePhone(){const v=id=>$('#'+id)?.value.trim()??'';const err=$('#f-err');
  if(!ddVal('f-model')){err.textContent='Elige el modelo';openDD('f-model');return}
  if(!parse(v('f-bdate'))){err.textContent='Pon la fecha de compra';$('#f-bdate').focus();return}
  if(!(numIn(v('f-bprice'))>0)){err.textContent='Pon el precio de compra';$('#f-bprice').focus();return}
  const p={...draft,model:ddVal('f-model'),storage:segRead('f-storage')||'',color:ddVal('f-color'),battery:v('f-battery')?Math.max(0,Math.min(100,Math.round(numIn(v('f-battery'))))):null,grade:ddVal('f-grade'),imei:v('f-imei'),extra:numIn(v('f-extra')),extraNote:v('f-extraNote'),askPrice:v('f-ask')?numIn(v('f-ask')):null,listed:segRead('f-listed')==='yes',notes:v('f-notes'),buy:readBuy()};
  if(p.buy.method==='fin')p.buy.paid=Array.from({length:p.buy.months},(_,i)=>!!(p.buy.paid||[])[i]);
  if(p.sale&&$('#s-date')){if(!parse(v('s-date'))||!(numIn(v('s-price'))>0)){err.textContent='Revisa la fecha y el precio de venta';return}p.sale={date:v('s-date'),price:numIn(v('s-price')),fees:numIn(v('s-fees')),channel:ddVal('s-channel'),includes:inclRead('s-incl')}}
  if(!p.createdAt)p.createdAt=Date.now();const isNew=!phones.some(x=>x.id===p.id);rememberBoosts(p.boosts);closeModal();save(p);toast(isNew?`${p.model} añadido al stock`:'Cambios guardados')}
function rememberBoosts(L){let ch=false;(L||[]).forEach(b=>{const k=(b.kind||'').trim();if(!k)return;settings.boosts=settings.boosts||[];const e=settings.boosts.find(x=>x.name===k);if(!e){settings.boosts.unshift({name:k,cost:num(b.cost)});ch=true}else if(e.cost!==num(b.cost)){e.cost=num(b.cost);ch=true}});if(ch){settings.boosts=settings.boosts.slice(0,8);saveSettings()}}

/* ----- vender ----- */
function openSell(p){const t=iso(today()),ask=num(p.askPrice);
  const ch=dd('v-ch',{value:'Wallapop con envío',items:()=>['Wallapop con envío','Wallapop en mano','En mano (otro)','Otra web'].map(x=>({value:x,label:x})),visualFor:()=>''});
  openModal(`${mhead('Marcar como vendido')}<div class="sh-b"><div class="item" style="margin-bottom:18px"><span class="art" style="width:52px;height:80px">${phoneArt(p.model,p.color,'art" style="width:46px;height:80px')}</span><div><b style="font-size:18px">${esc(label(p))}</b><small>En stock desde el ${fmtD(p.buy.date)} · ${daysIn(p)} días</small></div></div>
  <div class="fgrid"><div class="f"><label for="v-price">Precio de venta</label>${moneyIn('v-price',ask?String(ask).replace('.',','):'','0','autofocus')}</div><div class="f"><label for="v-date">Fecha</label><input class="in" type="date" id="v-date" value="${t}"></div>
  <div class="f"><label for="v-fees">Gastos de la venta</label>${moneyIn('v-fees','','0')}</div><div class="f"><span class="lab">Cómo lo vendiste</span>${ch}</div>
  <div class="f full"><span class="lab">Lo vendes con</span>${inclHTML('v-incl',p.buy.includes)}</div></div>
  <div class="big-profit" id="v-prev"><div><span>Beneficio</span><b id="v-ben">—</b></div><div class="m" id="v-m"></div></div>
  <div class="breakdown"><span class="mute">Compra${p.buy.method==='fin'?' (total de cuotas)':''}</span><span class="n">${money(buyCost(p))}</span>${num(p.extra)?`<span class="mute">Otros gastos</span><span class="n">${money(p.extra)}</span>`:''}${nb(p)?`<span class="mute">Destacados (${nb(p)})</span><span class="n">${money(boostCost(p))}</span>`:''}<span class="mute">Gastos de la venta</span><span class="n" id="v-fs">0 €</span><i class="hr"></i><span class="tot">Coste total</span><span class="tot n" id="v-tot"></span></div>
  <div class="err" id="v-err" style="margin-top:10px"></div></div><div class="sh-f"><span class="sp"></span><button class="btn soft" data-act="close">Cancelar</button><button class="btn acc" id="v-ok">${IC.check}Confirmar venta</button></div>`);
  sheet.querySelector('.incl').addEventListener('click',e=>{const b=e.target.closest('button');if(b)b.setAttribute('aria-pressed',b.getAttribute('aria-pressed')!=='true')});
  const upd=()=>{const pr=numIn($('#v-price').value),fe=numIn($('#v-fees').value),c=stockValue(p)+fe,b=pr-c;$('#v-fs').textContent=money(fe);$('#v-tot').textContent=money(c);$('#v-ben').textContent=pr?signed(b):'—';$('#v-m').innerHTML=pr?`${Math.round(b/pr*100)} % de margen<br>${daysIn(p)} días en stock`:'Escribe el precio';$('#v-prev').classList.toggle('ng',pr>0&&b<0)};
  ['v-price','v-fees'].forEach(i=>$('#'+i).addEventListener('input',upd));upd();
  $('#v-ok').onclick=()=>{const pr=numIn($('#v-price').value),d=$('#v-date').value;if(!(pr>0)){$('#v-err').textContent='Escribe el precio de venta';return}if(!parse(d)){$('#v-err').textContent='Pon la fecha';return}
    const before=JSON.parse(JSON.stringify(p)),n={...JSON.parse(JSON.stringify(p)),sale:{date:d,price:pr,fees:numIn($('#v-fees').value),channel:ddVal('v-ch'),includes:inclRead('v-incl')},listed:false};
    const r=$('#v-ok').getBoundingClientRect();closeModal();save(n);const b=profitOf(n);if(b>0)burst(r.left+r.width/2,r.top);toast(`Vendido · ${signed(b)} de beneficio`,{undo:()=>save(before)})}}

/* ----- destacar ----- */
function openBoost(p){const pre=settings.boosts||[],f=pre[0]||{name:'Destacado',cost:''};
  const kd=dd('b-kind',{value:f.name,custom:true,search:true,items:boostKinds,visualFor:()=>'',onChange:(v,it)=>{if(it.cost)$('#b-cost').value=String(it.cost).replace('.',',')}});
  openModal(`${mhead('Destacar anuncio')}<div class="sh-b"><div class="item" style="margin-bottom:18px"><span class="art">${phoneArt(p.model,p.color,'mini-art" style="width:30px;height:52px')}</span><div><b>${esc(label(p))}</b><small>${nb(p)?`Ya destacado ${nb(p)} ${pl(nb(p),'vez','veces')} · ${money(boostCost(p))}`:'Aún sin destacar'}</small></div></div>
  ${pre.length?`<div class="presets">${pre.map((b,i)=>`<button type="button" data-pi="${i}"><span style="color:var(--acc);width:15px">${IC.bolt}</span>${esc(b.name)} <b>${money(b.cost)}</b></button>`).join('')}</div>`:''}
  <div class="fgrid"><div class="f full"><span class="lab">Tipo de destacado</span>${kd}</div><div class="f"><label for="b-cost">Lo que te ha costado</label>${moneyIn('b-cost',String(f.cost).replace('.',','),'0','autofocus')}</div><div class="f"><label for="b-date">Fecha</label><input class="in" type="date" id="b-date" value="${iso(today())}"></div></div>
  <p class="note">Se guarda para la próxima vez: solo tendrás que pulsar un botón.</p><div class="err" id="b-err"></div></div><div class="sh-f"><span class="sp"></span><button class="btn soft" data-act="close">Cancelar</button><button class="btn acc" id="b-ok">${IC.bolt}Destacar</button></div>`);
  sheet.querySelectorAll('[data-pi]').forEach(x=>x.onclick=()=>{const b=pre[+x.dataset.pi];DD.get('b-kind').value=b.name;ddRefresh('b-kind');$('#b-cost').value=String(b.cost).replace('.',',');$('#b-cost').focus()});
  $('#b-ok').onclick=()=>{const c=numIn($('#b-cost').value);if(!(c>0)){$('#b-err').textContent='Escribe cuánto te ha costado';return}
    const before=JSON.parse(JSON.stringify(p)),n=JSON.parse(JSON.stringify(p));(n.boosts??=[]).push({kind:ddVal('b-kind')||'Destacado',cost:c,date:$('#b-date').value||iso(today())});rememberBoosts([n.boosts.at(-1)]);closeModal();save(n);toast(`Destacado · ${money(c)}`,{undo:()=>save(before)})}}

/* ----- ajustes ----- */
function openSettings(){const pref=themePref();
  const mdd=dd('st-m',{value:settings.months||3,items:()=>[2,3,4,6,9,12,18,24].map(x=>({value:x,label:`${x} cuotas`})),visualFor:()=>'',onChange:v=>{settings.months=v;saveSettings()}});
  openModal(`${mhead('Ajustes')}<div class="sh-b">
  <div class="sec">Apariencia</div><div class="seg" id="st-theme">${[['system','Automático',IC.auto],['light','Claro',IC.sun],['dark','Oscuro',IC.moon]].map(([k,l,ic])=>`<button type="button" data-k="${k}" aria-pressed="${pref===k}" style="display:flex;align-items:center;justify-content:center;gap:8px"><span style="width:18px;display:inline-flex">${ic.replace('<svg','<svg style="fill:none;stroke:currentColor;stroke-width:1.8;width:18px;height:18px"')}</span>${l}</button>`).join('')}</div>
  <div class="sec">Financiación</div><div class="fgrid"><div class="f"><span class="lab">Cuotas por defecto</span>${mdd}</div></div>
  <div class="sec">Destacados guardados</div><div class="list-edit" id="st-b"></div>
  <div class="sec">Copia de seguridad</div><p class="mute small" style="margin:0 0 12px">Tus datos están en la nube (Supabase), protegidos con tu cuenta, y se ven igual en el Mac y en el móvil. Descarga una copia de vez en cuando para guardarla también en tu ordenador.</p>
  <div style="display:flex;gap:10px;flex-wrap:wrap"><button class="btn soft" data-act="backup">${IC.dl}Descargar copia (.json)</button><label class="btn soft" for="st-imp" style="cursor:pointer">${IC.up}Importar copia</label><input type="file" id="st-imp" accept=".json,application/json" class="hide"></div>
  <div class="sec">Cuenta</div><div class="acct"><span>${IC.user||''}<b>${esc(AUTH.email||'')}</b></span><button class="btn soft" data-act="logout">Cerrar sesión</button></div>
  <div class="sec">Datos de ejemplo</div><div>${phones.some(p=>p.demo)?'<button class="btn dng" data-act="demo-off">Quitar datos de ejemplo</button>':'<button class="btn soft" data-act="demo-on">Cargar datos de ejemplo</button>'}</div>
  <p class="note">${phones.length} ${pl(phones.length,'iPhone registrado','iPhones registrados')} en la base de datos.</p></div><div class="sh-f"><span class="sp"></span><button class="btn pri" data-act="close">Hecho</button></div>`);
  $('#st-theme').addEventListener('click',e=>{const b=e.target.closest('button');if(!b)return;$$('#st-theme button').forEach(x=>x.setAttribute('aria-pressed',x===b));setTheme(b.dataset.k,e)});
  const drawB=()=>{const L=settings.boosts||[];$('#st-b').innerHTML=L.length?L.map((b,i)=>`<div><span class="chip acc">${IC.bolt}</span><span class="t">${esc(b.name)}</span><b class="n" style="font-weight:500">${money(b.cost)}</b><button class="ic" data-x="${i}" aria-label="Quitar">${IC.x}</button></div>`).join(''):'<div class="mute small">Se guardan solos cuando destacas un anuncio.</div>';
    $$('#st-b [data-x]').forEach(x=>x.onclick=()=>{settings.boosts.splice(+x.dataset.x,1);saveSettings();drawB()})};drawB();
  $('#st-imp').onchange=async e=>{const f=e.target.files[0];if(!f)return;try{const j=JSON.parse(await f.text());const L=(Array.isArray(j)?j:j.phones||[]).filter(p=>p&&p.buy&&p.model);
    if(!L.length){toast('El archivo no tiene iPhones válidos','err');return}
    if(await ask('Importar copia',`Se van a importar <b>${L.length}</b> ${pl(L.length,'iPhone','iPhones')}. Los que ya existan con el mismo identificador se sustituirán.`,'Importar')){
      await saveMany(L.map(p=>({...p,id:typeof p.id==='string'&&/^[\w\-.~:@+]{1,120}$/.test(p.id)?p.id:newId()})));
      if(j.settings&&typeof j.settings==='object'){settings={months:3,boosts:[],...j.settings};saveSettings()}toast(`${L.length} ${pl(L.length,'iPhone importado','iPhones importados')}`)}}catch{toast('No se pudo leer el archivo','err')}}}

/* ----- buscador ⌘K ----- */
/* ----- búsqueda ----- */
const norm=t=>String(t??'').normalize('NFD').replace(/[\u0300-\u036f]/g,'').toLowerCase();
const reEsc=t=>t.replace(/[.*+?^${}()|[\]\\]/g,'\\$&');
function phoneHay(p){return norm([p.model,p.storage,p.color,p.grade,p.imei,p.notes,p.buy?.source,p.sale?.channel,inclLabel(p.buy?.includes).join(' '),
  p.sale?'vendido vendidos':'stock en venta',p.listed?'publicado':'',p.buy?.method==='fin'?'financiado cuotas plazos':'de golpe contado',nb(p)?'destacado':''].join(' · '))}
// Cada palabra tiene que aparecer al principio de una palabra («12» no encuentra «128 GB»; «az» sí encuentra «azul»).
// Números largos (5+ cifras) se buscan en cualquier sitio, para el IMEI.
function termRe(t){return /^\d{5,}$/.test(t)?new RegExp(reEsc(t)):/^\d+$/.test(t)?new RegExp('(^|\\D)'+reEsc(t)+'(?!\\d)'):new RegExp('(^|[^a-z0-9])'+reEsc(t))}
function phoneScore(p,terms){if(!terms.length)return 1;const h=phoneHay(p),m=norm(p.model);let sc=0;
  for(const t of terms){const re=termRe(t);if(!re.test(h))return -1;sc+=re.test(m)?3:1}return sc+(p.sale?0:.5)}
const qTerms=q=>norm(q).split(/[\s,·]+/).filter(Boolean).map(t=>t.replace(/^iphone$/,'')).filter(Boolean);
function searchPhones(q,limit=80){const terms=qTerms(q);const L=phones.map(p=>({p,s:phoneScore(p,terms)})).filter(x=>x.s>=0);
  L.sort((a,b)=>b.s-a.s||(!a.p.sale&&b.p.sale?-1:a.p.sale&&!b.p.sale?1:(b.p.sale?.date||b.p.buy.date||'').localeCompare(a.p.sale?.date||a.p.buy.date||'')));return L.slice(0,limit).map(x=>x.p)}
const phoneSub=p=>[p.color||'Sin color',p.sale?`vendido ${fmtD(p.sale.date)} · ${signed(profitOf(p))}`:`en stock · ${daysIn(p)} ${pl(daysIn(p),'día','días')}`].join(' · ');
const isTouch=()=>matchMedia('(pointer:coarse)').matches||innerWidth<860;

function openPalette(){if(isTouch())return openSearch();const go=v=>()=>{location.hash=v};
  openMenu(null,{palette:true,search:true,searchPh:'Busca un iPhone, un color, un IMEI… o una acción',items:()=>[
    {label:'Nuevo iPhone',icon:IC.plus,group:'Acciones',kbd:'N',run:()=>openPhone()},
    {label:'Ir a Resumen',icon:IC.home,group:'Acciones',run:go('resumen')},{label:'Ir a Stock',icon:IC.caseI,group:'Acciones',run:go('stock')},{label:'Ir a Ventas',icon:IC.tag,group:'Acciones',run:go('ventas')},{label:'Ir a Cuotas',icon:IC.card,group:'Acciones',run:go('cuotas')},{label:'Ir a Cuentas',icon:IC.dl,group:'Acciones',run:go('contabilidad')},{label:'Abrir la consola de la base de datos',icon:IDB.term,group:'Acciones',run:go('datos')},
    {label:'Cambiar a modo '+(document.documentElement.dataset.theme==='dark'?'claro':'oscuro'),icon:IC.moon,group:'Acciones',run:()=>toggleTheme()},
  ],filter:(raw,acts)=>{const q=norm(raw).trim();const P=searchPhones(raw,q?40:12).map(p=>({label:label(p),sub:phoneSub(p),group:q?'iPhones':(p.sale?'Vendidos recientes':'En stock'),visual:phoneArt(p.model,p.color,'mini-art'),run:()=>openPhone(p)}));
    if(!q)return[...acts,...P];const A=acts.filter(a=>qTerms(raw).every(t=>norm(a.label).includes(t)));return[...P,...A]}})}

/* Buscador a pantalla completa para el móvil: se ajusta al teclado y deja la página donde estaba */
function openSearch(){if($('#srch'))return;closeMenu();const y=scrollY,B=document.body,H=document.documentElement;
  const el=document.createElement('div');el.id='srch';el.className='srch';el.setAttribute('role','dialog');el.setAttribute('aria-label','Buscar iPhone');
  let filt='all';
  el.innerHTML=`<div class="srch-h"><label class="srch-in">${IC.search}<input id="srch-q" type="search" inputmode="search" enterkeyhint="search" autocomplete="off" autocorrect="off" autocapitalize="off" spellcheck="false" placeholder="Modelo, color, IMEI…"><button type="button" class="srch-clr" aria-label="Borrar" hidden>${IC.x}</button></label><button type="button" class="srch-x">Cancelar</button></div>
    <div class="srch-f" role="group" aria-label="Filtrar"><button data-f="all" aria-pressed="true">Todos</button><button data-f="stock" aria-pressed="false">En stock</button><button data-f="sold" aria-pressed="false">Vendidos</button></div>
    <div class="srch-l" id="srch-l"></div>`;
  B.append(el);
  // bloquea la página de detrás sin que salte al cerrar el teclado
  B.style.position='fixed';B.style.top=-y+'px';B.style.left='0';B.style.right='0';H.classList.add('srch-open');
  const vv=window.visualViewport,fit=()=>{const h=vv?vv.height:innerHeight;el.style.height=h+'px';el.style.top=(vv?vv.offsetTop:0)+'px'};fit();
  vv?.addEventListener('resize',fit);vv?.addEventListener('scroll',fit);
  const inp=$('#srch-q'),list=$('#srch-l'),clr=el.querySelector('.srch-clr');
  const draw=()=>{const q=inp.value;clr.hidden=!q;let L=searchPhones(q,200);if(filt==='stock')L=L.filter(p=>!p.sale);if(filt==='sold')L=L.filter(p=>p.sale);
    const terms=qTerms(q);
    list.innerHTML=L.length?`<div class="srch-n">${q?`${L.length} ${pl(L.length,'resultado','resultados')}`:filt==='sold'?'Vendidos, del más reciente':filt==='stock'?'En stock':'Todos tus iPhones'}</div>`+L.map(p=>{const pr=p.sale?profitOf(p):null;
      return`<button type="button" class="srch-r" data-id="${esc(p.id)}">${phoneArt(p.model,p.color,'mini-art')}<span class="t"><b>${hl(label(p),terms)}</b><small>${hl([p.color||'Sin color',p.grade,p.imei?'IMEI '+p.imei:''].filter(Boolean).join(' · '),terms)}</small></span><span class="v">${p.sale?`<b class="${pr<0?'negc':'pos'}">${esc(signed0(pr))}</b><small>vendido ${esc(fmtD(p.sale.date))}</small>`:`<b>${esc(money0(stockValue(p)))}</b><small>${daysIn(p)} ${pl(daysIn(p),'día','días')} en stock</small>`}</span></button>`}).join('')
      :`<div class="srch-e">${phones.length?`<b>Nada con «${esc(q)}»</b><span>Prueba con el modelo (por ejemplo «15 pro»), el color o parte del IMEI.</span>`:'<b>Aún no tienes iPhones</b>'}</div>`;list.scrollTop=0};
  const close=(then)=>{vv?.removeEventListener('resize',fit);vv?.removeEventListener('scroll',fit);inp.blur();
    B.style.position=B.style.top=B.style.left=B.style.right='';H.classList.remove('srch-open');scrollTo(0,y);el.classList.add('out');setTimeout(()=>{el.remove();then?.()},RM?0:180)};
  inp.addEventListener('input',draw);
  inp.addEventListener('keydown',e=>{if(e.key==='Enter'){e.preventDefault();inp.blur()}else if(e.key==='Escape')close()});
  clr.onclick=()=>{inp.value='';draw();inp.focus()};
  el.querySelector('.srch-x').onclick=()=>close();
  el.querySelector('.srch-f').onclick=e=>{const b=e.target.closest('button');if(!b)return;filt=b.dataset.f;el.querySelectorAll('.srch-f button').forEach(x=>x.setAttribute('aria-pressed',x===b));draw()};
  // al deslizar la lista se esconde el teclado y se ven más resultados
  list.addEventListener('touchstart',()=>{if(document.activeElement===inp)inp.blur()},{passive:true});
  list.addEventListener('click',e=>{const r=e.target.closest('.srch-r');if(!r)return;const p=phones.find(x=>x.id===r.dataset.id);close(()=>p&&openPhone(p))});
  draw();requestAnimationFrame(()=>{el.classList.add('on');inp.focus()})}
function hl(text,terms){let h=esc(text);if(!terms.length)return h;
  for(const t of terms){if(t.length<1)continue;const re=new RegExp('('+reEsc(esc(t))+')','gi');h=h.replace(re,'<mark>$1</mark>')}return h}

/* ----- exportar ----- */
function saveFile(name,text){try{const type=name.endsWith('.csv')?'text/csv':'application/json';const url=URL.createObjectURL(new Blob([text],{type}));const a=document.createElement('a');a.href=url;a.download=name;document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(url),4000);toast('Archivo descargado')}catch{toast('No se pudo exportar','err')}}
const csvN=n=>String(r2(num(n))).replace('.',',');const csvS=s=>{s=String(s??'');if(/^[=+\-@]/.test(s))s="'"+s;return/[;"\n]/.test(s)?'"'+s.replace(/"/g,'""')+'"':s};
function csvSales(){const L=soldAll();const h=['Fecha compra','Fecha venta','Modelo','Capacidad','Color','IMEI','Comprado con','Método compra','Precio compra','Total financiado','Otros gastos','Nº destacados','Coste destacados','Gastos venta','Coste total','Precio venta','Vendido con','Beneficio','Días en stock','Canal'];
  const rows=L.map(p=>[p.buy.date,p.sale.date,csvS(p.model),csvS(p.storage),csvS(p.color),csvS(p.imei),csvS(inclLabel(p.buy.includes).join(', ')),p.buy.method==='fin'?'Financiado':'De golpe',csvN(p.buy.price),p.buy.method==='fin'?csvN(buyCost(p)):'',csvN(p.extra),nb(p),csvN(boostCost(p)),csvN(p.sale.fees),csvN(totalCost(p)),csvN(p.sale.price),csvS(inclLabel(p.sale.includes).join(', ')),csvN(profitOf(p)),dts(p),csvS(p.sale.channel)].join(';'));
  saveFile(`ventas-iphone-${iso(today())}.csv`,'﻿'+[h.join(';'),...rows].join('\n'))}
function csvLedger(){const y=ui.lyear,R=ledger(y);const h=['Mes','Compras (uds)','Ventas (uds)','Ingresos','Coste de lo vendido','Beneficio','Destacados','Salidas de caja','Flujo de caja'];
  saveFile(`cuentas-${y}.csv`,'﻿'+[h.join(';'),...R.map(r=>[cap(MES[r.m]),r.nb,r.ns,csvN(r.ing),csvN(r.cogs),csvN(r.ben),csvN(r.dest),csvN(r.sal),csvN(r.flujo)].join(';'))].join('\n'))}
async function backup(){try{const d=await rpc('revendo_read');saveFile(`revendo-copia-${iso(today())}.json`,JSON.stringify({app:'revendo',version:1,exportedAt:new Date().toISOString(),settings:d.settings,phones:d.phones},null,2));toast('Copia descargada')}catch(e){toast('No se pudo descargar la copia: '+e.message,'err')}}

/* ----- datos de ejemplo ----- */
async function demoOnF(){const t=today();let sd=11;const rnd=()=>(sd=(sd*16807)%2147483647)/2147483647;const pick=a=>a[Math.floor(rnd()*a.length)];
  const M=[['iPhone 11','64 GB',150,215],['iPhone 12','128 GB',200,265],['iPhone 12 Pro','128 GB',255,335],['iPhone 13','128 GB',285,370],['iPhone 13 mini','128 GB',235,310],['iPhone 13 Pro','256 GB',390,500],['iPhone 14','128 GB',360,455],['iPhone 14 Pro','128 GB',485,610],['iPhone 15','128 GB',520,640],['iPhone 15 Pro','256 GB',690,835],['iPhone 16','128 GB',610,720],['iPhone 16 Pro Max','256 GB',900,1060],['iPhone 17 Pro','256 GB',1050,1210],['iPhone Air','256 GB',780,900]];
  const out=[];for(let i=0;i<26;i++){const[m,gb,bp,sp]=pick(M);const cols=modelInfo(m).colors;const ago=3+Math.floor(rnd()*175),bd=addDays(t,-ago),fin=rnd()<.3,price=Math.round(bp*(.92+rnd()*.14)/5)*5;
    const boosts=[];if(rnd()<.45){const k=1+Math.floor(rnd()*2);for(let j=0;j<k;j++)boosts.push({kind:pick(['Destacado','Destacado 7 días']),cost:pick([2.99,4.99,6.99]),date:iso(addDays(bd,2+j*5))})}
    const sell=Math.round((boosts.length?4:8)+rnd()*(boosts.length?12:28)),sdte=addDays(bd,sell),sold=sdte<t&&rnd()<.86;
    const inc=['caja','cable','funda'].filter(()=>rnd()<.5);
    const p={id:'demo-'+i,demo:true,model:m,storage:gb,color:pick(cols)[0],battery:80+Math.floor(rnd()*20),grade:pick(['Como nuevo','Muy bueno','Bueno']),buy:{date:iso(bd),price,source:pick(['Wallapop','Wallapop','Particular']),method:fin?'fin':'cash',months:3,total:fin?price:0,firstDue:fin?iso(bd):'',includes:inc,paid:fin?Array.from({length:3},(_,j)=>addMonths(bd,j)<t):[]},extra:rnd()<.15?pick([25,35,49]):0,extraNote:'',boosts:boosts.filter(b=>parse(b.date)<=(sold?sdte:t)),askPrice:Math.round(sp*1.04/5)*5,listed:!sold&&rnd()<.7,createdAt:Date.now()};
    if(sold)p.sale={date:iso(sdte),price:Math.round(sp*(.92+rnd()*.13)/5)*5,fees:0,channel:pick(['Wallapop con envío','Wallapop en mano']),includes:inc.concat(rnd()<.3?['funda']:[]).filter((v,i,a)=>a.indexOf(v)===i)};out.push(p)}
  closeModal();await saveMany(out);render(true);toast('Datos de ejemplo cargados')}
async function demoOffF(){const L=phones.filter(p=>p.demo);if(!L.length)return;if(!await ask('Quitar datos de ejemplo',`Se borrarán los ${L.length} iPhones de ejemplo. Tus datos reales no se tocan.`,'Quitar ejemplo',true))return;
  phones=phones.filter(p=>!p.demo);render(true);await queue(()=>api('/demo',{method:'DELETE'}));toast('Ejemplo eliminado')}

/* ----- toast y efectos ----- */
let tt;function toast(msg,o={}){const el=$('#toast');el.className='toast'+(o==='err'?' err':'');el.textContent='';const s=document.createElement('span');s.textContent=msg;el.append(s);
  if(o.undo){const b=document.createElement('button');b.textContent='Deshacer';b.onclick=()=>{o.undo();el.classList.remove('on')};el.append(b)}
  requestAnimationFrame(()=>el.classList.add('on'));clearTimeout(tt);tt=setTimeout(()=>el.classList.remove('on'),o.undo?6000:3200)}
function burst(x,y){if(RM)return;const cs=['#FF3B00','#FF7A4D','#111113','#FFFFFF','#C4C4CA'];for(let i=0;i<30;i++){const s=document.createElement('i');s.className='spark-p';const a=Math.random()*Math.PI*2,d=70+Math.random()*130;
  s.style.cssText=`left:${x}px;top:${y}px;background:${cs[i%cs.length]};--x:${Math.cos(a)*d}px;--y:${Math.sin(a)*d-50}px;--r:${Math.random()*600}deg`;document.body.append(s);setTimeout(()=>s.remove(),1200)}}

/* ----- tema claro / oscuro ----- */
const themePref=()=>{try{return localStorage.getItem('revendo-theme')||'system'}catch{return'system'}};
const mq=matchMedia('(prefers-color-scheme: dark)');
function applyTheme(pref){const dark=pref==='dark'||(pref==='system'&&mq.matches);document.documentElement.dataset.theme=dark?'dark':'light';document.querySelector('meta[name=theme-color]').content=dark?'#0A0A0B':'#ECEDEF'}
function setTheme(pref,ev){try{localStorage.setItem('revendo-theme',pref)}catch{}
  const before=document.documentElement.dataset.theme,dark=pref==='dark'||(pref==='system'&&mq.matches);if((dark?'dark':'light')===before)return;
  if(document.startViewTransition&&!RM&&ev&&ev.clientX!==undefined){const x=ev.clientX,y=ev.clientY,r=Math.hypot(Math.max(x,innerWidth-x),Math.max(y,innerHeight-y));
    const t=document.startViewTransition(()=>applyTheme(pref));t.ready.then(()=>document.documentElement.animate({clipPath:[`circle(0px at ${x}px ${y}px)`,`circle(${r}px at ${x}px ${y}px)`]},{duration:600,easing:'cubic-bezier(.2,.8,.2,1)',pseudoElement:'::view-transition-new(root)'})).catch(()=>{})}
  else applyTheme(pref)}
function toggleTheme(ev){setTheme(document.documentElement.dataset.theme==='dark'?'light':'dark',ev)}
mq.addEventListener('change',()=>{if(themePref()==='system')applyTheme('system')});

/* ================= eventos ================= */
const byId=id=>phones.find(p=>p.id===id);
function moreMenu(anchor,p){openMenu(anchor,{width:290,alignRight:true,items:()=>[
  {label:'Editar ficha',icon:IC.edit,run:()=>openPhone(p)},{label:'Destacar',icon:IC.bolt,run:()=>openBoost(p)},{label:'Marcar como vendido',icon:IC.tag,run:()=>openSell(p)},
  {label:p.listed?'Marcar sin publicar':'Marcar como publicado',icon:IC.check,run:()=>{save({...JSON.parse(JSON.stringify(p)),listed:!p.listed});toast(p.listed?'Anuncio sin publicar':'Anuncio publicado')}},
  {label:'Duplicar',sub:'Para otro igual que hayas comprado',icon:IC.copy,run:()=>{const c=JSON.parse(JSON.stringify(p));c.id=newId();c.createdAt=Date.now();c.boosts=[];delete c.sale;c.imei='';c.demo=false;c.buy.paid=[];save(c);toast('Duplicado en el stock')}},
  {label:'Eliminar',icon:IC.trash,danger:true,run:()=>delPhone(p)}]})}
async function delPhone(p){const d=JSON.parse(JSON.stringify(p));if(await ask('Eliminar iPhone',`¿Eliminar <b>${esc(label(d))}</b> y todo su historial?`,'Eliminar',true)){removeP(d.id);toast('iPhone eliminado',{undo:()=>save(d)})}}
function exportMenu(anchor){openMenu(anchor,{width:anchor.offsetWidth,items:()=>[{label:'Ventas',sub:'CSV para Excel o Numbers',icon:IC.tag,run:csvSales},{label:`Cuentas de ${ui.lyear}`,sub:'CSV mes a mes',icon:IC.dl,run:csvLedger},{label:'Copia completa',sub:'JSON con todos tus datos',icon:IC.box,run:backup}]})}
document.addEventListener('click',async e=>{const ddb=e.target.closest('[data-dd]');if(ddb){e.preventDefault();openDD(ddb.dataset.dd);return}
  const el=e.target.closest('[data-act]');if(!el)return;const a=el.dataset.act,p=el.dataset.id?byId(el.dataset.id):null;if(el.tagName!=='A')e.preventDefault();
  switch(a){
  case'new':openPhone();break;case'edit':if(p)openPhone(p);break;case'sell':if(p)openSell(p);break;case'boost':if(p)openBoost(p);break;
  case'more':if(p)moreMenu(el,p);break;case'close':closeModal();break;case'settings':openSettings();break;case'palette':openPalette();break;case'theme':toggleTheme(e);break;case'export':exportMenu(el);break;
  case'mode':ui.mode=el.dataset.m;ui.anchor=today();chartAnim=true;saveUI();render('soft');break;
  case'prev':ui.anchor=shift(ui.mode,ui.anchor,-1);chartAnim=true;render('soft');break;case'next':ui.anchor=shift(ui.mode,ui.anchor,1);chartAnim=true;render('soft');break;case'now':ui.anchor=today();chartAnim=true;render('soft');break;
  case'donut':ui.donut=el.dataset.k;saveUI();render('soft');break;case'sf':ui.sf=el.dataset.k;render();break;case'sv':ui.sv=el.dataset.k;saveUI();render();break;case'vv':ui.vv=el.dataset.k;saveUI();$$('[data-act=vv]').forEach(b=>b.setAttribute('aria-pressed',b.dataset.k===ui.vv));fillVentas();break;
  case'pay':if(p){const before=JSON.parse(JSON.stringify(p)),n=JSON.parse(JSON.stringify(p)),i=+el.dataset.i;n.buy.paid=cuotasOf(n).map(x=>x.paid);n.buy.paid[i]=!n.buy.paid[i];save(n);toast(n.buy.paid[i]?`Cuota ${i+1} pagada`:`Cuota ${i+1} pendiente`,{undo:()=>save(before)})}break;
  case'del':if(draft){const d=byId(draft.id)||draft;closeModal();setTimeout(()=>delPhone(d),RM?0:320)}break;
  case'unsell':if(draft){const d=JSON.parse(JSON.stringify(byId(draft.id)||draft));closeModal();const n={...d};delete n.sale;save(n);toast('Venta deshecha: vuelve al stock',{undo:()=>save(d)})}break;
  case'csv-sales':csvSales();break;case'csv-ledger':csvLedger();break;case'backup':backup();break;case'logout':closeModal();logout();break;
  case'db-open':DB.sel=el.dataset.n;DB.tab='table';DB.page=0;DB.order=null;drawDbSide();drawDbTabs();drawDbPane();break;
  case'db-console':DB.tab='console';drawDbSide();drawDbTabs();drawDbPane();break;
  case'db-sort':{const c=el.dataset.c;if(DB.order===c)DB.dir=DB.dir==='asc'?'desc':'asc';else{DB.order=c;DB.dir='asc'}DB.page=0;drawTable();break}
  case'db-page':DB.page=Math.max(0,DB.page+(+el.dataset.k));drawTable();break;
  case'db-query-table':DB.tab='console';drawDbSide();drawDbTabs();drawDbPane();$('#term-ta').value=`SELECT * FROM ${el.dataset.n} LIMIT 100;`;autosize();runInput();break;
  case'db-mode':{const w=el.dataset.k==='rw';if(w&&!DB.write){if(!await ask('Permitir cambios en la base de datos','Con este modo, las consultas de la consola <b>modifican o borran datos de verdad</b>. Desde aquí no se puede deshacer, así que si vas a tocar algo importante descarga antes una copia en <b>Ajustes</b>.<br><br>Para el día a día es mejor usar las pantallas de Revendo: la consola es para consultas y arreglos puntuales.','Permitir cambios',true))break}
    DB.write=w;$$('#db-mode button').forEach(b=>b.setAttribute('aria-pressed',(b.dataset.k==='rw')===w));setPrompt();if(DB.term)tprint(w?'Modo «Permitir cambios» activado: las consultas modifican los datos.':'Modo solo lectura activado.','info');break}
  case'demo-on':demoOnF();break;case'demo-off':closeModal();demoOffF();break}});
document.addEventListener('input',e=>{if(e.target.dataset?.in==='q'){ui.q=e.target.value;fillVentas()}});
addEventListener('keydown',e=>{if((e.metaKey||e.ctrlKey)&&e.key.toLowerCase()==='k'){e.preventDefault();if(MENU)closeMenu();else openPalette();return}
  if(e.key==='Escape'){if(MENU){closeMenu();return}if(!scrim.hidden)closeModal();return}
  if(e.key.toLowerCase()==='n'&&!e.metaKey&&!e.ctrlKey&&scrim.hidden&&!MENU&&!/INPUT|TEXTAREA/.test(document.activeElement?.tagName||'')){e.preventDefault();openPhone()}});
const VIEWS=['resumen','stock','ventas','cuotas','contabilidad','datos'];
function route(){const h=location.hash.slice(1);ui.view=VIEWS.includes(h)?h:'resumen';if(scrim&&!scrim.hidden)closeModal();if(ui.view==='resumen')chartAnim=true;render()}
addEventListener('hashchange',route);route();boot();

/* ================= acceso ================= */
const APP_V='26';
// Si hay una versión nueva publicada, se recarga sola (GitHub deja la página en caché unos minutos)
async function checkUpdate(){try{const r=await fetch('version.json?t='+Date.now(),{cache:'no-store'});if(!r.ok)return;const v=String((await r.json()).v);
  if(v&&v!==APP_V&&!pending&&scrim.hidden){let tried='';try{tried=sessionStorage.getItem('revendo-upd')||''}catch{}if(tried===v)return;try{sessionStorage.setItem('revendo-upd',v)}catch{}
    const u=new URL(location.href);u.searchParams.set('v',v);location.replace(u.toString())}}catch{}}
document.addEventListener('visibilitychange',()=>{if(!document.hidden)checkUpdate()});addEventListener('focus',checkUpdate);addEventListener('pageshow',checkUpdate);setInterval(checkUpdate,5*60*1000);
async function boot(){checkUpdate();setSync('loading');let ses=null;try{ses=(await TO(sb.auth.getSession(),8000)).data.session}catch{}
  if(ses)return afterPassword(ses);showLogin()}
// Tras la contraseña: comprueba que es la cuenta dueña y pide el código de verificación en dos pasos
async function afterPassword(ses,msg){AUTH.email=ses?.user?.email||'';
  let st=null;try{const r=await withTimeout(sb.rpc('revendo_status'),8000);if(!r.error)st=r.data}catch{}
  if(st&&!(st.is_owner_user??st.is_owner)){await sb.auth.signOut().catch(()=>{});return showLogin('Esta cuenta no tiene acceso a Revendo')}
  let aal=null;try{aal=(await TO(sb.auth.mfa.getAuthenticatorAssuranceLevel(),8000)).data}catch{}
  if(aal?.currentLevel==='aal2'){AUTH.ok=true;return start()}
  let fs=null;try{fs=(await TO(sb.auth.mfa.listFactors(),8000)).data}catch{}
  if(!fs&&!aal){return drawOffline(ses)}
  const ok=(fs?.totp||[]).find(f=>f.status==='verified');
  if(ok)return drawMfa('verify',{factorId:ok.id,msg});
  for(const f of(fs?.all||[]))if(f.status!=='verified')await sb.auth.mfa.unenroll({factorId:f.id}).catch(()=>{});
  return drawMfa('enroll',{msg})}
// Si no hay forma de comprobar la sesión (sin internet o el servidor no responde), se dice claramente y se puede reintentar
function drawOffline(ses){document.body.classList.add('locked');setSync('err');$('#login')?.remove();const el=document.createElement('div');el.id='login';el.className='login';
  el.innerHTML=`<div class="lcard"><div class="lhead"><span class="logo"><svg viewBox="0 0 32 32"><rect x="9" y="5" width="14" height="22" rx="4" fill="#fff"/><rect x="11.5" y="7.5" width="5.5" height="5.5" rx="1.8" fill="#FF3B00"/></svg></span><div><h1>Sin conexión</h1><p>No se ha podido conectar con tus datos. Revisa el internet y vuelve a intentarlo.</p></div></div><button class="btn pri" id="off-retry">Reintentar</button><button class="lalt" id="off-out">Cerrar sesión</button></div>`;
  document.body.append(el);$('#off-retry').onclick=()=>{el.remove();boot()};$('#off-out').onclick=logout}
function start(){$('#login')?.remove();document.body.classList.remove('locked');reload()}
let lostOnce=false;
async function authLost(){if(lostOnce||!AUTH.ok)return;lostOnce=true;AUTH.ok=false;const ses=(await sb.auth.getSession()).data.session;
  if(ses)await afterPassword(ses,'Por seguridad, vuelve a poner el código.');else showLogin('Tu sesión ha caducado. Vuelve a entrar.');lostOnce=false}
async function logout(){await TO(sb.auth.signOut(),5000).catch(()=>{});try{localStorage.removeItem('revendo-auth')}catch{}AUTH.ok=false;phones=[];settings={months:3,boosts:[]};loaded=false;render();showLogin()}
const isIOS=/iPhone|iPad|iPod/.test(navigator.userAgent)||(navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1);
async function drawMfa(mode,o={}){document.body.classList.add('locked');setSync('loading');$('#login')?.remove();
  const el=document.createElement('div');el.id='login';el.className='login';document.body.append(el);
  let factorId=o.factorId,qr='',secret='',uri='';
  if(mode==='enroll'){el.innerHTML='<div class="lcard"><p class="mute">Preparando…</p></div>';
    const r=await TO(sb.auth.mfa.enroll({factorType:'totp',friendlyName:'Revendo '+new Date().toISOString().slice(0,16),issuer:'Revendo'})).catch(e=>({error:e}));
    if(r.error){el.innerHTML=`<div class="lcard"><p class="lerr">No se pudo preparar la verificación: ${esc(r.error.message)}</p><button class="btn soft" id="m-out">Cerrar sesión</button></div>`;$('#m-out').onclick=logout;return}
    factorId=r.data.id;qr=r.data.totp.qr_code;secret=r.data.totp.secret;uri=r.data.totp.uri}
  const head=`<div class="lhead"><span class="logo shield">${'<svg viewBox="0 0 24 24" fill="none" stroke="#fff" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 3l7 3v5c0 4.5-3 8.3-7 10-4-1.7-7-5.5-7-10V6z"/><path d="M9 12l2 2 4-4"/></svg>'}</span><div><h1>${mode==='enroll'?'Protege tu cuenta':'Código de verificación'}</h1><p>${mode==='enroll'?'Verificación en dos pasos: además de la contraseña, un código que cambia cada 30 segundos':'Abre Contraseñas (o tu app de autenticación) y escribe el código de Revendo'}</p></div></div>`;
  const enroll=mode!=='enroll'?'':`<ol class="msteps">
      <li>${isIOS?`Pulsa <b>Añadir a Contraseñas</b> y guarda el código de verificación.`:`Escanea este código con la <b>cámara del iPhone</b> y pulsa <b>Añadir código de verificación en Contraseñas</b>.`}</li>
      <li>Escribe aquí el código de 6 cifras que te aparece.</li></ol>
    ${isIOS?`<a class="btn soft madd" href="${esc(uri)}">Añadir a Contraseñas</a>`:`<div class="mqr"><img alt="Código QR para la verificación en dos pasos" src="${esc(qr)}"></div>`}
    <details class="msec"><summary>¿No puedes ${isIOS?'añadirlo':'escanearlo'}? Escribe esta clave a mano</summary><code id="m-secret">${esc(secret.replace(/(.{4})/g,'$1 ').trim())}</code><button type="button" class="btn soft" id="m-copy">Copiar clave</button></details>`;
  el.innerHTML=`<form class="lcard" novalidate>${head}${enroll}
    <label class="f"><span class="lab">Código de 6 cifras</span><input class="in mcode" id="m-code" inputmode="numeric" autocomplete="one-time-code" pattern="[0-9]*" maxlength="6" placeholder="000000" required></label>
    <p class="lerr" id="m-err" role="alert">${o.msg?esc(o.msg):''}</p>
    <button class="btn pri" id="m-go" type="submit">${mode==='enroll'?'Activar y entrar':'Entrar'}</button>
    <button class="lalt" type="button" id="m-out">Cerrar sesión</button>
    ${mode==='enroll'?'':'<p class="lnote">¿Has perdido el móvil? Desde Supabase (Authentication → Users → tu usuario) puedes quitar la verificación y volver a configurarla.</p>'}</form>`;
  const code=$('#m-code'),err=t=>{$('#m-err').textContent=t};setTimeout(()=>code.focus(),60);
  $('#m-out').onclick=logout;
  $('#m-copy')?.addEventListener('click',()=>{navigator.clipboard?.writeText(secret).then(()=>toast('Clave copiada'),()=>{})});
  code.addEventListener('input',()=>{code.value=code.value.replace(/\D/g,'').slice(0,6);if(code.value.length===6)el.querySelector('form').requestSubmit()});
  el.querySelector('form').onsubmit=async e=>{e.preventDefault();const c=code.value.trim(),btn=$('#m-go');err('');
    if(!/^\d{6}$/.test(c))return err('Escribe las 6 cifras del código');
    btn.disabled=true;btn.textContent='Comprobando…';
    const r=await TO(sb.auth.mfa.challengeAndVerify({factorId,code:c})).catch(e=>({error:e}));
    if(r.error){btn.disabled=false;btn.textContent=mode==='enroll'?'Activar y entrar':'Entrar';code.value='';code.focus();
      const m=r.error.message||'';return err(/invalid|expired|incorrect/i.test(m)?'Código incorrecto o caducado. Prueba con el siguiente.':/rate|too many/i.test(m)?'Demasiados intentos. Espera un momento.':/fetch|network|load failed/i.test(m)?'No hay conexión a internet':m)}
    AUTH.ok=true;el.classList.add('out');setTimeout(start,250);if(mode==='enroll')toast('Verificación en dos pasos activada')}}
const withTimeout=(p,ms)=>Promise.race([p,new Promise((_,r)=>setTimeout(()=>r(new Error('timeout')),ms))]);
function showLogin(msg){document.body.classList.add('locked');let known=null;try{known=localStorage.getItem('revendo-has-owner')}catch{}
  drawLogin(msg,known==='0');
  withTimeout(sb.rpc('revendo_status'),6000).then(r=>{if(r.error)return;const has=!!r.data.owner_exists;try{localStorage.setItem('revendo-has-owner',has?'1':'0')}catch{}
    const el=$('#login');if(el&&el.dataset.create!==String(!has)&&!$('#l-mail').value)drawLogin(msg,!has)}).catch(()=>{})}
function drawLogin(msg,create){$('#login')?.remove();
  const el=document.createElement('div');el.id='login';el.className='login';el.dataset.create=String(create);
  el.innerHTML=`<form class="lcard" novalidate><div class="lhead"><span class="logo"><svg viewBox="0 0 32 32"><rect x="9" y="5" width="14" height="22" rx="4" fill="#fff"/><rect x="11.5" y="7.5" width="5.5" height="5.5" rx="1.8" fill="#FF3B00"/></svg></span><div><h1>Revendo</h1><p>${create?'Crea tu cuenta para guardar tus datos en la nube':'Entra para ver tus cuentas'}</p></div></div>
    <label class="f"><span class="lab">Email</span><input class="in" id="l-mail" type="email" autocomplete="${create?'username':'email'}" inputmode="email" autocapitalize="off" spellcheck="false" required></label>
    <label class="f"><span class="lab">Contraseña</span><input class="in" id="l-pass" type="password" autocomplete="${create?'new-password':'current-password'}" required minlength="8"></label>
    ${create?'<label class="f"><span class="lab">Repite la contraseña</span><input class="in" id="l-pass2" type="password" autocomplete="new-password" required></label><p class="lnote">Solo se puede crear <b>una</b> cuenta: la tuya. Después nadie más podrá registrarse.</p>':''}
    <p class="lerr" id="l-err" role="alert">${msg?esc(msg):''}</p>
    <button class="btn pri" id="l-go" type="submit">${create?'Crear cuenta':'Entrar'}</button></form>`;
  document.body.append(el);setSync('loading');setTimeout(()=>$('#l-mail')?.focus(),60);
  const err=t=>{$('#l-err').textContent=t};
  el.querySelector('form').onsubmit=async e=>{e.preventDefault();const mail=$('#l-mail').value.trim(),pass=$('#l-pass').value,btn=$('#l-go');err('');
    if(!/^\S+@\S+\.\S+$/.test(mail))return err('Escribe un email válido');if(pass.length<8)return err('La contraseña debe tener al menos 8 caracteres');
    if(create&&pass!==$('#l-pass2').value)return err('Las contraseñas no coinciden');
    btn.disabled=true;btn.textContent=create?'Creando…':'Entrando…';
    try{if(create){const r=await TO(sb.auth.signUp({email:mail,password:pass}));if(r.error)throw r.error}
      const r=await TO(sb.auth.signInWithPassword({email:mail,password:pass}));if(r.error)throw r.error;
      try{localStorage.setItem('revendo-has-owner','1')}catch{}await afterPassword(r.data.session)}
    catch(x){const m=String(x?.message||x);btn.disabled=false;btn.textContent=create?'Crear cuenta':'Entrar';
      err(/Invalid login/i.test(m)?'Email o contraseña incorrectos':/already registered|ya tiene dueño|Database error saving/i.test(m)?'Ya existe una cuenta en Revendo. Entra con ella.':/fetch|network|load failed/i.test(m)?'No hay conexión a internet':/rate limit/i.test(m)?'Demasiados intentos. Espera un momento.':m)}}}
}
