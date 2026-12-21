// Pictures of the planner for its install screen (manifest.webmanifest "screenshots"): node tools/screenshots.mjs
// Opens the planner in headless Chrome or Edge, in Lithuanian, lets it make a plan for two, and saves
// site/screenshots/plan-phone.png and list-phone.png (1080 × 1920) and plan-wide.png (1920 × 1080).
// Run it again after a visible change to the planner. Plain Node 22+, no packages. Set CHROME_PATH to pick a browser.
import { createServer } from 'node:http';
import { readFileSync, existsSync, mkdtempSync, writeFileSync, rmSync, statSync, mkdirSync } from 'node:fs';
import { join, dirname, extname } from 'node:path';
import { tmpdir } from 'node:os';
import { spawn } from 'node:child_process';
import { fileURLToPath } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..'), SITE = join(ROOT, 'site'), OUT = join(SITE, 'screenshots');
const sleep = ms => new Promise(r => setTimeout(r, ms));
const TYPES = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript', '.svg': 'image/svg+xml', '.png': 'image/png', '.woff2': 'font/woff2', '.webmanifest': 'application/manifest+json' };
const server = createServer((req, res) => {
  const p = decodeURIComponent(new URL(req.url, 'http://x').pathname);
  if (p.startsWith('/api/')) { res.writeHead(204); return res.end(); }
  for (const t of p.endsWith('/') ? [p + 'index.html'] : [p, p + '.html']) {
    const f = join(SITE, t);
    if (f.startsWith(SITE) && existsSync(f) && statSync(f).isFile()) { res.writeHead(200, { 'content-type': TYPES[extname(f)] || 'application/octet-stream' }); return res.end(readFileSync(f)); }
  }
  res.writeHead(404); res.end();
});
await new Promise(r => server.listen(0, '127.0.0.1', r));
const BASE = `http://127.0.0.1:${server.address().port}`;

const exe = [process.env.CHROME_PATH, '/usr/bin/google-chrome', '/usr/bin/chromium', 'C:/Program Files/Google/Chrome/Application/chrome.exe',
  'C:/Program Files (x86)/Microsoft/Edge/Application/msedge.exe', '/Applications/Google Chrome.app/Contents/MacOS/Google Chrome'].find(x => x && existsSync(x));
if (!exe) { console.error('No Chrome or Edge found: set CHROME_PATH'); process.exit(2); }
const prof = mkdtempSync(join(tmpdir(), 'sd-shots-'));
const browser = spawn(exe, ['--headless=new', '--remote-debugging-port=0', `--user-data-dir=${prof}`, '--no-first-run', '--disable-gpu', '--hide-scrollbars', '--lang=lt', 'about:blank'], { stdio: 'ignore' });
let port, wsPath;
for (let i = 0; i < 300 && !wsPath; i++) {
  await sleep(100);
  try { const [p, w] = readFileSync(join(prof, 'DevToolsActivePort'), 'utf8').trim().split('\n'); if (/^\d+$/.test(p) && w) [port, wsPath] = [p, w]; } catch (e) { /* not yet */ }
}
const ws = new WebSocket(`ws://127.0.0.1:${port}${wsPath}`);
await new Promise((ok, no) => { ws.onopen = ok; ws.onerror = no; });
let seq = 0; const waiting = new Map();
ws.onmessage = e => { const m = JSON.parse(e.data); if (m.id && waiting.has(m.id)) { const w = waiting.get(m.id); waiting.delete(m.id); m.error ? w.no(new Error(m.error.message)) : w.ok(m.result); } };
const cdp = (method, params = {}, sessionId) => new Promise((ok, no) => { const id = ++seq; waiting.set(id, { ok, no }); ws.send(JSON.stringify({ id, method, params, sessionId })); });
const { targetId } = await cdp('Target.createTarget', { url: 'about:blank' });
const { sessionId } = await cdp('Target.attachToTarget', { targetId, flatten: true });
const S = (m, p) => cdp(m, p, sessionId);
const js = async e => (await S('Runtime.evaluate', { expression: e, awaitPromise: true, returnByValue: true })).result.value;
const until = async (e, ms = 15000) => { const t = Date.now(); while (Date.now() - t < ms) { try { if (await js(e)) return true; } catch (x) { /* loading */ } await sleep(150); } return false; };
const shot = async name => { await sleep(600); const { data } = await S('Page.captureScreenshot', { format: 'png' }); writeFileSync(join(OUT, name), Buffer.from(data, 'base64')); console.log('saved site/screenshots/' + name); };

try {
  mkdirSync(OUT, { recursive: true });
  await S('Page.enable'); await S('Runtime.enable');
  await S('Emulation.setEmulatedMedia', { features: [{ name: 'prefers-color-scheme', value: 'light' }] });
  // a phone: 432 × 768 CSS pixels at 2.5 = 1080 × 1920
  await S('Emulation.setDeviceMetricsOverride', { width: 432, height: 768, deviceScaleFactor: 2.5, mobile: true });
  await S('Page.navigate', { url: BASE + '/' }); await until('document.readyState === "complete"');
  await js(`localStorage.clear(); localStorage.setItem('sd_lang', 'lt'); localStorage.setItem('sd_intro', '1'); localStorage.setItem('sd_new2', '1');
    localStorage.setItem('sd_settings', JSON.stringify({ adults: 2, budget: 70, slots: ['b', 'l', 'd'] })); 1`);
  await S('Page.navigate', { url: BASE + '/' }); await until(`document.querySelectorAll('#results .dcard').length >= 7`);
  await js(`document.querySelector('#results').scrollIntoView(); 1`); await shot('plan-phone.png');
  await js(`document.querySelector('[data-shopmode]').click(); 1`); await until(`document.querySelector('#shopMode').classList.contains('show')`);
  await shot('list-phone.png');
  // a computer: 1280 × 720 at 1.5 = 1920 × 1080
  await S('Emulation.setDeviceMetricsOverride', { width: 1280, height: 720, deviceScaleFactor: 1.5, mobile: false });
  await S('Page.navigate', { url: BASE + '/' }); await until(`document.querySelectorAll('#results .dcard').length >= 7`);
  await js(`document.querySelector('#results').scrollIntoView(); 1`); await shot('plan-wide.png');
} finally {
  ws.close(); browser.kill(); server.close();
  await sleep(300); try { rmSync(prof, { recursive: true, force: true }); } catch (e) { /* the browser may still hold it */ }
}
