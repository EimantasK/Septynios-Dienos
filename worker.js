// Small front door for the static site (everything else is served from ./site as-is):
// - one address: http:// and the second domain redirect to https://7dienos.eimantask.com
// - security headers on every response
// - long browser caching for files that never change (fonts) and images
import { DurableObject } from 'cloudflare:workers';

const CANONICAL = '7dienos.eimantask.com';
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
  return null;                       // html, prices.js, …: keep the default (always revalidate)
}

export default {
  async fetch(request, env) {
    const url = new URL(request.url);
    const known = url.hostname === CANONICAL || ALIASES.has(url.hostname);
    if (known && (url.protocol === 'http:' || url.hostname !== CANONICAL)) {
      url.protocol = 'https:';
      url.hostname = CANONICAL;
      return Response.redirect(url.toString(), 301);
    }
    // one address per page: /index.html → /, /receptai/x.html → /receptai/x (permanent, for search engines)
    if (known && url.pathname !== '/404.html' && /\.html$/.test(url.pathname)) {
      url.pathname = url.pathname.replace(/index\.html$/, '').replace(/\.html$/, '');
      return Response.redirect(url.toString(), 301);
    }
    // live shared shopping lists: /api/list/<room> (GET, PUT) and /api/list/<room>/ws (WebSocket)
    const api = url.pathname.match(/^\/api\/list\/([A-Za-z0-9_-]{16,32})(\/ws)?$/);
    if (api) {
      if (!env.LISTS) return json({ error: 'unavailable' }, 503);
      return env.LISTS.get(env.LISTS.idFromName(api[1])).fetch(request);
    }
    // when Cloudflare's timer last started the price update and the uptime check, and what GitHub answered
    if (url.pathname === '/api/timer') {
      return json({ token: !!env.GH_TOKEN, last: env.INBOX ? await env.INBOX.get(env.INBOX.idFromName('timer')).getTimer() : {} });
    }
    // suggestions inbox: POST from the app, GET/DELETE with the owner's key
    if (/^\/api\/feedback(\/[\w-]{1,40})?$/.test(url.pathname)) {
      if (!env.INBOX) return json({ error: 'unavailable' }, 503);
      return env.INBOX.get(env.INBOX.idFromName('inbox')).fetch(request);
    }
    if (url.pathname.startsWith('/api/')) return json({ error: 'not found' }, 404);
    const res = await env.ASSETS.fetch(request);
    const out = new Response(res.body, res);
    for (const [k, v] of Object.entries(SECURITY)) out.headers.set(k, v);
    const cc = cacheFor(url.pathname);
    if (cc && res.status === 200) out.headers.set('Cache-Control', cc);
    return out;
  },
  // GitHub often starts its own scheduled runs hours late, so Cloudflare's timer starts them instead:
  // the price update at 02:15 UTC, a short one (IKI and Lidl, whose offers start on Mondays and Thursdays) at 13:15 UTC
  // on those days, and the uptime check every hour. Needs the GH_TOKEN secret
  // (a GitHub token allowed to run this repository's Actions); without it nothing happens.
  async scheduled(event, env, ctx) {
    const extra = event.cron === '15 13 * * 1,4', wf = event.cron === '15 2 * * *' || extra ? 'scrape.yml' : 'uptime.yml';
    const note = status => env.INBOX && env.INBOX.get(env.INBOX.idFromName('timer')).setTimer(extra ? 'scrape.yml (short)' : wf, status);   // shown at /api/timer
    if (!env.GH_TOKEN) { ctx.waitUntil(note('no GH_TOKEN secret')); return; }
    ctx.waitUntil(fetch(`https://api.github.com/repos/${GH_REPO}/actions/workflows/${wf}/dispatches`, {
      method: 'POST',
      headers: { authorization: `Bearer ${env.GH_TOKEN}`, accept: 'application/vnd.github+json', 'user-agent': 'septynios-dienos-worker', 'x-github-api-version': '2022-11-28' },
      body: JSON.stringify(extra ? { ref: 'main', inputs: { stores: 'iki,lidl', iki_minutes: '10' } } : { ref: 'main' }),
    }).then(r => note(r.ok ? 'started' : 'GitHub answered ' + r.status), e => note('failed: ' + e.message)));
  },
};
const GH_REPO = 'EimantasK/Septynios-Dienos';

function json(obj, status = 200) {
  return new Response(JSON.stringify(obj), { status, headers: { 'content-type': 'application/json', 'cache-control': 'no-store', 'x-content-type-options': 'nosniff' } });
}
const TTL = 45 * 864e5;                      // a list nobody opens for 45 days is deleted
const str = (v, n) => String(v ?? '').slice(0, n);

// One shared shopping list. Whoever made it (holds the key) can replace the items; anyone with the link can tick them.
export class ListRoom extends DurableObject {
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
    if (w.n > 40) { try { ws.close(1008, 'too many'); } catch (e) {} return; }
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
  async webSocketClose(ws, code) { if (this.rate) this.rate.delete(ws); try { ws.close(code, 'bye'); } catch (e) {} }
  async save(list) { await this.ctx.storage.put('list', list); await this.ctx.storage.setAlarm(Date.now() + TTL); }
  async alarm() { await this.ctx.storage.deleteAll(); }
  pub(list) { const { key, vnew, ...rest } = list; return rest; }
  broadcast(m, except) { const s = JSON.stringify(m); for (const ws of this.ctx.getWebSockets()) if (ws !== except) { try { ws.send(s); } catch (e) {} } }
}

// Suggestions from the app (translations, recipes, wrong prices). Only the owner's key can read them;
// it is the INBOX_KEY secret in Cloudflare (Settings → Variables and secrets, at least 16 characters); without it nobody can.
async function sha256(s) { const d = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(s)); return [...new Uint8Array(d)].map(b => b.toString(16).padStart(2, '0')).join(''); }
export class Inbox extends DurableObject {
  async setTimer(wf, status) { const t = (await this.ctx.storage.get('timer')) || {}; t[wf] = { at: new Date().toISOString(), status }; await this.ctx.storage.put('timer', t); }
  async getTimer() { return (await this.ctx.storage.get('timer')) || {}; }
  async fetch(request) {
    const url = new URL(request.url), id = url.pathname.split('/')[3];
    if (request.method === 'POST' && !id) {
      const ip = request.headers.get('cf-connecting-ip') || 'x', hour = Math.floor(Date.now() / 36e5), rk = 'rate:' + (await sha256(ip + hour)).slice(0, 16);
      const n = (await this.ctx.storage.get(rk)) || 0; if (n >= 20) return json({ error: 'too many' }, 429);
      await this.ctx.storage.put(rk, n + 1);
      const txt = await request.text(); if (txt.length > 30000) return json({ error: 'too large' }, 413);
      let b; try { b = JSON.parse(txt); } catch (e) { return json({ error: 'bad json' }, 400); }
      const msg = { id: Date.now().toString(36) + Math.random().toString(36).slice(2, 6), at: new Date().toISOString(), subject: str(b.subject, 200), body: str(b.body, 25000), reply: str(b.reply, 120), lang: str(b.lang, 5) };
      if (!msg.subject && !msg.body) return json({ error: 'empty' }, 400);
      await this.ctx.storage.put('m:' + msg.id, msg);
      if (!(await this.ctx.storage.getAlarm())) await this.ctx.storage.setAlarm(Date.now() + 3 * 36e5);
      return json({ ok: true });
    }
    const owner = String(this.env.INBOX_KEY || '');
    if (owner.length < 16 || (await sha256(request.headers.get('x-inbox-key') || '')) !== (await sha256(owner))) return json({ error: 'forbidden' }, 403);
    if (request.method === 'GET') { const all = await this.ctx.storage.list({ prefix: 'm:', reverse: true, limit: 300 }); return json([...all.values()]); }
    if (request.method === 'DELETE' && id) { await this.ctx.storage.delete('m:' + id); return json({ ok: true }); }
    return json({ error: 'method' }, 405);
  }
  async alarm() {
    const rate = await this.ctx.storage.list({ prefix: 'rate:' }); await this.ctx.storage.delete([...rate.keys()].slice(0, 128));
    const cut = new Date(Date.now() - 183 * 864e5).toISOString(), all = await this.ctx.storage.list({ prefix: 'm:' });
    const old = [...all].filter(([, m]) => m && m.at < cut).map(([k]) => k); if (old.length) await this.ctx.storage.delete(old.slice(0, 128));
    if (all.size) await this.ctx.storage.setAlarm(Date.now() + 864e5);
  }
}
