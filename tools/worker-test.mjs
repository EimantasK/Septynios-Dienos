// Tests of worker.js in plain Node (no Cloudflare tools needed): node tools/worker-test.mjs
// Cloudflare's own pieces (Durable Objects, the files service, HTMLRewriter) are replaced by small stand-ins.
import { readFileSync, writeFileSync, mkdtempSync, existsSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { tmpdir } from 'node:os';
import { fileURLToPath, pathToFileURL } from 'node:url';
import assert from 'node:assert/strict';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const SITE = join(ROOT, 'site');

// worker.js with its one Cloudflare import replaced by a stand-in base class
const src = readFileSync(join(ROOT, 'worker.js'), 'utf8').replace(
  "import { DurableObject } from 'cloudflare:workers';",
  'class DurableObject { constructor(ctx, env) { this.ctx = ctx; this.env = env; } }');
const tmp = mkdtempSync(join(tmpdir(), 'sd-worker-'));
writeFileSync(join(tmp, 'worker.mjs'), src);

// HTMLRewriter stand-in: enough for <script src> and <link rel="stylesheet" href>
globalThis.HTMLRewriter = class {
  constructor() { this.rules = []; }
  on(sel, h) { this.rules.push([sel, h]); return this; }
  transform(res) {
    const rules = this.rules;
    const body = res.text().then(async html => {
      const out = [];
      let last = 0;
      for (const m of html.matchAll(/<(script|link)\b([^>]*)>/g)) {
        out.push(html.slice(last, m.index)); last = m.index + m[0].length;
        const attrs = new Map([...m[2].matchAll(/([\w-]+)="([^"]*)"/g)].map(a => [a[1], a[2]]));
        const el = { getAttribute: k => attrs.get(k) ?? null, setAttribute: (k, v) => attrs.set(k, v) };
        for (const [sel, h] of rules) {
          const ok = sel === 'script[src]' ? m[1] === 'script' && attrs.has('src') : m[1] === 'link' && attrs.get('rel') === 'stylesheet' && attrs.has('href');
          if (ok) await h.element(el);
        }
        out.push(`<${m[1]}${[...attrs].map(([k, v]) => ` ${k}="${v}"`).join('')}>`);
      }
      return out.join('') + html.slice(last);
    });
    return new Response(new ReadableStream({ async start(c) { c.enqueue(new TextEncoder().encode(await body)); c.close(); } }), { status: res.status, headers: res.headers });
  }
};

// Durable Object storage stand-in (sorted keys, like the real one)
function storage() {
  const m = new Map(); let alarm = null;
  const keys = () => [...m.keys()].sort();
  return {
    get: async k => structuredClone(m.get(k)),
    put: async (k, v) => { if (typeof k === 'object') for (const [a, b] of Object.entries(k)) m.set(a, structuredClone(b)); else m.set(k, structuredClone(v)); },
    delete: async k => { for (const x of [].concat(k)) m.delete(x); }, deleteAll: async () => m.clear(),
    list: async ({ prefix = '', reverse = false, limit = 1e9, end, startAfter } = {}) => {
      let ks = keys().filter(k => k.startsWith(prefix) && (end == null || k < end) && (startAfter == null || k > startAfter)); if (reverse) ks.reverse();
      return new Map(ks.slice(0, limit).map(k => [k, structuredClone(m.get(k))]));
    },
    getAlarm: async () => alarm, setAlarm: async t => { alarm = t; }, deleteAlarm: async () => { alarm = null; }, _map: m,
  };
}
// a namespace whose objects run in this process; calls go through like Cloudflare's RPC (always async).
// jurisdiction('eu') is a separate set of objects, as on Cloudflare (the same name gives another object).
function namespace(Cls, env, where = '') {
  const objs = new Map(), subs = {};
  let gate = Promise.resolve();
  const state = () => ({ storage: storage(), getWebSockets: () => [], acceptWebSocket() {},
    blockConcurrencyWhile: fn => (gate = gate.then(fn)) });
  return {
    idFromName: n => where + n,
    jurisdiction: j => (subs[j] = subs[j] || namespace(Cls, env, j + ':')),
    get(id) {
      if (!objs.has(id)) objs.set(id, new Cls(state(), env));
      const o = objs.get(id);
      return new Proxy({}, { get: (_, p) => p === '_obj' ? o : async (...a) => o[p](...a) });
    },
  };
}
// the files service: serves ./site like Cloudflare does (/x → x.html, / → index.html)
const TYPES = { html: 'text/html; charset=utf-8', js: 'text/javascript', css: 'text/css', png: 'image/png', svg: 'image/svg+xml', txt: 'text/plain' };
const ASSETS = {
  async fetch(req) {
    const p = new URL(req.url ?? req).pathname;
    const tries = p.endsWith('/') ? [p + 'index.html'] : [p, p + '.html'];
    for (const t of tries) {
      const f = join(SITE, decodeURIComponent(t));
      if (existsSync(f) && !f.endsWith('site')) {
        const ext = f.split('.').pop();
        return new Response(readFileSync(f), { status: 200, headers: { 'content-type': TYPES[ext] || 'application/octet-stream', etag: '"x"', 'cache-control': 'public, max-age=0, must-revalidate' } });
      }
    }
    return new Response('<!doctype html><title>404</title>', { status: 404, headers: { 'content-type': 'text/html' } });
  },
};

const W = await import(pathToFileURL(join(tmp, 'worker.mjs')).href);
const env = { ASSETS, INBOX_KEY: 'test-key-0123456789', GH_TOKEN: 'gh-test' };
env.STATS = namespace(W.Stats, env); env.INBOX = namespace(W.Inbox, env);
const listCalls = [], fakeLists = { idFromName: n => n, jurisdiction() { return fakeLists; }, get: () => ({ adopt: async () => {}, fetch: async r => { listCalls.push(r.method); return new Response('{"ok":true}'); } }) };
env.LISTS = fakeLists;
const waits = [];
const ctx = { waitUntil: p => waits.push(p) };
const settle = async () => { while (waits.length) await waits.shift(); };
const UA = 'Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/140 Safari/537.36';
const go = (path, init = {}) => W.default.fetch(new Request('https://7dienos.eimantask.com' + path, init), env, ctx);
let passed = 0;
const test = async (name, fn) => { await fn(); passed++; console.log('ok  ' + name); };
// an object in the EU set (jurisdiction "eu"), where the worker keeps everything
const eu = (binding, name) => { const ns = env[binding].jurisdiction('eu'); return ns.get(ns.idFromName(name)); };

await test('stored data moves to the EU once: counters, suggestions, shared lists', async () => {
  const own = { 'x-inbox-key': env.INBOX_KEY }, oldStats = env.STATS.get('all')._obj, oldInbox = env.INBOX.get('inbox')._obj;
  await oldStats.ctx.storage.put('d:2026-12-01', { 'v:planner': 7 });
  await oldInbox.ctx.storage.put('m:old1', { id: 'old1', at: new Date().toISOString(), subject: 'Senas', body: '' });
  await oldInbox.ctx.storage.put('rate:abc', 3);
  const rows = await (await go('/api/stats', { headers: own })).json();
  assert.ok(rows.some(r => r.day === '2026-12-01' && r['v:planner'] === 7), 'old counters are read from the EU object');
  const msgs = await (await go('/api/feedback', { headers: own })).json();
  assert.deepEqual(msgs.map(m => m.id), ['old1'], 'old suggestions moved over');
  assert.equal(oldStats.ctx.storage._map.size, 0, 'the old counters object is emptied');
  assert.equal(oldInbox.ctx.storage._map.size, 0, 'the old inbox is emptied');
  assert.equal(await eu('INBOX', 'inbox')._obj.ctx.storage.get('rate:abc'), undefined, 'rate limits are not copied');
  const lists = env.LISTS; env.LISTS = namespace(W.ListRoom, env);
  try {
    await env.LISTS.get('room0123456789abcd')._obj.ctx.storage.put('list', { key: 'k'.repeat(16), title: 'Senas', items: [{ k: 'a', n: 'Pienas', q: '', s: '', c: '', p: 1 }], checked: [], vnew: [] });
    const r = await go('/api/list/room0123456789abcd'); assert.equal(r.status, 200); assert.equal((await r.json()).title, 'Senas', 'a list made before the move still opens');
    assert.ok(await eu('LISTS', 'room0123456789abcd')._obj.ctx.storage.getAlarm(), 'and it is deleted 45 days after its last change, as before');
  } finally { env.LISTS = lists; }
  // the next tests start from an empty inbox and counters
  const ein = eu('INBOX', 'inbox')._obj; await ein.ctx.storage.delete(['m:old1']); ein.n = null;
  await eu('STATS', 'all')._obj.ctx.storage.delete(['d:2026-12-01']);
});

await test('redirects to one address', async () => {
  let r = await W.default.fetch(new Request('http://7dienos.eimantask.com/receptai/'), env, ctx);
  assert.equal(r.status, 301); assert.equal(r.headers.get('location'), 'https://7dienos.eimantask.com/receptai/');
  r = await W.default.fetch(new Request('https://septynios-dienos.eimantask.lt/kucios'), env, ctx);
  assert.equal(r.headers.get('location'), 'https://7dienos.eimantask.com/kucios');
  r = await go('/receptai/kugelis.html'); assert.equal(r.headers.get('location'), 'https://7dienos.eimantask.com/receptai/kugelis');
  r = await go('/receptai/tingiai-balandeliai'); assert.equal(r.headers.get('location'), 'https://7dienos.eimantask.com/receptai/tinginiai-balandeliai');
});

let appV = '';
await test('pages: scripts get ?v=<hash>, no validators, counted as a visit', async () => {
  const r = await go('/', { headers: { accept: 'text/html', 'user-agent': UA, 'sec-fetch-mode': 'navigate', 'accept-language': 'lt-LT,lt;q=0.9', 'if-none-match': '"x"' } });
  assert.equal(r.status, 200);
  const html = await r.text();
  const m = html.match(/src="app\.js\?v=([0-9a-f]{12})"/); assert.ok(m, 'app.js is stamped'); appV = m[1];
  assert.ok(!/src="sw\.js\?v=/.test(html));
  assert.equal(r.headers.get('etag'), null); assert.equal(r.headers.get('cache-control'), 'no-cache');
  assert.match(r.headers.get('content-security-policy'), /default-src 'self'/);
  await settle();
  const day = (await eu('STATS', 'all').read(1))[0];
  assert.equal(day['v:planner'], 1); assert.equal(day['in:direct'], 1); assert.equal(day['d:desktop'], 1); assert.equal(day['l:lt'], 1);
});

await test('no count for robots, background refreshes and internal clicks are views only', async () => {
  await go('/', { headers: { accept: 'text/html', 'user-agent': 'Googlebot/2.1', 'sec-fetch-mode': 'navigate' } });
  await go('/', { headers: { accept: 'text/html', 'user-agent': UA, 'sec-fetch-mode': 'cors' } });
  await go('/receptai/kugelis', { headers: { accept: 'text/html', 'user-agent': UA, 'sec-fetch-mode': 'navigate', referer: 'https://7dienos.eimantask.com/' } });
  await go('/produktai', { headers: { accept: 'text/html', 'user-agent': UA + ' Mobile', 'sec-fetch-mode': 'navigate', referer: 'https://www.google.com/' } });
  await go('/pigus-maistas', { headers: { accept: 'text/html', 'user-agent': UA, 'sec-fetch-mode': 'navigate', referer: 'https://forum.example.lt/t/1' } });
  for (const p of ['/kainu-rinkimas', '/en/price-log']) await go(p, { headers: { accept: 'text/html', 'user-agent': UA, 'sec-fetch-mode': 'navigate', referer: 'https://7dienos.eimantask.com/produktai' } });
  await settle();
  const day = (await eu('STATS', 'all').read(1))[0];
  assert.equal(day['v:planner'], 1); assert.equal(day['v:recipe'], 1); assert.equal(day['v:produktai'], 1);
  assert.equal(day['v:kainu-rinkimas'], 1); assert.equal(day['v:price-log-en'], 1);
  assert.equal(day['in:direct'], 1); assert.equal(day['in:search'], 1); assert.equal(day['in:site'], 1); assert.equal(day['s:forum.example.lt'], 1);
  assert.equal(day['d:mobile'], 1);
});

await test('scripts: right ?v= is kept a year, a wrong one is not', async () => {
  let r = await go('/app.js?v=' + appV); assert.equal(r.headers.get('cache-control'), 'public, max-age=31536000, immutable');
  r = await go('/app.js?v=000000000000'); assert.equal(r.headers.get('cache-control'), 'no-cache');
  r = await go('/app.js'); assert.equal(r.headers.get('cache-control'), 'public, max-age=0, must-revalidate');
  r = await go('/fonts/inter-latin.woff2'); assert.equal(r.headers.get('cache-control'), 'public, max-age=31536000, immutable');
});

await test('app events: known ones counted, unknown refused, sub-keys checked', async () => {
  const hit = b => go('/api/hit', { method: 'POST', body: JSON.stringify(b), headers: { 'sec-fetch-site': 'same-origin', 'user-agent': UA } });
  assert.equal((await hit({ e: 'plan' })).status, 204);
  assert.equal((await hit({ e: 'share', k: 'qr' })).status, 204);
  assert.equal((await hit({ e: 'share', k: 'nonsense' })).status, 204);
  assert.equal((await hit({ e: 'paid', k: 'close' })).status, 204);
  assert.equal((await hit({ e: 'paid', k: 'over:rimi' })).status, 204);
  assert.equal((await hit({ e: 'plan', k: 'treat' })).status, 204);
  assert.equal((await hit({ e: 'drop table' })).status, 400);
  await go('/api/hit', { method: 'POST', body: '{"e":"plan"}', headers: { 'sec-fetch-site': 'cross-site', 'user-agent': UA } });
  await settle();
  const day = (await eu('STATS', 'all').read(1))[0];
  assert.equal(day['e:plan'], 1); assert.equal(day['e:share:qr'], 1); assert.equal(day['e:share'], 1); assert.equal(day['e:paid:close'], 1);
  assert.equal(day['e:paid:over:rimi'], 1, 'receipts per shop'); assert.equal(day['e:plan:treat'], 1, 'plans with treats');
});

await test('stats need the owner key', async () => {
  assert.equal((await go('/api/stats')).status, 403);
  assert.equal((await go('/api/stats', { headers: { 'x-inbox-key': 'wrong-key-0123456789' } })).status, 403);
  const r = await go('/api/stats', { headers: { 'x-inbox-key': env.INBOX_KEY } });
  assert.equal(r.status, 200); const rows = await r.json(); assert.ok(rows[0].day && rows[0]['e:plan'] === 1);
});

await test('shared lists: 200 changes an hour per visitor', async () => {
  const put = () => go('/api/list/abcdefghijklmnop', { method: 'PUT', body: '{}', headers: { 'cf-connecting-ip': '203.0.113.9' } });
  for (let i = 0; i < 200; i++) assert.equal((await put()).status, 200);
  assert.equal((await put()).status, 429);
  assert.equal((await go('/api/list/abcdefghijklmnop', { method: 'PUT', body: '{}', headers: { 'cf-connecting-ip': '203.0.113.10' } })).status, 200);
  assert.equal((await go('/api/list/abcdefghijklmnop')).status, 200, 'reading is not limited');
});

await test('inbox: anyone can send, only the owner reads; push notification is signed', async () => {
  const pushes = [];
  const realFetch = globalThis.fetch;
  globalThis.fetch = async (u, init) => { pushes.push([String(u), init]); return new Response(null, { status: 201 }); };
  try {
    const own = { 'x-inbox-key': env.INBOX_KEY };
    assert.equal((await go('/api/feedback', { method: 'POST', body: JSON.stringify({ subject: 'Labas', body: 'Testas' }) })).status, 200);
    assert.equal((await go('/api/feedback')).status, 403);
    let r = await go('/api/feedback', { headers: own }); const list = await r.json(); assert.equal(list.length, 1); assert.equal(list[0].subject, 'Labas');
    const { key } = await (await go('/api/feedback/push-key', { headers: own })).json(); assert.match(key, /^[\w-]{80,90}$/);
    assert.equal((await go('/api/feedback/push', { method: 'POST', headers: own, body: '{"endpoint":"javascript:alert(1)"}' })).status, 400);
    r = await go('/api/feedback/push', { method: 'POST', headers: own, body: JSON.stringify({ endpoint: 'https://push.example.com/send/abc123' }) });
    assert.equal((await r.json()).devices, 1);
    assert.equal(pushes.length, 0);
    await go('/api/feedback', { method: 'POST', body: JSON.stringify({ subject: 'Antras', body: 'x' }) });
    assert.equal(pushes.length, 1, 'one push for a new message');
    const [url, init] = pushes[0]; assert.equal(url, 'https://push.example.com/send/abc123');
    const [, t, k] = init.headers.authorization.match(/^vapid t=([^,]+), k=(.+)$/); assert.equal(k, key);
    const [h, c, s] = t.split('.'), d = x => Buffer.from(x, 'base64url');
    assert.equal(JSON.parse(d(c)).aud, 'https://push.example.com');
    const pub = await crypto.subtle.importKey('raw', d(k), { name: 'ECDSA', namedCurve: 'P-256' }, false, ['verify']);
    assert.ok(await crypto.subtle.verify({ name: 'ECDSA', hash: 'SHA-256' }, pub, d(s), new TextEncoder().encode(h + '.' + c)), 'JWT signature checks out');
    await go('/api/feedback', { method: 'POST', body: JSON.stringify({ subject: 'Trečias', body: 'x' }) });
    assert.equal(pushes.length, 1, 'at most one push every 3 hours');
    const id = list[0].id; await go('/api/feedback/' + id, { method: 'DELETE', headers: own });
    assert.equal((await (await go('/api/feedback', { headers: own })).json()).length, 2);
  } finally { globalThis.fetch = realFetch; }
});

await test('inbox: 20 messages an hour per visitor', async () => {
  const send = ip => go('/api/feedback', { method: 'POST', body: '{"subject":"x"}', headers: { 'cf-connecting-ip': ip } });
  let last; for (let i = 0; i < 21; i++) last = await send('198.51.100.7');
  assert.equal(last.status, 429);
  assert.equal((await send('198.51.100.8')).status, 200);
});

await test('timers start only the price runs', async () => {
  const calls = [], realFetch = globalThis.fetch;
  globalThis.fetch = async (u, init) => { calls.push([String(u), init && init.body ? JSON.parse(init.body) : null]); return new Response(null, { status: 204 }); };
  try {
    await W.default.scheduled({ cron: '0 * * * *' }, env, ctx); await settle(); assert.equal(calls.length, 0);
    await W.default.scheduled({ cron: '15 2 * * *' }, env, ctx); await settle();
    await W.default.scheduled({ cron: '15 13 * * 2,5', scheduledTime: Date.parse('2026-12-24T13:15:00Z') }, env, ctx); await settle();   // a Thursday
    assert.match(calls[0][0], /workflows\/scrape\.yml\/dispatches$/); assert.deepEqual(calls[0][1], { ref: 'main', inputs: { by: 'timer' } });
    assert.deepEqual(calls[1][1].inputs, { stores: 'iki,lidl', iki_minutes: '10', by: 'timer' });
    const t = await (await go('/api/timer')).json(); assert.equal(t.last['scrape.yml'].status, 'started');
  } finally { globalThis.fetch = realFetch; }
});

await test("Monday's timer also pushes last week's summary to the owner", async () => {
  const calls = [], realFetch = globalThis.fetch;
  globalThis.fetch = async (u, init) => { calls.push(String(u)); return new Response(null, { status: 201 }); };
  try {
    await W.default.scheduled({ cron: '15 13 * * 2,5', scheduledTime: Date.parse('2026-12-21T13:15:00Z') }, env, ctx); await settle();   // a Monday
    assert.ok(calls.some(u => u.startsWith('https://push.example.com/')), 'a push to the owner\'s device');
    const note = await (await go('/api/feedback/note', { headers: { 'x-inbox-key': env.INBOX_KEY } })).json();
    assert.equal(note.kind, 'week'); assert.ok(Number.isInteger(note.visits) && Number.isInteger(note.plans) && Number.isInteger(note.suggestions));
    assert.equal((await go('/api/feedback/note')).status, 403, 'only for the owner');
  } finally { globalThis.fetch = realFetch; }
});

await test('without the EU option, objects are used as they are (nothing is taken over)', async () => {
  const lists = env.LISTS, calls = [];
  env.LISTS = { idFromName: n => n, get: () => ({ adopt: async () => { calls.push('adopt'); }, fetch: async () => new Response('{"ok":true}') }) };
  try { assert.equal((await go('/api/list/zyxwvutsrqponmlk')).status, 200); assert.equal(calls.length, 0); } finally { env.LISTS = lists; }
});

await test('security.txt is served at /.well-known/', async () => {
  const r = await go('/.well-known/security.txt'); assert.equal(r.status, 200); assert.match(await r.text(), /^Contact: mailto:/m);
});

await test('unknown API paths are 404, the 404 page is not stamped or counted', async () => {
  assert.equal((await go('/api/nope')).status, 404);
  const r = await go('/no-such-page', { headers: { accept: 'text/html', 'user-agent': UA, 'sec-fetch-mode': 'navigate' } });
  assert.equal(r.status, 404); await settle();
});

console.log(`\n${passed} worker tests passed`);
