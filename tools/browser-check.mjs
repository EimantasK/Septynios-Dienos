// End-to-end and accessibility checks in a real browser: node tools/browser-check.mjs
// Serves ./site on a local port (with stand-ins for the worker's /api), drives headless Chrome or Edge through the
// DevTools protocol and checks what visitors do most: make a plan, change people, use the shopping list in the shop,
// share it, bigger text, phone width, printing at 150 %, and the static pages. Accessibility: axe-core when it is
// installed (npm install --no-save axe-core, as the GitHub check does), otherwise a smaller built-in set of checks.
// Plain Node 22+ (it has WebSocket built in), no packages needed. Set CHROME_PATH to pick a browser.
import { createServer } from 'node:http';
import { readFileSync, existsSync, mkdtempSync, writeFileSync, rmSync, statSync } from 'node:fs';
import { join, dirname, extname } from 'node:path';
import { tmpdir } from 'node:os';
import { spawn } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const SITE = join(ROOT, 'site');
const sleep = ms => new Promise(r => setTimeout(r, ms));
const results = [];
const check = (ok, name, detail = '') => { results.push({ ok, name, detail }); console.log(`${ok ? 'ok  ' : 'FAIL'} ${name}${detail && !ok ? ': ' + detail : ''}`); };

/* ---------- the site, with stand-ins for /api ---------- */
const TYPES = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.json': 'application/json', '.css': 'text/css', '.svg': 'image/svg+xml',
  '.png': 'image/png', '.jpg': 'image/jpeg', '.woff2': 'font/woff2', '.webmanifest': 'application/manifest+json', '.txt': 'text/plain' };
const lists = new Map(), apiLog = [];
const server = createServer((req, res) => {
  const url = new URL(req.url, 'http://x'), p = decodeURIComponent(url.pathname);
  if (p.startsWith('/api/')) {
    let body = ''; req.on('data', c => body += c); req.on('end', () => {
      apiLog.push(`${req.method} ${p}`);
      const send = (code, obj) => { res.writeHead(code, { 'content-type': 'application/json' }); res.end(obj == null ? '' : JSON.stringify(obj)); };
      const room = p.match(/^\/api\/list\/([\w-]{16,32})$/);
      if (p === '/api/hit') return send(204);
      if (p === '/api/feedback' && req.method === 'POST') return send(200, { ok: true });
      if (room && req.method === 'PUT') { lists.set(room[1], JSON.parse(body || '{}')); return send(200, { ok: true }); }
      if (room && req.method === 'GET') return lists.has(room[1]) ? send(200, lists.get(room[1])) : send(404, { error: 'not found' });
      if (room && req.method === 'DELETE') { lists.delete(room[1]); return send(200, { ok: true }); }
      return send(404, { error: 'not found' });
    }); return;
  }
  const tries = p.endsWith('/') ? [p + 'index.html'] : [p, p + '.html'];
  for (const t of tries) {
    const f = join(SITE, t);
    if (f.startsWith(SITE) && existsSync(f) && statSync(f).isFile()) {
      res.writeHead(200, { 'content-type': TYPES[extname(f)] || 'application/octet-stream', 'cache-control': 'no-store' });
      return res.end(readFileSync(f));
    }
  }
  res.writeHead(404, { 'content-type': 'text/html' }); res.end(readFileSync(join(SITE, '404.html')));
});
await new Promise(r => server.listen(0, '127.0.0.1', r));
const BASE = `http://127.0.0.1:${server.address().port}`;

/* ---------- the browser, through the DevTools protocol ---------- */
function findBrowser() {
  const c = [process.env.CHROME_PATH, '/usr/bin/google-chrome', '/usr/bin/google-chrome-stable', '/usr/bin/chromium', '/usr/bin/chromium-browser',
    'C:/Program Files/Google/Chrome/Application/chrome.exe', 'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe',
    '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'];
  return c.find(x => x && existsSync(x));
}
const exe = findBrowser();
if (!exe) { console.error('No Chrome or Edge found: set CHROME_PATH'); process.exit(2); }
const prof = mkdtempSync(join(tmpdir(), 'sd-browser-'));
const browser = spawn(exe, ['--headless=new', '--remote-debugging-port=0', `--user-data-dir=${prof}`, '--no-first-run', '--no-default-browser-check',
  '--disable-gpu', '--no-sandbox', '--disable-extensions', '--hide-scrollbars', 'about:blank'], { stdio: 'ignore' });
let port, wsPath, closed = false;
browser.on('exit', () => { closed = true; }); browser.on('error', () => { closed = true; });
for (let i = 0; i < 300 && !wsPath && !closed; i++) {      // up to 30 s: a fresh CI machine can be slow to start Chrome
  await sleep(100);
  try { const [p, w] = readFileSync(join(prof, 'DevToolsActivePort'), 'utf8').trim().split('\n');
    if (/^\d+$/.test(p) && /^\/devtools\//.test(w || '')) [port, wsPath] = [p, w]; } catch (e) { /* not written yet */ }
}
if (!wsPath) { console.error(`${exe} ${closed ? 'closed before it was ready' : 'did not start within 30 s'}`); process.exit(2); }
const ws = new WebSocket(`ws://127.0.0.1:${port}${wsPath}`);
await new Promise((ok, no) => { ws.onopen = ok; ws.onerror = no; });
let seq = 0; const waiting = new Map(), listeners = [];
ws.onmessage = e => {
  const m = JSON.parse(e.data);
  if (m.id && waiting.has(m.id)) { const w = waiting.get(m.id); waiting.delete(m.id); m.error ? w.no(new Error(m.error.message)) : w.ok(m.result); }
  else for (const l of listeners) l(m);
};
const cdp = (method, params = {}, sessionId) => new Promise((ok, no) => { const id = ++seq; waiting.set(id, { ok, no }); ws.send(JSON.stringify({ id, method, params, sessionId })); });
const { targetId } = await cdp('Target.createTarget', { url: 'about:blank' });
const { sessionId } = await cdp('Target.attachToTarget', { targetId, flatten: true });
const S = (m, p) => cdp(m, p, sessionId);
const problems = [];
listeners.push(m => {
  if (m.sessionId !== sessionId) return;
  if (m.method === 'Runtime.exceptionThrown') problems.push('exception: ' + (m.params.exceptionDetails.exception?.description || m.params.exceptionDetails.text).split('\n')[0]);
  if (m.method === 'Runtime.consoleAPICalled' && m.params.type === 'error') problems.push('console: ' + m.params.args.map(a => a.value ?? a.description).join(' '));
  if (m.method === 'Log.entryAdded' && m.params.entry.level === 'error' && !/favicon|serviceWorker|service worker/i.test(m.params.entry.text)) problems.push('log: ' + m.params.entry.text + ' ' + (m.params.entry.url || ''));
});
await S('Runtime.enable'); await S('Page.enable'); await S('Log.enable');
const js = async expr => { const r = await S('Runtime.evaluate', { expression: expr, awaitPromise: true, returnByValue: true });
  if (r.exceptionDetails) throw new Error(r.exceptionDetails.exception?.description || r.exceptionDetails.text); return r.result.value; };
const until = async (expr, ms = 15000) => { const t = Date.now(); while (Date.now() - t < ms) { try { if (await js(expr)) return true; } catch (e) { /* page still loading */ } await sleep(150); } return false; };
async function open(path) { problems.length = 0; await S('Page.navigate', { url: BASE + path }); await until('document.readyState==="complete"'); await sleep(300); }
const size = (w, h, mobile) => S('Emulation.setDeviceMetricsOverride', { width: w, height: h, deviceScaleFactor: mobile ? 2 : 1, mobile: !!mobile });
const noErrors = name => check(!problems.length, name + ': no errors in the console', problems.slice(0, 5).join(' | '));

/* ---------- accessibility ---------- */
let axeSrc = null;
for (const p of [join(ROOT, 'node_modules', 'axe-core', 'axe.min.js'), process.env.AXE_PATH]) if (p && existsSync(p)) { axeSrc = readFileSync(p, 'utf8'); break; }
const BUILTIN = `(() => { const out = [], name = el => (el.getAttribute('aria-label') || el.getAttribute('title') || el.textContent || '').trim() ||
    [...(el.getAttribute('aria-labelledby') || '').split(' ')].map(id => (document.getElementById(id) || {}).textContent || '').join('').trim() || (el.querySelector('img[alt]') || {}).alt || '';
  const shown = el => el.getClientRects().length > 0;
  if (!document.documentElement.lang) out.push('the page has no language (html lang)');
  for (const i of document.querySelectorAll('img')) if (!i.hasAttribute('alt')) out.push('image without alt: ' + i.src.slice(-60));
  for (const b of document.querySelectorAll('button, a[href], [role=button]')) if (shown(b) && !name(b)) out.push('control without a name: ' + b.outerHTML.slice(0, 90));
  for (const f of document.querySelectorAll('input:not([type=hidden]), select, textarea')) {
    if (!shown(f)) continue;
    const ok = f.getAttribute('aria-label') || f.getAttribute('aria-labelledby') || f.closest('label') || (f.id && document.querySelector('label[for="' + CSS.escape(f.id) + '"]')) || f.title;
    if (!ok) out.push('form field without a label: ' + f.outerHTML.slice(0, 90)); }
  const ids = {}; for (const e of document.querySelectorAll('[id]')) ids[e.id] = (ids[e.id] || 0) + 1;
  for (const k in ids) if (ids[k] > 1) out.push('id used ' + ids[k] + ' times: ' + k);
  let last = 0; for (const h of document.querySelectorAll('h1,h2,h3,h4,h5,h6')) { if (!shown(h)) continue; const n = +h.tagName[1]; if (last && n > last + 1) out.push('heading jumps from h' + last + ' to h' + n + ': ' + h.textContent.trim().slice(0, 40)); last = n; }
  const one = e => e.tagName.toLowerCase() + (e.id ? '#' + e.id : '') + (typeof e.className === 'string' && e.className.trim() ? '.' + e.className.trim().split(/\\s+/).slice(0, 2).join('.') : '');
  const sel = el => (el.parentElement ? one(el.parentElement) + ' > ' : '') + one(el);
  // dialogs need a name (axe: aria-dialog-name)
  for (const d of document.querySelectorAll('[role=dialog],[role=alertdialog],dialog')) {
    const by = (d.getAttribute('aria-labelledby') || '').split(' ').map(id => document.getElementById(id)).filter(Boolean);
    if (shown(d) && !(d.getAttribute('aria-label') || by.some(e => e.textContent.trim()) || d.title)) out.push('dialog without a name: ' + one(d)); }
  // nothing you can press inside something else you can press (axe: nested-interactive)
  const FOC = 'a[href],button,input:not([type=hidden]),select,textarea,[tabindex]:not([tabindex="-1"])';
  for (const c of document.querySelectorAll('button,a[href],[role=button],[role=checkbox],[role=switch],[role=tab],[role=option],[role=radio],[role=link]'))
    if (shown(c) && [...c.querySelectorAll(FOC)].some(shown)) out.push('a control inside a control: ' + sel(c));
  // a name set with aria-label must include the words you see (axe: label-content-name-mismatch)
  const cur = s => (s || '').toLowerCase().replace(/[\\p{P}\\p{S}]/gu, '').replace(/\\s+/g, ' ').trim();
  const seen = el => { let t = ''; for (const n of el.childNodes) {
    if (n.nodeType === 3) t += n.nodeValue;
    else if (n.nodeType === 1 && n.getAttribute('aria-hidden') !== 'true' && !/^(svg|img)$/i.test(n.tagName) && getComputedStyle(n).display !== 'none') t += ' ' + seen(n) + ' '; } return t; };
  for (const c of document.querySelectorAll('a[href][aria-label],button[aria-label],[role=button][aria-label],[role=link][aria-label],a[href][aria-labelledby],button[aria-labelledby]')) {
    if (!shown(c)) continue;
    const v = cur(seen(c)); if (v.replace(/ /g, '').length < 2) continue;
    const n = cur(c.getAttribute('aria-label') || (c.getAttribute('aria-labelledby') || '').split(' ').map(id => (document.getElementById(id) || {}).textContent || '').join(' '));
    if (!n.includes(v)) out.push('the name "' + n.slice(0, 50) + '" does not contain the visible text "' + v.slice(0, 50) + '": ' + sel(c)); }
  // text contrast (axe: color-contrast): 4.5:1, or 3:1 for large text; text over pictures is skipped
  const rgba = s => { const m = /rgba?\\(([^)]+)\\)/.exec(s); if (!m) return null; const p = m[1].split(/[ ,\\/]+/).filter(Boolean).map(parseFloat); return [p[0], p[1], p[2], p.length > 3 ? p[3] : 1]; };
  const over = (t, b) => { const a = t[3] + b[3] * (1 - t[3]); return a ? [0, 1, 2].map(i => (t[i] * t[3] + b[i] * b[3] * (1 - t[3])) / a).concat(a) : [0, 0, 0, 0]; };
  const lum = c => { const f = v => { v /= 255; return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4); }; return 0.2126 * f(c[0]) + 0.7152 * f(c[1]) + 0.0722 * f(c[2]); };
  const back = el => { let c = [0, 0, 0, 0]; for (let e = el; e; e = e.parentElement) { const cs = getComputedStyle(e);
    if (cs.backgroundImage !== 'none') return null; const b = rgba(cs.backgroundColor); if (b && b[3] > 0) { c = over(c, b); if (c[3] > 0.999) return c; } } return over(c, [255, 255, 255, 1]); };
  const low = {};
  for (const el of document.querySelectorAll('body *')) {
    if (/^(script|style|noscript|svg|title|option|textarea)$/i.test(el.tagName) || !shown(el)) continue;
    const text = [...el.childNodes].filter(n => n.nodeType === 3).map(n => n.nodeValue).join('').trim(); if (!text) continue;
    const cs = getComputedStyle(el), r = el.getBoundingClientRect();
    if (cs.visibility !== 'visible' || r.width <= 1 || r.height <= 1 || el.closest(':disabled,[aria-disabled=true]')) continue;
    let op = 1; for (let e = el; e; e = e.parentElement) op *= parseFloat(getComputedStyle(e).opacity); if (op < 0.1) continue;
    const fg = rgba(cs.color), bg = back(el); if (!fg || !bg) continue;
    const f = over([fg[0], fg[1], fg[2], fg[3] * op], bg), l1 = lum(f), l2 = lum(bg), ratio = (Math.max(l1, l2) + 0.05) / (Math.min(l1, l2) + 0.05);
    const px = parseFloat(cs.fontSize), need = px >= 24 || (px >= 18.66 && (parseInt(cs.fontWeight) || 400) >= 700) ? 3 : 4.5;
    if (ratio < need) { const k = sel(el) + ' ' + cs.color + ' on ' + bg.slice(0, 3).map(Math.round).join(',');
      (low[k] = low[k] || { n: 0, ratio, need, text }).n++; } }
  for (const k in low) out.push('low contrast ' + low[k].ratio.toFixed(2) + ':1 (needs ' + low[k].need + ') ×' + low[k].n + ': ' + k + ' "' + low[k].text.slice(0, 30) + '"');
  return out; })()`;
// The browser otherwise follows the computer's light or dark setting, so both are set on purpose.
const scheme = value => S('Emulation.setEmulatedMedia', { features: [{ name: 'prefers-color-scheme', value }] });
async function a11y(name) {
  for (const mode of ['light', 'dark']) {
    await scheme(mode); await sleep(450);                     // colours fade for up to .2 s after the switch
    const nm = mode === 'dark' ? name + ' (dark mode)' : name;
    if (axeSrc) {
      await js(axeSrc + ';1');
      const v = await js(`axe.run(document, { resultTypes: ['violations'] }).then(r => r.violations.map(v => ({ id: v.id, impact: v.impact, n: v.nodes.length, help: v.help, at: v.nodes[0] && v.nodes[0].target.join(' ') })))`);
      const bad = v.filter(x => x.impact === 'serious' || x.impact === 'critical');
      for (const x of v.filter(x => !bad.includes(x))) console.log(`     note (${x.impact}) ${nm}: ${x.id} ×${x.n} – ${x.help}`);
      check(!bad.length, `${nm}: accessibility (axe-core, serious and critical)`, bad.map(x => `${x.id} ×${x.n} (${x.help}) at ${x.at}`).join(' | '));
    } else {
      const v = await js(BUILTIN);
      check(!v.length, `${nm}: accessibility (built-in checks; install axe-core for the full set)`, process.env.A11Y_ALL ? v.join('\n       ') : v.slice(0, 8).join(' | '));
    }
  }
  await scheme('light');
}

/* ---------- the checks ---------- */
try {
  await scheme('light'); await size(1280, 900);
  await open('/');
  await until(`document.querySelectorAll('#results .dcard').length >= 7`);
  check(await js(`document.querySelectorAll('#results .dcard').length`) === 7, 'planner: a 7-day plan appears by itself');
  check(/€/.test(await js(`(document.querySelector('.keys .stat.till .v') || {}).textContent || ''`)), 'planner: the till total is shown');
  check(await js(`document.querySelectorAll('#shopCard h4.aisle').length > 1`), 'shopping list: grouped by aisle');
  noErrors('planner');
  await a11y('planner');

  // a "much cheaper" price flagged as a probable wrong product stays out of the total until it is confirmed
  check(await js(`(() => { const k = Object.keys(SCRAPED).find(x => Object.keys(SCRAPED[x]).length >= 2), [a, b] = Object.keys(SCRAPED[k]), orig = SCRAPED[k][a];
    SCRAPED[k][a] = { ...orig, price: 0.01, shelf: 0.01, loyalty: null, cardShelf: null, offer: null, alts: [], more: [], conf: 'check', reason: 'much cheaper than at the other stores' };
    const out = costFor({ [k]: I[k].pack }, [a, b]).lines[0].store; (corr.confirm[k] = corr.confirm[k] || []).push(orig.url);
    const kept = costFor({ [k]: I[k].pack }, [a, b]).lines[0].store; corr.confirm[k].pop(); SCRAPED[k][a] = orig; return out === b && kept === a; })()`), 'a doubtful "much cheaper" price is left out until confirmed');

  await js(`document.querySelector('[data-quick=people]').click()`);
  check(await until(`!document.querySelector('#qpop').hidden`, 3000), 'quick people picker opens');
  await js(`document.querySelector('#qpop [data-qstep=adults][data-d="1"]').click()`);
  check(await js(`state.adults`) === 2, 'quick people picker: one more adult');
  await a11y('planner with the people picker open');
  await js(`document.querySelector('#qGo').click()`);
  check(await until(`document.querySelector('#qpop').hidden && /2/.test(document.querySelector('.toolbar h2').textContent)`, 8000), 'a new plan for 2 adults');

  // a treat (dessert, sweets or crisps) every day when "Treat" is picked among the meals
  await js(`document.querySelector('#slotChips [data-v="t"]').click(); document.querySelector('#regen').click()`);
  check(await until(`[...document.querySelectorAll('#results .dcard')].length === 7 && [...document.querySelectorAll('#results .dcard')].every(c => c.querySelector('.meal[data-s="t"]'))`, 8000), 'treats: one a day when picked');
  check(await js(`[...document.querySelectorAll('#results .meal[data-s="t"] .sl')].every(e => /Skanėstas|Treat/.test(e.textContent))`), 'treats: labelled as treats');
  await js(`document.querySelector('#slotChips [data-v="t"]').click(); document.querySelector('#regen').click()`);
  check(await until(`!document.querySelector('#results .meal[data-s="t"]') && document.querySelectorAll('#results .dcard').length === 7`, 8000), 'treats: gone again when unpicked');

  // a treat only at weekends: Saturday and Sunday get one, the other days none
  const treatDays = v => `document.querySelector('#treatDays').value='${v}'; document.querySelector('#treatDays').dispatchEvent(new Event('change'));`;
  await js(`document.querySelector('#slotChips [data-v="t"]').click(); ${treatDays('weekend')} document.querySelector('#regen').click()`);
  check(await until(`state.plan && state.plan.grid.length === 7 && state.plan.grid.every((row, d) => ('t' in row) === [0, 6].includes(dayDate(d).getDay()))`, 8000), 'treats: at weekends only, when chosen');
  await js(`${treatDays('all')} document.querySelector('#slotChips [data-v="t"]').click(); 1`);

  // cooking twice a week: lunches and dinners from a few dishes, cooked on the first day of each block
  await js(`document.querySelector('#batchCook').click(); document.querySelector('#regen').click()`);
  check(await until(`state.plan && state.plan.batch && document.querySelectorAll('#results .meal.lo').length >= 8`, 8000), 'cook twice a week: most lunches and dinners come from a cooking session');
  check(await js(`new Set(state.plan.grid.flatMap(r => [r.l, r.d])).size <= 4`), 'cook twice a week: at most 4 different lunches and dinners');
  await js(`document.querySelector('#batchCook').click(); document.querySelector('#regen').click()`);
  await until(`state.plan && !state.plan.batch`, 8000);

  // recipe steps are a separate file, loaded the first time a recipe is opened
  await js(`document.querySelector('#results .meal:not(.lo) .mname').click()`);
  check(await until(`document.querySelectorAll('#modal ol.steps li').length > 0`, 5000), 'recipe steps load when a meal is opened');
  await js(`closeModal(); 1`);

  // recipe search ignores Lithuanian letters
  await js(`document.querySelector('nav [data-tab=recipes]').click(); document.querySelector('#recShow').value = 'all'; { const q = document.querySelector('#recSearch'); q.value = 'zemaiciu blyn'; q.dispatchEvent(new Event('input')); } 1`);
  check(await until(`!!document.querySelector('#recGrid .rec[data-rec="zemaiciublynai"]') && document.querySelectorAll('#recGrid .rec').length < 5`, 3000), 'recipe search ignores Lithuanian letters');
  await js(`{ const q = document.querySelector('#recSearch'); q.value = ''; q.dispatchEvent(new Event('input')); } document.querySelector('nav [data-tab=plan]').click(); 1`);

  await js(`document.querySelector('[data-shopmode]').click()`);
  check(await until(`document.querySelector('#shopMode').classList.contains('show')`, 3000), 'shopping mode opens');
  await js(`document.querySelector('#shopMode .sm-it').click()`);
  check(await js(`state.checked.size`) === 1, 'shopping mode: ticking an item');
  await a11y('shopping mode');
  await js(`document.querySelector('#smBack').click()`);
  check(await until(`!document.querySelector('#shopMode').classList.contains('show')`, 3000), 'shopping mode closes');
  await open('/?go=list');
  check(await until(`document.querySelector('#shopMode').classList.contains('show')`, 4000), "the installed app's shortcut opens the shopping list");
  await js(`document.querySelector('#smBack').click(); 1`);

  await js(`document.querySelector('#liveBtn').click()`);
  check(await until(`/\\/\\?list=/.test((document.querySelector('#liveUrl') || {}).value || '')`, 5000) && apiLog.some(x => /^PUT \/api\/list\//.test(x)), 'shared list: saved and its link shown');
  await a11y('shared list dialog');
  await js(`document.querySelector('#liveStop').click()`);
  check(await until(`!localStorage.getItem('sd_live')`, 3000) && apiLog.some(x => /^DELETE \/api\/list\//.test(x)), 'shared list: stopping deletes it');

  await js(`document.querySelector('#tsBtn').click()`);
  check(await js(`document.documentElement.classList.contains('ts1')`), 'text size: larger');
  await js(`document.querySelector('#tsBtn').click(); document.querySelector('#tsBtn').click()`);
  check(await js(`!/ts\\d/.test(document.documentElement.className)`), 'text size: back to normal after three taps');

  await js(`window.print = () => {}; printWeek(); 1`);
  await S('Emulation.setEmulatedMedia', { media: 'print' });
  const pdf = await S('Page.printToPDF', { scale: 1.5, printBackground: false, paperWidth: 8.27, paperHeight: 11.69 });
  const pdfFile = join(tmpdir(), 'septynios-dienos-print-150.pdf');
  writeFileSync(pdfFile, Buffer.from(pdf.data, 'base64'));
  const pages = (Buffer.from(pdf.data, 'base64').toString('latin1').match(/\/Type\s*\/Page[^s]/g) || []).length;
  check(pages >= 2 && pages <= 8, `printing at 150 %: ${pages} pages (${pdfFile})`);
  await S('Emulation.setEmulatedMedia', { media: '' });
  await js(`document.body.classList.remove('printsheet'); 1`);

  await size(375, 812, true);
  await open('/');
  await until(`document.querySelectorAll('#results .dcard').length >= 7`);
  check(await js(`document.documentElement.scrollWidth <= innerWidth + 1`), 'phone width: nothing sticks out sideways', String(await js(`document.documentElement.scrollWidth + ' > ' + innerWidth`)));
  await js(`localStorage.setItem('sd_text','2'); 1`); await open('/'); await until(`document.querySelectorAll('#results .dcard').length >= 7`);
  check(await js(`document.documentElement.classList.contains('ts2') && document.documentElement.scrollWidth <= innerWidth + 1`), 'phone width, largest text: nothing sticks out sideways');
  await js(`localStorage.removeItem('sd_text'); 1`);
  noErrors('planner on a phone');

  await size(1280, 900);
  for (const [path, ready, what] of [
    ['/receptai/barsciai', `document.querySelector('.cover img') && document.querySelector('.cover img').complete && document.querySelector('.cover img').naturalWidth > 0`, 'recipe page with its picture'],
    ['/produktai?sk=pienas', `document.querySelectorAll('.kr').length > 10`, 'all products page (dairy)'],
    ['/pigus-maistas', `document.querySelectorAll('.week tbody tr').length === 7`, 'cheap food page with a 7-day menu'],
    ['/apie', `/Apie/.test(document.querySelector('h1').textContent)`, 'about page'],
    ['/privatumas', `document.querySelectorAll('h2').length > 4`, 'privacy page'],
    ['/kainu-rinkimas', `document.querySelectorAll('.runs details').length > 0 && document.querySelector('.runs details[open] table') !== null`, 'price collection log'],
    ['/en/price-log', `document.documentElement.lang === 'en' && document.querySelectorAll('.runs details').length > 0`, 'price collection log in English'],
  ]) {
    await open(path);
    check(await until(ready, 10000), what);
    noErrors(what);
    await a11y(what);
  }
} catch (e) {
  check(false, 'the checks ran to the end', e.message);
} finally {
  try { await cdp('Browser.close'); } catch (e) { /* closing anyway */ }
  browser.kill(); server.close();
  await sleep(300); try { rmSync(prof, { recursive: true, force: true }); } catch (e) { /* Windows may still hold a file */ }
}
const bad = results.filter(r => !r.ok);
console.log(`\n${results.length - bad.length} of ${results.length} browser checks passed` + (axeSrc ? ' (with axe-core)' : ''));
process.exit(bad.length ? 1 : 0);
