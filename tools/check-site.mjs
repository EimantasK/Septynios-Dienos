// Quick checks of the site's files before they go live: node tools/check-site.mjs
// Runs on every push (.github/workflows/checks.yml) and before every Cloudflare deploy (wrangler.jsonc "build"),
// so a broken file never reaches visitors. Plain Node, no packages.
import { readFileSync, readdirSync, existsSync, statSync } from 'node:fs';
import { join, dirname, relative } from 'node:path';
import { fileURLToPath } from 'node:url';
import { spawnSync } from 'node:child_process';
import { checkRecipes } from './check-recipes.mjs';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const SITE = join(ROOT, 'site');
const errors = [], warnings = [];
const err = m => errors.push(m), warn = m => warnings.push(m);
const read = f => readFileSync(f, 'utf8');
const walk = (d, out = []) => { for (const f of readdirSync(d)) { const p = join(d, f); statSync(p).isDirectory() ? walk(p, out) : out.push(p); } return out; };
const files = walk(SITE), rel = f => relative(ROOT, f).replace(/\\/g, '/');

// 1. every script parses
for (const f of [...files.filter(f => f.endsWith('.js')), join(ROOT, 'worker.js'), ...walk(join(ROOT, 'tools')).filter(f => /\.m?js$/.test(f))]) {
  const r = spawnSync(process.execPath, ['--check', f], { encoding: 'utf8' });
  if (r.status !== 0) err(`${rel(f)} does not parse:\n${(r.stderr || '').split('\n').slice(0, 6).join('\n')}`);
}

// 2. pages: scripts and styles they load exist, no inline scripts (the security policy blocks them), a language and a title
const html = files.filter(f => f.endsWith('.html'));
for (const f of html) {
  const t = read(f), base = dirname(f);
  if (!/<html lang="(lt|en)"/.test(t)) err(`${rel(f)}: <html lang> missing`);
  if (!/<title>[^<]{3,}<\/title>/.test(t)) err(`${rel(f)}: <title> missing`);
  for (const m of t.matchAll(/<script\b([^>]*)>([\s\S]*?)<\/script>/g)) {
    const src = (m[1].match(/\bsrc="([^"]+)"/) || [])[1], type = (m[1].match(/\btype="([^"]+)"/) || [])[1];
    if (!src && type !== 'application/ld+json' && m[2].trim()) err(`${rel(f)}: inline <script> (blocked by the Content-Security-Policy)`);
    if (type === 'application/ld+json') { try { JSON.parse(m[2]); } catch (e) { err(`${rel(f)}: structured data is not valid JSON (${e.message})`); } }
    if (src && !/^https?:/.test(src) && !existsSync(src.startsWith('/') ? join(SITE, src) : join(base, src))) err(`${rel(f)}: script ${src} does not exist`);
  }
  for (const m of t.matchAll(/<link\b[^>]*rel="(stylesheet|manifest|icon|apple-touch-icon|preload)"[^>]*href="([^"]+)"/g)) {
    const h = m[2]; if (/^https?:/.test(h)) continue;
    if (!existsSync(h.startsWith('/') ? join(SITE, h) : join(base, h))) err(`${rel(f)}: ${m[1]} ${h} does not exist`);
  }
}

// 3. the offline copy (service worker) only lists files that exist, and every script the planner loads is in it
const sw = read(join(SITE, 'sw.js')), core = JSON.parse(sw.match(/const CORE = (\[[\s\S]*?\]);/)[1].replace(/'/g, '"'));
for (const p of core) if (p !== './' && !existsSync(join(SITE, p))) err(`sw.js: ${p} is in CORE but does not exist`);
for (const m of read(join(SITE, 'index.html')).matchAll(/<script src="([^"]+)"([^>]*)>/g)) if (!/type="text\/plain"/.test(m[2]) && !core.includes('./' + m[1])) err(`sw.js: ${m[1]} is loaded by index.html but not kept for offline use (CORE)`);

// 4. interface texts: no name used twice, and every t('name') in the code exists
const texts = new Map();
for (const f of files.filter(f => f.endsWith('.js'))) {
  const t = read(f);
  for (const start of ['const TXT = {', 'const FTXT={']) {
    const i = t.indexOf(start); if (i < 0) continue;
    let depth = 0, j = i + start.length - 1;
    for (; j < t.length; j++) { if (t[j] === '{') depth++; else if (t[j] === '}' && !--depth) break; }
    for (const m of t.slice(i + start.length, j).matchAll(/(?:^|[\s,{])([A-Za-z_$][\w$]*)\s*:\s*\[/g)) {
      if (texts.has(m[1])) err(`text "${m[1]}" is defined twice (${texts.get(m[1])} and ${rel(f)}): one hides the other`);
      else texts.set(m[1], rel(f));
    }
  }
}
for (const f of files.filter(f => f.endsWith('.js'))) {
  for (const m of read(f).matchAll(/\bt\('([A-Za-z_$][\w$]*)'[,)]/g)) if (!texts.has(m[1])) err(`${rel(f)}: t('${m[1]}') has no text`);
  for (const m of read(f).matchAll(/data-t="([\w$]+)"/g)) if (!texts.has(m[1])) err(`${rel(f)}: data-t="${m[1]}" has no text`);
}
for (const m of read(join(SITE, 'index.html')).matchAll(/data-t[sap]?="([\w$]+)"/g)) if (!texts.has(m[1])) err(`index.html: data-t="${m[1]}" has no text`);

// 5. data files parse
for (const f of [...files.filter(f => f.endsWith('.json') || f.endsWith('.webmanifest')), join(ROOT, 'product-fixes.json'), join(ROOT, 'photos.json'), join(ROOT, 'price-log.json')]) {
  if (!existsSync(f)) continue;
  try { JSON.parse(read(f)); } catch (e) { err(`${rel(f)} is not valid JSON: ${e.message}`); }
}
for (const name of ['planner-data.js', 'recipe-texts.js', 'prices.js']) {
  const t = read(join(SITE, name));
  try { JSON.parse(t.slice(t.indexOf('{'), t.lastIndexOf('}') + 1)); } catch (e) { err(`site/${name}: the data is not valid JSON (${e.message})`); }
}

// the manifest's screenshots and shortcut icons exist (the install screen shows them)
{ const man = JSON.parse(read(join(SITE, 'manifest.webmanifest')));
  for (const x of [...(man.icons || []), ...(man.screenshots || []), ...(man.shortcuts || []).flatMap(s => s.icons || [])]) if (!existsSync(join(SITE, x.src))) err(`manifest.webmanifest: ${x.src} does not exist`); }

// 6. every page in the sitemap exists
for (const m of read(join(SITE, 'sitemap.xml')).matchAll(/<loc>https:\/\/7dienos\.eimantask\.com(\/[^<]*)<\/loc>/g)) {
  const p = m[1] === '/' ? 'index.html' : m[1].endsWith('/') ? m[1].slice(1) + 'index.html' : m[1].slice(1) + '.html';
  if (!existsSync(join(SITE, p))) err(`sitemap.xml lists ${m[1]}, but site/${p} does not exist`);
}

// 7. security.txt must not run out (RFC 9116: "Expires")
const sec = join(SITE, 'security.txt');                 // served at /.well-known/security.txt by worker.js
if (!existsSync(sec)) err('site/security.txt is missing');
else {
  const exp = Date.parse((read(sec).match(/^Expires:\s*(\S+)/m) || [])[1] || '');
  const days = (exp - Date.now()) / 864e5;
  if (!(days > 0)) err('site/security.txt has expired: move its Expires date a year ahead');
  else if (days < 45) warn(`site/security.txt expires in ${Math.floor(days)} days: move its Expires date a year ahead`);
}

// 8. the recipe data (tools/check-recipes.mjs): ingredients exist, steps in both languages, valid fields
const rc = checkRecipes();
rc.errors.forEach(err); rc.warnings.forEach(warn);

for (const w of warnings) console.log('warning: ' + w);
for (const e of errors) console.error('ERROR: ' + e);
console.log(errors.length ? `\n${errors.length} problem(s): fix them before publishing.` : `Site checks passed (${html.length} pages, ${texts.size} texts; ${rc.summary}).`);
process.exit(errors.length ? 1 : 0);
