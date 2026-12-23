// @ts-check
// The Cloudflare Worker in front of the site. Everything that is not listed here is the files in ./site, served as they are.
// - One address: http:// and the second domain redirect to https://7dienos.eimantask.com, and /x.html to /x.
// - Security headers on every response. Fonts, photos and images stay in the browser's cache for a long time.
// - Pages link their own scripts as app.js?v=<content hash>: browsers keep those for a year, and a new version still
//   arrives the moment it is deployed (its hash changes). Pages themselves are always fetched fresh.
// - /api/list/<room>: live shared shopping lists (ListRoom), with a limit on changes per visitor.
// - /api/feedback: the suggestions inbox (Inbox). The owner reads it with the INBOX_KEY secret and can get notifications.
// - Visit counters without cookies (Stats): page views and a few app events (/api/hit), read at /api/stats with the inbox key.
// - Timers (scheduled() below) start the GitHub price runs, and on Mondays send the owner a summary of the week.
// - Everything stored (inbox, shared lists, counters) is kept in the EU: Durable Objects restricted to jurisdiction "eu".
import { DurableObject } from 'cloudflare:workers';

const CANONICAL = '7dienos.eimantask.com';
const MOVED = { '/receptai/tingiai-balandeliai': '/receptai/tinginiai-balandeliai', '/receptai/vinigretas': '/receptai/vinegretas' };
const ALIASES = new Set(['septynios-dienos.eimantask.com', '7dienos.eimantask.lt', 'septynios-dienos.eimantask.lt']);

const SECURITY = {
  'Strict-Transport-Security': 'max-age=31536000',
  'X-Content-Type-Options': 'nosniff',
  'X-Frame-Options': 'SAMEORIGIN',
  'Referrer-Policy': 'strict-origin-when-cross-origin',
  'Permissions-Policy': 'camera=(), microphone=(), geolocation=(), payment=(), usb=()',
  'Content-Security-Policy': [
    "default-src 'self'",
    "script-src 'self' https://static.cloudflareinsights.com",       // no inline scripts (structured-data blocks don't run)
    "style-src 'self' 'unsafe-inline'",
    "img-src 'self' data: blob:",
    "font-src 'self'",
    "connect-src 'self' wss://7dienos.eimantask.com https://cloudflareinsights.com",
    "manifest-src 'self'",
    "worker-src 'self'",
    "frame-ancestors 'self'",
    "base-uri 'self'",
    "form-action 'self'",
    "object-src 'none'",
  ].join('; '),
};

function cacheFor(path) {
  if (path.startsWith('/fonts/')) return 'public, max-age=31536000, immutable';
  if (path.startsWith('/foto/')) return 'public, max-age=31536000, immutable';   // a photo's name never gets reused
  if (/\.(png|svg|webmanifest)$/.test(path)) return 'public, max-age=604800';
  return null;                       // scripts without ?v=, prices.js, …: keep the default (always revalidate)
}

export default {
  // a mistake in any of the extras below must never take the site down: then the file is served as it is
  async fetch(request, env, ctx) {
    try { return await handle(request, env, ctx); } catch (e) { return env.ASSETS.fetch(request); }
  },
  // GitHub often starts its own scheduled runs hours late, so Cloudflare's timer starts them instead: the price update
  // at 02:15 UTC, and a short one (IKI and Lidl, whose offers start on Mondays and Thursdays) at 13:15 UTC on those days.
  // Needs the GH_TOKEN secret (a GitHub token allowed to run this repository's Actions); without it nothing happens.
  // The uptime check runs on GitHub's own timer on purpose: it must still run when Cloudflare is the thing that is down.
  async scheduled(event, env, ctx) {
    const extra = event.cron === '15 13 * * 2,5';          // Cloudflare's weekdays: 1 = Sunday, so 2,5 = Monday and Thursday
    if (!extra && event.cron !== '15 2 * * *') return;
    // shown at /api/timer; only times and GitHub's answer, so this one object stays where it was made (outside the EU move)
    const note = status => env.INBOX && env.INBOX.get(env.INBOX.idFromName('timer')).setTimer(extra ? 'scrape.yml (short)' : 'scrape.yml', status);
    const monday = extra && new Date(event.scheduledTime || Date.now()).getUTCDay() === 1;
    if (!env.GH_TOKEN) { ctx.waitUntil(note('no GH_TOKEN secret')); if (monday) ctx.waitUntil(weeklySummary(env).catch(() => {})); return; }
    if (monday) ctx.waitUntil(weeklySummary(env).catch(() => {}));   // Mondays: last week in numbers
    ctx.waitUntil(fetch(`https://api.github.com/repos/${GH_REPO}/actions/workflows/scrape.yml/dispatches`, {
      method: 'POST',
      headers: { authorization: `Bearer ${env.GH_TOKEN}`, accept: 'application/vnd.github+json', 'user-agent': 'septynios-dienos-worker', 'x-github-api-version': '2022-11-28' },
      // by: who started it, for the price collection log (/kainu-rinkimas)
      body: JSON.stringify({ ref: 'main', inputs: extra ? { stores: 'iki,lidl', iki_minutes: '10', by: 'timer' } : { by: 'timer' } }),
    }).then(r => note(r.ok ? 'started' : 'GitHub answered ' + r.status), e => note('failed: ' + e.message)));
  },
};
const GH_REPO = 'EimantasK/Septynios-Dienos';

/* ---------- where data is kept: in the EU ---------- */
// Durable Objects made in jurisdiction "eu" are only ever stored and run in the EU. Objects made before (no jurisdiction)
// can't move, so the first time an EU object is used it takes over what the old one with the same name kept, which is
// then deleted (adopt() in each class). Names already taken over are remembered per running copy of the worker.
const ADOPTED = new Set();
const euNs = ns => { try { return ns.jurisdiction('eu'); } catch (e) { return null; } };          // null: no EU option here
/** the EU object (a stub is never returned from an async function: it would look like a promise) @param {string} binding @param {string} name */
const euStub = (env, binding, name) => { const ns = euNs(env[binding]) || env[binding]; return ns.get(ns.idFromName(name)); };
/** before the first use of an EU object in this copy of the worker: it takes over the old object's data @param {string} binding @param {string} name */
async function adoptOnce(env, binding, name) {
  const k = binding + ':' + name; if (ADOPTED.has(k) || !euNs(env[binding])) return;
  await euStub(env, binding, name).adopt(name, binding);
  if (ADOPTED.size > 5000) ADOPTED.clear(); ADOPTED.add(k);
}
// the same methods on every Durable Object class: take over an old object's data, and hand it over in pages
/** @param {typeof DurableObject} Base */
const Adopting = Base => class extends Base {
  async adopt(name, binding) {
    if (this.adopted) return;
    await this.ctx.blockConcurrencyWhile(async () => {
      if (this.adopted || (await this.ctx.storage.get('_adopted'))) { this.adopted = true; return; }
      const ns = this.env[binding], old = ns.get(ns.idFromName(name));
      for (let after = null; ;) {
        const page = await old.handOver(after);
        for (let i = 0; i < page.entries.length; i += 100) await this.ctx.storage.put(Object.fromEntries(page.entries.slice(i, i + 100)));
        if (!page.next) break; after = page.next;
      }
      await old.wipe();
      await this.ctx.storage.put('_adopted', 1); this.adopted = true;
      await this.adopted_();
    });
  }
  async handOver(after) {
    const all = await this.ctx.storage.list(after ? { startAfter: after, limit: 200 } : { limit: 200 }), keys = [...all.keys()];
    return { entries: [...all].filter(([k]) => k !== '_adopted' && !k.startsWith('rate:')), next: all.size === 200 ? keys[keys.length - 1] : null };
  }
  async wipe() { await this.ctx.storage.deleteAlarm(); await this.ctx.storage.deleteAll(); }
  async adopted_() { /* after taking over: restart timers (see the classes) */ }
};

// Monday: the owner's phone gets last week in numbers (visits, plans, the shop, receipts, suggestions)
async function weeklySummary(env) {
  if (!env.STATS || !env.INBOX) return;
  const day = ms => new Date(ms).toLocaleDateString('sv-SE', { timeZone: 'Europe/Vilnius' });
  const from = day(Date.now() - 7 * 864e5), to = today();
  await adoptOnce(env, 'STATS', 'all');
  const rows = (await euStub(env, 'STATS', 'all').read(10)).filter(r => r.day >= from && r.day < to);
  const sum = pre => rows.reduce((a, r) => a + Object.entries(r).filter(([k]) => k.startsWith(pre)).reduce((b, [, v]) => b + v, 0), 0);
  const n = { from, to: day(Date.now() - 864e5), visits: sum('in:'), views: sum('v:'), plans: sum('e:plan') + sum('e:cheap'), treat: sum('e:plan:treat') + sum('e:cheap:treat'),
    batch: sum('e:plan:batch') + sum('e:plan:treat+batch'), shop: sum('e:shop'), under: sum('e:paid:under'), close: sum('e:paid:close'), over: sum('e:paid:over') };
  await adoptOnce(env, 'INBOX', 'inbox'); await euStub(env, 'INBOX', 'inbox').weekly(n);
}

// everything a request can be: redirects, the API, then the site's files
async function handle(request, env, ctx) {
  const url = new URL(request.url);
  const known = url.hostname === CANONICAL || ALIASES.has(url.hostname);
  if (known && (url.protocol === 'http:' || url.hostname !== CANONICAL)) {
    url.protocol = 'https:';
    url.hostname = CANONICAL;
    return Response.redirect(url.toString(), 301);
  }
  // recipes renamed or merged: the old address keeps working
  if (known && Object.hasOwn(MOVED, url.pathname)) { url.pathname = MOVED[url.pathname]; return Response.redirect(url.toString(), 301); }
  // one address per page: /index.html → /, /receptai/x.html → /receptai/x (permanent, for search engines)
  if (known && url.pathname !== '/404.html' && /\.html$/.test(url.pathname)) {
    url.pathname = url.pathname.replace(/index\.html$/, '').replace(/\.html$/, '');
    return Response.redirect(url.toString(), 301);
  }
  // live shared shopping lists: /api/list/<room> (GET, PUT, DELETE) and /api/list/<room>/ws (WebSocket)
  const api = url.pathname.match(/^\/api\/list\/([A-Za-z0-9_-]{16,32})(\/ws)?$/);
  if (api) {
    if (!env.LISTS) return json({ error: 'unavailable' }, 503);
    // a list changes when its owner's plan changes: 200 changes an hour per visitor is far more than anyone needs
    if (request.method === 'PUT' && !(await allow(env, request, 'list', 200, 36e5))) return json({ error: 'too many' }, 429);
    await adoptOnce(env, 'LISTS', api[1]); return euStub(env, 'LISTS', api[1]).fetch(request);
  }
  // when Cloudflare's timer last started a price run, and what GitHub answered
  if (url.pathname === '/api/timer') {
    return json({ token: !!env.GH_TOKEN, last: env.INBOX ? await env.INBOX.get(env.INBOX.idFromName('timer')).getTimer() : {} });
  }
  // suggestions inbox: POST from the app; GET/DELETE and notifications with the owner's key
  if (/^\/api\/feedback(\/[\w-]{1,40})?$/.test(url.pathname)) {
    if (!env.INBOX) return json({ error: 'unavailable' }, 503);
    await adoptOnce(env, 'INBOX', 'inbox'); return euStub(env, 'INBOX', 'inbox').fetch(request);
  }
  if (url.pathname === '/api/hit') return hitEvent(request, env, ctx);
  if (url.pathname === '/api/stats') {
    if (!(await isOwner(request, env))) return json({ error: 'forbidden' }, 403);
    if (!env.STATS) return json([]);
    await adoptOnce(env, 'STATS', 'all'); return json(await euStub(env, 'STATS', 'all').read(400));
  }
  if (url.pathname.startsWith('/api/')) return json({ error: 'not found' }, 404);
  if (url.pathname === '/.well-known/security.txt') {          // the file is site/security.txt (folders starting with a dot may not be uploaded)
    url.pathname = '/security.txt';
    return serveFile(new Request(url, request), env, ctx, url);
  }
  return serveFile(request, env, ctx, url);
}

function json(obj, status = 200) {
  return new Response(JSON.stringify(obj), { status, headers: { 'content-type': 'application/json', 'cache-control': 'no-store', 'x-content-type-options': 'nosniff' } });
}
const str = (v, n) => String(v ?? '').slice(0, n);
const hex = buf => [...new Uint8Array(buf)].map(b => b.toString(16).padStart(2, '0')).join('');
async function sha256(s) { return hex(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(s))); }
const b64u = buf => btoa(String.fromCharCode(...new Uint8Array(buf))).replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
// today in Lithuania, as 2026-12-19
const today = () => new Date().toLocaleDateString('sv-SE', { timeZone: 'Europe/Vilnius' });
// the owner's key is the INBOX_KEY secret in Cloudflare (Settings → Variables and secrets, at least 16 characters); without it nobody gets in
async function isOwner(request, env) {
  const owner = String(env.INBOX_KEY || '');
  return owner.length >= 16 && (await sha256(request.headers.get('x-inbox-key') || '')) === (await sha256(owner));
}
// at most `limit` requests per `ms` from one visitor (their address is only kept as a hash, in memory)
async function allow(env, request, what, limit, ms) {
  if (!env.STATS) return true;
  try {
    const who = (await sha256(request.headers.get('cf-connecting-ip') || 'x')).slice(0, 16);
    await adoptOnce(env, 'STATS', 'gate'); return await euStub(env, 'STATS', 'gate').allow(what + ':' + who, limit, ms);
  } catch (e) { return true; }
}

/* ---------- the site's files ---------- */
// Pages: always fresh, own scripts stamped with ?v=<hash>. A page view is counted (no cookies, nothing about the visitor kept).
async function serveFile(request, env, ctx, url) {
  const page = !/\.[a-z0-9]+$/i.test(url.pathname);
  let req = request;
  if (page) {        // no "not modified" answers for pages: an old copy would point at old scripts
    const h = new Headers(request.headers); h.delete('if-none-match'); h.delete('if-modified-since');
    req = new Request(request, { headers: h });
  }
  const res = await env.ASSETS.fetch(req);
  let out = new Response(res.body, res);
  for (const [k, v] of Object.entries(SECURITY)) out.headers.set(k, v);
  if ((res.headers.get('content-type') || '').startsWith('text/html')) {
    out.headers.delete('etag'); out.headers.delete('last-modified'); out.headers.set('Cache-Control', 'no-cache');
    if (res.status === 200 && request.method === 'GET') {
      out = stamp(out, env, url);
      if (env.STATS && countable(request, url)) ctx.waitUntil(countView(env, request, url).catch(() => {}));
    }
    return out;
  }
  if (res.status === 200) {
    const v = url.searchParams.get('v');
    if (v && /^\/[\w.-]+\.(js|css)$/.test(url.pathname)) out.headers.set('Cache-Control', v === (await assetHash(env, url.origin, url.pathname)) ? 'public, max-age=31536000, immutable' : 'no-cache');
    else { const cc = cacheFor(url.pathname); if (cc) out.headers.set('Cache-Control', cc); }
  }
  return out;
}
// Short content hash of each file, worked out once per running copy of the worker (each deploy starts new copies).
const HASHES = new Map();
function assetHash(env, origin, path) {
  let p = HASHES.get(path);
  if (!p) {
    p = env.ASSETS.fetch(new Request(origin + path)).then(async r => r.ok ? hex(await crypto.subtle.digest('SHA-256', await r.arrayBuffer())).slice(0, 12) : '').catch(() => '');
    HASHES.set(path, p);
  }
  return p;
}
// app.js → app.js?v=3f2a…  (only the site's own files in its top folder; anything else is left alone)
function stamp(res, env, pageUrl) {
  const fix = attr => ({
    async element(el) {
      try {
        const v = el.getAttribute(attr) || '';
        if (!v || v.includes('?') || /^[a-z]+:|^\/\//i.test(v)) return;
        const path = new URL(v, pageUrl).pathname;
        if (!/^\/[\w.-]+\.(js|css)$/.test(path) || path === '/sw.js') return;
        const h = await assetHash(env, pageUrl.origin, path);
        if (h) el.setAttribute(attr, v + '?v=' + h);
      } catch (e) { /* leave the link as it is */ }
    },
  });
  return new HTMLRewriter().on('script[src]', fix('src')).on('link[rel="stylesheet"][href]', fix('href')).transform(res);
}

/* ---------- visit counters: no cookies, no addresses, only daily totals ---------- */
const BOT = /bot|crawl|spider|slurp|facebookexternalhit|embed|preview|monitor|uptime|curl|wget|python|headless|lighthouse|httpclient|java\/|go-http|axios|node-fetch|scrapy|phantom/i;
function countable(request, url) {
  const ua = request.headers.get('user-agent') || '';
  if (!ua || BOT.test(ua) || url.searchParams.has('uptime')) return false;
  const mode = request.headers.get('sec-fetch-mode');
  if (mode && mode !== 'navigate') return false;                                          // a background refresh, not a visit
  if (request.headers.get('sec-purpose') || request.headers.get('purpose')) return false;  // prefetch / prerender
  return true;
}
const PAGES = /^\/(produktai|pigus-maistas|kucios|naujieji-metai|uzgavenes|velykos|privatumas|apie|kainu-rinkimas)$/;
const pageGroup = p => p === '/' ? 'planner' : p === '/receptai/' || p === '/receptai' ? 'recipes' : p.startsWith('/receptai/') ? 'recipe'
  : p === '/en/recipes/' || p === '/en/recipes' ? 'recipes-en' : p.startsWith('/en/recipes/') ? 'recipe-en' : p === '/en/price-log' ? 'price-log-en'
  : (p.match(PAGES) || [])[1] || 'other';
function refGroup(ref, host) {
  if (!ref) return 'direct';
  let h = ''; try { h = new URL(ref).hostname.replace(/^www\./, ''); } catch (e) { return 'direct'; }
  if (h === host || ALIASES.has(h)) return 'internal';
  if (/(^|\.)(google|bing|duckduckgo|yandex|ecosia|yahoo|brave|startpage|qwant)\./.test(h)) return 'search';
  if (/(^|\.)(facebook|fb|instagram|messenger|reddit|linkedin|tiktok|threads|whatsapp|telegram)\.|^(t\.co|x\.com|twitter\.com|lnkd\.in)$/.test(h)) return 'social';
  return 'site:' + h.slice(0, 40);
}
async function countView(env, request, url) {
  const pairs = [['v', pageGroup(url.pathname)]];
  const ref = refGroup(request.headers.get('referer'), url.hostname);
  if (ref !== 'internal') {                    // a visit starts here: where from, phone or computer, which language
    const lang = ((request.headers.get('accept-language') || '').match(/^[a-z]{2}/i) || ['?'])[0].toLowerCase();
    pairs.push(['in', ref.startsWith('site:') ? 'site' : ref], ['d', /Mobi|Android|iPhone|iPad/i.test(request.headers.get('user-agent') || '') ? 'mobile' : 'desktop'],
      ['l', ['lt', 'en', 'ru', 'pl', 'uk', 'de'].includes(lang) ? lang : 'other']);
    if (ref.startsWith('site:')) pairs.push(['s', ref.slice(5)]);
  }
  await adoptOnce(env, 'STATS', 'all'); await euStub(env, 'STATS', 'all').add(today(), pairs);
}
// app events, sent by the page with navigator.sendBeacon: which features people actually use
const SHOPS = ['maxima', 'rimi', 'iki', 'lidl', 'norfa'], KINDS = ['treat', 'batch', 'treat+batch'];
const EVENTS = { plan: KINDS, cheap: KINDS, shop: [], share: ['plan', 'qr', 'list', 'live'], print: [], install: [], report: [], notify: [],
  // the receipt: paid less, about the same or more than planned, and in which shop (which prices to fix first)
  paid: ['under', 'close', 'over'].flatMap(x => [x, ...SHOPS.map(s => x + ':' + s)]) };
const BURST = new Map();
async function hitEvent(request, env, ctx) {
  if (request.method !== 'POST') return json({ error: 'method' }, 405);
  const site = request.headers.get('sec-fetch-site');
  let b = {}; try { b = JSON.parse((await request.text()).slice(0, 300)); } catch (e) { /* ignored */ }
  const e = str(b.e, 20), k = str(b.k, 16);
  if (!Object.hasOwn(EVENTS, e)) return json({ error: 'unknown event' }, 400);
  const who = request.headers.get('cf-connecting-ip') || 'x', now = Date.now(), w = BURST.get(who) || { t: now, n: 0 };
  if (now - w.t > 6e5) { w.t = now; w.n = 0; } w.n++; BURST.set(who, w);
  if (BURST.size > 5000) BURST.clear();
  if (env.STATS && w.n <= 100 && (!site || site === 'same-origin') && !BOT.test(request.headers.get('user-agent') || ''))
    ctx.waitUntil(adoptOnce(env, 'STATS', 'all').then(() => euStub(env, 'STATS', 'all').add(today(), [['e', EVENTS[e].includes(k) ? e + ':' + k : e]])).catch(() => {}));
  return new Response(null, { status: 204, headers: { 'cache-control': 'no-store' } });
}
// One object keeps a row of totals per day (kept 400 days), plus the in-memory limits used by allow().
export class Stats extends Adopting(DurableObject) {
  async add(day, pairs) {
    const key = 'd:' + day;
    if (!this.cur || this.cur.key !== key) { this.cur = { key, o: (await this.ctx.storage.get(key)) || {} }; await this.prune(day); }
    const o = this.cur.o;
    for (const [kind, name] of pairs) {
      const k = kind + ':' + str(name, 48);
      if (!(k in o) && Object.keys(o).length >= 500) continue;       // a day keeps at most 500 different counters
      o[k] = (o[k] || 0) + 1;
    }
    await this.ctx.storage.put(key, o);
  }
  async read(n) {
    const all = await this.ctx.storage.list({ prefix: 'd:', reverse: true, limit: Math.min(+n || 60, 400) });
    return [...all].map(([k, o]) => ({ day: k.slice(2), ...o }));
  }
  async prune(day) {
    const cut = new Date(new Date(day + 'T12:00:00Z').getTime() - 400 * 864e5).toISOString().slice(0, 10);
    const old = await this.ctx.storage.list({ prefix: 'd:', end: 'd:' + cut, limit: 128 });
    if (old.size) await this.ctx.storage.delete([...old.keys()]);
  }
  allow(key, limit, ms) {
    const m = this.gate || (this.gate = new Map()), now = Date.now(), w = m.get(key) || { t: now, n: 0 };
    if (now - w.t > ms) { w.t = now; w.n = 0; }
    w.n++; m.set(key, w);
    if (m.size > 20000) for (const [k, x] of m) if (now - x.t > ms) m.delete(k);
    return w.n <= limit;
  }
}

const TTL = 45 * 864e5;                      // a list nobody changes for 45 days is deleted (ticking an item counts as a change)

// One shared shopping list. Whoever made it (holds the key) can replace the items; anyone with the link can tick them.
export class ListRoom extends Adopting(DurableObject) {
  async fetch(request) {
    if (request.headers.get('Upgrade') === 'websocket') {
      const [client, server] = Object.values(new WebSocketPair());
      this.ctx.acceptWebSocket(server);
      const list = await this.ctx.storage.get('list');
      server.send(JSON.stringify(list ? { t: 'state', list: this.pub(list) } : { t: 'gone' }));
      return new Response(null, { status: 101, webSocket: client });
    }
    if (request.method === 'GET') {
      const list = await this.ctx.storage.get('list');
      return list ? json(this.pub(list)) : json({ error: 'not found' }, 404);
    }
    if (request.method === 'PUT') {
      const txt = await request.text(); if (txt.length > 60000) return json({ error: 'too large' }, 413);
      let body; try { body = JSON.parse(txt); } catch (e) { return json({ error: 'bad json' }, 400); }
      const key = str(request.headers.get('x-list-key'), 64), old = await this.ctx.storage.get('list');
      if (key.length < 16 || (old && old.key !== key)) return json({ error: 'forbidden' }, 403);
      const items = (Array.isArray(body.items) ? body.items : []).slice(0, 250).map(x => ({ k: str(x.k, 40), n: str(x.n, 100), q: str(x.q, 40), s: str(x.s, 30), c: str(x.c, 40), p: Math.round((+x.p || 0) * 100) / 100 }));
      const seen = new Set(items.map(x => x.k)), vnew = ((old && old.vnew) || []).filter(k => !seen.has(k));
      for (const k of vnew) { const x = old.items.find(i => i.k === k); if (x && items.length < 260) items.push(x); }
      const ks = new Set(items.map(x => x.k));
      const list = { key, vnew: vnew.filter(k => ks.has(k)), title: str(body.title, 60), items, checked: (Array.isArray(body.checked) ? body.checked : []).map(k => str(k, 40)).filter(k => ks.has(k)) };
      await this.save(list); this.broadcast({ t: 'state', list: this.pub(list) });
      return json({ ok: true });
    }
    if (request.method === 'DELETE') {
      const old = await this.ctx.storage.get('list'), key = str(request.headers.get('x-list-key'), 64);
      if (!old) return json({ ok: true });
      if (old.key !== key) return json({ error: 'forbidden' }, 403);
      await this.ctx.storage.deleteAll(); this.broadcast({ t: 'gone' }); return json({ ok: true });
    }
    return json({ error: 'method' }, 405);
  }
  async webSocketMessage(ws, msg) {
    if (typeof msg !== 'string' || msg.length > 400) return;
    const now = Date.now(), r = this.rate || (this.rate = new Map()), w = r.get(ws) || { t: now, n: 0 };
    if (now - w.t > 10000) { w.t = now; w.n = 0; } w.n++; r.set(ws, w);
    if (w.n > 40) { try { ws.close(1008, 'too many'); } catch (e) { /* already closed */ } return; }
    let m; try { m = JSON.parse(msg); } catch (e) { return; }
    if (m.t === 'add') {
      const list = await this.ctx.storage.get('list'); if (!list) return ws.send(JSON.stringify({ t: 'gone' }));
      const n = str(m.n, 80).trim(); if (!n) return;
      list.vnew = list.vnew || []; if (list.vnew.length >= 30 || list.items.length >= 260) return;
      const k = 'o:' + crypto.randomUUID().slice(0, 8);
      list.items.push({ k, n, q: str(m.q, 30), s: '', c: '', p: 0 }); list.vnew.push(k);
      await this.save(list); this.broadcast({ t: 'state', list: this.pub(list) }); return;
    }
    if (m.t !== 'check') return;
    const list = await this.ctx.storage.get('list'); if (!list) return ws.send(JSON.stringify({ t: 'gone' }));
    const k = str(m.k, 40); if (!list.items.some(x => x.k === k)) return;
    const c = new Set(list.checked); m.on ? c.add(k) : c.delete(k); list.checked = [...c];
    await this.save(list); this.broadcast({ t: 'check', k, on: !!m.on }, ws);
  }
  async webSocketClose(ws, code) { if (this.rate) this.rate.delete(ws); try { ws.close(code, 'bye'); } catch (e) { /* already closed */ } }
  async save(list) { await this.ctx.storage.put('list', list); await this.ctx.storage.setAlarm(Date.now() + TTL); }
  async alarm() { await this.ctx.storage.deleteAll(); }
  async adopted_() { if (await this.ctx.storage.get('list')) await this.ctx.storage.setAlarm(Date.now() + TTL); }
  pub(list) { const { key, vnew, ...rest } = list; return rest; }
  broadcast(m, except) { const s = JSON.stringify(m); for (const ws of this.ctx.getWebSockets()) if (ws !== except) { try { ws.send(s); } catch (e) { /* gone */ } } }
}

// Suggestions from the app (translations, recipes, wrong prices, product reports). Only the owner's key can read them.
// The owner can also get a notification on their phone or computer when one arrives (Web Push, at most every 3 hours).
export class Inbox extends Adopting(DurableObject) {
  async setTimer(wf, status) { const t = (await this.ctx.storage.get('timer')) || {}; t[wf] = { at: new Date().toISOString(), status }; await this.ctx.storage.put('timer', t); }
  async getTimer() { return (await this.ctx.storage.get('timer')) || {}; }
  async fetch(request) {
    const url = new URL(request.url), id = url.pathname.split('/')[3];
    if (request.method === 'POST' && !id) return this.receive(request);
    if (!(await isOwner(request, this.env))) return json({ error: 'forbidden' }, 403);
    if (id === 'push-key' && request.method === 'GET') return json({ key: (await this.vapid()).pub });
    // what the last push was about: the owner's service worker asks, as a push carries no text (see site/sw.js)
    if (id === 'note' && request.method === 'GET') return json((await this.ctx.storage.get('note')) || { kind: 'inbox' });
    if (id === 'push') {
      let b = {}; try { b = JSON.parse((await request.text()).slice(0, 2000)); } catch (e) { return json({ error: 'bad json' }, 400); }
      const ep = str(b.endpoint, 800); if (!/^https:\/\/[^/\s]+\/\S+$/.test(ep)) return json({ error: 'bad endpoint' }, 400);
      const subs = ((await this.ctx.storage.get('subs')) || []).filter(s => s.endpoint !== ep);
      if (request.method === 'POST') subs.push({ endpoint: ep, at: new Date().toISOString() });
      else if (request.method !== 'DELETE') return json({ error: 'method' }, 405);
      await this.ctx.storage.put('subs', subs.slice(-5));
      return json({ ok: true, devices: Math.min(subs.length, 5) });
    }
    if (request.method === 'GET') { const all = await this.ctx.storage.list({ prefix: 'm:', reverse: true, limit: 300 }); return json([...all.values()]); }
    if (request.method === 'DELETE' && id) { await this.ctx.storage.delete('m:' + id); this.n = null; return json({ ok: true }); }
    return json({ error: 'method' }, 405);
  }
  async receive(request) {
    const ip = request.headers.get('cf-connecting-ip') || 'x', hour = Math.floor(Date.now() / 36e5), day = Math.floor(hour / 24);
    const rk = 'rate:' + (await sha256(ip + hour)).slice(0, 16), dk = 'rate:d' + (await sha256(ip + 'd' + day)).slice(0, 16);
    const n = (await this.ctx.storage.get(rk)) || 0, nd = (await this.ctx.storage.get(dk)) || 0;
    if (n >= 20 || nd >= 50) return json({ error: 'too many' }, 429);       // per visitor: 20 an hour, 50 a day
    if ((await this.count()) >= 1000) return json({ error: 'inbox full' }, 503);
    await this.ctx.storage.put(rk, n + 1); await this.ctx.storage.put(dk, nd + 1);
    const txt = await request.text(); if (txt.length > 30000) return json({ error: 'too large' }, 413);
    let b; try { b = JSON.parse(txt); } catch (e) { return json({ error: 'bad json' }, 400); }
    const msg = { id: Date.now().toString(36) + Math.random().toString(36).slice(2, 6), at: new Date().toISOString(), subject: str(b.subject, 200), body: str(b.body, 25000), reply: str(b.reply, 120), lang: str(b.lang, 5) };
    if (!msg.subject && !msg.body) return json({ error: 'empty' }, 400);
    await this.ctx.storage.put('m:' + msg.id, msg); this.n = (this.n || 0) + 1;
    if (!(await this.ctx.storage.getAlarm())) await this.ctx.storage.setAlarm(Date.now() + 3 * 36e5);
    try { await this.notify({ kind: 'inbox' }); } catch (e) { /* the message is saved either way */ }
    return json({ ok: true });
  }
  async count() { if (this.n == null) this.n = (await this.ctx.storage.list({ prefix: 'm:' })).size; return this.n; }
  async weekly(n) {
    const since = new Date(Date.now() - 7 * 864e5).toISOString(), all = await this.ctx.storage.list({ prefix: 'm:' });
    await this.notify({ kind: 'week', ...n, suggestions: [...all.values()].filter(m => m && m.at >= since).length }, true);
  }
  async adopted_() { this.n = null; if ((await this.count()) && !(await this.ctx.storage.getAlarm())) await this.ctx.storage.setAlarm(Date.now() + 864e5); }
  // the inbox's own key pair for Web Push (VAPID), made on first use and kept here
  async vapid() {
    let v = await this.ctx.storage.get('vapid');
    if (!v) {
      const k = await crypto.subtle.generateKey({ name: 'ECDSA', namedCurve: 'P-256' }, true, ['sign', 'verify']);
      v = { pub: b64u(await crypto.subtle.exportKey('raw', k.publicKey)), jwk: await crypto.subtle.exportKey('jwk', k.privateKey) };
      await this.ctx.storage.put('vapid', v);
    }
    return v;
  }
  // A push with no content: the owner's service worker asks /api/feedback/note what it is about ("new suggestion", or the
  // weekly summary) and shows that. New suggestions push at most every 3 hours; the weekly summary always does.
  async notify(note, always) {
    const subs = (await this.ctx.storage.get('subs')) || [];
    if (!subs.length || (!always && Date.now() - ((await this.ctx.storage.get('pushAt')) || 0) < 3 * 36e5)) return;
    await this.ctx.storage.put('note', { ...note, at: new Date().toISOString() });
    if (!always) await this.ctx.storage.put('pushAt', Date.now());
    const v = await this.vapid(), key = await crypto.subtle.importKey('jwk', v.jwk, { name: 'ECDSA', namedCurve: 'P-256' }, false, ['sign']);
    const enc = o => b64u(new TextEncoder().encode(JSON.stringify(o))), keep = [];
    for (const s of subs) {
      const head = enc({ typ: 'JWT', alg: 'ES256' }) + '.' + enc({ aud: new URL(s.endpoint).origin, exp: Math.floor(Date.now() / 1000) + 12 * 3600, sub: 'mailto:support@eimantask.lt' });
      const jwt = head + '.' + b64u(await crypto.subtle.sign({ name: 'ECDSA', hash: 'SHA-256' }, key, new TextEncoder().encode(head)));
      const r = await fetch(s.endpoint, { method: 'POST', headers: { authorization: `vapid t=${jwt}, k=${v.pub}`, ttl: '86400', urgency: 'normal' }, signal: AbortSignal.timeout(8000) }).catch(() => null);
      if (!r || (r.status !== 404 && r.status !== 410)) keep.push(s);       // 404/410: that browser unsubscribed
    }
    if (keep.length !== subs.length) await this.ctx.storage.put('subs', keep);
  }
  async alarm() {
    const rate = await this.ctx.storage.list({ prefix: 'rate:' }); await this.ctx.storage.delete([...rate.keys()].slice(0, 128));
    const cut = new Date(Date.now() - 183 * 864e5).toISOString(), all = await this.ctx.storage.list({ prefix: 'm:' });
    const old = [...all].filter(([, m]) => m && m.at < cut).map(([k]) => k); if (old.length) { await this.ctx.storage.delete(old.slice(0, 128)); this.n = null; }
    if (all.size) await this.ctx.storage.setAlarm(Date.now() + 864e5);
  }
}
