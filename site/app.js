// Septynios Dienos planner, part 4 of 4 (app.js): the hero with quick pickers, the settings drawer, shopping mode,
// toasts, and the start of the app (at the end of this file).
// index.html loads, in this order: features.js, app-core.js, app-plan.js, app-pages.js, app.js. They are plain scripts
// sharing one global scope (no build step); app.js starts the app at its end, once everything is declared.
/* ================= redesign: icons, hero, drawer, shop mode ================= */
function mealIcon(r){
  const n=(r.en||'').toLowerCase(), has=k=>k in r.ing;
  const byName=[[/soup|borscht|broth/,'soup'],[/pancake|blin|crepe|fritter|lietini/,'pancake'],[/salad/,'salad'],[/cookie|biscuit|doughnut/,'cookie'],[/porridge|oat|semolina|granola|muesli/,'porridge'],
    [/sandwich|toast|bruschetta/,'sandwich'],[/garlic bread|bread sticks/,'bread'],[/ice cream|sundae/,'icecream'],[/popcorn|crisps|corn sticks/,'popcorn'],
    [/chocolate|cocoa|brownie|halva|fudge|truffle/,'chocolate'],[/fish ?cakes?/,'fish'],[/cake|tiramisu|trifle|banana bread/,'cake'],[/pie|kugel|muffin|bun|pastr/,'pie'],[/pizza/,'pizza'],[/wrap|tortilla|quesadilla|burrito/,'wrap'],[/omelet|scrambled|egg/,'egg'],
    [/smoothie|shake/,'smoothie'],[/stew|goulash|ragout|chili|curry/,'stew']];
  for(const [re,ic] of byName) if(re.test(n)) return ic;
  const byIng=[['herring','fish'],['sprats','fish'],['liver','meat'],['mackerel','fish'],['fishfillet','fish'],['tuna','fish'],['breast','chicken'],['thighs','chicken'],['sausages','sausage'],['porkneck','meat'],['mince','meat'],['bacon','meat'],['ham','meat'],
    ['dumplings','dumplings'],['pasta','pasta'],['rice','rice'],['buckwheat','grain'],['barley','grain'],['potatoes','potato'],['lentils','beans'],['beans','beans'],['chickpeas','beans'],['peas','beans'],['tofu','tofu'],['broccoli','leaf'],
    ['eggs','egg'],['curd','cheese'],['cheese','cheese'],['mushrooms','mushroom'],['cabbage','cabbage'],['beets','carrot'],['zucchini','zucchini'],['apples','apple'],['bananas','banana'],['frozenberries','berries'],['yogurt','milk'],['kefir','milk'],['bread','bread']];
  for(const [k,ic] of byIng) if(has(k)) return ic;
  return 'plate';
}
const ico=(n,cls='')=>`<svg class="ico ${cls}" viewBox="0 0 24 24" aria-hidden="true" focusable="false">${(window.ICONS||{})[n]||''}</svg>`;
function mealTile(r){ const n=mealIcon(r); return `<span class="ic t-${(window.MEAL_TONE||{})[n]||'green'}" aria-hidden="true">${ico(n)}</span>`; }
function renderHero(){
  $('#heroBudget').value=state.budget;
  const tl=state.timeWk===state.timeWe?(state.timeWk?`≤ ${state.timeWk} min`:t('hcAnyTime')):`≤ ${state.timeWk||'∞'} / ${state.timeWe||'∞'} min`;
  const diet=[...state.restrict.map(r=>L(RESTRICT[r])),...state.allergies.map(a=>t('noX',L(ALLERGENS[a]).split(' ')[0].toLowerCase()))].join(', ')||t('hcNoDiet');
  // the three quick steps first: budget (above), people, diet; the rest under "more" on phones
  const chips=[
    ['users',peopleText(),'sumPlan','people'],
    ['leaf',diet,'sumDiet','diet'],
    ['calendar',`${state.days} ${plural(state.days,['day','days','diena','dienos','dienų'])} · ${t('hcMeals',state.slots.length)}`,'sumPlan'],
    ['store',state.stores.map(s=>S[s].name).join(', ')||t('none'),'sumShops'],
    ['clock',tl,'sumStyle'],
    ['basket',state.have.length?t('hcKitchen',state.have.length):t('hcKitchenNone'),'sumHave']];
  const one=state.maxStores===1&&state.stores.length>1;
  const extra=chips.length-2+(state.stores.length>1?1:0);
  $('#heroChips').innerHTML=chips.map(([ic,v,sec,q],i)=>`<button class="hchip ${i>1?'hx':''}" ${q&&!(q==='people'&&membersOn())?`data-quick="${q}" aria-expanded="${qpop===q}" aria-controls="qpop"`:`data-opensec="${sec}"`} title="${esc(v)}">${ico(ic)}<span class="v">${esc(v)}</span></button>`).join('')
    +(state.stores.length>1?`<button class="hchip tog hx ${one?'on':''}" id="oneShop" aria-pressed="${one}">${ico(one?'check':'store')}<span class="v">${t('oneShop')}</span></button>`:'')
    +`<button class="hchip hmore" id="heroMore" aria-expanded="false">+${extra} ${t('more')}</button><button class="hchip hless" id="heroLess">${t('less')}</button>`;
  $('#openSettings').innerHTML=`${ico('sliders')} ${t('adjust')}`;
}
document.addEventListener('click',e=>{ const c=e.target.closest('[data-opensec]'); if(c) openSettings(c.dataset.opensec);
  if(e.target.closest('#oneShop')){ state.maxStores=state.maxStores===1?0:1; $('#maxStores').value=state.maxStores; save(); renderSettings(); if(state.plan) run(); } });
// quick pickers under the hero chips: people (steppers) and diet (chips), without opening all the settings
let qpop=null;
function renderQpop(){ const el=$('#qpop'); if(!el) return; if(!qpop){ el.hidden=true; el.innerHTML=''; return; }
  const step=(k,lbl,min)=>`<div class="qrow"><span>${lbl}</span><button type="button" class="pkb" data-qstep="${k}" data-d="-1" ${state[k]<=min?'disabled':''} aria-label="${esc(t('qLess',lbl))}">−</button><b aria-live="polite">${state[k]}</b><button type="button" class="pkb" data-qstep="${k}" data-d="1" ${state[k]>=10?'disabled':''} aria-label="${esc(t('qMore',lbl))}">+</button></div>`;
  const body=qpop==='people'?step('adults',t('adultsLbl'),0)+step('kids',t('kidsLbl'),0)+`<p class="hint">${t('kidsHint')}</p>`
    :`<p class="qlbl">${t('restrictLbl')}</p><div class="chips">${Object.entries(RESTRICT).map(([k,v])=>chip(L(v),state.restrict.includes(k),`data-list="restrict" data-v="${k}"`)).join('')}</div>
      <p class="qlbl">${t('allergyLbl')}</p><div class="chips">${Object.entries(ALLERGENS).map(([k,v])=>chip(L(v),state.allergies.includes(k),`data-list="allergies" data-v="${k}"`,'bad')).join('')}</div>`;
  el.innerHTML=`${body}<div class="qacts"><button type="button" class="btn small" id="qGo">${t('qGo')}</button><button type="button" class="linkbtn" id="qAll">${t('adjust')}</button><button type="button" class="linkbtn" id="qClose">${t('close')}</button></div>`;
  el.hidden=false; }
function openQpop(q){ qpop=qpop===q?null:q; renderQpop(); renderHero(); if(qpop){ const f=$('#qpop button:not([disabled])'); if(f) f.focus(); } }
document.addEventListener('click',e=>{
  const q=e.target.closest('[data-quick]'); if(q){ openQpop(q.dataset.quick); return; }
  const st=e.target.closest('[data-qstep]'); if(st){ const k=st.dataset.qstep, v=Math.min(10,Math.max(0,state[k]+(+st.dataset.d)));
    if(k==='adults'&&v+state.kids<1||k==='kids'&&state.adults+v<1) return;
    state[k]=v; $('#'+k).value=v; save(); renderSummaries(); renderQpop(); renderHero(); const b=$(`#qpop [data-qstep="${k}"][data-d="${st.dataset.d}"]`); if(b&&!b.disabled) b.focus(); else { const o=$(`#qpop [data-qstep="${k}"]:not([disabled])`); if(o) o.focus(); } return; }
  if(e.target.closest('#qGo')){ const was=qpop; qpop=null; renderQpop(); renderHero(); snapPlan(); run(); if(state.plan) offerUndo(); const c=$(`[data-quick="${was}"]`); if(c) c.focus(); return; }
  if(e.target.closest('#qAll')){ const sec=qpop==='diet'?'sumDiet':'sumPlan'; qpop=null; renderQpop(); renderHero(); openSettings(sec); return; }
  if(e.target.closest('#qClose')){ const was=qpop; qpop=null; renderQpop(); renderHero(); const c=$(`[data-quick="${was}"]`); if(c) c.focus(); return; }
  if(qpop&&!e.target.closest('#qpop')&&!e.target.closest('.chip')){ qpop=null; renderQpop(); renderHero(); } });
document.addEventListener('keydown',e=>{ if(e.key==='Escape'&&qpop){ const was=qpop; qpop=null; renderQpop(); renderHero(); const c=$(`[data-quick="${was}"]`); if(c) c.focus(); } });
function budgetOk(){ const raw=String($('#heroBudget').value).trim(), v=+raw; return raw!==''&&v>=1; }
let budgetTimer=null;
function budgetError(){ for(const id of ['budgetErr','budgetErr2']){ const el=$('#'+id); el.textContent=t('budgetBad',eur(state.budget)); el.hidden=false; }
  clearTimeout(budgetTimer); budgetTimer=setTimeout(hideBudgetError,6000); }
function hideBudgetError(){ for(const id of ['budgetErr','budgetErr2']) $('#'+id).hidden=true; }
$('#heroBudget').addEventListener('change',()=>{ $('#budget').value=$('#heroBudget').value; readForm(); renderHero(); });
$('#heroBudget').addEventListener('keydown',e=>{ if(e.key==='Enter'){ const ok=budgetOk(); $('#heroBudget').dispatchEvent(new Event('change')); if(ok) run(); } });
function openSettings(sec){ $('#settings').classList.add('open'); $('#settings').setAttribute('aria-hidden','false'); $('#drawerBg').classList.add('show'); document.body.style.overflow='hidden';
  const d=typeof sec==='string'&&$('#'+sec)?$('#'+sec).closest('details'):null;
  if(d){ d.open=true; const go=()=>{ const sc=$('#settings .aside-scroll'); sc.scrollTop=sc.scrollTop+d.getBoundingClientRect().top-sc.getBoundingClientRect().top-6; };
    setTimeout(()=>{ go(); d.classList.remove('flash'); void d.offsetWidth; d.classList.add('flash'); },60); setTimeout(go,260); }
  else { $('#settings .aside-scroll').scrollTop=0; $('#closeSettings').focus(); } }
function closeSettings(){ $('#settings').classList.remove('open'); $('#settings').setAttribute('aria-hidden','true'); $('#drawerBg').classList.remove('show'); document.body.style.overflow=''; renderHero(); }
$('#openSettings').onclick=openSettings; $('#closeSettings').onclick=closeSettings; $('#drawerBg').onclick=closeSettings;
$('#go2').onclick=()=>{ closeSettings(); run(); };
document.addEventListener('keydown',e=>{ if(e.key==='Escape'){ if($('#shopMode').classList.contains('show')) closeShopMode(); else if($('#settings').classList.contains('open')) closeSettings(); } });

let smStore=null, wakeLock=null;
function openShopMode(){ const ev=state.plan&&state.plan.ev; if(!ev) return; smStore=null; hit('shop'); renderShopMode(); $('#shopMode').classList.add('show'); document.body.style.overflow='hidden';
  if('wakeLock' in navigator) navigator.wakeLock.request('screen').then(w=>wakeLock=w).catch(()=>{}); history.pushState({sm:1},''); }
function closeShopMode(fromPop){ $('#shopMode').classList.remove('show'); document.body.style.overflow=''; if(wakeLock){wakeLock.release().catch(()=>{});wakeLock=null;}
  if(!fromPop&&history.state&&history.state.sm) history.back(); renderResults(); }
window.addEventListener('popstate',()=>{ if($('#shopMode').classList.contains('show')) closeShopMode(true); });
document.addEventListener('visibilitychange',()=>{ if(document.visibilityState==='visible'&&$('#shopMode').classList.contains('show')&&'wakeLock' in navigator)
  navigator.wakeLock.request('screen').then(w=>wakeLock=w).catch(()=>{}); });
function renderShopMode(){
  const ev=shopEv(), lines=ev.lines, stores=[...new Set(lines.map(l=>l.store))].sort((a,b)=>lines.filter(l=>l.store===b).length-lines.filter(l=>l.store===a).length);
  if(smStore&&!stores.includes(smStore)) smStore=null;
  const shown=lines.filter(l=>!smStore||l.store===smStore), done=lines.filter(l=>state.checked.has(l.k)).length;
  let h=`<div class="sm-hd"><div class="r"><button id="smBack">${t('smBack')}</button><span>${done} / ${lines.length} ✓</span></div><h2 id="smTitle">${t('shopList')}</h2>${'wakeLock' in navigator?`<small class="sm-awake">${ico('sparkle')} ${t('smAwake')}</small>`:''}<div class="sm-prog"><i style="width:${lines.length?done/lines.length*100:0}%"></i></div></div>`;
  if(stores.length>1) h+=`<div class="sm-tabs"><button data-smst="" class="${!smStore?'on':''}">${t('smAll')} · ${lines.length}</button>${stores.map(st=>`<button data-smst="${st}" class="${smStore===st?'on':''}">${S[st].name} · ${lines.filter(l=>l.store===st).length}</button>`).join('')}</div>`;
  h+='<div class="sm-body">';
  const item=l=>{ const it=I[l.k], on=state.checked.has(l.k), sz=l.packs>1?`${l.packs} × ${qty(l.size,it.unit)}`:qty(l.size,it.unit);
    return `<div class="sm-it ${on?'done':''}" data-smk="${l.k}"><span class="sm-ck">${on?'✓':''}</span><span class="t">${esc(iName(it))}<small>${sz}${PI()?'':' · '+esc(it.lt)}${smStore||stores.length<2?'':' · '+S[l.store].name}</small></span><span class="p">${eur(l.cost)}</span></div>`; };
  const ast=smStore||(stores.length===1?stores[0]:''), todo=shown.filter(l=>!state.checked.has(l.k)).sort((a,b)=>aisleIdx(ast,I[a.k].cat)-aisleIdx(ast,I[b.k].cat)||iName(I[a.k]).localeCompare(iName(I[b.k])));
  if(ast) h+=aisleEditHtml(ast);
  let c=''; for(const l of todo){ if(I[l.k].cat!==c){ c=I[l.k].cat; h+=`<div class="sm-aisle">${esc(cat(c))}</div>`; } h+=item(l); }
  const own=smStore?[]:(state.ownItems||[]), ownTodo=own.filter(o=>!state.checked.has('o:'+o.id));
  if(ownTodo.length){ h+=`<div class="sm-aisle">${esc(t('ownTitle'))}</div>`+ownTodo.map(o=>`<div class="sm-it" data-smk="o:${esc(o.id)}"><span class="sm-ck"></span><span class="t">${esc(o.n)}<small>${esc(o.q||'')}</small></span><span class="p"></span></div>`).join(''); }
  if(!todo.length&&!ownTodo.length) h+=`<div class="sm-done">${ico('check')} ${t('smDone')}</div>`;
  const got=shown.filter(l=>state.checked.has(l.k));
  const ownGot=own.filter(o=>state.checked.has('o:'+o.id));
  if(got.length||ownGot.length){ h+=`<div class="sm-div">— ${t('smBought')} —</div>`; for(const l of got) h+=item(l); h+=ownGot.map(o=>`<div class="sm-it done" data-smk="o:${esc(o.id)}"><span class="sm-ck">✓</span><span class="t">${esc(o.n)}<small>${esc(o.q||'')}</small></span><span class="p"></span></div>`).join(''); }
  if(got.length) h+=`<div class="sm-paid">${paidHtml(ev)}</div>`;
  h+='</div>';
  $('#shopMode').innerHTML=h;
  $('#smBack').onclick=()=>closeShopMode();
  $('#shopMode').querySelectorAll('[data-smst]').forEach(b=>b.onclick=()=>{ smStore=b.dataset.smst||null; renderShopMode(); });
  $('#shopMode').querySelectorAll('[data-smk]').forEach(el=>el.onclick=()=>{ const k=el.dataset.smk; state.checked.has(k)?state.checked.delete(k):state.checked.add(k); persistPlan(); onCheck(k,state.checked.has(k)); renderShopMode(); });
}
document.addEventListener('click',e=>{ if(e.target.closest('[data-shopmode]')||e.target.closest('#listbar')) openShopMode(); });

/* ================= user features ================= */
document.addEventListener('click',e=>{
  const h=e.target.closest('[data-have],[data-unhave]'); if(!h) return;
  const k=h.dataset.have||h.dataset.unhave, before={have:[...state.have],haveQty:{...state.haveQty},checked:[...state.checked]};
  if(h.dataset.have){ if(!state.have.includes(k)) state.have.push(k); delete state.haveQty[k]; state.checked.delete(k); }
  else state.have=state.have.filter(x=>x!==k);
  const redraw=()=>{ save(); renderSettings(); if(state.plan) renderResults(); if($('#view-xmas').style.display!=='none') renderXmas(); };
  redraw(); toast(t(h.dataset.have?'haveDone':'unhaveDone',esc(iName(I[k]))),t('undoBtn'),()=>{ state.have=before.have; state.haveQty=before.haveQty; state.checked=new Set(before.checked); redraw(); });
});
function shareUrl(){
  const P=state.plan, ids=new Set(P.grid.flatMap(r=>Object.values(r)));
  const data={v:1,g:P.grid,ct:!!P.cookTwice,bt:!!P.batch,st:P.start,a:state.adults,k:state.kids,s:state.stores,m:state.maxStores,c:state.cards,cu:CUSTOM.filter(r=>ids.has(r.id))};
  return location.origin+location.pathname+'#plan='+b64u.enc(JSON.stringify(data));
}
function openQR(){
  const url=shareUrl(); let svg=''; hit('share','qr');
  try{ svg=qrSvg(url,{label:t('qrTitle')}); }catch(e){ alert(t('qrTooLong')); return; }
  $('#modal').innerHTML=`<div class="qrbox"><h3 style="margin:0">${t('qrTitle')}</h3>${svg}<p class="hint" style="margin:0;max-width:340px">${t('qrHint')}</p>
    <div style="display:flex;gap:8px"><button class="btn ghost" id="qrCopy">${ico('link')} ${t('qrCopy')}</button><button class="btn ghost" id="mClose">${t('close')}</button></div></div>`;
  $('#modalBg').classList.add('show'); $('#mClose').onclick=closeModal;
  $('#qrCopy').onclick=()=>navigator.clipboard.writeText(url).then(()=>alert(t('shareCopied')),()=>prompt(t('shareCopied'),url));
}
let a11yQueued=false;
function a11yLabels(){ a11yQueued=false;
  document.querySelectorAll('label.f').forEach(lb=>{ const n=lb.nextElementSibling; if(!lb.htmlFor&&n&&/^(INPUT|SELECT|TEXTAREA)$/.test(n.tagName)){ if(!n.id) n.id='f'+Math.random().toString(36).slice(2,8); lb.htmlFor=n.id; } });
  document.querySelectorAll('input[placeholder],textarea[placeholder]').forEach(i=>{ if(!(i.labels&&i.labels.length)) i.setAttribute('aria-label',i.placeholder); });
}
new MutationObserver(()=>{ if(!a11yQueued){ a11yQueued=true; requestAnimationFrame(a11yLabels); } }).observe(document.body,{childList:true,subtree:true});
document.addEventListener('click',e=>{ const m=$('#recMore'); if(m&&m.open&&(!m.contains(e.target)||e.target.closest('.menu button'))) setTimeout(()=>m.open=false,0); });
$('#importCustom').addEventListener('change',()=>{ $('#recMore').open=false; });

/* ================= UX review helpers ================= */
// 3 quick swap: cycle through the cheapest fitting alternatives for one meal
const swapSeen={};
/* ---- shopping list as plain text (to send to someone) ---- */
function listText(ev,title){ const by={}; for(const l of ev.lines)(by[l.store]=by[l.store]||[]).push(l);
  const out=[title,''];
  for(const st of Object.keys(by).sort((a,b)=>by[b].length-by[a].length)){ out.push(`${S[st].name} (${eur(by[st].reduce((a,l)=>a+l.cost,0))})`);
    for(const l of by[st]) out.push(`☐ ${PI()?I[l.k].lt:I[l.k].name+' ('+I[l.k].lt+')'} – ${l.packs} × ${qty(l.size,I[l.k].unit)}`); out.push(''); }
  if(ev===shopEv()&&(state.ownItems||[]).length){ out.push(t('ownTitle')); for(const o of state.ownItems) out.push(`☐ ${o.n}${o.q?' – '+o.q:''}`); out.push(''); }
  out.push(`${t('stTotal')}: ${eur(ev.total)}`,'7dienos.eimantask.com'); return out.join('\n'); }
document.addEventListener('click',async e=>{ const b=e.target.closest('[data-sendlist]'); if(!b) return; hit('share','list');
  const ev=b.dataset.sendlist==='plan'?shopEv():xEvaluate(xstate.menu), txt=listText(ev,t('shopList'));
  if(navigator.share&&matchMedia('(hover:none)').matches){ try{ await navigator.share({title:t('shopList'),text:txt}); return; }catch(err){ if(err.name==='AbortError') return; } }
  if(await copyText(txt)) toast(t('listCopied')); });
/* ---- calendar file (.ics) with the week's meals ---- */
function downloadIcs(){ const P=state.plan; if(!P) return; const hrs={b:'0800',l:'1300',s:'1600',d:'1800',t:'1930'}, dur={b:30,l:45,s:15,d:60,t:15};
  const pad=n=>String(n).padStart(2,'0'), ds=d=>`${d.getFullYear()}${pad(d.getMonth()+1)}${pad(d.getDate())}`, now=new Date(), stamp=now.toISOString().replace(/[-:]/g,'').slice(0,15)+'Z';
  const ics=['BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//Septynios Dienos//LT','CALSCALE:GREGORIAN'];
  const clean=x=>String(x).replace(/<[^>]+>/g,'').replace(/[,;\\]/g,m=>'\\'+m);
  P.grid.forEach((row,d)=>{ const day=dayDate(d); for(const s in row){ if(isLeftoverLunch(P,d,s)) continue; const r=R[row[s]], h=hrs[s]||'1200';
    const end=new Date(day.getFullYear(),day.getMonth(),day.getDate(),+h.slice(0,2),+h.slice(2)+(dur[s]||30));
    ics.push('BEGIN:VEVENT',`UID:${ds(day)}-${s}-${r.id}@7dienos.eimantask.com`,`DTSTAMP:${stamp}`,`DTSTART:${ds(day)}T${h}00`,`DTEND:${ds(end)}T${pad(end.getHours())}${pad(end.getMinutes())}00`,
      `SUMMARY:${clean(L(SLOTS[s]))}: ${clean(rNamePlain(r))}`,`DESCRIPTION:${clean(r.time+' min · '+Object.keys(r.ing).map(k=>PI()?I[k].lt:I[k].name).join(', '))}`,'END:VEVENT'); } });
  ics.push('END:VCALENDAR');
  const a=document.createElement('a'); a.href=URL.createObjectURL(new Blob([ics.join('\r\n')],{type:'text/calendar'})); a.download='mitybos-planas.ics'; document.body.appendChild(a); a.click(); a.remove();
  toast(t('calDone')); }
/* ---- toast + undo ---- */
let toastT=null, undoSnap=null, toastFn=null, toastLeft=0, toastAt=0;
function hideToast(){ $('#toast').classList.remove('show'); toastFn=null; clearTimeout(toastT); }
function toast(msg,btn,fn){ const el=$('#toast'), ms=btn?10000:3500;
  el.innerHTML=`<span>${msg}</span>`+(btn?`<button title="${esc(t('undoKey'))}">${btn}</button>`:'')+`<i class="tbar" style="animation-duration:${ms}ms"></i>`;
  toastFn=btn?fn:null; if(btn) el.querySelector('button').onclick=()=>{ const f=toastFn; hideToast(); f&&f(); };
  el.classList.remove('show'); void el.offsetWidth; el.classList.add('show');
  clearTimeout(toastT); toastLeft=ms; toastAt=Date.now(); toastT=setTimeout(hideToast,ms); }
(()=>{ const el=$('#toast'); const pause=()=>{ if(!el.classList.contains('show')) return; clearTimeout(toastT); toastLeft-=Date.now()-toastAt; el.classList.add('paused'); };
  const resume=()=>{ if(!el.classList.contains('show')) return; el.classList.remove('paused'); toastAt=Date.now(); toastT=setTimeout(hideToast,Math.max(1500,toastLeft)); };
  el.addEventListener('mouseenter',pause); el.addEventListener('mouseleave',resume); el.addEventListener('focusin',pause); el.addEventListener('focusout',resume); })();
document.addEventListener('keydown',e=>{
  if((e.ctrlKey||e.metaKey)&&!e.shiftKey&&e.key.toLowerCase()==='z'&&toastFn&&!/^(INPUT|TEXTAREA|SELECT)$/.test(document.activeElement.tagName)){ e.preventDefault(); const f=toastFn; hideToast(); f(); }
  else if(e.key==='Escape'&&$('#toast').classList.contains('show')&&!$('#modalBg').classList.contains('show')) hideToast(); });
function snapPlan(){ if(!state.plan) return; const {ev,...P}=state.plan; undoSnap={P:JSON.stringify(P),c:[...state.checked],k:kitchenSnap()}; }
function offerUndo(){ if(!undoSnap) return; const snap=undoSnap, msg=lastCarry?t('autoCarry',lastCarry)+' '+t('undoMsg'):t('undoMsg'); lastCarry=0; toast(msg,t('undoBtn'),()=>{ if(snap.k){ restoreKitchen(snap.k); renderSettings(); } state.plan=JSON.parse(snap.P); state.checked=new Set(snap.c); renderResults(); toast(t('undone')); }); }
function quickSwap(d,s){
  const P=state.plan, cur=P.grid[d][s], key=d+'|'+s, seen=swapSeen[key]=swapSeen[key]||new Set([cur]);
  const alts=(s==='b'&&sameBreakfastOn()?breakfastPool():pool(s,d,feedsLunch(P,d,s))).filter(id=>id!==cur).map(id=>{const g=P.grid.map(x=>({...x}));g[d][s]=id;syncLeftovers({...P,grid:g});return {id,tt:evaluate(g).total};}).sort((a,b)=>a.tt-b.tt);
  if(!alts.length){ alert(t('swapNone')); return; }
  let pick=alts.slice(0,8).find(a=>!seen.has(a.id));
  if(!pick){ seen.clear(); seen.add(cur); pick=alts[0]; }
  seen.add(pick.id); snapPlan(); setMeal(P.grid,d,s,pick.id); syncLeftovers(P); renderResults(); offerUndo();
  const m=document.querySelector(`.meal[data-d="${d}"][data-s="${s}"]`); if(m){ m.classList.add('flash'); const b=m.querySelector('.swap'); if(b) b.focus(); }
}
// 6 long "used in" lists collapse to a count
function usedInHtml(uses){
  const body=uses.replace(/^[^:]*:\s*/,''), n=body.split(', ').length;
  return n<=2?`<small class="usedin">${esc(uses)}</small>`:`<details class="usedin"><summary>${t('usedInN',n)}</summary>${esc(body)}</details>`;
}
// 7 price freshness badge
function renderFresh(){
  const el=$('#freshBadge'); if(!el) return;
  if(!SMETA||!SMETA.generated){ el.innerHTML=`<i></i>${t('freshNone')}`; el.classList.add('old'); return; }
  const g=new Date(SMETA.generated.replace(' ','T')), now=new Date(), day=x=>new Date(x.getFullYear(),x.getMonth(),x.getDate()).getTime();
  const dd=Math.round((day(now)-day(g))/864e5), hm=g.toLocaleTimeString(PI()?'lt-LT':'en-GB',{hour:'2-digit',minute:'2-digit'});
  const n=Object.values(SMETA.stores||{}).filter(m=>m.found>=ITEMS.length*0.5).length;
  el.innerHTML=`<i></i>`+(dd<=0?t('freshToday',hm,n):dd===1?t('freshYday',hm,n):t('freshDate',g.toLocaleDateString(PI()?'lt-LT':'en-GB',{day:'numeric',month:'short'}),n));
  el.classList.toggle('old',dd>=3);
}
// 5 "more tabs" hint when the tab row scrolls
function navHint(){ const n=$('#navwrap nav'), w=$('#navwrap'); w.classList.toggle('more',n.scrollWidth-n.clientWidth-n.scrollLeft>8); }
$('#navwrap nav').addEventListener('scroll',navHint,{passive:true}); window.addEventListener('resize',navHint);
// 9 focus: keep Tab inside open dialogs, give focus back when they close
const FOCUSABLE='a[href],button:not([disabled]),input:not([disabled]),select,textarea,[tabindex]:not([tabindex="-1"])';
function topLayer(){ if($('#shopMode').classList.contains('show')) return $('#shopMode'); if($('#modalBg').classList.contains('show')) return $('#modal'); if($('#settings').classList.contains('open')) return $('#settings'); return null; }
document.addEventListener('keydown',e=>{
  if(e.key!=='Tab') return; const L=topLayer(); if(!L) return;
  const f=[...L.querySelectorAll(FOCUSABLE)].filter(x=>x.offsetParent!==null); if(!f.length) return;
  const first=f[0], last=f[f.length-1];
  if(!L.contains(document.activeElement)){ e.preventDefault(); first.focus(); }
  else if(e.shiftKey&&document.activeElement===first){ e.preventDefault(); last.focus(); }
  else if(!e.shiftKey&&document.activeElement===last){ e.preventDefault(); first.focus(); }
});
const lastFocus=new Map();
function watchLayer(el,cls,box){ new MutationObserver(()=>{ const on=el.classList.contains(cls);
  if(on&&!lastFocus.has(el)){ lastFocus.set(el,document.activeElement); setTimeout(()=>{ const b=(box||el); if(!b.contains(document.activeElement)){ const f=b.querySelector(FOCUSABLE); if(f) f.focus({preventScroll:true}); } },30); }
  else if(!on&&lastFocus.has(el)){ const p=lastFocus.get(el); lastFocus.delete(el); if(p&&document.contains(p)) p.focus({preventScroll:true}); } }).observe(el,{attributes:true,attributeFilter:['class']}); }
watchLayer($('#modalBg'),'show',$('#modal')); watchLayer($('#settings'),'open'); watchLayer($('#shopMode'),'show');

/* ================= init ================= */
document.querySelectorAll('nav button').forEach(b=>b.onclick=()=>{
  document.querySelectorAll('nav button').forEach(x=>x.classList.toggle('on',x===b));
  $('#view-plan').style.display=b.dataset.tab==='plan'?'':'none';
  $('#view-prices').style.display=b.dataset.tab==='prices'?'':'none';
  $('#view-recipes').style.display=b.dataset.tab==='recipes'?'':'none';
  $('#view-xmas').style.display=b.dataset.tab==='xmas'?'':'none';
  $('#view-deals').style.display=b.dataset.tab==='deals'?'':'none';
  $('#listbar').style.display=b.dataset.tab==='plan'?'':'none';
  if(b.dataset.tab==='deals') renderDeals();
  if(b.dataset.tab==='xmas'){ renderXmas(); renderXmasCount(); }
  document.body.classList.toggle('xmas',b.dataset.tab==='xmas');
  if(b.dataset.tab==='prices') renderPrices();
  if(b.dataset.tab==='recipes') renderRecipes();
});
$('#go').onclick=()=>{ if(String($('#heroBudget').value)!==String(state.budget)){ const ok=budgetOk(); $('#budget').value=$('#heroBudget').value; readForm(); renderHero(); if(!ok) return; } run(); };
initFeatures();
if(needAltsNow()) loadAlts().then(()=>{ if(state.plan) renderResults(); if($('#view-prices').style.display!=='none') renderPrices(); });
// the pop-up window is named after its first heading, whichever feature filled it
new MutationObserver(()=>{ const m=$('#modal'), h=m.querySelector('h2,h3');
  if(h){ if(!h.id) h.id='modalTitle'; m.setAttribute('aria-labelledby',h.id); m.removeAttribute('aria-label'); }
  else { m.removeAttribute('aria-labelledby'); m.setAttribute('aria-label','Septynios Dienos'); } }).observe($('#modal'),{childList:true});
applyLang();
openSharedFromHash();
window.addEventListener('hashchange',openSharedFromHash);
if(!state.plan) setTimeout(run,30);                      // plan first: show a plan straight away (after the page has painted)
