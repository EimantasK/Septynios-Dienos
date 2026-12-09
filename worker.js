// Small front door for the static site (everything else is served from ./site as-is):
// - one address: http:// and the second domain redirect to https://7dienos.eimantask.com
// - security headers on every response
// - long browser caching for files that never change (fonts) and images
const CANONICAL = '7dienos.eimantask.com';
const ALIASES = new Set(['septynios-dienos.eimantask.com']);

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
    "connect-src 'self' https://cloudflareinsights.com",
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
    const res = await env.ASSETS.fetch(request);
    const out = new Response(res.body, res);
    for (const [k, v] of Object.entries(SECURITY)) out.headers.set(k, v);
    const cc = cacheFor(url.pathname);
    if (cc && res.status === 200) out.headers.set('Cache-Control', cc);
    return out;
  },
};
