{
const LANGS=[['ky','Кыргызча'],['kk','Қазақша'],['tg','Тоҷикӣ'],['uz','Oʻzbekcha'],['fa','دری'],['ps','پښتو'],['en','English']];
const LOC={ky:'ky',kk:'kk',tg:'ru',uz:'uz',fa:'fa-AF',ps:'ps',en:'en'};
const VIEWS=['home','learn','business','career','protection'],NAV={learn:'learn',business:'biz',career:'career',protection:'safe'};
const $=(q,r=document)=>r.querySelector(q),$$=(q,r=document)=>[...r.querySelectorAll(q)];
const esc=s=>String(s).replace(/[&<>"']/g,c=>'&#'+c.charCodeAt(0)+';');
const store={get(k){try{return localStorage.getItem(k)}catch{return null}},set(k,v){try{localStorage.setItem(k,v)}catch{}}};
// state: only language and finished lessons are remembered. Nothing from the protection page is stored.
const S={lang:store.get('bb-lang')||'en',c:'',ct:'',j:0,d:1,ok:'oall',les:1,step:0,pick:'',fin:(store.get('bb-fin')||'').split(',').filter(Boolean),
 calc:[3000,400,25,10,60],skill:'ia',where:1,cv:['','','','','','','',''],menu:false};
let dict={};
const parse=l=>Object.fromEntries((I18N[l]||'').trim().split('\n').map(x=>{const i=x.indexOf('|');return[x.slice(0,i),x.slice(i+1).trim()]}));
const en=parse('en');
const T=k=>esc(dict[k]||en[k]||k);
const rtl=()=>S.lang==='fa'||S.lang==='ps';
const nf=(n,d=0)=>{try{return new Intl.NumberFormat(LOC[S.lang]+'-u-nu-latn',{maximumFractionDigits:d}).format(n)}catch{return String(Math.round(n))}};
const view=()=>{const h=location.hash.slice(1);return VIEWS.includes(h)?h:'home'};
const num=s=>`<span class="num">${s}</span>`;

/* ---------- cloth: a drawn textile that stands in for each missing photo ---------- */
const P={b:'#790D25',w:'#51091A',c:'#FFF6E8',p:'#E8B8B9',r:'#C47A86',g:'#E5B33D'};
function cloth(n){
 const sets=[['b','g','c','r'],['p','b','c','g'],['r','w','g','c'],['w','p','g','b'],['g','b','c','w']],[a,b,c,d]=sets[n%5].map(k=>P[k]);
 let o=`<rect width="400" height="520" fill="${a}"/>`;const kind=n%4;
 for(let y=0,i=0;y<540;y+=kind===2?65:104,i++)for(let x=(i%2&&kind!==2)?-50:0;x<440;x+=100){
  const X=x+50,Y=y+(kind===2?32:52);
  if(kind===0){for(const[k,f]of[[50,b],[38,a],[27,c],[15,d]])o+=`<path d="M${X} ${Y-k}L${X+k*.92} ${Y}L${X} ${Y+k}L${X-k*.92} ${Y}Z" fill="${f}"/>`;o+=`<path d="M${X} ${Y-44}L${X+40} ${Y}L${X} ${Y+44}L${X-40} ${Y}Z" fill="none" stroke="${c}" stroke-width="2" stroke-dasharray="6 5"/>`}
  else if(kind===1){for(let q=0;q<8;q++)o+=`<ellipse cx="${X}" cy="${Y-25}" rx="9" ry="20" fill="${q%2?b:d}" transform="rotate(${q*45} ${X} ${Y})"/>`;o+=`<circle cx="${X}" cy="${Y}" r="11" fill="${c}"/><circle cx="${X}" cy="${Y}" r="49" fill="none" stroke="${b}" stroke-width="2" stroke-dasharray="7 5"/>`}
  else if(kind===2){const f=[b,c,d][i%3];o+=`<path d="M${x} ${Y+32}h10v-13h10v-13h10v-13h10v-13h20v13h10v13h10v13h10v13h10z" fill="${f}"/><path d="M${x} ${y+3}h100" stroke="${c}" stroke-width="2.5" stroke-dasharray="8 6"/>`}
  else{o+=`<path d="M${X-46} ${Y-50}Q${X} ${Y} ${X-46} ${Y+50}M${X+46} ${Y-50}Q${X} ${Y} ${X+46} ${Y+50}" fill="none" stroke="${b}" stroke-width="13"/><path d="M${X} ${Y-32}Q${X+17} ${Y} ${X} ${Y+32}Q${X-17} ${Y} ${X} ${Y-32}Z" fill="${c}"/><path d="M${X-29} ${Y-46}Q${X+8} ${Y} ${X-29} ${Y+46}" fill="none" stroke="${d}" stroke-width="2.5" stroke-dasharray="6 5"/>`}
 }
 return`<svg viewBox="0 0 400 520" preserveAspectRatio="xMidYMid slice" aria-hidden="true">${o}</svg>`}
const photo=(id,n)=>`<div class="ph">${PHOTOS[id]?`<img src="${esc(PHOTOS[id][0])}" style="object-position:${PHOTOS[id][1]}" alt="">${PHOTOS[id][2]?`<span class="tag">${T('ai')}</span>`:''}`:cloth(n)+`<span class="tag">${T('photo')}</span>`}</div>`;

/* ---------- map ---------- */
const OFF={KAZ:[14,-34,-3],KGZ:[74,-6,9],UZB:[-46,2,-6],TJK:[70,34,11],TKM:[-62,58,-9],AFG:[2,34,5]};
const LAB={KAZ:[340,150],KGZ:[455,312],UZB:[225,262],TJK:[385,378],TKM:[180,330],AFG:[262,455]};
const CAP=[[372,97],[418,263],[340,294],[333,349],[339,429],[181,361]];
const THREAD='M372 97C470 130 480 210 418 263S360 262 340 294S300 330 333 349S400 390 339 429S210 440 181 361C165 310 120 250 60 262';
function mapSVG(){
 const f={KAZ:'m1',KGZ:'m2',UZB:'m3',TJK:'m4',TKM:'m5',AFG:'m6'};
 const pat=(id,w,h,bg,x)=>`<pattern id="${id}" width="${w}" height="${h}" patternUnits="userSpaceOnUse"><rect width="${w}" height="${h}" fill="${bg}"/>${x}</pattern>`;
 return`<svg class="map" viewBox="-10 -8 640 556" role="group" aria-label="${T('country')}"><defs>
 ${pat('m1',44,44,P.b,`<path d="M22 6L38 22L22 38L6 22Z" fill="${P.r}"/><path d="M22 14L30 22L22 30L14 22Z" fill="${P.g}"/>`)}
 ${pat('m2',22,22,P.g,`<path d="M0 11h22" stroke="${P.b}" stroke-width="5"/><path d="M0 1h22" stroke="${P.c}" stroke-width="2" stroke-dasharray="4 3"/>`)}
 ${pat('m3',30,30,P.p,`<circle cx="15" cy="15" r="9" fill="${P.b}"/><circle cx="15" cy="15" r="4" fill="${P.g}"/>`)}
 ${pat('m4',18,18,P.r,`<path d="M9 1L17 17H1Z" fill="${P.w}"/>`)}
 ${pat('m5',26,40,P.b,`<path d="M13 4Q24 20 13 36Q2 20 13 4Z" fill="${P.p}"/><path d="M13 13Q18 20 13 27Q8 20 13 13Z" fill="${P.b}"/>`)}
 ${pat('m6',28,28,P.c,`<path d="M0 0L28 28M28 0L0 28" stroke="${P.r}" stroke-width="6"/><rect x="10" y="10" width="8" height="8" fill="${P.b}"/>`)}
 <mask id="tm" maskUnits="userSpaceOnUse" x="-10" y="-10" width="660" height="580"><path id="td" d="${THREAD}" fill="none" stroke="#fff" stroke-width="16" pathLength="1" stroke-dasharray="1" stroke-dashoffset="1"/></mask></defs>
 ${CC.map((c,i)=>`<g class="pc${S.c===c?' sel':''}" data-c="${c}"><g class="fl" style="animation-delay:-${i*1.3}s;transform-origin:${LAB[c][0]}px ${LAB[c][1]}px"><path d="${GEO[c]}" fill="url(#${f[c]})"/><path class="hem" d="${GEO[c]}"/></g></g>`).join('')}
 <g mask="url(#tm)"><path d="${THREAD}" fill="none" stroke="${P.w}" stroke-width="9" stroke-dasharray="15 8" stroke-linecap="round"/><path id="th" d="${THREAD}" fill="none" stroke="${P.g}" stroke-width="5" stroke-dasharray="15 8" stroke-linecap="round"/></g>
 ${CAP.map(([x,y])=>`<circle class="kn" cx="${x}" cy="${y}" r="0"/>`).join('')}
 ${CC.map(c=>`<text data-l="${c}" x="${LAB[c][0]}" y="${LAB[c][1]}">${T(c)}</text>`).join('')}
 <g class="nd" id="nd"><path d="M-2 0L34 -2.2Q40 0 34 2.2Z" fill="${P.c}" stroke="${P.w}" stroke-width="1"/><path d="M2 0h7" stroke="${P.w}" stroke-width="1.6"/></g></svg>`}
const calm=matchMedia('(prefers-reduced-motion:reduce)');
let heroOn=-1;
function drawHero(){
 const h=$('.hero');if(!h)return;
 const r=h.getBoundingClientRect(),room=r.height-innerHeight;
 const flat=calm.matches||getComputedStyle(h.firstElementChild).position!=='sticky';const p=flat||room<50?1:Math.min(1,Math.max(0,-r.top/room));
 const join=1-Math.pow(1-Math.min(1,p/.42),3),k=1-join;
 for(const g of $$('.pc')){const[x,y,a]=OFF[g.dataset.c],[lx,ly]=LAB[g.dataset.c];g.setAttribute('transform',`translate(${x*k} ${y*k}) rotate(${a*k} ${lx} ${ly})`);
  const t=$(`[data-l=${g.dataset.c}]`);t.setAttribute('transform',`translate(${x*k} ${y*k})`)}
 const q=Math.min(1,Math.max(0,(p-.16)/.74)),td=$('#td'),L=td.getTotalLength();
 td.setAttribute('stroke-dashoffset',1-q);
 const a=td.getPointAtLength(L*q),b=td.getPointAtLength(Math.min(L,L*q+3)),an=q>=1?178:Math.atan2(b.y-a.y,b.x-a.x)*180/Math.PI;
 const nd=$('#nd');nd.setAttribute('transform',`translate(${a.x} ${a.y}) rotate(${an})`);nd.style.opacity=q>0?1:0;
 $$('.kn').forEach((c,i)=>{const at=[0,.2,.34,.42,.56,.79][i];c.setAttribute('r',q>at+.005?7:0)});
 const s=flat?0:p<.14?0:Math.min(4,1+Math.floor((p-.14)/.215));
 if(s!==heroOn){heroOn=s;$$('.txt>div').forEach((e,i)=>e.classList.toggle('on',i===s));$$('.dots i').forEach((e,i)=>e.classList.toggle('on',i===s))}
}

/* ---------- shared pieces ---------- */
const cSel=(id,all)=>`<select id="${id}" data-csel aria-label="${T('country')}">${all?`<option value="">${T('all')}</option>`:''}${CC.map(c=>`<option value="${c}"${S.c===c?' selected':''}>${T(c)}</option>`).join('')}</select>`;
const goals=(list,cls='wine')=>`<section class="${cls}"><div class="wrap goals"><h3>${T('goals')}</h3><dl>${list.map(([n,k])=>`<div><dt>${T(k)}</dt><dd>${n}</dd></div>`).join('')}</dl></div></section>`;
function oppList(){
 const l=OPPS.filter(o=>(S.ok==='oall'||o[0]===S.ok)&&(!S.c||o[3].includes(S.c)));
 return l.map(o=>`<a class="opp" href="${o[4]}" target="_blank" rel="noopener"><h3 dir="ltr" style="text-align:start">${esc(o[1])}</h3><p>${o[5]?`<em>${T(o[5])}</em>`:''}${T(o[2])}</p><span class="go">${T('ogo')}</span></a>`).join('')||`<p class="lead">${T('onone')}</p>`}
const opps=(cls,only)=>{if(only)S.ok=only;return`<section class="${cls}" id="opportunities"><div class="wrap"><div class="head"><h2>${T('oh')}</h2><p class="lead">${T('op')}</p></div><div class="flt"><div class="chips">${['oall','osch','ofin','owork'].map(k=>`<button data-ok="${k}" aria-pressed="${S.ok===k}">${T(k)}</button>`).join('')}</div>${cSel('oc',1)}</div><div id="ol" aria-live="polite">${oppList()}</div></div></section>`};
const top=(cls,h,p,id,n,btn='')=>`<section class="pt ${cls}"><div class="a"><h1>${T(h)}</h1><p class="lead">${T(p)}</p>${btn}</div>${photo(id,n)}</section>`;

/* ---------- centres: map and list ---------- */
const when=s=>esc(s).replace('monfri',T('monfri')).replace('sat',T('sat')).replace(/[\d:]+\u2013[\d:]+/g,x=>`<span class="num" style="white-space:nowrap">${x}</span>`);
const cyr=()=>['ky','kk','tg'].includes(S.lang),city=k=>esc(CITY[k][S.lang==='en'?3:S.lang==='uz'?4:cyr()?5:6]);
const xy=k=>[372+(CITY[k][0]-71.43)*14.64,97+(51.17-CITY[k][1])*19.96];
function centreMap(l){
 const n=GEO[S.c].match(/-?[\d.]+/g).map(Number),xs=n.filter((_,i)=>i%2===0),ys=n.filter((_,i)=>i%2),x0=Math.min(...xs),y0=Math.min(...ys),w=Math.max(...xs)-x0,h=Math.max(...ys)-y0,p=w*.05,by={};
 l.forEach(c=>by[c[0]]=(by[c[0]]||0)+1);
 return`<svg class="cmap" viewBox="${x0-p} ${y0-p} ${w+2*p} ${h+2*p}" style="--u:${(w+2*p).toFixed(1)}px" role="group" aria-label="${T('ceh')}">${CC.map(c=>`<path class="${c===S.c?'on':''}" d="${GEO[c]}"/>`).join('')}${Object.keys(by).map(k=>{const[x,y]=xy(k),s=CITY[k][2];return`<g class="pin s${s}${S.ct===k?' sel':''}" data-ct="${k}" role="button" tabindex="0" aria-pressed="${S.ct===k}" aria-label="${city(k)}: ${by[k]}" transform="translate(${x.toFixed(1)} ${y.toFixed(1)})"><circle class="hit"/><circle class="dot"/><text class="n" dy=".35em">${by[k]}</text><text class="c">${city(k)}</text></g>`}).join('')}</svg>`}
function centres(){
 const l=CENTRES[S.c],on=S.ct?l.filter(c=>c[0]===S.ct):l;
 if(!l.length)return`<p class="note">${T('cen')}</p>`;
 return`<div class="cg"><div class="cm">${centreMap(l)}${new Set(l.map(c=>c[0])).size>1?`<p class="sm">${T('cet')}</p><select id="cts" aria-label="${T('cea')}"><option value="">${T('cea')}</option>${[...new Set(l.map(c=>c[0]))].map(k=>`<option value="${k}"${S.ct===k?' selected':''}>${city(k)}</option>`).join('')}</select>`:''}</div><div class="cl" aria-live="polite">${on.map(c=>{const nm=c[1]==='*com'?T('com'):c[1]?esc(cyr()?c[2]:c[1]):T('cc'),st=c[6]?(c[6]==='1m'?T('ce1'):T(c[6].endsWith('d')?'ced':'cem').replace('{n}',num(parseInt(c[6])))):'';
  return`<article><h3><bdi>${nm}</bdi><small>${city(c[0])}</small></h3><div class="ph2">${c[3].map(t=>`<a href="tel:${t.replace(/ /g,'')}">${num(t)}</a>`).join('')}</div>${c[5]?`<ul>${[...c[5]].map(k=>`<li${k==='h'?' class="h"':''}>${T('ce'+k+'1')}</li>`).join('')}</ul>`:''}<p>${[st,c[4]==='24'?T('ce24'):when(c[4])].filter(Boolean).join('. ')}</p><p>${c[7]?`${T('ceo')}: <bdi>${esc(c[7])}</bdi>`:T('cex')}</p><p class="sm">${T('src')}: ${c[8].map(s=>`<a href="${s[1]}" target="_blank" rel="noopener"><bdi>${esc(s[0])}</bdi></a>`).join(', ')}</p></article>`}).join('')}</div></div>`}

/* ---------- views ---------- */function rows(){const s=STATS[S.d],mx=100;
 return CC.map(c=>{const w=s.w[c],m=s.m?.[c],y=s.y?.[c];return`<button class="row${S.c===c?' sel':''}" data-pickc="${c}" aria-pressed="${S.c===c}"><span>${T(c)}</span><span class="tr${m?'':' one'}"><b class="w" style="width:${w/mx*100}%"></b><span style="inset-inline-start:${w/mx*100}%;top:${m?1:11}px">${num(nf(w)+'%'+(y?' ('+y+')':''))}</span>${m?`<b class="m" style="width:${m/mx*100}%"></b><span style="inset-inline-start:${m/mx*100}%;top:20px;font-weight:400">${num(nf(m)+'%')}</span>`:''}</span></button>`}).join('')}
const dataBox=()=>`<div class="l"><h2>${T('d'+S.d)}</h2><div class="chips">${[1,2,3].map(i=>`<button data-d="${i}" aria-pressed="${S.d===i}">${T('dl'+i)}</button>`).join('')}</div><p class="sm">${T('d'+S.d+'n')} ${T('src')}: <a href="${STATS[S.d].s}" target="_blank" rel="noopener">World Bank</a></p></div><div class="rows">${S.d===1?`<div class="key"><span><i></i>${T('women')}</span><span><i class="m"></i>${T('men')}</span></div>`:''}${rows()}</div>`;
const path=()=>`<div class="path">${[1,2,3,4,5].map((i,n)=>`<button data-j="${n}" class="${n<=S.j?'p':''}" aria-pressed="${S.j===n}"><i></i><span>${T('j'+i)}</span><span class="jx">${T('j'+i+'p')}</span></button>`).join('')}</div><p class="say" aria-live="polite">${T('j'+(S.j+1)+'p')}</p>`;
const V={
home(){
 const st=[['s1','learn','openL'],['s2','business','openB'],['s3','career','openC'],['s4','protection','openS']];
 return`<section class="hero wine"><div class="stage"><div class="txt"><div class="on"><h1>${T('h1')}</h1><p class="lead">${T('hsub')}</p><div class="btns"><button class="btn" data-go="#opportunities">${T('cta1')}</button><a class="btn o" href="#protection">${T('cta2')}</a></div></div>${st.map(s=>`<div><h2>${T(s[0]+'h')}</h2><p class="lead">${T(s[0]+'p')}</p><div class="btns"><a class="btn" href="#${s[1]}">${T(s[2])}</a></div></div>`).join('')}</div><div class="mw">${mapSVG()}</div><div class="dots" aria-hidden="true"><i class="on"></i><i></i><i></i><i></i><i></i></div><span class="mapn">${T('mapn')}</span></div></section>
 <section class="doors">${st.map((s,i)=>`<a href="#${s[1]}" class="${['gold','pink','rose','cream'][i]}">${photo(s[1],[0,1,2,3][i])}<div class="b"><h2>${T(NAV[s[1]])}</h2><p>${T(s[0]+'p')}</p><u>${T(s[2])}</u></div></a>`).join('')}</section>
 <section class="bur"><div class="wrap"><div class="head"><h2>${T('jh')}</h2><p class="lead">${T('jp')}</p></div><div id="jp">${path()}</div></div></section>
 <section class="pink"><div class="wrap"><p class="lead" style="margin-block-end:18px;font-weight:600">${T('dh')}</p><div class="data" id="db">${dataBox()}</div></div></section>
 ${opps('gold')}
 <section><div class="wrap"><div class="head"><h2>${T('sth')}</h2><p class="lead">${T('stp')}</p></div><div class="stories">${[1,2,3].map(i=>`<figure>${photo('story'+i,[3,4,1][i-1])}<figcaption>${T('st'+i)}</figcaption></figure>`).join('')}</div></div></section>
 <section style="background:#fff"><div class="wrap"><div class="head"><h2>${T('nh')}</h2><p class="lead">${T('np')}</p></div><ul class="next">${[1,2,3,4,5,6,7].map(i=>`<li>${T('n'+i)}</li>`).join('')}</ul></div></section>
 <section class="bur"><div class="wrap end"><h2>${T('endh')}</h2><div class="btns"><a class="btn" href="#learn">${T('openL')}</a><a class="btn o" href="#protection">${T('cta2')}</a></div></div></section>`},
learn(){return top('gold','lt','lp','learn',0,`<button class="btn d" data-go="#lesson">${T('openL')}</button>`)+
 `<section id="lesson"><div class="wrap"><div id="lb">${lesson()}</div></div></section>
 <section class="pink"><div class="wrap"><div class="head"><h2>${T('libh')}</h2></div><div class="three">${LIB.map(l=>`<a href="${l[2]}" target="_blank" rel="noopener"><h3 dir="ltr" style="text-align:start">${l[0]}</h3><p>${T(l[1])}</p></a>`).join('')}</div></div></section>`+goals([['100','g1a'],['60','g1b'],['4–6','g1c'],['12','mo']])},
business(){return top('pink','bt','bp','business',1,`<button class="btn d" data-go="#calc">${T('openB')}</button>`)+
 `<section><div class="wrap"><ol class="five">${[1,2,3,4,5].map(i=>`<li><h3>${T('b'+i)}</h3><p>${T('b'+i+'p')}</p></li>`).join('')}</ol></div></section>
 <section id="calc" style="background:#fff"><div class="wrap"><div class="head"><h2>${T('ch')}</h2><p class="lead">${T('cp')}</p></div><div class="tool"><div class="f calc">${[1,2,3,4,5].map((i,n)=>`<label for="k${n}">${T('c'+i)}<input id="k${n}" type="number" min="0" inputmode="decimal" value="${esc(S.calc[n])}" data-k="${n}"></label>`).join('')}</div><div class="out" id="co" aria-live="polite">${calc()}</div></div></div></section>
 <section class="rose"><div class="wrap"><div class="head"><h2>${T('ih')}</h2></div><div class="tool" id="ib">${idea()}</div></div></section>
 ${opps('gold','ofin')}`+goals([['50','g2a'],['15–20','g2b'],['10+','g2c'],['6–12','mo']])},
career(){return top('rose','ct','cpg','career',2,`<button class="btn d" data-go="#cv">${T('openC')}</button>`)+
 `<section id="cv" class="pink"><div class="wrap"><div class="head"><h2>${T('cvh')}</h2><p class="lead">${T('cvp')}</p></div><div class="tool"><div class="f">${[1,2,3,4,5,6,7,8].map((i,n)=>`<label for="v${n}">${T('v'+i)}${n===4||n===5?`<textarea id="v${n}" data-v="${n}">${esc(S.cv[n])}</textarea>`:`<input id="v${n}" data-v="${n}" value="${esc(S.cv[n])}" autocomplete="off">`}</label>`).join('')}</div><div class="gapy"><div class="cv" id="cvo">${cv()}</div><p>${T('cvt')}</p><div class="btns"><button class="btn d" id="cpy">${T('copy')}</button></div></div></div></div></section>
 <section class="bur"><div class="wrap"><div class="head"><h2>${T('leadh')}</h2></div><div class="three">${[1,2,3].map(i=>`<div><h3>${T('le'+i)}</h3><p>${T('le'+i+'p')}</p></div>`).join('')}</div></div></section>
 ${opps('gold','oall')}`+goals([['500+','g3a'],['+30%','g3b'],['10–15%','g3c']])},
protection(){
 if(!S.c)S.c=({ky:'KGZ',kk:'KAZ',tg:'TJK',uz:'UZB',fa:'AFG',ps:'AFG'})[S.lang]||'KGZ';
 const h=HELP[S.c],l=LAWS[S.c],tel=(n,k,x='',cls='')=>{const f=n.split(' / ').pop().replace(/ /g,'');return n?`<a class="call ${cls}" href="tel:${f}"><span>${T(k)}</span><b>${num(n)}</b>${x}</a>`:`<div class="call x"><span>${T(k)}</span><strong>${T('na')}</strong></div>`};
 if(S.ct&&!CENTRES[S.c].some(c=>c[0]===S.ct))S.ct='';
 const sr=s=>`<p class="sm">${T('src')}: <a href="${s[1]}" target="_blank" rel="noopener">${esc(s[0])}</a>. ${T('chk')}: ${num(CHECKED)}</p>`;
 return`<div class="safeTop"><h1>${T('st')}</h1><p class="lead">${T('sp')}</p></div>
 <section><div class="wrap" style="padding-block-start:36px"><div class="flt"><h2 style="font-size:clamp(28px,3vw,42px)">${T('eh')}</h2>${cSel('pc')}</div>
 <div class="nums">${h.e.map(e=>tel(e[1],e[0],h.lm?`<span class="sm">${T('landm')}</span>`:'')).join('')}</div>
 <div class="hls">${h.h.map(x=>`<div>${tel(x[1],x[0],`<span>${[x[4]&&esc(x[4]),x[2]&&when(x[2])].filter(Boolean).join('. ')}</span>`,'l')}${sr(x[3])}</div>`).join('')}</div>
 <div class="gapy" style="margin-block-start:14px">${sr(h.es)}${h.note?`<p class="note">${T(h.note)}</p>`:''}<p class="sm">${T('exitn')}</p></div></div></section>
 <section class="pink" id="centres"><div class="wrap"><div class="head"><h2>${T('ceh')}</h2><p class="lead">${T('cel')}</p><p class="sm">${T(S.c)}. ${T('chk')}: ${num(CHECKED)}</p></div><div id="cb">${centres()}</div></div></section>
 <section class="bur"><div class="wrap tool"><div class="gapy"><h2>${T('rh')}</h2><p class="lead">${T(S.c)}</p></div><div class="gapy"><p class="say" style="min-height:0;font-size:clamp(22px,2.4vw,32px)">${T(l[0])}</p><p dir="ltr" style="text-align:start">${esc(l[1])}</p><div class="btns"><a class="btn" href="${l[2]}" target="_blank" rel="noopener">${T(l[0]==='law1'?'lawo':'lawr')}</a></div><p class="sm">${T('lawn')} ${T('chk')}: ${num(CHECKED)}</p></div></div></section>
 <section><div class="wrap tool"><div class="gapy"><h2>${T('sgh')}</h2><p class="lead">${T('sgp')}</p></div><div>${[1,2,3,4,5,6,7].map(i=>`<details><summary>${T('t'+i)}</summary><p>${T('t'+i+'p')}</p></details>`).join('')}</div></div></section>
 <section class="pink"><div class="wrap tool"><div class="gapy"><h2>${T('plh')}</h2><p class="lead">${T('plp')}</p></div><div class="chk">${[1,2,3,4,5,6].map(i=>`<label><input type="checkbox" autocomplete="off">${T('p'+i)}</label>`).join('')}</div></div></section>
 <section style="background:#fff"><div class="wrap"><div class="head"><h2>${T('brh')}</h2><p class="lead">${T('brp')}</p></div><ol class="five" style="margin-block-end:56px">${[1,2,3,4,5].map(i=>`<li><h3>${T('r'+i)}</h3></li>`).join('')}</ol><div class="three">${[1,2,3,4].map(i=>`<div><h3>${T('m'+i)}</h3><p>${T('m'+i+'p')}</p></div>`).join('')}</div></div></section>
 <section class="gold"><div class="wrap tool"><h2>${T('ruh')}</h2><p class="lead">${T('rup')}</p></div></section>
 <section><div class="wrap tool"><div class="gapy"><h2>${T('fh')}</h2><p class="lead">${T('fp')}</p></div><form class="f" id="cf" novalidate autocomplete="off"><label for="f1">${T('f1')}<input id="f1"></label><label for="f2">${T('f2')}<select id="f2">${['a','b','c','d'].map(x=>`<option>${T('f2'+x)}</option>`).join('')}</select></label><label for="f3">${T('f3')}<input id="f3"></label><label for="f4">${T('f4')}<input id="f4"></label><button class="btn d">${T('fs')}</button><p id="fm" role="status" style="font-weight:600"></p></form></div></section>
 <section class="bur"><div class="wrap three">${[1,2,3].map(i=>`<div><h3>${T('w'+i)}</h3><p>${T('w'+i+'p')}</p></div>`).join('')}</div></section>`+goals([['2','g4a'],['100','g4b'],['30','g4c'],['50','g4d']])+`<button id="exit">${T('exit')}</button>`}
};

/* ---------- tools ---------- */
function lesson(){
 const i=S.les,k='L'+i,tick='<svg viewBox="0 0 26 26" aria-hidden="true"><circle cx="13" cy="13" r="11" fill="none" stroke="currentColor" stroke-width="2.5" stroke-dasharray="5 3.6"/>',ord=[['x','y','z'],['y','x','z'],['z','y','x']][i-1];
 let b;
 if(S.step<2)b=`<p class="big">${T(k+'ab'[S.step])}</p><div class="btns">${S.step?`<button class="btn o" data-step="0">${T('back')}</button>`:''}<button class="btn d" data-step="${S.step+1}">${T('next')}</button></div>`;
 else if(S.step===2)b=`<p class="big">${T(k+'q')}</p><div class="ans">${ord.map(o=>`<button data-a="${o}" class="${S.pick===o?(o==='x'?'ok':'no'):''}">${T(k+o)}</button>`).join('')}</div><div class="btns" role="status">${S.pick?`<strong>${T(S.pick==='x'?'right':'wrong')}</strong>`:''}${S.pick==='x'?`<button class="btn d" data-step="3">${T('next')}</button>`:''}</div>`;
 else b=`<p class="big">${T(S.fin.length===3?'lbadge':'done')}</p><div class="btns"><button class="btn o" data-step="0">${T('again')}</button>${i<3?`<button class="btn d" data-les="${i+1}">${T('L'+(i+1))}</button>`:`<a class="btn d" href="#business">${T('openB')}</a>`}</div>`;
 return`<div class="les"><div><ol>${[1,2,3].map(n=>`<li><button data-les="${n}" aria-pressed="${n===i}">${tick}${S.fin.includes(''+n)?'<path d="M8 13l4 4 7-8" fill="none" stroke="currentColor" stroke-width="3"/>':''}</svg>${T('L'+n)}</button></li>`).join('')}</ol><div class="seam">${[1,2,3].map(n=>`<i class="${S.fin.length>=n?'on':''}"></i>`).join('')}</div><p>${T('lprog')}: ${num(S.fin.length+' / 3')}</p></div><div class="card">${b}</div></div>`}
function calc(){
 const[a,f,p,c,q]=S.calc.map(x=>Math.max(0,+x||0)),u=p-c,pr=u*q-f,no=T('cno');
 return`<dl><div><dt>${T('cr1')}</dt><dd>${num(nf(pr))}</dd></div><div><dt>${T('cr2')}</dt><dd>${u>0?num(nf(Math.ceil(f/u))):no}</dd></div><div><dt>${T('cr3')}</dt><dd>${pr>0?num(nf(Math.ceil(a/pr))):no}</dd></div></dl><p class="lead">${T(u<=0?'cbad':pr<=0?'closs':'cgood')}</p>`}
const idea=()=>`<div class="gapy"><h3>${T('i0')}</h3><div class="chips">${['ia','ib','ic','id','ie','if'].map(k=>`<button data-sk="${k}" aria-pressed="${S.skill===k}">${T(k)}</button>`).join('')}</div><h3>${T('iw')}</h3><div class="chips">${[1,2].map(k=>`<button data-wh="${k}" aria-pressed="${S.where===k}">${T('iw'+k)}</button>`).join('')}</div></div><p class="idea" aria-live="polite">${T(S.skill+S.where)}</p>`;
const cv=()=>{const v=S.cv,l=(n,k)=>`<div><h4>${T(k)}</h4><p dir="auto" class="${v[n]?'':'e'}">${v[n]?esc(v[n]):'…'}</p></div>`;return`<div><h3 dir="auto">${v[0]?esc(v[0]):T('v1')}</h3><p dir="auto">${v[1]?esc(v[1]):T('v2')}</p></div><p dir="auto" class="sm">${esc([v[2],v[3]].filter(Boolean).join(' · '))||T('v3')}</p>${l(4,'v5')}${l(5,'v6')}${l(6,'v7')}${l(7,'v8')}`};

/* ---------- render ---------- */
function head(){const v=view();
 $('#top').className=(S.menu?'open ':'')+(v==='protection'?'safe':'');
 $('#top').innerHTML=`<p class="proto"><span class="l">${T('proto')}</span><span class="s">${T('protos')}</span></p><div class="bar"><a class="logo" href="#home" aria-label="Beyond Borders"><svg viewBox="0 0 34 24" aria-hidden="true"><path d="M2 17Q9 -3 17 10T32 5" fill="none" stroke="#E5B33D" stroke-width="3.6" stroke-linecap="round"/></svg><span dir="ltr">Beyond Borders</span></a><nav aria-label="${T('menu')}">${Object.entries(NAV).map(([k,t])=>`<a href="#${k}"${v===k?' aria-current="page"':''}>${T(t)}</a>`).join('')}</nav><div class="lg"><select id="lang" aria-label="${T('lang')}">${LANGS.map(l=>`<option value="${l[0]}"${l[0]===S.lang?' selected':''}>${l[1]}</option>`).join('')}</select></div><a class="btn" href="#protection">${T('help')}</a>${v==='protection'?`<button class="ex" id="ex">${T('exit')}</button>`:''}<button id="mb" aria-expanded="${S.menu}">${T(S.menu?'close':'menu')}</button></div>`;
 $('#tabs').setAttribute('aria-label',en.menu);
 $('#tabs').innerHTML=TABS.map(([k,t,d])=>`<a href="#${k}"${v===k?' aria-current="page"':''}><svg viewBox="0 0 24 24" aria-hidden="true"><path d="${d}"/></svg>${T(dict[t+'s']?t+'s':t)}</a>`).join('')}
// the phone thumb bar
const TABS=[['home','homs','M4 11l8-7 8 7v9h-5v-6H9v6H4z'],['learn','learn','M12 6C9 4 6 4 3 5v14c3-1 6-1 9 1 3-2 6-2 9-1V5c-3-1-6-1-9 1zv14'],['business','biz','M4 9h16v11H4zM4 9l2-5h12l2 5M9 20v-6h6v6'],['career','career','M3 8h18v12H3zM9 8V5h6v3M3 13h18'],['protection','helps','M6 3h4l1.5 5L9 10c1 2.500 2.500 4 5 5l2-2.500 5 1.500v4c0 1.500-1 2-2 2C11 20 4 13 4 5c0-1 .500-2 2-2z']];
// the notice scrolls away, the bar stays
function fit(){const t=$('#top');if(S.menu||!t?.firstChild)return;t.style.top=-$('.proto').offsetHeight+'px';document.documentElement.style.setProperty('--hh',t.offsetHeight+'px')}
const TZ={KAZ:'Asia/Almaty',KGZ:'Asia/Bishkek',UZB:'Asia/Tashkent',TJK:'Asia/Dushanbe',TKM:'Asia/Ashgabat',AFG:'Asia/Kabul'};
const tick=()=>$$('[data-tz]').forEach(e=>e.textContent=new Intl.DateTimeFormat('en-GB',{timeZone:e.dataset.tz,hour:'2-digit',minute:'2-digit'}).format(new Date()));
function foot(){$('#foot').innerHTML=`<div class="in"><p class="lead">${T('foot')}</p><p>${T('time')}</p><div class="clk">${CC.map(c=>`<span><b class="num" data-tz="${TZ[c]}"></b>${T(c)}</span>`).join('')}</div></div>`;tick()}
function render(jump){
 const h=document.documentElement;h.lang=S.lang==='fa'?'fa-AF':S.lang;h.dir=rtl()?'rtl':'ltr';
 head();fit();heroOn=-1;$('#main').innerHTML=V[view()]();foot();
 document.title='Beyond Borders'+(view()==='home'?'':' · '+(dict[NAV[view()]]||en[NAV[view()]]));
 if(jump)scrollTo(0,0);drawHero()}
function setLang(l){
 const go=()=>{S.lang=l;dict=l==='en'?en:parse(l);store.set('bb-lang',l);render()};
 if(I18N[l])return go();
 const s=document.createElement('script');s.src=`i18n/${l}.js`;s.onload=go;s.onerror=()=>{S.lang='en';dict=en;render()};document.head.append(s)}
const fill=(id,html)=>{const e=$(id);if(e)e.innerHTML=html};
function keepFocus(sel,fn){fn();const e=$(sel);if(e)e.focus({preventScroll:true})}

document.addEventListener('click',e=>{
 const b=e.target.closest('button,a,.pc,.pin');if(!b)return;const d=b.dataset;
 if(b.id==='mb'){S.menu=!S.menu;head();$('#mb').focus()}
 else if(b.id==='exit'||b.id==='ex')leave();
 else if(d.go){$(d.go).scrollIntoView({behavior:calm.matches?'auto':'smooth'})}
 else if('ct' in d){S.ct=S.ct===d.ct?'':d.ct;fill('#cb',centres());const e=$(S.ct?`.pin[data-ct="${S.ct}"]`:'#cts');if(e)e.focus({preventScroll:true})}
 else if(d.c){S.c=d.c;$$('.pc').forEach(p=>p.classList.toggle('sel',p===b));const o=$('#oc');if(o)o.value=S.c;fill('#db',dataBox());fill('#ol',oppList())}
 else if(d.j)keepFocus(`[data-j="${d.j}"]`,()=>{S.j=+d.j;fill('#jp',path())});
 else if(d.d)keepFocus(`[data-d="${d.d}"]`,()=>{S.d=+d.d;fill('#db',dataBox())});
 else if(d.pickc)keepFocus(`[data-pickc="${d.pickc}"]`,()=>{S.c=S.c===d.pickc?'':d.pickc;const o=$('#oc');if(o)o.value=S.c;fill('#db',dataBox());fill('#ol',oppList())});
 else if(d.ok){S.ok=d.ok;$$('[data-ok]').forEach(x=>x.setAttribute('aria-pressed',x===b));fill('#ol',oppList())}
 else if(d.les){S.les=+d.les;S.step=0;S.pick='';fill('#lb',lesson())}
 else if(d.step){S.step=+d.step;S.pick='';if(S.step===3&&!S.fin.includes(''+S.les)){S.fin.push(''+S.les);store.set('bb-fin',S.fin.join())}fill('#lb',lesson())}
 else if(d.a)keepFocus(`[data-a="${d.a}"]`,()=>{S.pick=d.a;fill('#lb',lesson())});
 else if(d.sk)keepFocus(`[data-sk="${d.sk}"]`,()=>{S.skill=d.sk;fill('#ib',idea())});
 else if(d.wh)keepFocus(`[data-wh="${d.wh}"]`,()=>{S.where=+d.wh;fill('#ib',idea())});
 else if(b.id==='cpy'){const t=S.cv.map((x,i)=>x&&(dict['v'+(i+1)]||en['v'+(i+1)])+': '+x).filter(Boolean).join('\n');const say=k=>b.textContent=dict[k]||en[k];(navigator.clipboard?.writeText(t)||Promise.reject()).then(()=>say('copied'),()=>say('nocopy'))}
});
document.addEventListener('keydown',e=>{const p=e.target.closest?.('.pin');if(p&&(e.key==='Enter'||e.key===' ')){e.preventDefault();p.dispatchEvent(new MouseEvent('click',{bubbles:true}))}});
document.addEventListener('input',e=>{const d=e.target.dataset;
 if(d.k){S.calc[d.k]=e.target.value;fill('#co',calc())}
 if(d.v){S.cv[d.v]=e.target.value;fill('#cvo',cv())}});
document.addEventListener('change',e=>{const t=e.target;
 if(t.id==='lang'){S.menu=false;setLang(t.value)}
 else if(t.id==='cts'){S.ct=t.value;fill('#cb',centres());$('#cts').focus({preventScroll:true})}
 else if('csel'in t.dataset){S.c=t.value;if(t.id==='pc'){const y=scrollY;render();scrollTo(0,y);$('#pc').focus({preventScroll:true})}else{fill('#ol',oppList());fill('#db',dataBox());$$('.pc').forEach(p=>p.classList.toggle('sel',p.dataset.c===S.c))}}});
document.addEventListener('submit',e=>{e.preventDefault();const ok=$('#f1').value.trim()&&$('#f3').value.trim();$('#fm').textContent=dict[ok?'fok':'fe']||en[ok?'fok':'fe'];if(ok)e.target.reset()});
// Hides everything at once, then leaves the site when the page is not inside a viewer frame
function leave(){document.title='';document.body.replaceChildren();document.body.style.background='#fff';try{history.replaceState(null,'',location.pathname)}catch{}if(self===top_)location.replace('https://www.google.com/')}
const top_=window.top;
addEventListener('hashchange',()=>{if(location.hash&&!VIEWS.includes(location.hash.slice(1)))return;S.menu=false;if(view()==='home')S.ok='oall';render(true);$('#main').focus({preventScroll:true})});
let raf=0;addEventListener('scroll',()=>{raf||(raf=requestAnimationFrame(()=>{raf=0;drawHero()}))},{passive:true});
addEventListener('resize',()=>{fit();drawHero()});document.fonts?.ready.then(()=>{fit();drawHero()});setInterval(tick,20000);
const start=d=>{if(d&&d.lang){for(const k of['lang','c','j','d','ok','les','step','calc','skill','where','cv'])if(k in d)S[k]=d[k]}dict=en;if(!LANGS.some(l=>l[0]===S.lang))S.lang='en';setLang(S.lang)};
window.claude?.hot?.snapshot(()=>S);
window.claude?.hot?.ready?window.claude.hot.ready(start):start();
}
