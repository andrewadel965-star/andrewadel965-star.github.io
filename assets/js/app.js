/* Shrimp Zone menu: turntable, offer details, tabs. All data is rendered as escaped text. */
'use strict';
{
const D=window.SZ,$=s=>document.querySelector(s)||document.createElement('i'), /* a missing element never stops the page */
RM=matchMedia('(prefers-reduced-motion: reduce)').matches;
const T={
 ar:{cover:"عروض الصواني",coverSub:"12 صنية بصورها الحقيقية. اختار صنية، ولفّها بصباعك وشوفها من كل ناحية.",cta:"اتفرج على العروض",price:"السعر",cur:"ج.م",kg:n=>`حوالي ${n} كيلو سي فود`,inside:"الصنية فيها",hint:"اسحب الصنية بصباعك عشان تلفّها",open:"شوف الصنية بالتفصيل",zoom:"قرّب على الأكل",off:n=>`خصم ${n}%`,service:"يضاف 12% خدمة داخل الصالة",vat:"الأسعار شاملة ضريبة القيمة المضافة",br:"فروعنا",lang:"EN",kgU:"ك",of:"من",offers:"العروض",more:n=>`باقي ${n}`,prev:"الصنية اللي قبلها",next:"الصنية اللي بعدها",serves:s=>`تكفي ${s} أفراد`,until:d=>`العرض لحد ${d}`,map:"افتح على الخريطة",
  leads:{mini:"صواني على قد فردين، معاها شرمب شوت وأرز.",trays:"كل الصواني معاها أرز صيادية.",tagines:"",rice:"",sand:""}},
 en:{cover:"Tray offers",coverSub:"12 trays, real photos. Pick one, then spin it with your finger and see it from every side.",cta:"See the offers",price:"Price",cur:"EGP",kg:n=>`About ${n} kg of seafood`,inside:"On this tray",hint:"Drag the tray to spin it",open:"Open this tray",zoom:"Get a close-up",off:n=>`${n}% off`,service:"12% service added for dine-in",vat:"Prices include VAT",br:"Our branches",lang:"ع",kgU:"kg",of:"of",offers:"Offers",more:n=>`More ${n.toLowerCase()}`,prev:"Previous tray",next:"Next tray",serves:s=>`Serves ${s}`,until:d=>`Offer ends ${d}`,map:"Open in Maps",
  leads:{mini:"Trays for two, with a shrimp shot and rice.",trays:"Every tray comes with sayadeya rice."}}
};
let L='ar';try{L=localStorage.getItem('sz-lang')||'ar'}catch(e){}
const t=()=>T[L],nm=o=>o[L],esc=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
const money=p=>p.toLocaleString('en-US');
const FR={.25:'¼',.5:'½',.75:'¾'};
const qty=(q,u)=>{if(!q)return'';if(u==='p')return'×'+q;const w=Math.floor(q),f=FR[+(q-w).toFixed(2)]||'';return(w?w:'')+f+' '+t().kgU};
const kgOf=it=>it.x?it.x.reduce((s,c)=>s+(c[2]==='k'&&c[0]!=='ri'?c[1]:0),0):0;
const today=(()=>{const n=new Date();return n.getFullYear()*10000+(n.getMonth()+1)*100+n.getDate()})();
const ymd=s=>{const m=/^(\d{4})-(\d{2})-(\d{2})$/.exec(s||'');return m?+m[1]*10000+ +m[2]*100+ +m[3]:0};
const OF=D.items.offers.filter(it=>!it.until||ymd(it.until)>=today); /* expired offers hide themselves */
const dateTxt=s=>{const m=/^(\d{4})-(\d{2})-(\d{2})$/.exec(s);return new Date(+m[1],+m[2]-1,+m[3]).toLocaleDateString(L==='ar'?'ar-EG-u-nu-latn':'en-GB',{day:'numeric',month:'long'})};

/* ---------- the 3D tray ---------- */
function trayHTML(it){
 return `<div class="t3${it.shape==='rect'?' rect':''}${it.shape==='photo'?' photo':''}"><img class="ph" src="${esc(it.th||it.img)}" data-full="${esc(it.img)}" alt="${esc(nm(it))}" draggable="false"></div>`;
}
function upgrade(root){if(root.closest&&root.closest('[hidden]'))return; /* full photos load only when their section is open */
 root.querySelectorAll('img.ph[data-full]').forEach(im=>{if(im.src.endsWith(im.dataset.full))return;const n=new Image();n.onload=()=>{im.src=im.dataset.full};n.src=im.dataset.full})}
function Stage(el,{onTap}={}){
 const fly=el.querySelector('.fly');let rz=0,vz=RM?0:9,drag=null,seen=true,last=0,fixed=false;
 const apply=()=>{const t3=fly.firstElementChild;if(t3)t3.style.setProperty('--rz',rz+'deg')};
 const loop=ts=>{if(!el.isConnected)return;const dt=Math.min(50,ts-(last||ts));last=ts;if(!drag&&seen&&vz){rz+=vz*dt/1000;apply()}requestAnimationFrame(loop)};
 requestAnimationFrame(loop);
 new IntersectionObserver(es=>{seen=es[0].isIntersecting}).observe(el);
 const ang=e=>{const r=fly.getBoundingClientRect();return Math.atan2(e.clientY-r.top-r.height/2,e.clientX-r.left-r.width/2)*180/Math.PI};
 el.addEventListener('pointerdown',e=>{if(e.target.closest('button'))return;drag={x:e.clientX,y:e.clientY,a:ang(e),rz,m:false}});
 el.addEventListener('pointermove',e=>{if(!drag)return;
  if(!drag.m&&Math.hypot(e.clientX-drag.x,e.clientY-drag.y)>6){drag.m=true;el.classList.add('drag');try{el.setPointerCapture(e.pointerId)}catch(_){}}
  if(drag.m&&!fixed){let d=ang(e)-drag.a;rz=drag.rz+d;apply()}});
 const up=()=>{if(drag&&!drag.m&&onTap)onTap();drag=null;el.classList.remove('drag')};
 el.addEventListener('pointerup',up);el.addEventListener('pointercancel',()=>{drag=null;el.classList.remove('drag')});
 el.addEventListener('keydown',e=>{if(e.key==='Enter'&&onTap)onTap()});
 return{
  set(it,dir=0){
   const rect=it.shape==='rect';fixed=rect||it.shape==='photo';el.style.setProperty('--mw',rect?'100%':'84%');el.style.setProperty('--far',it.ra||1);
   const put=()=>{fly.innerHTML=trayHTML(it);fly.firstElementChild.style.setProperty('--ar',it.ra||1);upgrade(fly);if(fixed)rz=0;vz=RM||fixed?0:9;apply()};
   if(RM||!dir||!fly.firstElementChild){put();return}
   const s=document.dir==='rtl'?-dir:dir;
   fly.animate([{transform:'translate(-50%,-50%)',opacity:1},{transform:`translate(calc(-50% + ${-s*45}%),-50%) scale(.7)`,opacity:0}],{duration:220,easing:'ease-in'}).onfinish=()=>{
    put();fly.animate([{transform:`translate(calc(-50% + ${s*45}%),-50%) scale(.7) rotate(${-dir*90}deg)`,opacity:0},{transform:'translate(-50%,-50%)',opacity:1}],{duration:460,easing:'cubic-bezier(.2,.85,.25,1.1)'})};
  }
 };
}
/* ---------- info blocks ---------- */
const stamp=p=>`<div class="stamp"><small>${t().price}</small><b class="num">${money(p)}</b><i>${t().cur}</i></div>`;
function chips(it){return `<ul class="chips">${it.x.map(x=>{const g=D.ing[x[0]];const q=qty(x[1],x[2]);
 return `<li>${g.ph?`<img src="${esc(g.ph)}" alt="" loading="lazy">`:`<span class="q">${esc(q||'+')}</span>`}<span>${g.ph&&q?`<b class="num">${esc(q)}</b>`:''}<span>${esc(g[L])}</span>${x[3]?`<small>${esc(L==='ar'?x[3]:x[4])}</small>`:''}</span></li>`}).join('')}</ul>`}
function infoHTML(it,full,offer){
 const k=kgOf(it);
 return `<h2 class="banner" ${full?'id="dName"':''}>${esc(nm(it))}</h2>
 <div class="row1"><div class="meta">${it.serves?`<span class="serves">${esc(t().serves(it.serves))}</span><br>`:''}${k?t().kg(+k.toFixed(2)):''}${it.off?`<span class="tag">${t().off(it.off)}</span>`:''}${offer?`<br>${t().service}`:''}${it.until&&ymd(it.until)?`<span class="until">${esc(t().until(dateTxt(it.until)))}</span>`:''}</div>${stamp(it.p)}</div>
 ${chips(it)}
 <div class="btns">${full?`<button class="btn" type="button" data-zoom>${t().zoom}</button>`:`<button class="btn" type="button" data-open>${t().open}</button>`}</div>`;
}

/* ---------- turntables: offers, and every menu section that has tray photos ---------- */
const pos={offers:Math.max(0,OF.findIndex(x=>x.en==='Ahl El Kuwait tray'))};
const short=it=>nm(it).replace(/^صينية /,'').replace(/ tray$/,'');
function Show(root,list,key){
 const stEl=root.querySelector('.stage'),info=root.querySelector('.info'),strip=root.querySelector('.strip');
 const st=stEl._st||(stEl._st=Stage(stEl,{onTap:()=>stEl._tap&&stEl._tap()}));
 let i=Math.min(pos[key]||0,list.length-1);
 stEl._tap=()=>openD(list,i,key);
 const show=(n,dir)=>{i=pos[key]=(n+list.length)%list.length;st.set(list[i],dir);info.innerHTML=infoHTML(list[i],false,key==='offers');stEl.setAttribute('aria-label',nm(list[i]));
  strip.querySelectorAll('button').forEach((b,j)=>{b.setAttribute('aria-current',j===i);if(j===i)strip.scrollTo({left:b.offsetLeft-strip.clientWidth/2+b.clientWidth/2,behavior:RM?'auto':'smooth'})})};
 strip.innerHTML=list.map((it,j)=>`<button type="button" role="tab" data-i="${j}"><img src="${esc(it.th||it.img)}" alt="" loading="lazy"><span>${esc(short(it))}</span><b class="num">${money(it.p)}</b></button>`).join('');
 root.querySelector('.arr.p').onclick=()=>show(i-1,-1);root.querySelector('.arr.n').onclick=()=>show(i+1,1);
 strip.onclick=e=>{const b=e.target.closest('button');if(b){const j=+b.dataset.i;if(j!==i)show(j,j>i?1:-1)}};
 info.onclick=e=>{if(e.target.closest('[data-open]'))openD(list,i,key)};
 show(i,0);
}
const arrows=`<button class="arr p" type="button" data-l="prev"><svg viewBox="0 0 24 24"><path d="M15 5l-7 7 7 7" stroke="#fff" stroke-width="2.8" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg></button><button class="arr n" type="button" data-l="next"><svg viewBox="0 0 24 24"><path d="M9 5l7 7-7 7" stroke="#fff" stroke-width="2.8" fill="none" stroke-linecap="round" stroke-linejoin="round"/></svg></button>`;
const showHTML=id=>`<div class="show in" data-show="${id}"><div class="show-grid"><div><div class="stage" tabindex="0"><div class="spot"></div><div class="waves a"></div><div class="waves b"></div><div class="floor"></div><div class="fly"></div>${arrows}</div></div><div class="info" aria-live="polite"></div></div><div class="strip" role="tablist"></div></div>`;

/* ---------- detail ---------- */
const ov=$('#ov'),ds=Stage($('#dStage'));let di=null,dList=OF,dKey='offers',lastF=null;
function fillD(dir){const it=dList[di];ds.set(it,dir);$('#dInfo').innerHTML=infoHTML(it,true,dKey==='offers');$('#dCount').textContent=`${di+1} ${t().of} ${dList.length}`}
function openD(list,i,key){lastF=document.activeElement;dList=list;dKey=key;di=i;ov.classList.add('open');document.body.style.overflow='hidden';ov.scrollTop=0;fillD(0);
 if(!RM)ov.animate([{opacity:0},{opacity:1}],{duration:220});$('#dClose').focus({preventScroll:true})}
function closeD(){const done=()=>{ov.classList.remove('open');document.body.style.overflow='';di=null;if(lastF)lastF.focus({preventScroll:true})};if(RM)return done();ov.animate([{opacity:1},{opacity:0}],{duration:160}).onfinish=done}
const stepD=d=>{di=(di+d+dList.length)%dList.length;fillD(d)};
$('#dClose').addEventListener('click',closeD);$('#dPrev').addEventListener('click',()=>stepD(-1));$('#dNext').addEventListener('click',()=>stepD(1));
let tx=null;$('#dInfo').addEventListener('touchstart',e=>{tx=e.touches[0].clientX},{passive:true});
$('#dInfo').addEventListener('touchend',e=>{if(tx==null)return;const dx=e.changedTouches[0].clientX-tx;tx=null;if(Math.abs(dx)>70)stepD((dx<0?1:-1)*(document.dir==='rtl'?-1:1))});
const zm=$('#zoom');
let zBack=null;
function openZ(it,fit,from){zBack=from||document.activeElement;const im=$('#zImg');im.onload=null;im.src=it.img;im.alt=nm(it);$('#zCap').textContent=fit?`${nm(it)} · ${money(it.p)} ${t().cur}`:'';
 zm.classList.toggle('rect',it.shape==='rect');zm.classList.toggle('fit',!!fit);zm.classList.add('open');
 if(!fit){const c=()=>{zm.scrollLeft=(zm.scrollWidth-zm.clientWidth)/2*(document.dir==='rtl'?-1:1);zm.scrollTop=(zm.scrollHeight-zm.clientHeight)/2};im.complete?c():im.onload=c}
 $('#zClose').focus()}
function closeZ(){zm.classList.remove('open','fit');if(zBack&&zBack.isConnected)zBack.focus();zBack=null}
$('#dInfo').addEventListener('click',e=>{if(!e.target.closest('[data-zoom]'))return;openZ(dList[di],false)});
$('#secs').addEventListener('click',e=>{const b=e.target.closest('[data-pz]');if(!b)return;const c=b.closest('[data-c]').dataset.c;const it=(D.items[c]||[]).filter(i=>i.img)[+b.dataset.pz];if(it)openZ(it,true,b)});
$('#zClose').addEventListener('click',closeZ);
zm.addEventListener('click',e=>{if(zm.classList.contains('fit')&&e.target===zm)closeZ()});
document.addEventListener('keydown',e=>{if(zm.classList.contains('open')){if(e.key==='Escape')closeZ();return}
 if(di==null)return;if(e.key==='Escape')closeD();const r=document.dir==='rtl';if(e.key==='ArrowLeft')stepD(r?1:-1);if(e.key==='ArrowRight')stepD(r?-1:1)});

/* ---------- printed menu ---------- */
function section(c){
 const its=D.items[c.id]||[];let body='';
 const trayList=arr=>`<div class="panel cols">${arr.map(it=>`<div class="it${it.img?' ph':''}">${it.img?`<img src="${esc(it.th||it.img)}" alt="" loading="lazy">`:''}<h3>${esc(nm(it))}</h3><span class="pr num">${money(it.p)}</span><p>${it.x.filter(x=>x[0]!=='ri').map(x=>`${x[1]?`<b class="num">${esc(qty(x[1],x[2]))}</b> `:''}${esc(D.ing[x[0]][L])}`).join('، ')}</p></div>`).join('')}</div>`;
 const pgrid=arr=>`<div class="pg" data-c="${c.id}">${arr.map((it,j)=>`<button type="button" class="pc" data-pz="${j}"><img src="${esc(it.th||it.img)}" alt="" loading="lazy" width="420" height="420"><span class="pn">${esc(nm(it))}</span>${it.d?`<span class="pd">${esc(it.d[L==='ar'?0:1])}</span>`:''}<b class="pr num">${money(it.p)}</b></button>`).join('')}</div>`;
 const withPh=(rest)=>{const ph=its.filter(i=>i.img);if(!ph.length)return null;const r=its.filter(i=>!i.img);return pgrid(ph)+(r.length?`<h3 class="rest-h">${esc(t().more(nm(c)))}</h3>`+rest(r):'')};
 const dishP=arr=>`<div class="panel cols">${arr.map(it=>`<div class="it"><h3>${esc(nm(it))}</h3><span class="pr num">${money(it.p)}</span>${it.d?`<p>${esc(it.d[L==='ar'?0:1])}</p>`:''}</div>`).join('')}</div>`;
 const listP=arr=>`<div class="panel list cols">${arr.map(it=>`<div class="it"><h3>${esc(nm(it))}</h3><span class="pr num">${it.p}</span></div>`).join('')}</div>`;
 if(c.kind==='tray'){const ph=its.filter(i=>i.img),rest=its.filter(i=>!i.img);body=ph.length?showHTML(c.id)+(rest.length?`<h3 class="rest-h">${esc(t().more(nm(c)))}</h3>`+trayList(rest):''):trayList(its)}
 else if(c.kind==='dish')body=withPh(r=>dishP(r))||dishP(its);
 else if(c.kind==='dual')body=`<div class="panel dual"><div class="it hd"><span></span><span>${c.cols[0][L==='ar'?0:1]}</span><span>${c.cols[1][L==='ar'?0:1]}</span></div>${its.map(it=>`<div class="it"><h3>${esc(nm(it))}</h3>${it.p.length===1?`<span></span><span class="pr num">${it.p[0]}</span>`:`<span class="pr num">${it.p[0]}</span><span class="pr num">${it.p[1]}</span>`}</div>`).join('')}</div>`;
 else body=withPh(listP)||listP(its);
 const lead=(t().leads||{})[c.id];
 return `<section class="sec" id="${c.id}" data-tab="${c.id}" hidden><div class="wrap"><h2 class="banner">${esc(nm(c))}</h2>${lead?`<p class="lead">${lead}</p>`:'<div class="gap"></div>'}${body}</div></section>`;
}

function render(){
 const h=document.documentElement;h.lang=L;h.dir=L==='ar'?'rtl':'ltr';
 $('#langBtn').textContent=t().lang;$('#coverTitle').textContent=t().cover;$('#coverCta').textContent=t().cta;
 $('#brTitle').textContent=t().br;$('#vat').textContent=t().vat;
 $('#rail').innerHTML=`<a href="#offers" data-r="offers">${esc(t().offers)}</a>`+D.cats.filter(c=>c.id!=='offers').map(c=>`<a href="#${c.id}" data-r="${c.id}">${esc(nm(c))}</a>`).join('');
 $('#secs').innerHTML=D.cats.filter(c=>c.id!=='offers').map(section).join('');
 $('#br').innerHTML=D.branches.map(b=>`<li${b[6]?' class="has-map"':''}><b>${esc(L==='ar'?b[0]:b[1])}</b><span>${esc(L==='ar'?b[2]:b[3])}</span>${b[4]?`<span class="hrs">${esc(L==='ar'?b[4]:(b[5]||b[4]))}</span>`:''}${/^https:\/\/(maps\.app\.goo\.gl|www\.google\.com\/maps|goo\.gl\/maps)\//.test(b[6]||'')?`<a href="${esc(b[6])}" target="_blank" rel="noopener noreferrer" aria-label="${esc((L==='ar'?b[0]:b[1])+' – '+t().map)}"></a>`:''}</li>`).join('');
 Show($('#offers'),OF,'offers');
 document.querySelectorAll('[data-show]').forEach(el=>{const id=el.dataset.show;Show(el,(D.items[id]||[]).filter(i=>i.img),id)});
 document.querySelectorAll('.arr[data-l]').forEach(b=>b.setAttribute('aria-label',t()[b.dataset.l]));
 if(di!=null)fillD(0);setTab(tab,false);
}
$('#langBtn').addEventListener('click',()=>{L=L==='ar'?'en':'ar';try{localStorage.setItem('sz-lang',L)}catch(e){}render()});

let tab='offers';
function setTab(id,scroll){if(!document.querySelector(`[data-tab="${id}"]`))id='offers';tab=id;
 document.querySelectorAll('[data-tab]').forEach(s=>s.hidden=s.dataset.tab!==id);
 const open=document.querySelector(`[data-tab="${id}"]`);if(open)upgrade(open);
 document.querySelectorAll('#rail a').forEach(a=>{const on=a.dataset.r===id;a.classList.toggle('on',on);a.setAttribute('aria-current',on?'page':'false')});
 const a=document.querySelector(`#rail a[data-r="${id}"]`),r=$('#rail');if(a)r.scrollTo({left:a.offsetLeft-r.clientWidth/2+a.clientWidth/2,behavior:RM?'auto':'smooth'});
 if(scroll){const rail=$('.rail');rail.style.position='static';const y=rail.getBoundingClientRect().top+scrollY-$('#top').offsetHeight;rail.style.position='';scrollTo({top:y,behavior:RM?'auto':'smooth'})}}
$('#rail').addEventListener('click',e=>{const a=e.target.closest('a[data-r]');if(!a)return;e.preventDefault();setTab(a.dataset.r,true)});
$('#coverCta').addEventListener('click',e=>{e.preventDefault();setTab('offers',true)});
const topEl=$('#top');const onS=()=>topEl.classList.toggle('solid',scrollY>40);addEventListener('scroll',onS,{passive:true});onS();
render();
}
