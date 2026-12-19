// /produktai: every product of the shops, identical ones on one row. Data: /katalogas/*.json, written by catalogue.py.
(() => {
'use strict';
const $ = s => document.querySelector(s), root = $('#kat');
const SHOP = { maxima: ['Maxima', '#f47230', 'AČIŪ kortele'], rimi: ['Rimi', '#ee7fac', 'Mano Rimi kortele'], iki: ['IKI', '#00b894', 'IKI kortele'], lidl: ['Lidl', '#257de0', 'Lidl Plus'] };
const DEPT = { vaisiai: 'Vaisiai ir daržovės', pienas: 'Pieno produktai, kiaušiniai', mesa: 'Mėsa, žuvis, kulinarija', duona: 'Duona ir kepiniai', bakaleja: 'Bakalėja',
  saldytas: 'Šaldytas maistas', saldumynai: 'Saldumynai ir užkandžiai', kava: 'Kava ir arbata', gerimai: 'Gėrimai', kosmetika: 'Kosmetika ir higiena',
  buitine: 'Švaros prekės', vaikams: 'Vaikams', gyvunams: 'Gyvūnams' };
const PAGE = 40;
const esc = s => String(s).replace(/[&<>"']/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const eur = v => v.toFixed(2).replace('.', ',') + ' €';
const fold = s => s.toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '');
const date = d => d.slice(5).replace('-', '-');
const plural = (n, a, b, c) => n % 10 === 1 && n % 100 !== 11 ? a : n % 10 >= 2 && (n % 100 < 10 || n % 100 >= 20) ? b : c;
const settings = () => { try { return JSON.parse(localStorage.getItem('sd_settings')) || {}; } catch (e) { return {}; } };

let meta = null, shown = PAGE, token = 0;
const files = {}, today = new Date(Date.now() - new Date().getTimezoneOffset() * 6e4).toISOString().slice(0, 10);
const q0 = new URLSearchParams(location.search);
const st = { q: q0.get('q') || '', dept: DEPT[q0.get('sk')] ? q0.get('sk') : '', shops: Object.keys(SHOP), multi: q0.has('keliose'), deals: q0.has('akcijos'), cards: new Set(settings().cards || []), n: 1, sort: 'diff' };

// What q packs cost at the till: the same rules as till() in offers.py and tillCost() in app-core.js
const r2 = v => Math.round(v * 100 + 1e-7) / 100;
function till(q, e, card) {
  const one = card && e.c ? Math.min(e.p, e.c) : e.p, o = e.o;
  if (!o || (o.c && !card) || q < o.n) return r2(q * one);
  if (o.e != null) return r2(q * Math.min(one, o.e));
  const k = Math.floor(q / o.n); return r2(Math.min(q * one, k * o.t + (q - k * o.n) * one));
}
// the page may be open, or the file cached, after an offer's last day
function fresh(e) { if (!e.t || e.t >= today) return e; const x = { ...e, p: e.r || e.p }; if (e.r && e.u) x.u = [r2(e.u[0] * e.r / e.p), e.u[1]]; delete x.r; delete x.c; delete x.o; delete x.t; return x; }

async function load(d) {
  if (!files[d]) files[d] = fetch('/katalogas/' + d + '.json').then(r => { if (!r.ok) throw r.status; return r.json(); }).then(rows => rows.map(([name, s, similar]) => {
    for (const k in s) s[k] = fresh(s[k]);
    return { name, s, d, sim: !!similar, key: ' ' + fold(name + ' ' + Object.values(s).map(e => e.n || '').join(' ')).replace(/[^a-z0-9%]+/g, ' ') };
  })).catch(e => { delete files[d]; throw e; });
  return files[d];
}
const cost = (r, k) => till(st.n, r.s[k], st.cards.has(k));
const unit = (r, k) => { const e = r.s[k]; return e.u ? e.u[0] * cost(r, k) / st.n / e.p : null; };

function shops(r) { return st.shops.filter(k => r.s[k]).sort((a, b) => cost(r, a) - cost(r, b)); }
function select(rows) {
  const words = fold(st.q).replace(/[^a-z0-9%]+/g, ' ').trim().split(' ').filter(Boolean);
  const out = [];
  for (const r of rows) {
    if (!words.every(w => r.key.includes(' ' + w) || (w.length > 4 && r.key.includes(' ' + w.slice(0, -1))))) continue;
    const ks = shops(r); if (!ks.length || (st.multi && ks.length < 2)) continue;
    let deal = 0;
    for (const k of ks) { const e = r.s[k], was = (e.r || e.p), best = Math.min(e.p, e.c || 9e9, e.o ? (e.o.e != null ? e.o.e : e.o.t / e.o.n) : 9e9); deal = Math.max(deal, 1 - best / was); }
    if (st.deals && deal < 0.01) continue;
    out.push({ r, ks, deal, low: cost(r, ks[0]), diff: ks.length > 1 ? cost(r, ks[ks.length - 1]) - cost(r, ks[0]) : 0 });
  }
  const by = { diff: (a, b) => (b.ks.length > 1) - (a.ks.length > 1) || b.diff / b.low - a.diff / a.low, name: (a, b) => a.r.name.localeCompare(b.r.name, 'lt'),
    price: (a, b) => a.low - b.low, unit: (a, b) => (unit(a.r, a.ks[0]) || 9e9) - (unit(b.r, b.ks[0]) || 9e9), deal: (a, b) => b.deal - a.deal };
  // a search puts names that start with the words first
  const lead = x => words.length && x.r.key.startsWith(' ' + words[0]) ? 0 : 1;
  return out.sort((a, b) => (st.sort === 'diff' && words.length ? lead(a) - lead(b) : 0) || by[st.sort](a, b) || a.r.name.localeCompare(b.r.name, 'lt'));
}

function shopRow(r, k, best) {
  const e = r.s[k], has = st.cards.has(k), total = cost(r, k), per = unit(r, k), notes = [];
  if (e.r) notes.push(`<s>${eur(e.r * st.n)}</s>`);
  if (e.c) notes.push(`<span class="kc">${has ? 'su ' + SHOP[k][2] + '; be jos ' + eur(e.p) : 'su ' + SHOP[k][2] + ' ' + eur(e.c)}</span>`);
  if (e.o) { const each = e.o.e != null ? e.o.e : e.o.t / e.o.n, on = st.n >= e.o.n && (has || !e.o.c);
    notes.push(`<span class="ko ${on ? 'on' : ''}">${on ? '✓ ' : ''}${esc(e.o.x)}${e.o.c ? ' su ' + SHOP[k][2] : ''} · po ${eur(each)}</span>`); }
  if (e.t) notes.push('iki ' + date(e.t));
  if (e.d) notes.push('+ užstatas ' + eur(e.d * st.n));
  if (e.s) notes.push('kaina tikrinta ' + date(e.s));
  const url = /^https?:/.test(e.l) ? e.l : meta.link[k] + e.l;
  return `<li class="${best ? 'best' : ''}"><span class="ks" style="--c:${SHOP[k][1]}">${SHOP[k][0]}</span>
    <span class="kp"><b>${eur(total)}</b>${e.k ? '/kg' : ''}${per && !e.k ? ` <small>${eur(per)}/${e.u[1] === 'vnt' ? 'vnt.' : e.u[1]}</small>` : ''}</span>
    <span class="kn">${notes.join(' · ')}</span><a href="${esc(url)}" target="_blank" rel="noopener">${e.n ? esc(e.n) : 'Parduotuvėje'}<span class="sr"> – ${SHOP[k][0]}, atsidaro naujame skirtuke</span> <span aria-hidden="true">↗</span></a></li>`;
}
function rowHtml({ r, ks, diff, low }, i) {
  const sim = r.sim && ks.length > 1 ? `<p class="ksim">Panaši prekė: susieta pagal prekės ženklą ir kiekį, bet pavadinimai skiriasi – gali skirtis skonis ar rūšis.</p>` : '';
  return `<article class="kr"><header><h2>${esc(r.name)}</h2>${sim}<button type="button" class="kadd" data-add="${i}">+ Į sąrašą</button></header><ul>${ks.map((k, j) => shopRow(r, k, j === 0 && ks.length > 1 && diff > 0.004)).join('')}</ul>
    <div class="kfoot">${diff > 0.004 ? `<p class="kd">Skirtumas ${eur(diff)} (${Math.round(diff / low * 100)} %)</p>` : ''}<button type="button" class="krep" data-rep="${i}" aria-expanded="false">${sent.has(r.name) ? 'Pranešta ✓' : 'Klaida?'}</button></div></article>`;
}

// "Klaida?": a visitor tells us a row is wrong. The report goes to the suggestions inbox; product_fixes.py turns it into a fix.
const sent = new Set();
const link = (r, k) => /^https?:/.test(r.s[k].l) ? r.s[k].l : meta.link[k] + r.s[k].l;
const pkey = (r, k) => k + '|' + link(r, k);
function repForm(i) {
  const { r, ks } = current[i], one = ks.length === 1, id = 'kf' + i;
  const kinds = [...(one ? [] : [['same', 'Tai ne ta pati prekė']]), ['price', 'Kaina kitokia nei e. parduotuvėje'], ['size', 'Neteisingas kiekis ar pakuotė'], ['other', 'Kita']];
  return `<form class="kform" data-form="${i}" novalidate><fieldset><legend>Kas negerai?</legend>${kinds.map(([v, t]) => `<label><input type="radio" name="kind" value="${v}"> ${t}</label>`).join('')}</fieldset>
    ${one ? '' : `<fieldset><legend>Kurios parduotuvės prekė?</legend>${ks.map(k => `<label><input type="checkbox" name="shop" value="${k}"> ${SHOP[k][0]}</label>`).join('')}</fieldset>`}
    <label class="knote" for="${id}">Pastaba (nebūtina; jei neteisingas kiekis, parašykite teisingą, pvz. 330 ml)<input id="${id}" name="note" maxlength="300" autocomplete="off"></label>
    <div class="kbtns"><button type="submit" class="kadd">Siųsti</button><button type="button" class="krep" data-cancel="${i}">Atšaukti</button><span role="status"></span></div>
    <p class="hint">Siunčiamas tik prekės pavadinimas, nuorodos į parduotuves ir jūsų pastaba. Patikriname prieš taisydami.</p></form>`;
}
async function report(form) {
  const i = +form.dataset.form, { r, ks } = current[i], msg = form.querySelector('[role=status]');
  const kind = (form.querySelector('[name=kind]:checked') || {}).value;
  const picked = ks.length === 1 ? ks : [...form.querySelectorAll('[name=shop]:checked')].map(x => x.value);
  if (!kind) { msg.textContent = 'Pažymėkite, kas negerai.'; form.querySelector('[name=kind]').focus(); return; }
  if (!picked.length && kind !== 'other') { msg.textContent = 'Pažymėkite parduotuvę.'; form.querySelector('[name=shop]').focus(); return; }
  const note = form.note.value.trim().slice(0, 300), label = form.querySelector(`[value=${kind}]`).parentNode.textContent.trim();
  const fix = { name: r.name, kind, shops: picked.map(k => pkey(r, k)), row: ks.map(k => pkey(r, k)), note };
  const body = [`Produktas: ${r.name}`, `Problema: ${label}`, `Parduotuvės: ${picked.map(k => SHOP[k][0]).join(', ') || '—'}`, note ? `Pastaba: ${note}` : null,
    ...ks.map(k => `${SHOP[k][0]}: ${link(r, k)} (${eur(r.s[k].p)})`), '', '#fix ' + JSON.stringify(fix)].filter(x => x != null).join('\n');
  const btn = form.querySelector('[type=submit]'); btn.disabled = true; msg.textContent = 'Siunčiama…';
  try {
    const res = await fetch('/api/feedback', { method: 'POST', headers: { 'content-type': 'application/json' }, body: JSON.stringify({ subject: 'Produkto klaida: ' + r.name.slice(0, 150), body, lang: 'lt' }) });
    if (!res.ok) throw res.status;
    sent.add(r.name); const art = form.closest('.kr'), b = art.querySelector('[data-rep]');
    form.remove(); b.textContent = 'Pranešta ✓'; b.setAttribute('aria-expanded', 'false'); b.focus(); say('Ačiū! Pranešimą gavome.');
  } catch (e) { btn.disabled = false; msg.textContent = e === 429 ? 'Per daug pranešimų per valandą. Pabandykite vėliau.' : 'Nepavyko išsiųsti. Patikrinkite ryšį ir bandykite dar kartą.'; }
}

let current = [];
async function render(keep) {
  const my = ++token; if (!keep) shown = PAGE;
  document.querySelectorAll('[data-dept]').forEach(b => b.setAttribute('aria-pressed', String(b.dataset.dept === st.dept)));
  document.querySelectorAll('[data-shop]').forEach(b => b.setAttribute('aria-pressed', String(st.shops.includes(b.dataset.shop))));
  document.querySelectorAll('[data-card]').forEach(b => { b.checked = st.cards.has(b.dataset.card); });
  const u = new URLSearchParams(); if (st.q) u.set('q', st.q); if (st.dept) u.set('sk', st.dept); if (st.multi) u.set('keliose', ''); if (st.deals) u.set('akcijos', '');
  history.replaceState(null, '', location.pathname + (u + '' ? '?' + (u + '').replace(/=(?=&|$)/g, '') : ''));
  const list = $('#kList'), info = $('#kInfo');
  const need = st.dept ? [st.dept] : st.q.trim().length > 1 || st.deals || st.multi ? Object.keys(DEPT) : [];
  if (!need.length) { current = []; info.textContent = 'Pasirinkite skyrių arba ieškokite visame sąraše.'; list.innerHTML = ''; return; }
  if (need.some(d => !files[d])) info.textContent = 'Kraunama…';
  let rows;
  try { rows = (await Promise.all(need.map(load))).flat(); } catch (e) { if (my === token) { info.innerHTML = 'Nepavyko įkelti produktų. <button type="button" class="kadd" id="kRetry">Bandyti dar kartą</button>'; list.innerHTML = ''; } return; }
  if (my !== token) return;
  current = select(rows);
  const n = current.length;
  info.textContent = n ? `${n.toLocaleString('lt-LT')} ${plural(n, 'produktas', 'produktai', 'produktų')}${st.n > 1 ? ` · kainos perkant ${st.n}` : ''}` : 'Nieko nerasta. Pabandykite trumpesnį žodį arba išjunkite filtrus.';
  list.innerHTML = current.slice(0, shown).map(rowHtml).join('') + (n > shown ? `<button type="button" class="btnmore" id="kMore">Rodyti daugiau (${(n - shown).toLocaleString('lt-LT')})</button>` : '');
}

function say(m) { const s = $('#kSay'); s.textContent = m; s.classList.add('on'); clearTimeout(say.t); say.t = setTimeout(() => s.classList.remove('on'), 3500); }
function add(i) {                                       // into the planner's own items ("Mano prekės")
  const x = current[i], s = settings(), k = x.ks[0], own = s.ownItems = s.ownItems || [];
  if (own.some(o => o.n === x.r.name.slice(0, 80))) return say('Ši prekė jau jūsų sąraše');
  own.push({ id: Date.now().toString(36), n: x.r.name.slice(0, 80), q: `${st.n > 1 ? st.n + ' × · ' : ''}${SHOP[k][0]} ${eur(cost(x.r, k))}`.slice(0, 30) });
  localStorage.setItem('sd_settings', JSON.stringify(s)); say('Pridėta prie pirkinių sąrašo (Mano prekės)');
}

root.addEventListener('click', e => {
  const b = e.target.closest('button'); if (!b) return;
  if (b.dataset.dept != null) { st.dept = st.dept === b.dataset.dept ? '' : b.dataset.dept; render(); }
  else if (b.dataset.shop) { const k = b.dataset.shop, on = st.shops.includes(k); if (on && st.shops.length === 1) return; st.shops = Object.keys(SHOP).filter(x => x === k ? !on : st.shops.includes(x)); render(); }
  else if (b.dataset.add) add(+b.dataset.add);
  else if (b.dataset.rep) { const art = b.closest('.kr'), f = art.querySelector('.kform');
    if (f) { f.remove(); b.setAttribute('aria-expanded', 'false'); return; }
    art.insertAdjacentHTML('beforeend', repForm(+b.dataset.rep)); b.setAttribute('aria-expanded', 'true'); art.querySelector('.kform input').focus(); }
  else if (b.dataset.cancel) { const art = b.closest('.kr'); art.querySelector('.kform').remove(); const r = art.querySelector('[data-rep]'); r.setAttribute('aria-expanded', 'false'); r.focus(); }
  else if (b.id === 'kMore') { const at = shown; shown += PAGE; render(true).then(() => { const a = $('#kList').children[at]; if (a) { a.tabIndex = -1; a.focus({ preventScroll: true }); } }); }
  else if (b.id === 'kRetry') render();
});
root.addEventListener('submit', e => { if (e.target.matches('.kform')) { e.preventDefault(); report(e.target); } });
root.addEventListener('change', e => {
  const x = e.target;
  if (x.dataset.card) { x.checked ? st.cards.add(x.dataset.card) : st.cards.delete(x.dataset.card); render(); }
  if (x.id === 'kMulti') { st.multi = x.checked; render(); }
  if (x.id === 'kDeals') { st.deals = x.checked; if (st.deals) { st.sort = 'deal'; $('#kSort').value = 'deal'; } render(); }
  if (x.id === 'kSort') { st.sort = x.value; render(); }
  if (x.id === 'kQty') { st.n = +x.value; render(true); }
});
let wait; $('#kQ').addEventListener('input', e => { clearTimeout(wait); wait = setTimeout(() => { st.q = e.target.value; render(); }, 250); });

fetch('/katalogas/index.json').then(r => r.json()).then(m => {
  meta = m;
  $('#kDepts').innerHTML = m.cats.filter(c => c[1]).map(([d, n]) => `<button type="button" data-dept="${d}" aria-pressed="false">${DEPT[d]} <small>${n.toLocaleString('lt-LT')}</small></button>`).join('');
  $('#kShops').innerHTML = Object.keys(SHOP).filter(k => m.shops[k] && m.shops[k].count).map(k => `<button type="button" data-shop="${k}" aria-pressed="true">${SHOP[k][0]}</button>`).join('');
  $('#kWhen').textContent = `Atnaujinta ${m.generated}. ` + Object.keys(SHOP).filter(k => m.shops[k] && m.shops[k].count).map(k => `${SHOP[k][0]}: ${m.shops[k].count.toLocaleString('lt-LT')}`).join(' · ') + `. Tas pats produktas keliose parduotuvėse: ${m.matched.toLocaleString('lt-LT')}.`;
  $('#kQ').value = st.q; $('#kMulti').checked = st.multi; $('#kDeals').checked = st.deals;
  render();
}).catch(() => { $('#kInfo').textContent = 'Nepavyko įkelti produktų sąrašo. Pabandykite atnaujinti puslapį.'; });
})();
