// Offline support: the app works without signal (e.g. in the shop) using the last downloaded copy.
// Network first, so visitors always get today's prices when they are online. Files loaded later (recipe steps,
// other products in a shop) are kept the first time they are fetched, like everything else.
const CACHE = 'sd-v22';
const CORE = ['./', './planner-data.js', './prices.js', './photos.js', './icons.js', './qr.js', './features.js', './app-core.js', './app-plan.js', './app-pages.js', './app.js', './favicon.svg', './icon-192.png', './manifest.webmanifest',
  './fonts/inter-latin.woff2', './fonts/inter-latin-ext.woff2', './fonts/fraunces-latin.woff2', './fonts/fraunces-latin-ext.woff2'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(CORE)).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(k => k !== CACHE && k !== 'sd-meta').map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});
self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== location.origin || new URL(req.url).pathname.startsWith('/api/')) return;
  e.respondWith(
    fetch(req).then(res => {
      if (res.ok) { const copy = res.clone(); caches.open(CACHE).then(c => c.put(req, copy)); }
      return res;
    }).catch(() => caches.match(req, { ignoreSearch: true })
      .then(hit => hit || (req.mode === 'navigate' ? caches.match('./') : Response.error())))
  );
});

// Watched prices: once a day (installed app, browsers with periodic background sync) look for a low price or an offer.
self.addEventListener('periodicsync', e => { if (e.tag === 'sd-prices') e.waitUntil(checkPrices()); });
async function checkPrices() {
  const meta = await caches.open('sd-meta'), w = await meta.match('/__watch'); if (!w) return;
  const cfg = await w.json(); if (!cfg.watch || !cfg.watch.length) return;
  const txt = await (await fetch('./prices.js', { cache: 'no-store' })).text();
  const data = JSON.parse(txt.slice(txt.indexOf('{'), txt.lastIndexOf('}') + 1)), hits = [];
  for (const k of cfg.watch) {
    const per = (data.items || {})[k] || {}; let best = null;
    for (const s of cfg.stores) {
      const r = per[s]; if (!r) continue;
      const card = cfg.cards.includes(s) && r.loyalty, now = card ? r.loyalty : r.price, was = r.regular || (card ? r.price : null);
      const low = r.low30 != null && r.hist && new Set(r.hist.map(h => h[1])).size > 1 && r.price <= r.low30 + 0.001;
      if (((was && was > now) || low) && (!best || now < best.now)) best = { now, name: cfg.names[k] };
    }
    if (best) hits.push(best);
  }
  const sig = new Date().toISOString().slice(0, 10) + hits.map(h => h.name + h.now).join(','), prev = await meta.match('/__notified');
  if (!hits.length || (prev && (await prev.text()) === sig)) return;
  await meta.put('/__notified', new Response(sig));
  await self.registration.showNotification(cfg.title, { body: hits.map(h => h.name + ': ' + h.now.toFixed(2).replace('.', ',') + ' €').join('\n'),
    icon: './icon-192.png', tag: 'sd-prices', data: '/?tab=prices' });
}
self.addEventListener('notificationclick', e => { e.notification.close(); e.waitUntil(clients.openWindow(e.notification.data || '/')); });

// The owner's notifications (worker.js sends an empty push): a new suggestion in the inbox, or on Mondays last week's
// summary. A push carries no text, so this asks /api/feedback/note what it is about, with the owner's key that the
// inbox page keeps in 'sd-meta' on this device along with the texts in the owner's language.
self.addEventListener('push', e => {
  e.waitUntil((async () => {
    let cfg = {}, note = null;
    try { const m = await (await caches.open('sd-meta')).match('/__inbox'); if (m) cfg = await m.json(); } catch (err) { /* defaults below */ }
    if (cfg.key) try { const r = await fetch('/api/feedback/note', { headers: { 'x-inbox-key': cfg.key }, cache: 'no-store' }); if (r.ok) note = await r.json(); } catch (err) { /* offline: plain note */ }
    if (note && note.kind === 'week' && cfg.week)
      return self.registration.showNotification(cfg.weekTitle || cfg.title || 'Septynios Dienos', { body: cfg.week.replace(/\{(\w+)\}/g, (m, k) => String(note[k] ?? 0)),
        icon: './icon-192.png', tag: 'sd-week', data: '/?inbox' });
    await self.registration.showNotification(cfg.title || 'Septynios Dienos', { body: cfg.body || 'Naujas pasiūlymas dėžutėje', icon: './icon-192.png', tag: 'sd-inbox', data: '/?inbox' });
  })());
});
