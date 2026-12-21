// Septynios Dienos planner, part 2 of 4 (app-plan.js): language and settings, the plan with its money boxes,
// the shopping list, the product picker and the recipe and meal windows.
// index.html loads, in this order: features.js, app-core.js, app-plan.js, app-pages.js, app.js. They are plain scripts
// sharing one global scope (no build step); app.js starts the app at its end, once everything is declared.
/* ================= language bar + static text ================= */
function renderLangBar(){
  const base=LANG.split('-')[0], mixed=MIXED();
  $('#langbar').innerHTML=
    `<button type="button" class="tsbtn" id="tsBtn" title="${esc(t('textSize')+': '+t('ts'+TSIZE))}" aria-label="${esc(t('textSize')+': '+t('ts'+TSIZE))}"><span aria-hidden="true">A<span>A</span></span></button><select class="langsel" id="langSel" aria-label="${esc(t('langLabel'))}">${[['lt','Lietuvių'],['en','English'],['lt-en',t('langLtEn')],['en-lt',t('langEnLt')]].map(([v,l])=>`<option value="${v}" ${LANG===v?'selected':''}>${l}</option>`).join('')}</select>`;
  $('#langSel').onchange=e=>{ LANG=e.target.value; localStorage.setItem('sd_lang',LANG); applyLang(); $('#langSel').focus(); };
  $('#tsBtn').onclick=()=>{ TSIZE=(TSIZE+1)%3; localStorage.setItem('sd_text',TSIZE); applyTextSize(); renderLangBar(); $('#tsBtn').focus(); toast(t('textNow',t('ts'+TSIZE))); };
}
document.addEventListener('click',e=>{
  const b=e.target.closest('[data-lang]'); if(!b) return;
  const v=b.dataset.lang, base=LANG.split('-')[0];
  LANG = v==='mixed' ? (MIXED()?LANG:(base==='lt'?'lt-en':'en-lt')) : v==='flip' ? (LANG==='en-lt'?'lt-en':'en-lt') : v;
  localStorage.setItem('sd_lang',LANG); applyLang();
});
function fillSelect(sel,opts,val){ $(sel).innerHTML=opts.map(([v,lab])=>`<option value="${v}">${lab}</option>`).join(''); if(val!=null) $(sel).value=val; }
function applyLang(){
  document.documentElement.lang=PI()?'lt':'en';
  document.title=PI()?'Septynios Dienos – biudžetinis mitybos planuotojas':'Septynios Dienos — budget meal planner for Lithuanian stores';
  document.querySelectorAll('[data-t]').forEach(el=>el.innerHTML=el.dataset.ts?`<span class="lg">${t(el.dataset.t)}</span><span class="sh">${t(el.dataset.ts)}</span>`:t(el.dataset.t));
  document.querySelectorAll('[data-tp]').forEach(el=>el.placeholder=t(el.dataset.tp));
  document.querySelectorAll('[data-ta]').forEach(el=>el.setAttribute('aria-label',t(el.dataset.ta)));
  renderQuick();
  $('nav [data-tab=deals]').insertAdjacentHTML('afterbegin',ico('tag')+' '); $('nav [data-tab=xmas]').insertAdjacentHTML('afterbegin',ico('tree')+' ');
  const times=[[0,t('any')],[15,'15 min'],[20,'20 min'],[30,'30 min'],[45,'45 min'],[60,t('hour1')]];
  fillSelect('#treatDays',[['all',t('treatAll')],['three',t('treatThree')],['weekend',t('treatWeekend')],['one',t('treatOne')]],state.treatDays);
  fillSelect('#timeWk',times,state.timeWk); fillSelect('#timeWe',times,state.timeWe);
  fillSelect('#maxStores',[[0,t('storesAny')],[1,t('stores1')],[2,t('storesN',2)],[3,t('storesN',3)]],state.maxStores);
  fillSelect('#maxDiff',[[3,t('any')],[2,t('easyMed')],[1,t('easyOnly')]],state.maxDiff);
  const rs=$('#recShow').value||'fit', so=$('#recSort').value||'name';
  fillSelect('#recShow',[['all',t('showAll')],['fit',t('showFit')],['favs',t('showFavs')],['hidden',t('showHidden')],['mine',t('showMine')]],rs);
  fillSelect('#recSort',[['name',t('sortName')],['time',t('sortTime')],['cost',t('sortCost')]],so);
  renderLangBar(); renderSettings(); renderSourceInfo(); renderFresh(); setTimeout(navHint,50); renderXmasCount();
  if(state.plan) renderResults(); else $('#results').innerHTML=`<div class="card empty">${t('startHint')}</div>`;
  if($('#view-recipes').style.display!=='none') renderRecipes();
  if($('#view-prices').style.display!=='none') renderPrices();
  if($('#view-xmas').style.display!=='none') renderXmas();
  if($('#view-deals').style.display!=='none') renderDeals();
  renderStale();

  if($('#modalBg').classList.contains('show')) closeModal();
}

/* ================= settings UI ================= */
function chip(label,on,attrs,cls=''){return `<button type="button" class="chip ${cls} ${on?'on':''}" ${attrs}>${label}</button>`;}
function renderSettings(){
  $('#storeChips').innerHTML=STORES.map(s=>chip(`<span class="dot" style="background:${s.color}"></span>${s.name}`,state.stores.includes(s.id),`data-list="stores" data-v="${s.id}"`)).join('');
  $('#cardChips').innerHTML=STORES.filter(s=>s.card).map(s=>chip(`${s.name} · ${L(s.card)}`,state.cards.includes(s.id),`data-list="cards" data-v="${s.id}"`)).join('');
  $('#slotChips').innerHTML=Object.entries(SLOTS).map(([k,v])=>chip(L(v),state.slots.includes(k),`data-list="slots" data-v="${k}"`)).join('');
  $('#treatBox').hidden=!state.slots.includes('t'); $('#treatDays').value=TREAT_DAYS[state.treatDays]===undefined?'all':state.treatDays;
  $('#weightChips').innerHTML=Object.entries(WEIGHTS).map(([k,v])=>chip(L(v),state.weights.includes(k),`data-list="weights" data-v="${k}"`)).join('');
  $('#restrictChips').innerHTML=Object.entries(RESTRICT).map(([k,v])=>chip(L(v),state.restrict.includes(k),`data-list="restrict" data-v="${k}"`)).join('');
  $('#allergyChips').innerHTML=Object.entries(ALLERGENS).map(([k,v])=>chip(L(v),state.allergies.includes(k),`data-list="allergies" data-v="${k}"`,'bad')).join('');
  $('#eqChips').innerHTML=Object.entries(EQUIP).map(([k,v])=>chip(L(v),state.equip.includes(k),`data-list="equip" data-v="${k}"`)).join('');
  renderIngredientChips('dislikes','#dislikeChips','#dislikeFilter','bad');
  renderIngredientChips('have','#haveChips','#haveFilter','have');
  ['budget','days','adults','kids'].forEach(k=>$('#'+k).value=state[k]);
  renderMembers(); { const fzb=$('#freezerBox'); if(fzb) fzb.innerHTML=freezerHtml(); }
  $('#timeWk').value=state.timeWk; $('#timeWe').value=state.timeWe; $('#maxDiff').value=state.maxDiff; $('#maxStores').value=state.maxStores;
  fillSelect('#buyMode',[['amount',t('buyAmount')],['unit',t('buyUnit')]],state.buyMode);
  $('#buyModeHint').textContent=t(state.buyMode==='unit'?'buyUnitHint':'buyAmountHint');
  $('#cookTwice').checked=state.cookTwice; $('#batchCook').checked=!!state.batchCook; $('#useLeftovers').checked=state.useLeftovers; $('#sameBreakfast').checked=!!state.sameBreakfast; $('#balanced').checked=state.balanced!==false;
  $('#preferDeals').checked=state.preferDeals; $('#useFavs').checked=state.useFavs;
  renderHaveQty();
  renderSummaries();
  if($('#heroBudget')) renderHero();
}
function renderHaveQty(){
  const box=$('#haveQtyList'); if(!box) return;
  if(!state.have.length){ box.innerHTML=''; return; }
  box.innerHTML=`<p class="hint" style="margin:6px 0 4px">${t('haveHintQty')}</p>`+state.have.filter(k=>I[k]).map(k=>{const it=I[k];
    return `<div class="haverow"><span class="nm">${esc(iName(it))}</span><input type="number" min="0" step="any" data-haveqty="${k}" value="${state.haveQty[k]>0?state.haveQty[k]:''}" placeholder="${esc(t('havePlenty'))}" title="${esc(t('havePlenty'))}"><span>${unitLbl(it.unit)}</span><button data-haverm="${k}" title="${esc(t('remove'))}">✕</button></div>`;}).join('');
}
document.addEventListener('change',e=>{ const q=e.target.closest('[data-haveqty]'); if(!q) return;
  const v=parseFloat(q.value); if(v>0) state.haveQty[q.dataset.haveqty]=v; else delete state.haveQty[q.dataset.haveqty];
  save(); renderSummaries(); if(state.plan) renderResults(); });
document.addEventListener('click',e=>{ const b=e.target.closest('[data-haverm]'); if(!b) return;
  state.have=state.have.filter(x=>x!==b.dataset.haverm); delete state.haveQty[b.dataset.haverm]; save(); renderSettings(); if(state.plan) renderResults(); });
function renderIngredientChips(list,box,filterSel,cls){
  const f=searchWords($(filterSel).value); let html='',c='';
  for(const it of ITEMS){
    if(f.length && !matchesAll(f,it.name+' '+it.lt) && !state[list].includes(it.id)) continue;
    if(it.cat!==c){c=it.cat;html+=`<div class="chipgroup">${esc(cat(c))}</div>`;}
    html+=chip(bi(it.name,it.lt,{inline:true}),state[list].includes(it.id),`data-list="${list}" data-v="${it.id}" title="${esc(PI()?it.name:it.lt)}"`,cls);
  }
  $(box).innerHTML=html;
}
function renderSummaries(){
  $('#sumShops').textContent=(state.stores.map(s=>S[s].name).join(', ')||t('none'))+(state.maxStores&&state.maxStores<state.stores.length?` · ≤${state.maxStores}`:'');
  $('#sumPlan').textContent=`${state.days} ${plural(state.days,['day','days','diena','dienos','dienų'])} · ${peopleText()}`;
  const tl=state.timeWk===state.timeWe?(state.timeWk?`≤${state.timeWk} min`:''):`≤${state.timeWk||'∞'} / ${state.timeWe||'∞'} min`;
  const st=[tl,state.maxDiff<3?(state.maxDiff===1?t('easy'):t('easyMedS')):'',state.weights.length<3?state.weights.map(w=>L(WEIGHTS[w]).split(' ')[0].toLowerCase()).join('/'):''].filter(Boolean);
  $('#sumStyle').textContent=st.join(' · ')||t('anyStyle');
  $('#sumDiet').textContent=[...state.restrict.map(r=>L(RESTRICT[r])),...state.allergies.map(a=>t('noX',L(ALLERGENS[a]).split(' ')[0].toLowerCase()))].join(', ')||t('none');
  $('#sumEq').textContent=t('ofN',state.equip.length,Object.keys(EQUIP).length);
  $('#sumDislike').textContent=state.dislikes.length?t('nItems',state.dislikes.length):t('none');
  $('#sumHave').textContent=state.have.length?t('nItems',state.have.length):t('none');
  const parts=state.slots.map(s=>{const n=pool(s).length;return `${L(SLOTS[s])} <b class="${n?'':'zero'}">${n}</b>`;});
  $('#pools').innerHTML=parts.length?t('fitPools',parts.join(' · ')):`<span class="zero">${t('pickMeal')}</span>`;
}
document.addEventListener('click',e=>{
  const c=e.target.closest('.chip[data-list]'); if(!c) return;
  const list=c.dataset.list, v=c.dataset.v, arr=state[list], i=arr.indexOf(v);
  i>=0?arr.splice(i,1):arr.push(v);
  if(list==='restrict'&&v==='vegan'&&arr.includes('vegan')&&!arr.includes('vegetarian')) arr.push('vegetarian');
  c.classList.toggle('on'); if(list==='have'){ if(!arr.includes(v)) delete state.haveQty[v]; renderHaveQty(); } save(); renderSummaries();
  if(['restrict','allergies','slots'].includes(list)) renderSettings();
  if(list==='cards'&&state.plan) renderResults();
});
['dislike','have'].forEach(n=>$(`#${n}Filter`).addEventListener('input',()=>renderIngredientChips(n==='dislike'?'dislikes':'have',`#${n}Chips`,`#${n}Filter`,n==='dislike'?'bad':'have')));
function readForm(){
  const int=(id,lo,hi,def)=>{const v=Math.round(+$('#'+id).value);return isNaN(v)?def:Math.min(hi,Math.max(lo,v));};
  const braw=String($('#budget').value).trim(), bv=+braw;
  if(braw===''||!(bv>=1)){ budgetError(); $('#budget').value=state.budget; } else { state.budget=Math.round(bv*100)/100; hideBudgetError(); }
  state.days=int('days',1,14,7); state.adults=int('adults',0,10,1); state.kids=int('kids',0,10,0);
  state.timeWk=+$('#timeWk').value; state.timeWe=+$('#timeWe').value; state.maxDiff=+$('#maxDiff').value;
  state.maxStores=+$('#maxStores').value; state.cookTwice=$('#cookTwice').checked; state.batchCook=$('#batchCook').checked; state.useLeftovers=$('#useLeftovers').checked;
  state.preferDeals=$('#preferDeals').checked; state.useFavs=$('#useFavs').checked; state.sameBreakfast=$('#sameBreakfast').checked; state.balanced=$('#balanced').checked;
  state.treatDays=TREAT_DAYS[$('#treatDays').value]===undefined?'all':$('#treatDays').value;
  state.buyMode=$('#buyMode').value==='unit'?'unit':'amount'; $('#buyModeHint').textContent=t(state.buyMode==='unit'?'buyUnitHint':'buyAmountHint');
  syncMemberCounts(); ['days','adults','kids'].forEach(k=>$('#'+k).value=state[k]);
  save(); renderSummaries();
}
$('#buyMode').addEventListener('change',()=>{ readForm(); if(state.plan) renderResults(); if($('#view-xmas').style.display!=='none') renderXmas(); });
['budget','days','adults','kids','timeWk','timeWe','maxDiff','maxStores','cookTwice','useLeftovers','preferDeals','useFavs','buyMode','sameBreakfast','balanced','treatDays','batchCook'].forEach(id=>$('#'+id).addEventListener('change',readForm));
// "dinner for two days" and "cook twice a week" are two ways to cook less: one at a time
$('#batchCook').addEventListener('change',()=>{ if($('#batchCook').checked&&$('#cookTwice').checked){ $('#cookTwice').checked=false; readForm(); } });
$('#cookTwice').addEventListener('change',()=>{ if($('#cookTwice').checked&&$('#batchCook').checked){ $('#batchCook').checked=false; readForm(); } });

/* ================= results ================= */
function run(opt={}){
  readForm();
  const el=$('#results');
  const fail=msg=>{el.innerHTML=`<div class="card empty">${msg}</div>`;};
  if(!state.stores.length) return fail(t('errStore'));
  if(!state.slots.length) return fail(t('errSlot'));
  if(servings()<=0) return fail(t('errPeople'));
  const empty=state.slots.filter(s=>!pool(s).length);
  if(empty.length) return fail(t('errEmpty',empty.map(s=>L(SLOTS[s]).toLowerCase()).join(t('or'))));
  for(let d=0;d<state.days;d++){                      // a slot may be empty only on weekdays (shorter time limit)
    const twice=cookTwiceOn(), bt=s=>batchOn()&&(s==='l'||s==='d');
    const e=state.slots.filter(s=>!(twice&&s==='l'&&d>0)&&!(s==='t'&&!treatDay(d))&&!pool(s,bt(s)?null:d,(twice&&s==='d'&&d<state.days-1)||bt(s)).length);
    if(e.length) return fail(t('emptyDay',e.map(s=>L(SLOTS[s]).toLowerCase()).join(t('or')),t(isWeekend(d)?'onWeekends':'onWeekdays')));
  }
  const old=state.plan, carried=old&&planOver(old)&&shoppedEnough(old)?carryLeftovers(old):null;
  archivePlan(old);
  newWeekOwnItems(); state.checked.clear(); state.plan=null; state.plan=generate(opt); renderResults();
  { const P=state.plan, tr=!!P&&P.grid.some(r=>'t' in r), bt=!!P&&!!P.batch; hit(opt.cheap?'cheap':'plan',tr&&bt?'treat+batch':tr?'treat':bt?'batch':undefined); }
  if(carried&&carried.n){ renderSettings(); renderResults(); lastCarry=carried.n; setTimeout(()=>{ if(!lastCarry) return; toast(t('autoCarry',lastCarry),t('undoBtn'),()=>{ restoreKitchen(carried.before); renderSettings(); renderResults(); }); lastCarry=0; },0); }
}
let oneMemo=null;
function renderResults(){
  const el=$('#results'), P=state.plan; if(!P) return;
  const ev=evaluate(P.grid); applyPackAdj(ev,P); P.ev=ev;
  const slots=planSlots(P), over=ev.total>state.budget;
  let h=alertsHtml();
  if(!localStorage.getItem('sd_intro')&&(+localStorage.getItem('sd_visits')||0)<3){ localStorage.setItem('sd_new2','1'); h+=`<div class="intro" id="introCard">${ico('sparkle')}<span><b>${t('introTitle')}</b>${t('introText')}</span><button class="x" id="introX" aria-label="${esc(t('dismiss'))}">✕</button></div>`; }
  else if(!localStorage.getItem('sd_new2')) h+=whatsNewHtml();
  const kcal=fmtInt(P.grid.reduce((a,row)=>a+dayNutrition(row).kc,0)/P.grid.length), prot=fmtInt(P.grid.reduce((a,row)=>a+dayNutrition(row).pr,0)/P.grid.length);
  h+=`<div class="keys">
    <div class="stat till"><div class="k">${ico('cart')} ${t('stTotal')}</div><div class="v">${eur(ev.total)}</div><small>${t('stTillSub')}</small></div>
    <div class="stat used"><div class="k">${ico('stew')} ${t('stUsed')}</div><div class="v">${eur(Math.max(0,ev.total-ev.waste))}</div>
      <div class="bar" role="img" aria-label="${esc(t('stUsedBar',Math.round(Math.max(0,ev.total-ev.waste)/Math.max(ev.total,0.01)*100)+' %'))}"><i style="width:${Math.min(100,Math.max(0,ev.total-ev.waste)/Math.max(ev.total,0.01)*100)}%"></i></div><small>${t('stUsedSub',eur(ev.waste))}</small></div>
    <div class="stat"><div class="k">${over?t('stOver'):t('stLeft')}</div><div class="v" style="color:${over?'var(--warn)':'var(--accent)'}">${eur(Math.abs(state.budget-ev.total))}</div>
      <div class="bar ${over?'over':''}" role="img" aria-label="${esc(eur(ev.total)+' / '+eur(state.budget))}"><i style="width:${Math.min(100,ev.total/state.budget*100)}%"></i></div><small>${t(over?'overBy':'ofBudget',eur(state.budget))}</small></div>
    <div class="stat"><div class="k">${t('stPerDay')}</div><div class="v">${eur(ev.total/Math.max(servings(),0.6)/P.grid.length)}</div><small>${t('stPerDaySub')}</small></div>
  </div>
  <div class="minor">${ev.save>0.005?`<span>${ico('tag')} ${t('minorSave',`<b>${eur(ev.save)}</b>`)}</span>`:''}<span title="${esc(t('nutNote'))}">${ico('flame')} ${t('minorKcal',`<b>${kcal}</b>`)} · ${t('minorProt',`<b>${prot}</b>`)}</span></div>`;
  { const avg=P.grid.reduce((a,row)=>a+dayNutrition(row).kc,0)/P.grid.length, sh=P.grid.reduce((a,row)=>a+mealShare(Object.keys(row)),0)/P.grid.length;
    if(sh>0&&avg<RI.kcal*sh*0.7) h+=`<div class="minor light"><span>${ico('flame')} ${t('lightPlan')}</span>${!state.slots.includes('s')?` <button class="linkbtn" id="addSnack">${t('addSnack')}</button>`:''}</div>`; }
  if(ev.set.length>1){ const key=JSON.stringify([P.grid,state.stores,state.have,state.haveQty,state.extras,state.cards,state.buyMode,servings(),Object.keys(overrides).length]);
    if(!oneMemo||oneMemo.k!==key) oneMemo={k:key,v:state.stores.map(st=>({st,tt:evaluate(P.grid,[[st]]).total})).sort((a,b)=>a.tt-b.tt)[0]}; const one=oneMemo.v;
    if(one) h+=`<div class="minor" style="margin-top:-6px"><span>${ico('store')} ${one.tt-ev.total>0.005?t('oneShopMore',S[one.st].name,`<b>${eur(one.tt-ev.total)}</b>`):t('oneShopSame',S[one.st].name)}</span></div>`; }
  const askCarry=planOver(P)&&!P.cheap&&!P.finished&&!shoppedEnough(P)?leftoverLines(P,ev):[];
  if(planOver(P)&&!P.cheap) h+=`<div class="intro planover">${ico('calendar')}<span><b>${t('overTitle')}</b>${t('overText')}${askCarry.length?` <span class="carryask">${t('carryAsk',askCarry.slice(0,6).map(l=>esc(iName(I[l.k]).toLowerCase())+' '+qty(l.left,I[l.k].unit)).join(', ')+(askCarry.length>6?'…':''))} <button class="linkbtn" id="poCarry">${t('carryBtn')}</button></span>`:''}<span class="acts"><button class="btn small" id="poNew">${t('newPlan').replace(/^↻\s*/,'')}</button> <button class="btn small ghost" id="poRepeat">${t('repeatThis')}</button> <button class="linkbtn" id="poHist">${t('histOpen')}</button></span></span></div>`;
  else if(servings()===1&&!P.cookTwice&&!state.cookTwice&&!P.batch&&!state.batchCook&&slots.includes('l')&&slots.includes('d')&&!localStorage.getItem('sd_soloTip'))
    h+=`<div class="intro solo">${ico('stew')}<span>${t('soloTip')} <button class="linkbtn" id="soloOn">${t('soloOn')}</button></span><button class="x" id="soloX" aria-label="${esc(t('dismiss'))}">✕</button></div>`;
  if(over) h+=`<div class="alert">${t('overMsg',eur(state.budget))}</div>`;
  else if(ev.limited) h+=`<div class="ok">${ev.set.length===1?t('singleMsg',S[ev.set[0]].name):t('shopsFor',ev.set.map(x=>S[x].name).join(' + '))}</div>`;
  if(P.cheap) h+=`<div class="ok">${t('cheapNote',P.cap)}</div>`;
  h+=monthCardHtml(shopEv());
  h+=`<div class="grid2"><div class="card">
    <div class="toolbar"><h2>${t('planFor',peopleText())}</h2>
      <div class="acts2"><button class="btn ghost ib" id="regen">${ico('refresh')} ${t('newPlan').replace(/^↻\s*/,'')}</button><button class="btn ghost ib" id="pShare" title="${esc(t('sharePlan'))}" aria-label="${esc(t('sharePlan'))}">${ico('share')}<span class="lbl">${t('sharePlan')}</span></button>${moreMenu([['pQR','qr','qrBtn'],['pSave','bookmark','savePlan'],['pPlans','folder','myPlans'],['pCal','calendar','calBtn'],['pPrint','print','printWeek']])}</div></div>
    <p class="hint" style="margin:-4px 0 10px">${t('planHint')}</p>${seasonHtml()}<div class="planx"><button class="btn small ghost" id="pCheap">${ico('tag')} ${t('cheapBtn')}</button><button class="btn small ghost" id="pBatch">${ico('stew')} ${t('batchBtn')}</button></div><div class="days">`;
  P.grid.forEach((row,d)=>{
    const dd=dayDate(d), wd=dd.toLocaleDateString(PI()?'lt-LT':'en-GB',{weekday:'long'}), dm=dd.toLocaleDateString(PI()?'lt-LT':'en-GB',{month:'numeric',day:'numeric'});
    const dn=dayNutrition(row);
    h+=`<div class="dcard ${isWeekend(d)?'we':''}"><h3><span>${esc(wd)} · ${esc(dm)}</span><small title="${esc(t('nutNote'))}">${t('nutDayP',fmtInt(dn.kc),fmtInt(dn.pr))}${lowDay(dn,Object.keys(row))?` <span class="tag lowd" title="${esc(t('lowDayTip'))}">${t('lowDay')}</span>`:''}</small></h3>`;
    for(const s of slots){ if(!(s in row)) continue; const r=R[row[s]];
      if(isLeftoverLunch(P,d,s)){ h+=`<div class="meal lo" data-d="${d}" data-s="${s}"><span class="ic t-lo" aria-hidden="true">${ico('refresh')}</span><span class="mt"><span class="sl">${L(SLOTS[s])} · ${loLabel(P,d,s)}</span><button type="button" class="mname"><b>${rName(r)}</b></button></span></div>`; continue; }
      h+=`<div class="meal" data-d="${d}" data-s="${s}">${mealTile(r)}<span class="mt"><span class="sl">${L(SLOTS[s])}</span><button type="button" class="mname"><b>${rName(r)}</b></button><span class="tags"><span class="tag ${r.time<=15?'quick':''}">${ico('clock')} ${r.time} min</span>${feedsLunch(P,d,s)?'<span class="tag" title="'+esc(P.batch?t('cookBatch',portionsOf(P,d,s)):t('cookDouble'))+'">×'+portionsOf(P,d,s)+'</span>':''}${curMeta().fz[d+'|'+s]?'<span class="tag fz">'+ico('snow')+' '+t('fromFreezer')+'</span>':''}${curMeta().extra[d+'|'+s]?'<span class="tag fz">'+ico('snow')+' '+t('freezeTag')+'</span>':''}</span></span><span class="cost" title="${esc(t('costUsed'))}">${eur(curMeta().fz[d+'|'+s]?0:servingCost(r)*portionsOf(P,d,s)*(1+(curMeta().extra[d+'|'+s]||0)))}</span><button class="swap" data-swap="${d}|${s}" title="${esc(t('swapQuick'))}" aria-label="${esc(t('swapQuick'))}: ${esc(rName(r).replace(/<[^>]+>/g,''))}">${ico('refresh')}</button></div>`;}
    h+='</div>';
  });
  h+=`</div></div>${renderShop(shopEv())}</div>`;
  el.innerHTML=h;
  $('#regen').onclick=()=>{ snapPlan(); run(); if(state.plan) offerUndo(); };
  const nItems=ev.lines.length+(state.ownItems||[]).filter(o=>!state.checked.has('o:'+o.id)).length; $('#listbar').innerHTML=`<span>${ico('cart')} ${t('listBar',nItems)}</span><span>${eur(ev.total)} →</span>`; $('#listbar').classList.toggle('show',nItems>0);
  $('#pShare').onclick=sharePlan; $('#pCal').onclick=downloadIcs; $('#pPrint').onclick=printWeek; $('#pCheap').onclick=()=>{ snapPlan(); run({cheap:true}); if(state.plan) offerUndo(); }; $('#pBatch').onclick=()=>openBatch(); $('#pQR').onclick=openQR;
  if($('#introX')) $('#introX').onclick=()=>{ localStorage.setItem('sd_intro','1'); $('#introCard').remove(); }; $('#pSave').onclick=()=>openPlans(true); $('#pPlans').onclick=()=>openPlans(false);
  if($('#poNew')) $('#poNew').onclick=()=>{ snapPlan(); run(); if(state.plan) offerUndo(); };
  if($('#poRepeat')) $('#poRepeat').onclick=()=>{ archivePlan(state.plan,true); repeatPlan(state.plan); };
  if($('#poHist')) $('#poHist').onclick=()=>openPlans(false);
  if($('#poCarry')) $('#poCarry').onclick=()=>{ const c=carryLeftovers(P); persistPlan(); renderSettings(); renderResults();
    toast(t('autoCarry',c.n),t('undoBtn'),()=>{ restoreKitchen(c.before); P.finished=false; persistPlan(); renderSettings(); renderResults(); }); };
  if($('#soloOn')) $('#soloOn').onclick=()=>{ localStorage.setItem('sd_soloTip','1'); state.cookTwice=true; save(); renderSettings(); snapPlan(); run(); if(state.plan) offerUndo(); };
  if($('#soloX')) $('#soloX').onclick=()=>{ localStorage.setItem('sd_soloTip','1'); $('.intro.solo').remove(); };
  if($('#addSnack')) $('#addSnack').onclick=()=>{ if(!state.slots.includes('s')) state.slots.push('s'); save(); renderSettings(); snapPlan(); run(); if(state.plan) offerUndo(); };
  persistPlan(); liveMaybeUpdate(); idleTexts();
  el.querySelectorAll('.meal').forEach(m=>{ const open=()=>{const d=+m.dataset.d,s=m.dataset.s, h=loSource(P,d,s); h?openMeal(h[0],h[1],null,d):openMeal(d,s);};
    // the whole row opens the meal with a mouse; with a keyboard or screen reader, the meal name is the button
    m.onclick=e=>{ if(e.target.closest('.swap')) return; open(); }; });
  el.querySelectorAll('[data-swap]').forEach(b=>b.onclick=e=>{ e.stopPropagation(); const [d,s]=b.dataset.swap.split('|'); quickSwap(+d,s); });
}
// Shopping-list names: when English is first, also show the Lithuanian shelf name (useful in the shop).
const shopName=it=>MIXED()?bi(it.name,it.lt,{inline:true}):PI()?esc(it.lt):`${esc(it.name)} <span class="q">· ${esc(it.lt)}</span>`;
function usage(P){ // ingredient -> [[day, slot], ...] (cooked meals only)
  const u={}; P.grid.forEach((row,d)=>{for(const s in row){ if(isLeftoverLunch(P,d,s)) continue; for(const k in R[row[s]].ing)(u[k]=u[k]||[]).push([d,s]); }}); return u;
}
function fmtDate(iso){const d=new Date(iso+'T12:00:00');return d.toLocaleDateString(PI()?'lt-LT':'en-GB',{weekday:'short',day:'numeric',month:'short'});}
function untilTag(rec,card){
  if(!rec.until) return '';
  const days=Math.round((new Date(rec.until+'T12:00:00')-new Date().setHours(12,0,0,0))/864e5);
  if(days<0) return '';
  const txt=days===0?t('endsToday'):days===1?t('endsTomorrow'):t(card&&!rec.regular?'cardUntilX':'untilX',fmtDate(rec.until));
  return `<span class="tag until">⏳ ${txt}</span>`;
}
function spark(hist){
  if(!hist||hist.length<2) return '';
  const ps=hist.map(h=>h[1]), lo=Math.min(...ps), hi=Math.max(...ps), w=56, hgt=14;
  const pts=ps.map((p,i)=>`${(i/(ps.length-1)*w).toFixed(1)},${(hi===lo?hgt/2:hgt-(p-lo)/(hi-lo)*hgt).toFixed(1)}`).join(' ');
  const title=t('histTitle',hist.map(h=>`${h[0]} ${eur(h[1])}`).join(', '));
  return `<svg class="spark" width="${w}" height="${hgt+2}" viewBox="0 -1 ${w} ${hgt+2}"><title>${esc(title)}</title><polyline points="${pts}" fill="none" stroke="#1d4f86" stroke-width="1.5"/></svg>`;
}
const isLow30=rec=>rec&&rec.low30!=null&&rec.hist&&new Set(rec.hist.map(h=>h[1])).size>1&&rec.price<=rec.low30+0.001;
function planUses(P){ const u=usage(P), o={}; for(const k in u) o[k]=t('usedIn',u[k].map(([d,s])=>t('dayShort',d+1)+' '+L(SLOTS[s]).toLowerCase()).join(', '));
  for(const k in state.extras||{}) o[k]=(o[k]?o[k]+' · ':'')+t('fromDeals'); return o; }
function renderShop(ev,used){
  used=used||Object.assign(planUses(state.plan),{__plan:true});
  let h=`<div class="card shop" id="shopCard"><div class="toolbar"><h2>${t('shopList')}</h2>${ev.lines.length?`<div class="acts2">${used.__plan?`<button class="btn small" data-shopmode="1">${ico('cart')} ${t('shopMode')}</button>`:''}${used.__plan?`<button class="btn small ghost" id="liveBtn">${ico('users')} ${t(liveInfo()?'liveOn':'liveBtn')}</button>`:''}<button class="btn small ghost" data-sendlist="${used.__plan?'plan':'xmas'}">${ico('share')} ${t('sendList')}</button></div>`:''}</div>`;
  shopCtl=!!used.__plan;
  if(used.__plan) h+=tripHtml(ev)+activeSwapsHtml()+packNoteHtml(ev);
  const by={}; for(const l of ev.lines)(by[l.store]=by[l.store]||[]).push(l);
  const order=Object.keys(by).sort((a,b)=>by[b].length-by[a].length);
  for(const sid of order){   // in the order you walk through the shop: fruit and vegetables first
    const ls=by[sid].sort((a,b)=>aisleIdx(sid,I[a.k].cat)-aisleIdx(sid,I[b.k].cat)||iName(I[a.k]).localeCompare(iName(I[b.k])));
    h+=`<h3>${storeTag(sid)}<span class="s">${eur(ls.reduce((tt,l)=>tt+l.cost,0))}</span></h3>`;
    if(ls.some(l=>l.info.src==='estimate')) h+=`<p class="estnote">≈ ${t(sid==='norfa'?'estWhyNorfa':sid==='lidl'?'estWhyLidl':'estWhyOther')}</p>`;
    let c=null;
    for(const l of ls){ const cc=I[l.k].cat; if(cc!==c){ if(c!==null) h+='</ul>'; c=cc; h+=`<h4 class="aisle">${esc(cat(cc))}</h4><ul>`; } h+=shopLine(l,used[l.k]); }
    if(c!==null) h+='</ul>';
  }
  if(used.__plan) h+=ownItemsHtml()+paidHtml(ev);
  if(ev.have.length){
    h+=`<h3>${t('fromKitchen')}</h3><ul>`;
    for(const x of ev.have){const it=I[x.k];h+=`<li><input type="checkbox" disabled checked><span class="n"><span class="nm">${shopName(it)}</span><small>${x.partial?t('fromKitchenQty',qty(x.need,it.unit)):t('checkHave',qty(x.need,it.unit))}</small></span><span class="p">${eur(0)}</span>${x.partial?'':`<button class="linkbtn have" data-unhave="${x.k}">${t('buyAfterAll')}</button>`}</li>`;}
    h+='</ul>';
  }
  h+=`<p class="hint">${t('shopNote')}</p>`;
  if((used===undefined||used===null||used.__plan)&&!(state.plan&&state.plan.finished)) h+=`<p style="margin:10px 0 0"><button class="btn small ghost" id="finishPlan">${t('finishPlan')}</button></p>`;
  const nC=Object.values(corr.reject).flat().length+Object.values(corr.confirm).flat().length;
  if(nC&&OWNER) h+=`<div class="corrbar">${t('corrBar',nC,`<button class="btn small" id="dlCorr">${t('dlCorr')}</button>`)}</div>`;
  return h+'</div>';
}
const extraBtn=k=>state.extras&&state.extras[k]?` <button class="linkbtn have" data-unextra="${k}">${t('removeX')}</button>`:'';
// multi-buy: what the offer did to this line, or what it would do with a pack or two more
function offerTag(l){ const rec=l.info.rec, o=rec&&rec.offer; if(!o||rec.kg) return ''; const has=state.cards.includes(l.store), x=esc(o.x);
  if(o.c&&!has) return `<span class="tag card">${t('mbCard',x,esc(cardWith(S[l.store].card)))}</span>`;
  if(l.packs>=o.n&&l.cost<tillCost(l.packs,rec.shelf,rec.cardShelf,null,has)-0.004) return `<span class="tag offer">${t('mbOn',x)}</span>`;
  const q=Math.ceil((l.packs+1e-9)/o.n)*o.n, more=packCost(l.k,l.info,q)-l.cost; return `<span class="tag">${t('mbHint',x,q-l.packs,eur(Math.max(0,more)))}</span>`; }
function shopLine(l,uses){
  const it=I[l.k], inf=l.info, rec=inf.rec, done=state.checked.has(l.k), card=S[l.store].card;
  const left=(l.left/it.pack>0.15?' · '+t('leftOver',qty(l.left,it.unit)):'')+(l.fromHave>0?' · '+t('buyRest',qty(l.fromHave,it.unit)):'');
  let tags='',price=`${eur(l.cost)}`;
  if(rec&&rec.discount){tags+=`<span class="tag offer">${t('offerTag',rec.discount)}</span>`;price+=`<s>${eur(rec.regular*l.f*l.packs)}</s>`;}
  if(isLow30(rec)) tags+=`<span class="tag low">${t('low30')}</span>`;
  if(inSeason(l.k)) tags+=`<span class="tag season">${t('seasonTag')}</span>`;
  if((state.pins||{})[l.k]===l.store) tags+=`<span class="tag veg">${t('pinTag')}</span>`;
  tags+=offerTag(l);
  if(rec&&(rec.discount||rec.loyalty||rec.offer)) tags+=untilTag(rec,inf.card);
  if(inf.src==='estimate'){ tags+=`<span class="tag est" title="${esc(t(l.store==='norfa'?'estWhyNorfa':l.store==='lidl'?'estWhyLidl':'estWhyOther'))}">≈ ${t('estTag')}</span>`; price=`<span class="approx">≈</span> ${price}`; }
  { const may=(it.may||[]).filter(a=>allAllergies().includes(a)); if(may.length) tags+=`<span class="tag lbl">${ico('flag')} ${t('labelTag',may.map(a=>L(ALLERGENS[a]).toLowerCase()).join(', '))}</span>`; }
  tags+=swapSuggest(l);
  { const dc=doubtfulCheaper(l); if(dc) tags+=` <button class="linkbtn" data-act="pick" data-k="${l.k}" data-s="${dc.s}">${t('doubtCheaper',S[dc.s].name,eur(dc.p))}</button>`; }
  if(inf.card) tags+=`<span class="tag card">${esc(t('cardPrice',L(card)))}</span>`;
  else if(rec&&rec.loyalty&&card) tags+=`<span class="tag card" title="${esc(t('cardTip'))}">${esc(t('withCard',eur(rec.loyalty*l.f),cardWith(card)))}</span>`;
  let verify='';
  if(inf.src==='scraped'){
    const link=`<a href="${esc(rec.url)}" target="_blank" rel="noopener">${esc(rec.product)}</a>`;
    if(isConfirmed(l.k,rec.url)) verify=`<div class="verify mini okd">✓ ${link} · <button class="linkbtn" data-act="pick" data-k="${l.k}" data-s="${l.store}">${t('pickOther')}</button></div>`;
    else if(rec.conf!=='check') verify=`<div class="verify mini">${ico('link')} ${link} · <button class="linkbtn" data-act="pick" data-k="${l.k}" data-s="${l.store}">${t('pickOther')}</button></div>`;
    else verify=`<div class="verify ${rec.conf==='check'?'warn':''}">${rec.conf==='check'?t('pleaseCheck',esc(reason(rec.reason)||t('uncertain'))):t('found')} ${link} — ${t('isThis',esc(iName(it).toLowerCase()))}
      <button class="btn small" data-act="ok" data-k="${l.k}" data-u="${esc(rec.url)}">${t('yes')}</button>
      <button class="btn small ghost" data-act="pick" data-k="${l.k}" data-s="${l.store}">${t('noOther')}</button></div>`;
  } else if(inf.src==='estimate') verify=`<small><i>${t('estAt',S[l.store].name)}</i></small>`+((SCRAPED[l.k]||{})[l.store]?` <button class="btn small ghost" data-act="pick" data-k="${l.k}" data-s="${l.store}">${t('pickChoose')}</button>`:'');
  else verify=`<small>${t('ownPrice')}</small>`;
  return `<li class="${done?'done':''}"><input type="checkbox" data-k="${l.k}" ${done?'checked':''} aria-label="${esc(iName(it))}">
    <span class="n"><span class="nm">${shopName(it)}</span><div class="tags">${tags}</div>
      <small>${shopCtl?packCtl(l):l.packs} × ${qty(l.size,it.unit)}${rec&&rec.kg?' '+t('weighed'):''}${rec&&rec.seen?' · '+t('seenOn',fmtDate(rec.seen)):''}${left}${rec?spark(rec.hist):''} <button class="histbtn" data-hist="${l.k}" title="${esc(t('histBtn'))}" aria-label="${esc(t('histBtn'))}">${ico('chart')}</button><button class="linkbtn have" data-have="${l.k}" title="${esc(t('iHaveTitle'))}">${ico('have')} ${t('iHave')}</button>${extraBtn(l.k)}</small>
      ${uses?usedInHtml(uses):''}${verify}</span>
    <span class="p">${price}</span></li>`;
}
document.addEventListener('change',e=>{
  const c=e.target.closest('.shop input[type=checkbox][data-k]'); if(!c) return;
  c.checked?state.checked.add(c.dataset.k):state.checked.delete(c.dataset.k); c.closest('li').classList.toggle('done',c.checked);
  if(c.closest('#results')){ persistPlan(); onCheck(c.dataset.k,c.checked); }
});
document.addEventListener('click',e=>{
  const b=e.target.closest('[data-act]');
  if(b){
    const k=b.dataset.k,u=b.dataset.u;
    if(b.dataset.act==='pick'){ openPicker(k,b.dataset.s); return; }
    if(b.dataset.act==='ok'){(corr.confirm[k]=corr.confirm[k]||[]).includes(u)||corr.confirm[k].push(u);}
    else{(corr.reject[k]=corr.reject[k]||[]).includes(u)||corr.reject[k].push(u); corr.confirm[k]=(corr.confirm[k]||[]).filter(x=>x!==u);}
    saveCorr(); if(state.plan) renderResults(); if($('#view-xmas').style.display!=='none') renderXmas(); return;
  }
  if(e.target.id==='dlCorr'){
    const blob=new Blob([JSON.stringify({reject:corr.reject,confirm:corr.confirm},null,1)],{type:'application/json'});
    const a=document.createElement('a'); a.href=URL.createObjectURL(blob); a.download='corrections.json'; a.click(); URL.revokeObjectURL(a.href);
  }
});

/* ================= product picker ================= */
function pickerList(k,st){
  const b=(SCRAPED[k]||{})[st]; if(!b) return [];
  const rej=new Set(corr.reject[k]||[]), ok=new Set(corr.confirm[k]||[]);
  const rank=x=>rej.has(x.url)?4:ok.has(x.url)?0:x.conf==='confirmed'?1:x.conf==='check'?3:2;
  return [b,...(b.alts||[])].map((x,i)=>({x,i,r:rank(x)})).sort((a,c)=>a.r-c.r||a.i-c.i);   // confidence, then the check's own order
}
function openPicker(k,st){ if(!window.SCRAPED_ALTS_DONE){ loadAlts().then(()=>openPicker0(k,st)); return; } openPicker0(k,st); }
function openPicker0(k,st){
  const it=I[k], cur=scrapedRec(k,st), list=pickerList(k,st);
  const per=x=>{ const v=x.price/it.pack; return it.unit==='pcs'?t('pickPerPc',eur(v)):t(it.unit==='ml'?'pickPerL':'pickPerKg',eur(v*1000)); };
  const shops=state.stores.filter(x=>(SCRAPED[k]||{})[x]), pin=state.pins[k];
  let h=`<h3>${esc(iName(it))}</h3><p class="sub">${t('pickSub')}</p>
    <div class="chips" style="margin:0 0 6px"><span style="font-size:13px;color:var(--muted)">${t('pickShop')}</span>${shops.map(x=>`<button class="chip ${x===st?'on':''}" data-pickshop="${x}">${storeTag(x)}${pin===x?' 📌':''}</button>`).join('')}</div>`;
  if(pin) h+=`<p class="ok" style="margin:6px 0">${t(state.stores.includes(pin)?'pinnedAt':'pinOff',esc(S[pin].name))} <button class="btn small ghost" id="pickUnpin">${t('unpin')}</button></p>`;
  if(!list.length) h+=`<p class="empty">${t('pickNoneHere',esc(S[st].name))}</p>`;
  for(const {x,r} of list){
    const size=realSize(k,{src:'scraped',rec:x}), loose=size===it.pack&&x.shelf&&Math.abs(x.shelf/x.price-1)>0.05&&!SIZE_RE.test(x.product);
    const badge=r===4?`<span class="tag" style="background:var(--bad-soft);color:var(--bad)">${t('pickRejected')}</span>`
      :r===0?`<span class="tag veg">${t('pickYours')}</span>`:r<=2?`<span class="tag veg">${t('pickSure')}</span>`
      :`<span class="tag until" title="${esc(reason(x.reason)||'')}">⚠ ${t('pickCheck')}${x.reason?': '+esc(reason(x.reason)):''}</span>`;
    const using=cur&&cur.url===x.url;
    h+=`<div class="planrow" style="${r===4?'opacity:.6':''}"><span><a href="${esc(x.url)}" target="_blank" rel="noopener"><b>${esc(x.product)}</b></a>
      <small>${eur(x.shelf||x.price)}${loose?' · '+t('pickLoose'):''} · ${per(x)}${x.loyalty?` · ${esc(t('withCard',eur(x.loyalty*(x.shelf||x.price)/x.price),cardWith(S[st].card)))}`:''}</small><span class="tags">${badge}</span></span>
      <span>${using?`<b style="color:var(--accent);white-space:nowrap">✓ ${t('pickUsing')}</b>`:`<button class="btn small" data-pickuse="${esc(x.url)}">${t('pickUse')}</button>`}</span></div>`;
  }
  h+=`<p class="hint">${t('pickMissing')}</p><div style="display:flex;justify-content:space-between;gap:8px;flex-wrap:wrap;margin-top:12px">
    <button class="btn ghost" id="pickNone">${t('pickNone')}</button><button class="btn ghost" id="mClose">${t('close')}</button></div>`;
  $('#modal').innerHTML=h; $('#modalBg').classList.add('show'); $('#mClose').onclick=closeModal;
  $('#modal').querySelectorAll('[data-pickshop]').forEach(b=>b.onclick=()=>openPicker(k,b.dataset.pickshop));
  if($('#pickUnpin')) $('#pickUnpin').onclick=()=>{ delete state.pins[k]; save(); done(); };
  const urls=list.map(o=>o.x.url), done=()=>{ saveCorr(); closeModal(); if(state.plan) renderResults(); if($('#view-xmas').style.display!=='none') renderXmas(); };
  $('#modal').querySelectorAll('[data-pickuse]').forEach(btn=>btn.onclick=()=>{ const u=btn.dataset.pickuse;
    corr.confirm[k]=(corr.confirm[k]||[]).filter(x=>!urls.includes(x)).concat(u);   // one choice per shop
    corr.reject[k]=(corr.reject[k]||[]).filter(x=>x!==u); state.pins[k]=st; save(); done(); });
  $('#pickNone').onclick=()=>{ corr.confirm[k]=(corr.confirm[k]||[]).filter(x=>!urls.includes(x));
    corr.reject[k]=[...new Set([...(corr.reject[k]||[]),...urls])]; if(state.pins[k]===st){ delete state.pins[k]; save(); } done(); };
}

/* ================= recipe display ================= */
const asSteps=x=>Array.isArray(x)?x:String(x||'').split(/\n+/).map(s=>s.trim()).filter(Boolean);
function recipeBody(r,opt={}){
  const sv=(opt.sv||servings()||1)*(opt.f||1), al=[...new Set(Object.keys(r.ing).flatMap(k=>I[k].al))], may=[...new Set(Object.keys(r.ing).flatMap(k=>I[k].may||[]))].filter(a=>!al.includes(a));
  const eqText=r.eq.length?r.eq.map(g=>g.map(e=>L(EQUIP[e])).join(t('or'))).join(' + '):t('noCooking');
  const en=asSteps(r.steps), lt=asSteps(r.steps_lt);
  const prim=PI()?(lt.length?lt:en):(en.length?en:lt), sec=PI()?en:lt;
  let h=`<b>${t('ingFor',opt.who||(servings()?peopleText():plural(1,['1 adult','','1 suaugęs','',''])))}</b>${opt.note?`<p class="hint" style="margin:2px 0 0">${opt.note}</p>`:''}<ul>`;
  for(const k in r.ing){const it=I[k];h+=`<li>${bi(it.name,it.lt,{inline:true})} — ${qty(r.ing[k]*sv,it.unit)}${state.have.includes(k)?` <i style="color:var(--accent)">${t('youHave')}</i>`:''}</li>`;}
  h+=`${r.eq.length?`<li style="color:var(--muted)">${t('saltPepper')}</li>`:''}</ul>${swapsHtml(r)}
    <p><b>${t('equipment')}</b> ${esc(eqText)}</p>${al.length?`<p><b>${t('contains')}</b> ${al.map(a=>L(ALLERGENS[a])).join(', ')}</p>`:''}${may.length?`<p class="hint"><b>${t('mayContain')}</b> ${may.map(a=>L(ALLERGENS[a]).toLowerCase()).join(', ')}</p>`:''}
    <b>${t('method')}</b>${!en.length&&!lt.length?`<p class="hint">${t('stepsOffline')}</p>`:''}<ol class="steps">`;
  const n=Math.max(prim.length,MIXED()?sec.length:0);
  for(let i=0;i<n;i++){
    const p=prim[i], s=sec[i];
    let li=p!=null?esc(p):`<span class="sec2 miss">${t('noTrans',t(PI()?'langNameLt':'langNameEn'))}</span>`;
    if(MIXED()) li+=s!=null&&p!=null&&s!==p?`<span class="sec2">${esc(s)}</span>`:s==null?`<span class="sec2 miss">${t('noTrans',t(PI()?'langNameEn':'langNameLt'))}</span>`:p==null?`<span class="sec2">${esc(s)}</span>`:'';
    h+=`<li>${li}</li>`;
  }
  h+='</ol>';
  const tipP=PI()?(r.tip_lt||r.tip):(r.tip||r.tip_lt), tipS=PI()?r.tip:r.tip_lt;
  if(tipP) h+=`<p class="tip">💡 ${esc(tipP)}${MIXED()?(tipS&&tipS!==tipP?`<span class="sec2">${esc(tipS)}</span>`:!tipS?`<span class="sec2 miss">${t('noTrans',t(PI()?'langNameEn':'langNameLt'))}</span>`:''):''}</p>`;
  h+=photosHtml(r);
  h+=`<p style="margin:8px 0 0"><button class="linkbtn" data-transrec="${esc(r.id)}">${t('tsLink')}</button></p>`;
  return h;
}
const starBtn=id=>`<button class="star ${state.favs.includes(id)?'on':''}" data-fav="${esc(id)}" title="${esc(t(state.favs.includes(id)?'favRemove':'favAdd'))}">${state.favs.includes(id)?'★':'☆'}</button>`;
function recipeHead(r,sub){
  const n=nutrition(r);
  return `<h3>${starBtn(r.id)} ${rName(r)}</h3><p class="sub">${sub}</p>
    <div class="tags">${recipeTags(r)}${isVeg(r)?`<span class="tag veg">${t('vegetarian')}</span>`:''}<span class="tag">${t('perPortion',eur(servingCost(r)))}</span><span class="tag nutt" title="${esc(t('nutNote'))}">${t('nutPortion',fmtInt(n.kc),fmtInt(n.pr))}</span></div>`;
}
document.addEventListener('click',e=>{ const b=e.target.closest('[data-fav]'); if(!b) return; e.stopPropagation();
  const id=b.dataset.fav, i=state.favs.indexOf(id); i>=0?state.favs.splice(i,1):state.favs.push(id); save();
  document.querySelectorAll(`[data-fav="${CSS.escape(id)}"]`).forEach(x=>{const on=state.favs.includes(id);x.classList.toggle('on',on);x.textContent=on?'★':'☆';x.title=t(on?'favRemove':'favAdd');});
  if($('#view-recipes').style.display!=='none'&&$('#recShow').value==='favs') renderRecipes(); }, true);

/* ================= meal modal (from the plan) ================= */
function openMeal(d,s,tab,fromLo){ if(!textsIn(()=>openMeal(d,s,tab,fromLo))) return;
  const P=state.plan, r=R[P.grid[d][s]], base=evaluate(P.grid).total; tab=tab||'recipe';
  let h=recipeHead(r,`${t('dayN',d+1)} · ${L(SLOTS[s]).toLowerCase()}`)+
    (fromLo!=null?`<p class="ok" style="margin:10px 0 0">${P.batch?t('batchNote',weekdayAcc(d)):t('loNote',d+1)}</p>`:feedsLunch(P,d,s)?`<p class="ok" style="margin:10px 0 0">${P.batch?t('cookBatch',portionsOf(P,d,s)):t('cookDouble')}</p>`:'')+
    `<div class="tabs2"><button class="btn ${tab==='recipe'?'':'ghost'}" id="tRecipe">${t('recipe')}</button><button class="btn ${tab==='swap'?'':'ghost'}" id="tSwap">${t('swap')}</button></div>`;
  if(tab==='recipe') h+=recipeBody(r);
  else {
    h+=`<p class="hint" style="margin-top:0">${t('swapHint')}</p>`;
    const alts=(s==='b'&&sameBreakfastOn()?breakfastPool():pool(s,d,feedsLunch(P,d,s))).map(id=>{const g=P.grid.map(x=>({...x}));setMeal(g,d,s,id);syncLeftovers({...P,grid:g});return {id,delta:evaluate(g).total-base};}).sort((a,b)=>a.delta-b.delta);
    for(const a of alts){const ar=R[a.id],cur=a.id===r.id;
      const dl=cur?t('current'):(Math.abs(a.delta)<0.005?'±'+eur(0):(a.delta>0?'+':'−')+eur(Math.abs(a.delta)));
      const free=!cur&&a.delta<=0.01?`<span class="tag low">${t('usesBought')}</span>`:'';
      h+=`<div class="alt ${cur?'cur':''}" data-id="${a.id}"><span><b>${rName(ar)}</b><div class="tags">${recipeTags(ar)}${free}</div></span><span class="delta ${a.delta>0.005?'up':'down'}">${dl}</span></div>`;}
  }
  { const c=d+'|'+s, M=curMeta(); h+=`<div class="mxtra"><button class="btn small" data-cook="${r.id}">${ico('play')} ${t('cookBtn')}</button><button class="btn small ghost" data-photo="${r.id}">${ico('camera')} ${t('photoBtn')}</button>${M.fz[c]?`<p class="ok" style="margin:0">${ico('snow')} ${t('fzNote')}</p>`:FREEZE.has(r.id)&&(s==='l'||s==='d')?`<button class="btn small ghost ${M.extra[c]?'on':''}" id="mFreeze" aria-pressed="${!!M.extra[c]}">${ico('snow')} ${t(M.extra[c]?'freezeOn':'freezeBtn')}</button>`:''}</div>`; }
  h+=`<div style="display:flex;justify-content:space-between;gap:8px;margin-top:14px"><button class="btn ghost" id="mHide" title="${esc(t('hideTitle'))}">${t('hideRecipe')}</button><button class="btn ghost" id="mClose">${t('close')}</button></div>`;
  $('#modal').innerHTML=h; $('#modalBg').classList.add('show');
  $('#mHide').onclick=()=>{
    toggleHidden(r.id);
    P.grid.forEach((row,ri)=>{ for(const k in row) if(row[k]===r.id&&!isLeftoverLunch(P,ri,k)){
      const alts=pool(k,ri,feedsLunch(P,ri,k)); if(!alts.length) continue;   // nothing else fits: keep it
      row[k]=alts.map(id=>{const g=P.grid.map(x=>({...x}));g[ri][k]=id;syncLeftovers({...P,grid:g});return {id,tt:evaluate(g).total};}).sort((a,b)=>a.tt-b.tt)[0].id;
      syncLeftovers(P);
    }});
    closeModal(); renderResults();
  };
  if($('#mFreeze')) $('#mFreeze').onclick=()=>{ P.meta=P.meta&&P.meta.fz?P.meta:{fz:{},extra:{}}; const c=d+'|'+s; if(P.meta.extra[c]) delete P.meta.extra[c]; else P.meta.extra[c]=1; renderResults(); openMeal(d,s,tab,fromLo); toast(t(P.meta.extra[c]?'freezeOn':'freezeOff')); };
  $('#tRecipe').onclick=()=>openMeal(d,s,'recipe',fromLo); $('#tSwap').onclick=()=>openMeal(d,s,'swap',fromLo); $('#mClose').onclick=closeModal;
  $('#modal').querySelectorAll('.alt').forEach(x=>x.onclick=()=>{snapPlan();setMeal(P.grid,d,s,x.dataset.id);syncLeftovers(P);closeModal();renderResults();offerUndo();});
}
function closeModal(){$('#modalBg').classList.remove('show');}
(()=>{ let back=null; const bg=$('#modalBg'), FOC='button,[href],input:not([readonly]),select,textarea,summary,[tabindex]:not([tabindex="-1"])';
  new MutationObserver(()=>{ if(bg.classList.contains('show')){ if(!back) back=document.activeElement; setTimeout(()=>{ const f=[...$('#modal').querySelectorAll(FOC)].find(x=>x.offsetParent); (f||$('#modal')).focus({preventScroll:true}); },30); }
    else if(back){ const b=back; back=null; if(document.contains(b)) b.focus({preventScroll:true}); } }).observe(bg,{attributes:true,attributeFilter:['class']});
  document.addEventListener('keydown',e=>{ if(e.key!=='Tab'||!bg.classList.contains('show')) return; const f=[...$('#modal').querySelectorAll(FOC)].filter(x=>x.offsetParent); if(!f.length) return;
    const a=f[0], z=f[f.length-1]; if(e.shiftKey&&document.activeElement===a){ e.preventDefault(); z.focus(); } else if(!e.shiftKey&&document.activeElement===z){ e.preventDefault(); a.focus(); }
    else if(!$('#modal').contains(document.activeElement)){ e.preventDefault(); a.focus(); } }); })();
$('#modalBg').onclick=e=>{if(e.target.id==='modalBg')closeModal();};
document.addEventListener('keydown',e=>{if(e.key==='Escape')closeModal();});

