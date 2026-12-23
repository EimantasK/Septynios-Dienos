// Septynios Dienos planner, part 3 of 4 (app-pages.js): the Prices, Recipes, Christmas and Deals tabs, suggestions,
// the price history chart, sharing and saved plans, and the install prompt.
// index.html loads, in this order: features.js, app-core.js, app-plan.js, app-pages.js, app.js. They are plain scripts
// sharing one global scope (no build step); app.js starts the app at its end, once everything is declared.
/* ================= prices tab ================= */
let priceEdit=false, pricesAll=false;
// the products the current plan needs (null without a plan: then all the recipes' products are shown)
function usedItems(){ return state.plan?new Set(Object.keys(needs(state.plan.grid))):null; }
function renderPrices(){
  let h=`<tr><th>${t('item')}</th><th>${t('pack')}</th>${STORES.map(s=>`<th>${storeTag(s.id)}</th>`).join('')}</tr>`, c='';
  const used=usedItems();
  for(const it of used&&!pricesAll?ITEMS.filter(i=>used.has(i.id)):ITEMS){
    if(it.cat!==c){c=it.cat;h+=`<tr class="cat"><td colspan="${2+STORES.length}">${esc(cat(c))}</td></tr>`;}
    h+=`<tr><td><span style="float:right;display:inline-flex">${watchBtn(it.id)}<button class="histbtn" data-hist="${it.id}" title="${esc(t('histBtn'))}" aria-label="${esc(t('histBtn'))}">${ico('chart')}</button></span>${MIXED()?bi(it.name,it.lt):PI()?`${esc(it.lt)}<br><span style="color:var(--muted);font-size:12px">${esc(it.name)}</span>`:`${esc(it.name)}<br><span style="color:var(--muted);font-size:12px">${esc(it.lt)}</span>`}</td><td data-store="${esc(t('pack'))}">${qty(it.pack,it.unit)}</td>`;
    for(const s of STORES){
      const key=s.id+'|'+it.id, inf=priceInfo(it.id,s.id), rec=inf.rec;
      const cls=inf.src==='scraped'&&rec.conf==='check'&&!isConfirmed(it.id,rec.url)?'check':inf.src;
      const tip=inf.src==='edited'?t('tipOwn'):inf.src==='scraped'?t('tipShelf',rec.product,rec.shelf.toFixed(2))+(rec.conf==='check'?t('tipCheck',reason(rec.reason||'')):'')+(rec.since?' · '+t('trackedSince',rec.since):''):t('tipEst');
      const meta=rec?[rec.discount?`<span style="color:var(--bad);font-weight:600">−${rec.discount}%</span>`:'',rec.loyalty&&!inf.card?t('cardX',eur(rec.loyalty)):'',inf.card?t('cardP'):'',
        rec.offer?`<span class="ko">${esc(rec.offer.x)}</span>`:'',rec.until&&(rec.discount||rec.loyalty||rec.offer)?'⏳ '+fmtDate(rec.until):'',isLow30(rec)?t('low30'):'',spark(rec.hist)].filter(Boolean).join(' · '):'';
      const mark={scraped:'✓',check:'!',estimate:'≈',edited:'✎'}[cls]||'', kind=t({scraped:'lgScraped',check:'lgCheck',estimate:'lgEst',edited:'lgOwn'}[cls]||'lgEst').replace(/\s*\(.*\)$/,'');
      h+=`<td data-store="${esc(s.name)}">${priceEdit?`<input type="number" step="0.01" min="0" data-key="${key}" class="${cls}" title="${esc(tip)}" aria-label="${esc(iName(it)+' – '+s.name)}" value="${inf.p.toFixed(2)}"><button class="kgbtn" data-kg="${key}" title="${esc(t('kgBtn'))}" aria-label="${esc(t('kgBtn'))}">⚖</button>`
        :`<span class="pv ${cls}" title="${esc(tip)}" role="img" aria-label="${esc(iName(it)+' – '+s.name+': '+eur(inf.p)+' – '+kind)}"><b class="pi" aria-hidden="true">${mark}</b>${eur(inf.p)}</span>`}${rec?`<a href="${esc(rec.url)}" target="_blank" rel="noopener" class="src" title="${esc(rec.product)}">↗</a>`:''}${meta?`<span class="meta">${meta}</span>`:''}</td>`;
    }
    h+='</tr>';
  }
  $('#priceScope').innerHTML=(used?`<button class="chip ${pricesAll?'':'on'}" aria-pressed="${!pricesAll}" data-pscope="0">${t('psPlan',used.size)}</button><button class="chip ${pricesAll?'on':''}" aria-pressed="${pricesAll}" data-pscope="1">${t('psAll',ITEMS.length)}</button>`:'')+`<a class="chip" href="/produktai">${t('psShops')} →</a>`;
  const tb=$('#priceTable'); tb.innerHTML=h; renderChanges(); renderPricesAlerts();
  tb.classList.toggle('editing',priceEdit); $('#editPrices').innerHTML=`${ico(priceEdit?'check':'edit')} ${t(priceEdit?'editDone':'editPrices')}`;
  $('#editHint').style.display=priceEdit?'':'none';
  tb.querySelectorAll('input').forEach(inp=>inp.onchange=()=>{
    const v=parseFloat(inp.value);
    if(isNaN(v)||v<=0) delete overrides[inp.dataset.key]; else overrides[inp.dataset.key]=Math.round(v*100)/100;
    localStorage.setItem('sd_prices',JSON.stringify(overrides)); renderPrices(); if(state.plan) renderResults();
  });
}
$('#editPrices').onclick=()=>{ priceEdit=!priceEdit; renderPrices(); if(priceEdit){ const i=$('#priceTable input'); if(i) i.focus(); } };
$('#resetPrices').onclick=()=>{ if(!Object.keys(overrides).length) return; const old={...overrides}; overrides={}; localStorage.removeItem('sd_prices'); renderPrices(); if(state.plan) renderResults();
  toast(t('pricesReset'),t('undoBtn'),()=>{ overrides=old; localStorage.setItem('sd_prices',JSON.stringify(overrides)); renderPrices(); if(state.plan) renderResults(); }); };
document.addEventListener('click',e=>{ const b=e.target.closest('[data-pscope]'); if(b){ pricesAll=b.dataset.pscope==='1'; renderPrices(); } });
function renderChanges(){
  const el=$('#priceChanges'); if(!el) return;
  const cut=Date.now()-30*864e5, ch=[]; let first=null;
  for(const it of ITEMS) for(const s of STORES){ const ser=seriesFor(it.id,s.id); if(!ser) continue;
    if(!first||ser[0][0]<first) first=ser[0][0];
    const base=[...ser].reverse().find(x=>Date.parse(x[0])<=cut)||ser[0], last=ser[ser.length-1];
    if(base===last||Math.abs(last[1]-base[1])<0.01) continue;
    ch.push({it,s,from:base[1],to:last[1],pct:(last[1]-base[1])/base[1]*100,name:last[2]}); }
  const days=first?Math.round((Date.now()-Date.parse(first))/864e5):0;
  const li=x=>`<li><button class="linkbtn" data-hist="${x.it.id}">${esc(iName(x.it))}</button> ${storeTag(x.s.id)} <span class="chv ${x.pct>0?'up':'dn'}">${x.pct>0?'+':''}${Math.round(x.pct)}%</span> <small>${eur(x.from)} → ${eur(x.to)}</small></li>`;
  const up=ch.filter(x=>x.pct>0).sort((a,b)=>b.pct-a.pct).slice(0,6), dn=ch.filter(x=>x.pct<0).sort((a,b)=>a.pct-b.pct).slice(0,6);
  el.innerHTML=`<details class="changes" ${ch.length&&innerWidth>700?'open':''}><summary>${ico('chart')} ${t('chTitle')}</summary>`+(days<3?`<p class="hint">${t('chNone',first?fmtDate(first):'—')}</p>`
    :!ch.length?`<p class="hint">${t('chFlat')}</p>`:`<div class="row" style="align-items:start"><div><b>${t('chUp')}</b><ul>${up.map(li).join('')||'<li>—</li>'}</ul></div><div><b>${t('chDown')}</b><ul>${dn.map(li).join('')||'<li>—</li>'}</ul></div></div>`)+'</details>';
}
function renderSourceInfo(){
  const n=ITEMS.length;
  if(!SMETA){ $('#srcInfo').innerHTML=t('srcNone'); $('#priceIntro').innerHTML=t('introNone'); return; }
  const parts=STORES.map(s=>{const m=SMETA.stores[s.id];return !m||!m.source?`${s.name}: ${t('estimates')}`:`${s.name} ${m.found}/${n}`;});
  const log=` <a href="${PI()?'/kainu-rinkimas':'/en/price-log'}">${t('srcLog')}</a>`;   // the price collection log
  $('#srcInfo').innerHTML=t('srcSome',esc(SMETA.generated),parts.join(' · '))+log;
  $('#priceIntro').innerHTML=t('introSome',esc(SMETA.generated))+log;
}

/* ================= recipes page ================= */
const recFilter={slots:[]};
const isCustom=id=>CUSTOM.some(r=>r.id===id);
const slotText=r=>[...r.slots.map(s=>L(SLOTS[s])),...(r.xmas?['🎄 '+t(r.xmas==='kucios'?'xKucios':'xKaledos')]:[])].join(' · ');
function renderRecipes(){
  $('#recSlotChips').innerHTML=Object.entries(SLOTS).map(([k,v])=>`<button type="button" class="chip ${recFilter.slots.includes(k)?'on':''}" data-recslot="${k}">${L(v)}</button>`).join('')
    +`<button type="button" class="chip ${recFilter.slots.includes('x')?'on':''}" data-recslot="x">${t('recChipXmas')}</button>`;
  const q=searchWords($('#recSearch').value), show=$('#recShow').value, sort=$('#recSort').value;
  let list=RECIPES.filter(r=>{
    if(r.alias) return false;                       // the same dish under another id (kept so old plans still open)
    if(recFilter.slots.length&&!r.slots.some(s=>recFilter.slots.includes(s))&&!(r.xmas&&recFilter.slots.includes('x'))) return false;
    if(show==='fit'&&!allowed(r)) return false;
    if(show==='hidden'&&!state.hidden.includes(r.id)) return false;
    if(show==='mine'&&!isCustom(r.id)) return false;
    if(show==='favs'&&!state.favs.includes(r.id)) return false;
    if(q.length&&!matchesAll(q,r.lt+' '+r.en+' '+Object.keys(r.ing).map(k=>I[k].name+' '+I[k].lt).join(' '))) return false;
    return true;
  });
  const cost=Object.fromEntries(list.map(r=>[r.id,servingCost(r)]));
  const loc=PI()?'lt':'en';
  list.sort(sort==='time'?(a,b)=>a.time-b.time:sort==='cost'?(a,b)=>cost[a.id]-cost[b.id]:(a,b)=>rNamePlain(a).localeCompare(rNamePlain(b),loc));
  $('#recCount').textContent='· '+[t('ofN',list.length,RECIPES.length),state.hidden.length?t('nHidden',state.hidden.length):'',CUSTOM.length?t('nYours',CUSTOM.length):''].filter(Boolean).join(' · ');
  $('#recGrid').innerHTML=list.length?list.map(r=>{
    const hid=state.hidden.includes(r.id), probs=recipeProblems(r,true);
    return `<div class="rec ${hid?'hid':probs.length?'off':''}" data-rec="${r.id}">
      <div style="display:flex;justify-content:space-between;gap:6px"><span style="font-size:11.5px;color:var(--muted);text-transform:uppercase;letter-spacing:.04em">${slotText(r)}</span>${isCustom(r.id)?`<span class="mine">${t('yourRecipe')}</span>`:''}</div>
      <div class="rhead">${mealTile(r)}<b>${starBtn(r.id)} ${rName(r)}</b></div>
      <div class="tags">${recipeTags(r)}${isVeg(r)?`<span class="tag veg">${t('vegetarian')}</span>`:''}<span class="tag">~${eur(cost[r.id])}</span></div>
      ${hid?`<span class="why">${t('hiddenNever')}</span>`:probs.length?`<span class="why">${esc(t('doesntFit',probs.slice(0,3).join(', ')))}</span>`:''}
      <div class="acts"><button class="btn small ghost" data-hide="${r.id}">${hid?t('showAgain'):t('hide')}</button>
      ${isCustom(r.id)?`<button class="btn small ghost" data-edit="${r.id}">${t('edit')}</button>`:''}</div>
    </div>`;}).join(''):`<p class="empty" style="grid-column:1/-1">${t('noMatch')}</p>`;
}
function toggleHidden(id){
  const i=state.hidden.indexOf(id); i>=0?state.hidden.splice(i,1):state.hidden.push(id); save(); renderSummaries();
}
function openRecipe(id){ if(!textsIn(()=>openRecipe(id))) return;
  const r=R[id], hid=state.hidden.includes(id), probs=recipeProblems(r,true);
  let h=recipeHead(r,slotText(r))+
    `${probs.length?`<p class="why" style="color:var(--warn);font-size:13px">${esc(t('notUsed',probs.join(', ')))}</p>`:''}
    <div style="margin-top:12px">${recipeBody(r)}</div>
    <div style="display:flex;gap:8px;justify-content:flex-end;margin-top:14px;flex-wrap:wrap">
      <button class="btn ghost" data-cook="${esc(id)}">${ico('play')} ${t('cookBtn')}</button>
      <button class="btn ghost" data-photo="${esc(id)}">${ico('camera')} ${t('photoBtn')}</button>
      <button class="btn ghost" id="rHide">${hid?t('showInPlans'):t('hideRecipe')}</button>
      ${isCustom(id)?`<button class="btn ghost" id="rShare">${t('srShare')}</button><button class="btn ghost" id="rEdit">${t('edit')}</button>`:`<button class="btn ghost" id="rCopy" title="${esc(t('copyTitle'))}">${t('copyEdit')}</button>`}
      <button class="btn" id="mClose">${t('close')}</button></div>`;
  $('#modal').innerHTML=h; $('#modalBg').classList.add('show');
  $('#mClose').onclick=closeModal;
  $('#rHide').onclick=()=>{toggleHidden(id);closeModal();renderRecipes();};
  if($('#rEdit')) $('#rEdit').onclick=()=>openEditor(id);
  if($('#rShare')) $('#rShare').onclick=()=>openSend(t('srTitle')+': '+rNamePlain(r),recipeText(r));
  if($('#rCopy')) $('#rCopy').onclick=()=>openEditor(null,r);
}
document.addEventListener('click',e=>{
  const sl=e.target.closest('[data-recslot]');
  if(sl){const v=sl.dataset.recslot,i=recFilter.slots.indexOf(v);i>=0?recFilter.slots.splice(i,1):recFilter.slots.push(v);renderRecipes();return;}
  const hb=e.target.closest('[data-hide]'); if(hb){ const id=hb.dataset.hide; toggleHidden(id); renderRecipes();
    toast(t(state.hidden.includes(id)?'hiddenDone':'shownDone',esc(rNamePlain(R[id]))),t('undoBtn'),()=>{ toggleHidden(id); renderRecipes(); }); return;}
  const eb=e.target.closest('[data-edit]'); if(eb){openEditor(eb.dataset.edit);return;}
  const card=e.target.closest('.rec[data-rec]'); if(card) openRecipe(card.dataset.rec);
});
['recSearch','recShow','recSort'].forEach(id=>$('#'+id).addEventListener(id==='recSearch'?'input':'change',renderRecipes));

/* ----- editor for your own recipes ----- */
function ingOptions(sel){
  let h='',c='';
  for(const it of ITEMS){ if(it.cat!==c){if(c)h+='</optgroup>';c=it.cat;h+=`<optgroup label="${esc(cat(c))}">`;}
    h+=`<option value="${it.id}" ${it.id===sel?'selected':''}>${esc(PI()?it.lt+' — '+it.name:it.name+' — '+it.lt)}</option>`; }
  return h+'</optgroup>';
}
const unitLbl=u=>u==='pcs'?(PI()?'vnt.':'pcs'):u;
function ingRow(k,q,other){
  return `<div class="ingrow"><select class="ingSel"><option value="">${t('chooseIng')}</option>${other?`<option value="__other">${t('otherIng')}</option>`:''}${ingOptions(k)}</select><input type="text" class="ingName" maxlength="60" placeholder="${esc(t('otherIngName'))}" hidden><select class="ingU" hidden><option value="g">g</option><option value="ml">ml</option><option value="pcs">${unitLbl('pcs')}</option></select>
    <input type="number" class="ingQty" min="0" step="any" value="${q??''}" placeholder="${t('amount')}"><span class="ingUnit">${unitLbl(k?I[k].unit:'g')}</span>
    <button type="button" class="btn small ghost ingDel" title="${t('remove')}">✕</button></div>`;
}
function openEditor(id,copyFrom,opts={}){ if(!textsIn(()=>openEditor(id,copyFrom,opts))) return;
  const src=id?R[id]:copyFrom;
  const r=src?JSON.parse(JSON.stringify(src)):{lt:'',en:'',slots:['d'],ing:{},time:30,diff:1,weight:'medium',eq:[['stove']],steps:[],steps_lt:[],tip:'',tip_lt:''};
  if(copyFrom&&!id){r.lt=(r.lt||'')+' (mano)';r.en=(r.en||'')+' (my version)';}
  const eqSel=new Set(r.eq.flat());
  const ltFirst=PI()===1;
  const nameLt=`<div><label class="f">${t('edNameLt')}</label><input type="text" id="eLt" value="${esc(r.lt)}" placeholder="pvz. Cepelinai"></div>`;
  const nameEn=`<div><label class="f">${t('edNameEn')}</label><input type="text" id="eEn" value="${esc(r.en)}" placeholder="e.g. Potato dumplings"></div>`;
  const stLt=`<label class="f">${t('edStepsLt')}</label><textarea id="eStepsLt">${esc(asSteps(r.steps_lt).join('\n'))}</textarea>`;
  const stEn=`<label class="f">${t('edStepsEn')}</label><textarea id="eStepsEn">${esc(asSteps(r.steps).join('\n'))}</textarea>`;
  const tpLt=`<div><label class="f">${t('edTipLt')}</label><input type="text" id="eTipLt" value="${esc(r.tip_lt||'')}"></div>`;
  const tpEn=`<div><label class="f">${t('edTipEn')}</label><input type="text" id="eTipEn" value="${esc(r.tip||'')}"></div>`;
  let h=`<h3>${opts.suggest?t('srTitle'):id?t('edTitleEdit'):t('edTitleNew')}</h3>
    <p class="sub">${opts.suggest?t('srSub'):t('edSub')}</p>
    <div class="row">${ltFirst?nameLt+nameEn:nameEn+nameLt}</div>
    <label class="f">${t('edGoodFor')}</label><div class="chips" id="eSlots">${Object.entries(SLOTS).map(([k,v])=>`<button type="button" class="chip ${r.slots.includes(k)?'on':''}" data-v="${k}">${L(v)}</button>`).join('')}</div>
    <div class="row"><div><label class="f">${t('edTime')}</label><input type="number" id="eTime" min="1" value="${r.time}"></div>
      <div><label class="f">${t('diffLbl')}</label><select id="eDiff">${[1,2,3].map(d=>`<option value="${d}" ${r.diff===d?'selected':''}>${L(DIFF[d])}</option>`).join('')}</select></div>
      <div><label class="f">${t('edType')}</label><select id="eWeight">${Object.entries(WEIGHTS).map(([k,v])=>`<option value="${k}" ${r.weight===k?'selected':''}>${L(v)}</option>`).join('')}</select></div></div>
    <label class="f">${t('edEq')}</label>
    <div class="chips" id="eEq">${Object.entries(EQUIP).map(([k,v])=>`<button type="button" class="chip ${eqSel.has(k)?'on':''}" data-v="${k}">${L(v)}</button>`).join('')}</div>
    <div class="checks" style="margin-top:10px"><label><input type="checkbox" id="eKeeps" ${r.keeps===false?'':'checked'}> ${t('edKeeps')}</label></div>
    <label class="f">${t('edIng')}</label>
    <div id="eIngs">${Object.entries(r.ing).map(([k,q])=>ingRow(k,q,opts.suggest)).join('')}${ingRow(null,null,opts.suggest)}</div>${opts.suggest?`<p class="hint" style="margin:4px 0 0">${t('otherIngHint')}</p>`:''}
    <button type="button" class="btn small ghost" id="eAddIng">${t('anotherIng')}</button>
    ${ltFirst?stLt+stEn:stEn+stLt}
    <div class="row">${ltFirst?tpLt+tpEn:tpEn+tpLt}</div>
    <p class="err" id="eErr"></p>
    <div style="display:flex;gap:8px;justify-content:space-between;margin-top:10px;flex-wrap:wrap">
      <span>${id?`<button class="btn ghost" id="eDelete" style="color:var(--bad)">${t('delRecipe')}</button>`:''}</span>
      <span>${opts.suggest?`<label style="font-size:13px;margin-right:8px"><input type="checkbox" id="eAlsoMine" checked> ${t('srAlsoMine')}</label>`:''}<button class="btn ghost" id="eCancel">${t('cancel')}</button> <button class="btn" id="eSave">${opts.suggest?t('srSend'):t('saveRecipe')}</button></span></div>`;
  $('#modal').innerHTML=h; $('#modalBg').classList.add('show');
  const m=$('#modal');
  m.querySelectorAll('#eSlots .chip,#eEq .chip').forEach(c=>c.onclick=()=>c.classList.toggle('on'));
  $('#eAddIng').onclick=()=>$('#eIngs').insertAdjacentHTML('beforeend',ingRow(null,null,opts.suggest));
  $('#eIngs').addEventListener('change',e=>{if(e.target.classList.contains('ingSel')){const k=e.target.value, row=e.target.parentNode, oth=k==='__other';
    row.querySelector('.ingName').hidden=!oth; row.querySelector('.ingU').hidden=!oth; row.querySelector('.ingUnit').hidden=oth; if(oth) row.querySelector('.ingName').focus();
    else row.querySelector('.ingUnit').textContent=unitLbl(k?I[k].unit:'g');}});
  $('#eIngs').addEventListener('click',e=>{if(e.target.classList.contains('ingDel')) e.target.parentNode.remove();});
  $('#eCancel').onclick=closeModal;
  if($('#eDelete')) $('#eDelete').onclick=()=>{
    if(!confirm(t('delConfirm'))) return;
    CUSTOM=CUSTOM.filter(x=>x.id!==id); state.hidden=state.hidden.filter(x=>x!==id); save(); saveCustom();
    if(state.plan&&state.plan.grid.some(row=>Object.values(row).includes(id))){state.plan=null;$('#results').innerHTML=`<div class="card empty">${t('planUsedDeleted')}</div>`;}
    closeModal(); renderRecipes(); renderSummaries();
  };
  $('#eSave').onclick=()=>{
    const lt=$('#eLt').value.trim(), en=$('#eEn').value.trim();
    const slots=[...m.querySelectorAll('#eSlots .chip.on')].map(c=>c.dataset.v);
    const eq=[...m.querySelectorAll('#eEq .chip.on')].map(c=>c.dataset.v);
    const ing={}, other=[];
    m.querySelectorAll('.ingrow').forEach(row=>{const k=row.querySelector('.ingSel').value,q=parseFloat(row.querySelector('.ingQty').value);
      if(k==='__other'){ const n=row.querySelector('.ingName').value.trim(); if(n&&q>0) other.push({n,q,u:row.querySelector('.ingU').value}); } else if(k&&q>0) ing[k]=(ing[k]||0)+q;});
    const err=!(lt||en)?t('errName'):!slots.length?t('errSlots'):!(Object.keys(ing).length||other.length)?t('errIng'):'';
    if(err){$('#eErr').textContent=err;return;}
    const rec={id:id||('my_'+Date.now().toString(36)),slots,lt,en,ing,time:Math.max(1,Math.round(+$('#eTime').value||30)),
      diff:+$('#eDiff').value,weight:$('#eWeight').value,eq:eq.length?[eq]:[],
      steps:asSteps($('#eStepsEn').value),steps_lt:asSteps($('#eStepsLt').value),custom:true};
    if(!$('#eKeeps').checked) rec.keeps=false;
    const tEn=$('#eTipEn').value.trim(), tLt=$('#eTipLt').value.trim(); if(tEn) rec.tip=tEn; if(tLt) rec.tip_lt=tLt;
    if(opts.suggest){
      if($('#eAlsoMine').checked&&Object.keys(ing).length){ CUSTOM.push(rec); saveCustom(); renderSummaries(); if($('#view-recipes').style.display!=='none') renderRecipes(); }
      openSend(t('srTitle')+': '+pName(rec.en,rec.lt),recipeText(rec,other)); return;
    }
    if(id) CUSTOM=CUSTOM.map(x=>x.id===id?rec:x); else CUSTOM.push(rec);
    saveCustom(); closeModal(); renderSummaries();
    if($('#view-recipes').style.display!=='none') renderRecipes();
    if(state.plan) renderResults();
  };
}
$('#addRecipe').onclick=()=>openEditor(null);
$('#exportCustom').onclick=()=>{
  if(!CUSTOM.length){alert(t('noMine'));return;}
  const blob=new Blob([JSON.stringify({recipes:CUSTOM,hidden:state.hidden},null,1)],{type:'application/json'});
  const a=document.createElement('a');a.href=URL.createObjectURL(blob);a.download='my-recipes.json';a.click();URL.revokeObjectURL(a.href);
};
$('#importCustom').onchange=async e=>{
  const f=e.target.files[0]; if(!f) return;
  try{
    const d=JSON.parse(await f.text()), list=Array.isArray(d)?d:d.recipes||[];
    let n=0;
    for(const r of list){
      if(!r||!(r.lt||r.en)||!Array.isArray(r.slots)||!r.ing||!Object.keys(r.ing).every(k=>I[k])) continue;
      r.id=String(r.id||'my_'+Date.now().toString(36)+n); if(!r.id.startsWith('my_')) r.id='my_'+r.id;
      r.eq=Array.isArray(r.eq)?r.eq:[]; r.time=+r.time||30; r.diff=+r.diff||1; r.weight=WEIGHTS[r.weight]?r.weight:'medium'; r.custom=true;
      CUSTOM=CUSTOM.filter(x=>x.id!==r.id); CUSTOM.push(r); n++;
    }
    if(Array.isArray(d.hidden)) state.hidden=[...new Set([...state.hidden,...d.hidden])];
    save(); saveCustom(); renderRecipes(); renderSummaries(); alert(t('imported',n));
  }catch(err){alert(t('importErr'));}
  e.target.value='';
};

/* ================= suggestions (translations, recipes) ================= */
function recipeText(r,other=[]){
  const L2=(a,b)=>[a,b].filter(Boolean).join(' / ');
  const lines=[`Recipe: ${L2(r.en,r.lt)}`,`Meals: ${r.slots.map(s=>SLOTS[s][0]).join(', ')||'-'} · ${r.time} min · difficulty ${r.diff} · ${r.weight}`,
    `Equipment: ${r.eq.flat().join(' or ')||'none'}`,'','Ingredients (per adult portion):'];
  for(const k in r.ing) lines.push(`- ${I[k].name} / ${I[k].lt}: ${r.ing[k]} ${I[k].unit}`);
  for(const x of other) lines.push(`- NEW PRODUCT / NAUJA PREKĖ: ${x.n}: ${x.q} ${x.u}`);
  const en=asSteps(r.steps), lt=asSteps(r.steps_lt);
  lines.push('','Method (English):',...en.map((x,i)=>`${i+1}. ${x}`),'','Gaminimas (lietuviškai):',...lt.map((x,i)=>`${i+1}. ${x}`));
  if(r.tip||r.tip_lt) lines.push('',`Tip: ${L2(r.tip,r.tip_lt)}`);
  const {custom,...clean}=r;
  lines.push('','Data for the site (JSON):',JSON.stringify(other.length?{...clean,new_products:other}:clean));
  return lines.join('\n');
}
async function copyText(txt){ try{await navigator.clipboard.writeText(txt);return true;}catch(e){ const ta=$('#sendTxt'); if(ta){ta.select();return document.execCommand('copy');} return false; } }
function openSend(subject,body){
  const gh=FEEDBACK_GITHUB?`https://github.com/${FEEDBACK_GITHUB}/issues/new?title=${encodeURIComponent(subject)}&body=${encodeURIComponent(body.slice(0,6000))}`:'';
  $('#modal').innerHTML=`<h3>${t('sendTitle')}</h3><p class="sub">${esc(subject)}</p>
    ${!FEEDBACK_GITHUB&&!FEEDBACK_EMAIL?`<p class="alert" style="margin:10px 0">${t('sendNoTarget')}</p>`:''}
    <textarea class="sendtxt" id="sendTxt" readonly>${esc(body)}</textarea>
    <label class="f">${t('sendReply')}</label><input type="email" id="sReply" maxlength="120" autocomplete="email" placeholder="${esc(t('sendReplyPh'))}">
    <p class="hint" id="sendMsg"></p>
    <div style="display:flex;gap:8px;justify-content:flex-end;flex-wrap:wrap;margin-top:10px">
      <button class="btn ghost" id="sCopy">${t('sendCopy')}</button>
      <button class="btn" id="sDirect">${ico('check')} ${t('sendDirect')}</button>
      ${gh?`<a class="btn ghost" href="${esc(gh)}" target="_blank" rel="noopener">${t('sendGithub')}</a>`:''}
      <button class="btn ghost" id="mClose">${t('close')}</button></div>
    ${FEEDBACK_EMAIL?mailChoices(subject,body):''}`;
  $('#modalBg').classList.add('show');
  $('#mClose').onclick=closeModal;
  $('#sCopy').onclick=async()=>{ if(await copyText(body)) $('#sendMsg').textContent=t('sendCopied'); };
  $('#sDirect').onclick=()=>sendDirect(subject,body);
  $('#modal').querySelectorAll('[data-mailgo]').forEach(a=>a.addEventListener('click',()=>{ if(a.dataset.long) copyText(body).then(()=>{ $('#sendMsg').textContent=t('sendLong'); }); }));
  if($('#sAddr')) $('#sAddr').onclick=async()=>{ if(await copyText(FEEDBACK_EMAIL)) $('#sendMsg').textContent=t('mailAddrCopied'); };
}
function openTransSuggest(id){ if(!textsIn(()=>openTransSuggest(id))) return;
  const r=id?R[id]:null;
  const opts=r?[['name',t('tsName'),r.en||'',r.lt||''],
    ...Array.from({length:Math.max(asSteps(r.steps).length,asSteps(r.steps_lt).length)},(_,i)=>['step'+(i+1),t('tsStep',i+1),asSteps(r.steps)[i]||'',asSteps(r.steps_lt)[i]||'']),
    ...(r.tip||r.tip_lt?[['tip',t('tsTip'),r.tip||'',r.tip_lt||'']]:[])]:[];
  opts.push(['app',t('tsApp'),'','']);
  $('#modal').innerHTML=`<h3>${t('tsTitle')}</h3><p class="sub">${r?rName(r):''}</p><p class="hint" style="margin-top:4px">${t('tsSub')}</p>
    <label class="f">${t('tsWhat')}</label><select id="tsWhat">${opts.map(o=>`<option value="${o[0]}">${esc(o[1])}</option>`).join('')}</select>
    <div id="tsNow"></div>
    <label class="f">${t('tsBetterLt')}</label><textarea id="tsLt" style="min-height:60px"></textarea>
    <label class="f">${t('tsBetterEn')}</label><textarea id="tsEn" style="min-height:60px"></textarea>
    <label class="f">${t('tsComment')}</label><input type="text" id="tsCom">
    <p class="err" id="tsErr"></p>
    <div style="display:flex;gap:8px;justify-content:flex-end;margin-top:10px"><button class="btn ghost" id="mClose">${t('cancel')}</button><button class="btn" id="tsGo">${t('srSend')}</button></div>`;
  $('#modalBg').classList.add('show');
  const show=()=>{ const o=opts.find(x=>x[0]===$('#tsWhat').value);
    $('#tsNow').innerHTML=o[0]==='app'?`<label class="f">${t('tsWhere')}</label><textarea id="tsWhere" style="min-height:60px"></textarea>`
      :`<p class="hint" style="margin-top:8px"><b>${t('tsNowLt')}:</b> ${esc(o[3])||'—'}<br><b>${t('tsNowEn')}:</b> ${esc(o[2])||'—'}</p>`; };
  $('#tsWhat').onchange=show; show();
  $('#mClose').onclick=closeModal;
  $('#tsGo').onclick=()=>{
    const o=opts.find(x=>x[0]===$('#tsWhat').value), en=$('#tsEn').value.trim(), lt=$('#tsLt').value.trim();
    if(!en&&!lt){ $('#tsErr').textContent=t('tsErr'); return; }
    const body=[r?`Recipe: ${r.en} / ${r.lt} (id: ${r.id})`:'App text',`Text: ${o[1]}`,
      o[0]==='app'?`Where / current: ${($('#tsWhere')||{}).value||''}`:`Current EN: ${o[2]}\nCurrent LT: ${o[3]}`,
      '',`Suggested LT: ${lt||'-'}`,`Suggested EN: ${en||'-'}`,$('#tsCom').value.trim()?`\nComment: ${$('#tsCom').value.trim()}`:'',`\nLanguage mode: ${LANG}`].join('\n');
    openSend(`Translation: ${r?r.en||r.lt:'app text'} – ${o[1]}`,body);
  };
}
document.addEventListener('click',e=>{
  const tr=e.target.closest('[data-transrec]'); if(tr){ openTransSuggest(tr.dataset.transrec); return; }
  const hb=e.target.closest('[data-hist]'); if(hb){ openHistory(hb.dataset.hist); return; }
});
$('#fTrans').onclick=()=>openTransSuggest(null);
$('#fRecipe').onclick=()=>openEditor(null,null,{suggest:true});
$('#fPhoto').onclick=()=>openPhoto(null);

/* ================= price history chart ================= */
// price per kg / litre / piece, from a price for the planner's standard pack
const unitName=iid=>I[iid].unit==='pcs'?(PI()?'vnt.':'piece'):I[iid].unit==='ml'?(PI()?'litrą':'litre'):'kg';
function unitPrice(iid,packPrice){ const it=I[iid], m=it.unit==='pcs'?1:1000, u=it.unit==='pcs'?(PI()?'vnt.':'pc'):it.unit==='ml'?'l':'kg';
  return `${eur(packPrice/it.pack*m)}/${u}`; }
function seriesFor(iid,st){ const b=(SCRAPED[iid]||{})[st]; return b&&b.series&&b.series.length?b.series:null; }
const dnum=d=>Math.round(Date.parse(d+'T00:00:00Z')/864e5);
function pointAt(ser,day){ let v=null; for(const x of ser){ if(dnum(x[0])<=day) v=x; else break; } return v; }
function priceAt(ser,day){ let v=null; for(const [d,p] of ser){ if(dnum(d)<=day) v=p; else break; } return v; }
function openHistory(iid){
  const it=I[iid], shops=STORES.filter(s=>seriesFor(iid,s.id));
  let h=`<h3>${t('histTitle2',esc(iName(it)))}</h3><p class="sub">${t('histSub',qty(it.pack,it.unit))}</p>
    <details class="hsame"><summary>${t('histHow')}</summary>${t('histSame',qty(it.pack,it.unit),unitName(iid))} ${t(matchMedia('(hover:none)').matches?'histTap':'histHover')}</details>`;
  if(!shops.length){ $('#modal').innerHTML=h+`<p class="empty">${t('histNoData')}</p><div style="text-align:right"><button class="btn ghost" id="mClose">${t('close')}</button></div>`; $('#modalBg').classList.add('show'); $('#mClose').onclick=closeModal; return; }
  const all=shops.flatMap(s=>seriesFor(iid,s.id));
  const days=all.map(x=>dnum(x[0])), d0=Math.min(...days), d1=Math.max(...days, Math.floor(Date.now()/864e5));
  const ps=all.map(x=>x[1]); let lo=Math.min(...ps), hi=Math.max(...ps); const pad=Math.max((hi-lo)*0.15,hi*0.08,0.05); lo=Math.max(0,lo-pad); hi=hi+pad;
  const W=600,H=230,ml=46,mr=118,mt=10,mb=26, iw=W-ml-mr, ih=H-mt-mb, span=Math.max(1,d1-d0);
  const X=d=>ml+(d-d0)/span*iw, Y=p=>mt+(1-(p-lo)/(hi-lo))*ih;
  let svg=`<svg viewBox="0 0 ${W} ${H}" role="img" aria-label="${esc(t('histTitle2',iName(it)))}">`;
  for(let i=0;i<=3;i++){ const p=lo+(hi-lo)*i/3, y=Y(p); svg+=`<line x1="${ml}" x2="${ml+iw}" y1="${y}" y2="${y}" stroke="#ece9e1" stroke-width="1"/><text x="${ml-6}" y="${y+4}" text-anchor="end" font-size="11" fill="#6b706c">${eur(p)}</text>`; }
  const fmtD=d=>new Date(d*864e5).toLocaleDateString(PI()?'lt-LT':'en-GB',{day:'numeric',month:'short'});
  const ticks=span<1?[d0]:[d0,d0+span/2,d1];
  ticks.forEach((d,i)=>svg+=`<text x="${X(d)}" y="${H-6}" text-anchor="${i===0?'start':i===ticks.length-1?'end':'middle'}" font-size="11" fill="#6b706c">${fmtD(Math.round(d))}</text>`);
  // direct labels at the right end: spread so they don't collide
  const ends=shops.map(s=>{const ser=seriesFor(iid,s.id);return {s,p:ser[ser.length-1][1],y:Y(ser[ser.length-1][1])};}).sort((a,b)=>a.y-b.y);
  for(let i=1;i<ends.length;i++) if(ends[i].y-ends[i-1].y<14) ends[i].y=ends[i-1].y+14;
  for(const s of shops){
    const ser=seriesFor(iid,s.id); let d='';
    ser.forEach(([dt,p],i)=>{ const x=X(dnum(dt)), y=Y(p); d+=i===0?`M${x},${y}`:`H${x}V${y}`; });
    d+=`H${X(d1)}`;
    svg+=`<path d="${d}" fill="none" stroke="${s.color}" stroke-width="2" stroke-linejoin="round"/>`;
    ser.forEach(([dt,p])=>svg+=`<circle cx="${X(dnum(dt))}" cy="${Y(p)}" r="4" fill="${s.color}" stroke="#fff" stroke-width="2"/>`);
  }
  for(const e of ends) svg+=`<circle cx="${ml+iw+8}" cy="${e.y}" r="4" fill="${e.s.color}"/><text x="${ml+iw+16}" y="${e.y+4}" font-size="12" fill="#1f2421">${e.s.name} ${eur(e.p)}</text>`;
  svg+=`<line id="hx" x1="0" x2="0" y1="${mt}" y2="${mt+ih}" stroke="#9c9c9c" stroke-width="1" visibility="hidden"/><rect id="hhit" x="${ml}" y="${mt}" width="${iw}" height="${ih}" fill="transparent"/></svg>`;
  h+=`<div class="lgd">${shops.map(s=>`<span><i style="background:${s.color}"></i>${s.name}</span>`).join('')}</div>
    <div class="chart" id="hchart">${svg}<div class="tt" id="htt"></div></div>`;
  if(span<1) h+=`<p class="hint">${t('histOneDay',fmtDate(new Date(d0*864e5).toISOString().slice(0,10)))}</p>`;
  h+=`<div style="overflow-x:auto"><table class="htab"><tr><th>${t('hShop')}</th><th>${t('hProduct')}</th><th>${t('hNow')}</th><th>${t('hPerUnit',unitName(iid))}</th><th>${t('hLow')}</th><th>${t('hHigh')}</th><th>${t('hSince')}</th></tr>`;
  for(const s of shops){ const ser=seriesFor(iid,s.id), v=ser.map(x=>x[1]), last=ser[ser.length-1], rec=(SCRAPED[iid]||{})[s.id]||{};
    const prods=new Set(ser.map(x=>x[2]).filter(Boolean)), name=last[2]||rec.product||'', shelf=rec.product===name&&rec.shelf!=null?rec.shelf:last[3];
    const link=rec.url&&rec.product===name?`<a href="${esc(rec.url)}" target="_blank" rel="noopener">${esc(name)}</a>`:esc(name);
    h+=`<tr><td><span class="dot" style="background:${s.color};width:9px;height:9px;border-radius:50%;display:inline-block"></span> ${s.name}</td>
      <td class="hp">${link}${shelf!=null?`<br><small>${t('hShelf',eur(shelf))}</small>`:''}${prods.size>1?`<br><small class="chg">${t('hProducts',prods.size)}</small>`:''}</td>
      <td>${eur(v[v.length-1])}</td><td>${unitPrice(iid,v[v.length-1])}</td><td>${eur(Math.min(...v))}</td><td>${eur(Math.max(...v))}</td><td>${fmtDate(ser[0][0])}</td></tr>`; }
  h+=`</table></div>`;
  h+=`<div style="display:flex;justify-content:space-between;gap:8px;flex-wrap:wrap;margin-top:12px"><button class="linkbtn" id="hReport">${ico('flag')} ${t('reportPrice')}</button><button class="btn ghost" id="mClose">${t('close')}</button></div>`;
  $('#modal').innerHTML=h; $('#modalBg').classList.add('show'); $('#mClose').onclick=closeModal;
  $('#hReport').onclick=()=>{ const lines=[t('reportBody'),'','',`${iName(it)} (${it.id}) – ${qty(it.pack,it.unit)}`];
    for(const s of shops){ const rec=(SCRAPED[iid]||{})[s.id]; if(rec) lines.push(`${s.name}: ${rec.product} – ${rec.shelf} € (${eur(rec.price)} / ${qty(it.pack,it.unit)}) ${rec.url}`); }
    lines.push('',`${t('srcSome','',SMETA?SMETA.generated:'').replace(/<[^>]+>/g,'')}`.slice(0,200)); openSend(t('reportSubj',iName(it)),lines.join('\n')); };
  // hover: crosshair + tooltip with every shop's price on that day
  const svgEl=$('#hchart svg'), tt=$('#htt'), hx=$('#hx');
  const move=ev=>{
    const pt=svgEl.createSVGPoint(); pt.x=ev.clientX; pt.y=ev.clientY; const sp=pt.matrixTransform(svgEl.getScreenCTM().inverse());
    const day=Math.round(d0+Math.min(1,Math.max(0,(sp.x-ml)/iw))*span), x=X(day);
    hx.setAttribute('x1',x); hx.setAttribute('x2',x); hx.setAttribute('visibility','visible');
    const rows=shops.map(s=>({s,pt:pointAt(seriesFor(iid,s.id),day)})).filter(r=>r.pt).sort((a,b)=>a.pt[1]-b.pt[1]);
    tt.innerHTML=`<b>${fmtD(day)}</b>`+rows.map(r=>`<div class="ttr"><i style="background:${r.s.color}"></i><b>${r.s.name}: ${eur(r.pt[1])}</b> <span>(${unitPrice(iid,r.pt[1])})</span>${r.pt[2]?`<br><small>${esc(r.pt[2])}${r.pt[3]!=null?' · '+t('hShelf',eur(r.pt[3])):''}</small>`:''}</div>`).join('');
    const box=$('#hchart').getBoundingClientRect(); let left=ev.clientX-box.left+12; if(left>box.width-260) left=Math.max(0,left-280);
    tt.style.left=left+'px'; tt.style.top=(ev.clientY-box.top-10)+'px'; tt.style.display='block';
  };
  $('#hhit').addEventListener('mousemove',move);
  const tmove=e=>{ const x=e.touches[0]; if(x){ e.preventDefault(); move({clientX:x.clientX,clientY:x.clientY}); } };
  $('#hhit').addEventListener('touchstart',tmove,{passive:false}); $('#hhit').addEventListener('touchmove',tmove,{passive:false});
  $('#hhit').addEventListener('mouseleave',()=>{tt.style.display='none';hx.setAttribute('visibility','hidden');});
}

/* ================= Christmas ================= */
const xSeason=()=>{ const d=new Date(), m=d.getMonth(), day=d.getDate(); return (m===10&&day>=15)||m===11||(m===0&&day<=6); };
function renderXmasCount(){
  const el=$('#xCount'); if(!el) return; el.style.display=xSeason()?'':'none'; $('#fKucios').style.display=xSeason()?'':'none';
  document.body.classList.toggle('season',new Date().getMonth()===11);
  const now=new Date(), today=new Date(now.getFullYear(),now.getMonth(),now.getDate()), y=now.getFullYear();
  let eve=new Date(y,11,24);
  if(+today===+eve){ el.innerHTML=`${ico('tree')} ${t('xToday')}`; return; }
  if(+today===+new Date(y,11,25)||+today===+new Date(y,11,26)){ el.innerHTML=`${ico('tree')} ${t('xXmasDay')}`; return; }
  if(today>eve) eve=new Date(y+1,11,24);
  const n=Math.round((eve-today)/864e5);
  el.innerHTML=`${ico('tree')} `+(n===1?t('xTomorrow'):t('xDaysTo',`<b>${n}</b>`,plural(n,['day','days','diena','dienos','dienų'])));
}
const XMAS=Object.assign({kucios:[],kaledos:[],naujieji:[]},PLANNER_DATA.xmas||{});
const xstate=Object.assign({menu:'kucios',adults:4,kids:0,on:{},budget:{}},LS('sd_xmas',{})); xstate.budget=xstate.budget||{};
const xsave=()=>localStorage.setItem('sd_xmas',JSON.stringify(xstate));
const xOn=menu=>xstate.on[menu]||XMAS[menu].filter(x=>x.on).map(x=>x.id);
const xGuests=()=>xstate.adults+xstate.kids*KID;
function xNeeds(menu){
  const n={},sv=xGuests(),on=new Set(xOn(menu));
  for(const x of XMAS[menu]) if(on.has(x.id)&&R[x.id]){ const r=R[x.id]; for(const k in r.ing) n[k]=(n[k]||0)+r.ing[k]*(x.f||1)*sv; }
  return n;
}
function xEvaluate(menu){ const n=xNeeds(menu); let best=null; for(const set of storeSets()){ const c=costFor(n,set); if(!best||c.total<best.total) best={...c,set}; } return best; }
function xDishCost(x){ const r=R[x.id]; return servingCost(r)*(x.f||1)*xGuests(); }
function renderXmas(){
  const menu=xstate.menu, list=XMAS[menu].filter(x=>R[x.id]), on=new Set(xOn(menu)), n=list.filter(x=>on.has(x.id)).length;
  const who=t('xGuestsText',xstate.adults+xstate.kids);
  let h=`<div class="xgrid"><div class="card">
    <div class="xmenu">${[['kucios','xKucios'],['kaledos','xKaledos'],['naujieji','xNy']].map(([m,k])=>`<button class="btn ${menu===m?'':'ghost'}" data-xmenu="${m}">${t(k)}</button>`).join('')}</div>
    <p class="hint" style="margin-top:0">${t(menu==='kucios'?'xKuciosIntro':menu==='naujieji'?'xNyIntro':'xKaledosIntro')}</p>
    <div class="row"><div><label class="f">${t('adultsLbl')}</label><input type="number" id="xAdults" min="0" max="40" value="${xstate.adults}"></div>
      <div><label class="f">${t('kidsLbl')}</label><input type="number" id="xKids" min="0" max="40" value="${xstate.kids}"></div>
      <div><label class="f">${t('xBudget')}</label><input type="number" id="xBudget" min="0" step="1" placeholder="${esc(t('xBudgetNone'))}" value="${xstate.budget[menu]||''}"></div></div>
    <label class="f">${t('xDishes')}</label>
    ${menu==='kucios'?`<div class="count12 ${n===12?'ok12':''}">${n===12?t('xCount12',n):t('xCount',n)}</div>`:''}`;
  for(const x of list){ const r=R[x.id], probs=recipeProblems(r,true).filter(p=>p!==L(WEIGHTS[r.weight]).toLowerCase()&&p!==t('tooSlow')&&p!==t('tooHard'));
    h+=`<div class="dish"><input type="checkbox" data-xdish="${x.id}" ${on.has(x.id)?'checked':''} aria-label="${esc(rNamePlain(r))}">
      <span class="dn" data-xrec="${x.id}"><b>${rName(r)}</b><span class="tags">${recipeTags(r)}</span>${probs.length?`<span class="warnx">⚠ ${esc(t('xNotForYou',probs.slice(0,3).join(', ')))}</span>`:''}</span>
      <span class="dc">${eur(xDishCost(x))}</span></div>`; }
  h+=`<p class="hint">${t('xShopsNote')}</p>${menu==='kucios'?`<p class="hint"><a href="/kucios">${t('xPageLink')}</a></p>`:menu==='naujieji'?`<p class="hint"><a href="/naujieji-metai">${t('xPageLinkNy')}</a></p>`:''}</div><div>`;
  if(!n){ h+=`<div class="card empty">${t('xNone')}</div></div></div>`; $('#xmasRoot').innerHTML=h; return; }
  const ev=xEvaluate(menu), g=Math.max(xGuests(),0.6);
  h+=`<div class="keys">
    <div class="stat"><div class="k">${t('xTotal')}</div><div class="v">${eur(ev.total)}</div></div>
    <div class="stat"><div class="k">${t('xPerGuest')}</div><div class="v">${eur(ev.total/g)}</div></div>
    ${xstate.budget[menu]?(()=>{ const b=xstate.budget[menu], o=ev.total>b; return `<div class="stat"><div class="k">${t(o?'xOver':'xLeft')}</div><div class="v" style="color:${o?'var(--warn)':'var(--accent)'}">${eur(Math.abs(b-ev.total))}</div><div class="bar ${o?'over':''}"><i style="width:${Math.min(100,ev.total/b*100)}%"></i></div><small>${t(o?'overBy':'ofBudget',eur(b))}</small></div>`; })()
      :`<div class="stat"><div class="k">${t('xDishes')}</div><div class="v">${n}</div></div>`}</div>
  ${xstate.budget[menu]&&ev.total>xstate.budget[menu]?`<div class="alert">${t('xOverMsg',eur(xstate.budget[menu]))}</div>`:''}
  <div class="minor">${ev.save>0.005?`<span>${ico('tag')} ${t('minorSave',`<b>${eur(ev.save)}</b>`)}</span>`:''}</div>`;
  // cooking plan: long or overnight dishes the day before
  const chosen=list.filter(x=>on.has(x.id)).map(x=>R[x.id]);
  const ahead=chosen.filter(r=>r.time>=60||r.ahead).sort((a,b)=>b.time-a.time);   // r.ahead: the steps say to start the day before
  const today=chosen.filter(r=>!ahead.includes(r)).sort((a,b)=>b.time-a.time);
  h+=`<div class="card" style="margin-bottom:14px"><h2>${t('xAhead')}</h2><p class="hint" style="margin-top:0">${t('xAheadIntro')}</p>
    <div class="row" style="align-items:start"><div><b>${t('xDayBefore')}</b><ol class="ahead">${ahead.map(r=>`<li><a href="#" data-xrec="${r.id}">${esc(rNamePlain(r))}</a> · ${r.time} min</li>`).join('')||'<li>—</li>'}</ol></div>
    <div><b>${t('xOnTheDay')}</b><ol class="ahead">${today.map(r=>`<li><a href="#" data-xrec="${r.id}">${esc(rNamePlain(r))}</a> · ${r.time} min</li>`).join('')||'<li>—</li>'}</ol></div></div></div>`;
  const uses={}; for(const r of chosen) for(const k in r.ing) (uses[k]=uses[k]||[]).push(rNamePlain(r));
  const used={}; for(const k in uses) used[k]=t('usedIn',uses[k].join(', '));
  h+=renderShop(ev,used)+`</div></div>`;
  $('#xmasRoot').innerHTML=h;
}
function openXmasRecipe(id){ if(!textsIn(()=>openXmasRecipe(id))) return;
  const x=XMAS[xstate.menu].find(x=>x.id===id)||[...XMAS.kucios,...XMAS.kaledos,...XMAS.naujieji].find(x=>x.id===id)||{f:1}, r=R[id];
  const who=t('xGuestsText',xstate.adults+xstate.kids);
  $('#modal').innerHTML=recipeHead(r,slotText(r))+`<div style="margin-top:12px">${recipeBody(r,{sv:xGuests()||1,f:x.f||1,who,note:t('xPortion')})}</div>
    <div style="text-align:right;margin-top:14px"><button class="btn" id="mClose">${t('close')}</button></div>`;
  $('#modalBg').classList.add('show'); $('#mClose').onclick=closeModal;
}
document.addEventListener('click',e=>{
  const m=e.target.closest('[data-xmenu]'); if(m){ xstate.menu=m.dataset.xmenu; xsave(); renderXmas(); return; }
  const r=e.target.closest('[data-xrec]'); if(r){ e.preventDefault(); openXmasRecipe(r.dataset.xrec); }
});
document.addEventListener('change',e=>{
  const c=e.target.closest('[data-xdish]');
  if(c){ const menu=xstate.menu, on=new Set(xOn(menu)); c.checked?on.add(c.dataset.xdish):on.delete(c.dataset.xdish);
    xstate.on[menu]=XMAS[menu].map(x=>x.id).filter(id=>on.has(id)); xsave(); renderXmas(); return; }
  if(e.target.id==='xBudget'){ const v=Math.max(0,Math.round(+e.target.value||0)); if(v) xstate.budget[xstate.menu]=v; else delete xstate.budget[xstate.menu]; xsave(); renderXmas(); return; }
  if(e.target.id==='xAdults'||e.target.id==='xKids'){ xstate.adults=Math.max(0,+$('#xAdults').value||0); xstate.kids=Math.max(0,+$('#xKids').value||0); xsave(); renderXmas(); }
});

/* ================= stale prices banner ================= */
function renderStale(){
  const el=$('#staleBanner'); if(!el) return;
  if(!SMETA||!SMETA.generated){ el.innerHTML=''; return; }
  const days=Math.floor((Date.now()-Date.parse(SMETA.generated.replace(' ','T')))/864e5);
  el.innerHTML=days>=3?`<div class="stale">⚠ ${t('staleMsg',days)}</div>`:'';
}

/* ================= share a plan ================= */
const b64u={enc:s=>btoa(unescape(encodeURIComponent(s))).replace(/\+/g,'-').replace(/\//g,'_').replace(/=+$/,''),
  dec:s=>decodeURIComponent(escape(atob(s.replace(/-/g,'+').replace(/_/g,'/'))))};
function sharePlan(){
  const P=state.plan, ids=new Set(P.grid.flatMap(r=>Object.values(r)));
  const data={v:1,g:P.grid,ct:!!P.cookTwice,bt:!!P.batch,st:P.start,a:state.adults,k:state.kids,s:state.stores,m:state.maxStores,c:state.cards,
    cu:CUSTOM.filter(r=>ids.has(r.id))};
  const url=shareUrl(); void data;
  const title=t('shareText',P.grid.length); hit('share','plan');
  if(navigator.share&&/Mobi|Android|iPhone/i.test(navigator.userAgent)) navigator.share({title,url}).catch(()=>{});
  else navigator.clipboard.writeText(url).then(()=>alert(t('shareCopied')),()=>prompt(t('shareCopied'),url));
}
function openSharedFromHash(){
  if(/^#(kaledos|kucios|xmas|naujieji)$/.test(location.hash)){ const mm=location.hash.slice(1); if(XMAS[mm]&&XMAS[mm].length){ xstate.menu=mm; xsave(); } history.replaceState(null,'',location.pathname+location.search); const b=document.querySelector('nav button[data-tab=xmas]'); if(b) setTimeout(()=>b.click(),0); return; }
  const m=location.hash.match(/^#plan=([\w-]+)/); if(!m) return;
  history.replaceState(null,'',location.pathname+location.search);
  let d; try{ d=JSON.parse(b64u.dec(m[1])); }catch(e){ alert(t('sharedBad')); return; }
  for(const r of d.cu||[]) if(!R[r.id]&&Object.keys(r.ing||{}).every(k=>I[k])){ CUSTOM.push({...r,custom:true}); }
  saveCustom();
  if(!Array.isArray(d.g)||!d.g.length||!d.g.every(row=>Object.values(row).every(id=>R[id]))){ alert(t('sharedBad')); return; }
  if(state.plan&&!confirm(t('sharedOpen'))) return;
  Object.assign(state,{adults:+d.a||1,kids:+d.k||0,days:d.g.length,slots:planSlots({grid:d.g}),
    stores:(d.s||state.stores).filter(x=>S[x]),maxStores:+d.m||0,cards:(d.c||[]).filter(x=>S[x])});
  state.plan={grid:d.g,cookTwice:!!d.ct,...(d.bt?{batch:true}:{}),fits:true,start:d.st||tomorrowISO(),sid:Date.now().toString(36)}; state.checked=new Set();
  save(); renderSettings(); renderResults();
}

/* ================= saved plans ================= */
const loadPlans=()=>LS('sd_plans',[]);
function openPlans(saving){
  const list=loadPlans(), P=state.plan;
  let h=`<h3>${t('plansTitle')}</h3><p class="hint" style="margin-top:0">${t('plansHint')}</p>`;
  if(saving&&P) h+=`<div class="plansave"><input type="text" id="planName" value="${esc(t('planDefault',dayLabel(0)))}" aria-label="${esc(t('planName'))}"><button class="btn" id="planDoSave">${t('savePlan')}</button></div><p class="hint" id="planMsg"></p>`;
  h+=list.length?list.map((x,i)=>`<div class="planrow"><span><b>${esc(x.name)}</b><small>${esc(t('planMeta',x.plan.grid.length,peopleTextFor(x.s.adults,x.s.kids),new Date(x.saved).toLocaleDateString(PI()?'lt-LT':'en-GB')))}</small></span>
    <span><button class="btn small" data-planopen="${i}">${t('open')}</button> <button class="btn small ghost" data-plandel="${i}">${t('del')}</button></span></div>`).join('')
    :`<p class="empty">${t('plansNone')}</p>`;
  const hist=LS('sd_history',[]).filter(x=>x&&x.plan&&Array.isArray(x.plan.grid)&&x.plan.grid.length);
  h+=`<h3 style="margin-top:18px">${t('weeksTitle')}</h3><p class="hint" style="margin-top:0">${t('histHint')}</p>`+(hist.length?hist.map((x,i)=>`<div class="planrow"><span><b>${esc(t('planDefault',fmtDate(x.plan.start||todayISO())))}</b><small>${esc(t('planMeta',x.plan.grid.length,peopleTextFor(x.s.adults,x.s.kids),new Date(x.saved).toLocaleDateString(PI()?'lt-LT':'en-GB')))}${x.total!=null?' · '+eur(x.total):''}</small></span>
    <span><button class="btn small" data-histopen="${i}">${t('repeat')}</button> <button class="btn small ghost" data-histkeep="${i}">${ico('star')} ${t('keep')}</button></span></div>`).join(''):`<p class="empty">${t('histNone')}</p>`);
  h+=`<div style="text-align:right;margin-top:12px"><button class="btn ghost" id="mClose">${t('close')}</button></div>`;
  $('#modal').innerHTML=h; $('#modalBg').classList.add('show'); $('#mClose').onclick=closeModal;
  $('#modal').querySelectorAll('[data-histopen]').forEach(b=>b.onclick=()=>{ const x=hist[+b.dataset.histopen]; archivePlan(state.plan); repeatPlan(x.plan,x.s); });
  $('#modal').querySelectorAll('[data-histkeep]').forEach(b=>b.onclick=()=>{ const x=hist[+b.dataset.histkeep], l=loadPlans();
    l.unshift({name:t('planDefault',fmtDate(x.plan.start||todayISO())),saved:Date.now(),plan:x.plan,s:x.s}); localStorage.setItem('sd_plans',JSON.stringify(l.slice(0,30))); toast(t('keptDone')); openPlans(false); });
  if($('#planDoSave')) $('#planDoSave').onclick=()=>{
    const {ev,...plan}=state.plan;
    const l=loadPlans(); l.unshift({name:$('#planName').value.trim()||t('planDefault',dayLabel(0)),saved:Date.now(),plan,s:{adults:state.adults,kids:state.kids}});
    localStorage.setItem('sd_plans',JSON.stringify(l.slice(0,30))); openPlans(false); };
  $('#modal').querySelectorAll('[data-planopen]').forEach(b=>b.onclick=()=>{
    const x=loadPlans()[+b.dataset.planopen]; if(!x.plan.grid.every(row=>Object.values(row).every(id=>R[id]))){ alert(t('sharedBad')); return; }
    repeatPlan(x.plan,x.s); });
  $('#modal').querySelectorAll('[data-plandel]').forEach(b=>b.onclick=()=>{ const l=loadPlans(); l.splice(+b.dataset.plandel,1); localStorage.setItem('sd_plans',JSON.stringify(l)); openPlans(false); });
}
// a plan you used goes into "earlier weeks" (the last 8): one with ticked items, or one made at least 12 hours ago
function archivePlan(P,force){ if(!P||!Array.isArray(P.grid)||!P.grid.length) return; const {ev,...plan}=P, made=parseInt(P.sid||'0',36)||0;
  if(!force&&!state.checked.size&&Date.now()-made<12*36e5) return;
  const h=LS('sd_history',[]).filter(x=>x&&x.plan&&JSON.stringify(x.plan.grid)!==JSON.stringify(plan.grid));
  h.unshift({saved:Date.now(),plan:JSON.parse(JSON.stringify(plan)),s:{adults:state.adults,kids:state.kids},total:ev?+ev.total.toFixed(2):null});
  localStorage.setItem('sd_history',JSON.stringify(h.slice(0,8))); }
// the same meals again, from tomorrow, with today's prices
function repeatPlan(src,s){ if(!src||!src.grid.every(row=>Object.values(row).every(id=>R[id]))){ alert(t('sharedBad')); return; }
  const plan=JSON.parse(JSON.stringify(src)); delete plan.ev; Object.assign(plan,{start:tomorrowISO(),sid:Date.now().toString(36),meta:{fz:{},extra:{}},finished:false,paid:{},paidSent:{}});
  if(s) Object.assign(state,{adults:s.adults,kids:s.kids}); Object.assign(state,{days:plan.grid.length,slots:planSlots(plan)});
  state.plan=plan; state.checked=new Set(); save(); renderSettings(); closeModal(); renderResults(); toast(t('repeatDone')); }
function peopleTextFor(a,k){ const sa=state.adults,sk=state.kids; state.adults=a; state.kids=k; const s=peopleText(); state.adults=sa; state.kids=sk; return s; }

/* ================= finish a plan: carry leftovers into the kitchen ================= */
document.addEventListener('click',e=>{
  if(e.target.id!=='finishPlan'||!state.plan) return;
  if(!confirm(t('finishConfirm'))) return;
  const {n}=carryLeftovers(state.plan); persistPlan(); renderSettings(); renderResults(); alert(t('finishDone',n));
});

/* ================= deals tab ================= */
let dealsMine=true, dealsAll=false;
function renderDeals(){
  const stores=dealsMine?state.stores:STORES.map(s=>s.id), rows=[];
  for(const it of ITEMS) for(const st of stores){ const d=dealInfo(it.id,st); if(!d) continue;
    const size=realSize(it.id,{src:'scraped',rec:d.rec}), f=sizeFactor(it.id,{rec:d.rec},size);
    // cheapest real price for the same amount in the other shops (prices are per the planner's standard pack)
    const others=stores.filter(x=>x!==st).map(x=>({s:x,...priceInfo(it.id,x)})).filter(x=>x.src!=='estimate').sort((a,b)=>a.p-b.p), o=others[0]||null;
    rows.push({it,st,...d,size,now:d.now*f,was:d.was*f,std:d.now,o,beaten:!!o&&o.p<d.now-0.005}); }
  rows.sort((a,b)=>b.pct-a.pct);
  const hidden=rows.filter(r=>r.beaten).length, shown=dealsAll?rows:rows.filter(r=>!r.beaten);
  const uses=k=>RECIPES.filter(r=>r.ing[k]&&allowed(r)).length;
  let h=`<div class="toolbar"><h2>${t('dealsTitle')}</h2><div class="dopts"><label><input type="checkbox" id="dealsMine" ${dealsMine?'checked':''}> ${t('dealsMine')}</label>
      <label><input type="checkbox" id="dealsAll" ${dealsAll?'checked':''}> ${t('dShowAll')}</label></div></div>
    <p class="hint" style="margin-top:0">${t('dealsIntro')} ${t('dCompareNote')}</p>${hidden&&!dealsAll?`<p class="dhid">${t('dHidden',hidden)}</p>`:''}`;
  if(!shown.length){ h+=`<p class="hint">${t('dLegal')}</p>`; $('#dealsRoot').innerHTML=h+`<p class="empty">${t('dealsNone')}</p>`; bindDeals(); return; }
  h+=`<div style="overflow-x:auto"><table class="deals"><tr><th>${t('dItem')}</th><th>${t('dShop')}</th><th>${t('dPrice')}</th><th>${t('dSave')}</th><th>${t('dCompare')}</th><th>${t('dEnds')}</th><th>${t('dUsed')}</th></tr>`;
  for(const r of shown){
    const card=S[r.st].card;
    h+=`<tr><td class="dname"><b>${esc(iName(r.it))}</b><br><a href="${esc(r.rec.url)}" target="_blank" rel="noopener" style="font-size:12.5px">${esc(r.rec.product)}</a>
      ${r.multi?`<br><span class="tag offer">${esc(r.multi.x)}</span>`:''}${r.card?`<br><span class="tag card">${esc(t('dCard',cardWith(card)))}</span>`:''}${isLow30(r.rec)?` <span class="tag low">${t('dLow')}</span>`:''}</td>
      <td data-l="${esc(t('dShop'))}">${storeTag(r.st)}</td><td data-l="${esc(t('dPrice'))}">${eur(r.now)}<s>${eur(r.was)}</s><br><small style="color:var(--muted)">${qty(r.size,r.it.unit)} · ${unitPrice(r.it.id,r.std)}</small></td>
      <td class="pct" data-l="${esc(t('dSave'))}">−${r.pct}%</td>
      <td class="cmp" data-l="${esc(t('dCompare'))}">${r.o?`${r.beaten?`<span class="tag offer">${t('dDearer',S[r.o.s].name)}</span><br>`:`<span class="tag low">${t(dealsMine?'dBestMine':'dBest')}</span><br>`}
        <span class="cmpl">${storeTag(r.o.s)} ${unitPrice(r.it.id,r.o.p)}</span>${r.o.rec?`<br><a href="${esc(r.o.rec.url)}" target="_blank" rel="noopener">${esc(r.o.rec.product)}</a> · ${eur(r.o.rec.shelf)}`:''}`
        :`<small style="color:var(--muted)">${t('dNoOther')}</small>`}</td><td data-l="${esc(t('dEnds'))}">${r.rec.until?fmtDate(r.rec.until):'—'}</td>
      <td data-l="${esc(t('dUsed'))}">${uses(r.it.id)} <button class="histbtn" data-hist="${r.it.id}" title="${esc(t('histBtn'))}" aria-label="${esc(t('histBtn'))}">${ico('chart')}</button>
        <br><button class="btn small ${state.extras[r.it.id]?'ghost':''}" data-extra="${r.it.id}" data-amt="${r.size}">${state.extras[r.it.id]?ico('check')+' '+t('dAdded'):'+ '+t('dAdd')}</button></td></tr>`;
  }
  h+=`</table></div><p style="margin:14px 0 0"><button class="btn" id="dealsPlan">${t('dealsPlan')}</button></p><p class="hint" style="margin-bottom:0">${t('dLegal')}</p>`;
  $('#dealsRoot').innerHTML=h; bindDeals();
}
document.addEventListener('click',e=>{
  const a=e.target.closest('[data-extra]'); if(a){ const k=a.dataset.extra; if(state.extras[k]) delete state.extras[k]; else { state.extras[k]=+a.dataset.amt; toast(t(state.plan?'addedList':'addedNoPlan')); }
    save(); renderDeals(); if(state.plan) renderResults(); return; }
  const u=e.target.closest('[data-unextra]'); if(u){ delete state.extras[u.dataset.unextra]; save(); if(state.plan) renderResults(); if($('#view-deals').style.display!=='none') renderDeals(); }
});
function bindDeals(){
  $('#dealsMine').onchange=e=>{dealsMine=e.target.checked;renderDeals();};
  $('#dealsAll').onchange=e=>{dealsAll=e.target.checked;renderDeals();};
  if($('#dealsPlan')) $('#dealsPlan').onclick=()=>{ state.preferDeals=true; save(); renderSettings(); document.querySelector('nav button[data-tab=plan]').click(); run(); };
}

/* ================= install prompt (second visit on, until dismissed) ================= */
(()=>{ const n=(+localStorage.getItem('sd_visits')||0)+1; localStorage.setItem('sd_visits',n);
  window.addEventListener('beforeinstallprompt',e=>{ e.preventDefault(); if(n<2||localStorage.getItem('sd_noinstall')) return;
    const bar=$('#installBar'); bar.innerHTML=`<span>${ico('sparkle')}</span><div><b>${t('installTitle')}</b><small>${t('installText')}</small></div><button class="btn small" id="instYes">${t('installBtn')}</button><button class="x" id="instNo" aria-label="${esc(t('dismiss'))}">✕</button>`;
    bar.hidden=false;
    $('#instYes').onclick=async()=>{ bar.hidden=true; e.prompt(); try{ await e.userChoice; }catch(_){ } localStorage.setItem('sd_noinstall','1'); };
    $('#instNo').onclick=()=>{ bar.hidden=true; localStorage.setItem('sd_noinstall','1'); }; });
  window.addEventListener('appinstalled',()=>{ hit('install'); $('#installBar').hidden=true; localStorage.setItem('sd_noinstall','1'); }); })();
/* ================= offline app + analytics ================= */
if('serviceWorker' in navigator && (location.protocol==='https:'||['localhost','127.0.0.1'].includes(location.hostname)))
  window.addEventListener('load',()=>navigator.serviceWorker.register('sw.js').catch(()=>{}));
if(CF_ANALYTICS_TOKEN){ const sc=document.createElement('script'); sc.defer=true; sc.src='https://static.cloudflareinsights.com/beacon.min.js';
  sc.setAttribute('data-cf-beacon',JSON.stringify({token:CF_ANALYTICS_TOKEN})); document.head.appendChild(sc); }

