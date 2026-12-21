// Checks the recipe data (site/planner-data.js and site/recipe-texts.js): node tools/check-recipes.mjs
// tools/check-site.mjs runs it too, so it runs on every push and pull request and before every Cloudflare deploy:
// a recipe with an unknown ingredient, missing steps or a broken field never reaches visitors. Plain Node, no packages.
import { readFileSync } from 'node:fs';
import { join, dirname } from 'node:path';
import { fileURLToPath } from 'node:url';

const ROOT = join(dirname(fileURLToPath(import.meta.url)), '..');
const read = f => readFileSync(join(ROOT, f), 'utf8');
const data = f => { const t = read(f); return JSON.parse(t.slice(t.indexOf('{'), t.lastIndexOf('}') + 1)); };
// the same page address as build_pages.py's slugify()
const TR = { ą: 'a', č: 'c', ę: 'e', ė: 'e', į: 'i', š: 's', ų: 'u', ū: 'u', ž: 'z' };
export const slugify = s => s.toLowerCase().replace(/[ąčęėįšųūž]/g, c => TR[c]).replace(/[^a-z0-9]+/g, '-').replace(/^-+|-+$/g, '');

export function checkRecipes() {
  const errors = [], warnings = [], err = m => errors.push(m), warn = m => warnings.push(m);
  let D, T;
  try { D = data('site/planner-data.js'); } catch (e) { return { errors: [`site/planner-data.js: not valid JSON (${e.message})`], warnings, summary: '' }; }
  try { T = data('site/recipe-texts.js'); } catch (e) { return { errors: [`site/recipe-texts.js: not valid JSON (${e.message})`], warnings, summary: '' }; }
  // the allergens, diets, kitchen tools and shop aisles the app knows (taken from its code, so a new one only needs adding there)
  const core = read('site/app-core.js');
  const keysOf = name => { const m = core.match(new RegExp(`const ${name} = \\{([\\s\\S]*?)\\};`)); return new Set(m ? [...m[1].matchAll(/(?:^|[,{\s])(\w+):\s*\[/g)].map(x => x[1]) : []); };
  const ALLERGENS = keysOf('ALLERGENS'), EQUIP = keysOf('EQUIP'), CATS = new Set(Object.keys(JSON.parse('{' + (core.match(/const CATS = \{([\s\S]*?)\};/) || ['', ''])[1].replace(/'/g, '"') + '}')));
  const KINDS = new Set(['pork', 'beef', 'poultry', 'fish', 'dairy', 'egg', 'honey']);
  if (!ALLERGENS.size || !EQUIP.size || !CATS.size) err('tools/check-recipes.mjs could not read ALLERGENS, EQUIP or CATS from site/app-core.js');

  // ingredients
  const I = new Map();
  for (const it of D.items || []) {
    const p = `ingredient "${it.id}"`;
    if (!/^[a-z0-9_]+$/.test(it.id || '')) err(`${p}: the id must be lowercase letters, digits or _`);
    if (I.has(it.id)) err(`${p}: the id is used twice`);
    I.set(it.id, it);
    if (!it.name || !it.lt) err(`${p}: needs an English "name" and a Lithuanian "lt"`);
    if (!['g', 'ml', 'pcs'].includes(it.unit)) err(`${p}: unit must be g, ml or pcs`);
    if (!(it.pack > 0)) err(`${p}: "pack" (usual pack size) must be above 0`);
    if (!(it.est > 0)) err(`${p}: "est" (estimated pack price) must be above 0`);
    if (!CATS.has(it.cat)) err(`${p}: unknown category "${it.cat}" (one of: ${[...CATS].join(', ')})`);
    for (const f of ['al', 'may']) for (const a of it[f] || []) if (!ALLERGENS.has(a)) err(`${p}: unknown allergen "${a}" in "${f}"`);
    for (const a of it.may || []) if ((it.al || []).includes(a)) err(`${p}: "${a}" is in both "al" (always) and "may" (depends on the brand)`);
    for (const k of it.kind || []) if (!KINDS.has(k)) err(`${p}: unknown kind "${k}" (one of: ${[...KINDS].join(', ')})`);
    if (!(it.kcal >= 0) || !(it.prot >= 0)) err(`${p}: "kcal" and "prot" (per 100 g/ml, or per piece) are needed`);
    if (!it.search || typeof it.search.q !== 'string' || !it.search.q.trim()) err(`${p}: "search.q" (what to search for in the shops) is needed`);
  }

  // recipes
  const ids = new Set(), slugs = new Map(), recipes = D.recipes || [];
  const kc = r => Object.entries(r.ing || {}).reduce((a, [k, q]) => a + (I.has(k) ? (I.get(k).kcal || 0) * q * (I.get(k).unit === 'pcs' ? 1 : 0.01) : 0), 0);
  for (const r of recipes) {
    const p = `recipe "${r.id}"`;
    if (!/^[a-z0-9_]+$/.test(r.id || '')) err(`${p}: the id must be lowercase letters, digits or _`);
    if (ids.has(r.id)) err(`${p}: the id is used twice`);
    ids.add(r.id);
    if (!r.en || !r.lt) err(`${p}: needs an English "en" and a Lithuanian "lt" name`);
    if (!r.alias) {
      const s = slugify(r.lt || '');
      if (slugs.has(s)) warn(`${p}: same Lithuanian name as "${slugs.get(s)}", so its page gets a longer address (/receptai/${s}-${r.id})`);
      else slugs.set(s, r.id);
    }
    // Christmas dishes and aliases (an old id of another recipe) may have no weekly meals
    if (!Array.isArray(r.slots) || (!r.slots.length && !r.xmas && !r.alias) || r.slots.some(s => !'bldst'.includes(s) || s.length !== 1) || new Set(r.slots).size !== r.slots.length)
      err(`${p}: "slots" must list meals from b (breakfast), l (lunch), d (dinner), s (snack), t (treat)`);
    const ing = Object.entries(r.ing || {});
    if (!ing.length) err(`${p}: no ingredients`);
    for (const [k, q] of ing) {
      if (!I.has(k)) err(`${p}: unknown ingredient "${k}" (add it to "items" first)`);
      if (typeof q !== 'number' || !(q > 0)) err(`${p}: amount of "${k}" must be a number above 0 (per portion, in the ingredient's unit)`);
    }
    if (!Number.isInteger(r.time) || r.time < 1 || r.time > 240) err(`${p}: "time" must be whole minutes, 1–240`);
    if (![1, 2, 3].includes(r.diff)) err(`${p}: "diff" must be 1 (easy), 2 or 3`);
    if (!['light', 'medium', 'heavy'].includes(r.weight)) err(`${p}: "weight" must be light, medium or heavy`);
    if (!Array.isArray(r.eq) || r.eq.some(g => !Array.isArray(g) || !g.length || g.some(e => !EQUIP.has(e))))
      err(`${p}: "eq" must be a list of choices, like [["stove"],["oven","airfryer"]], from: ${[...EQUIP].join(', ')}`);
    if (r.keeps !== undefined && r.keeps !== false) err(`${p}: "keeps" is only written as false (doesn't reheat well)`);
    if (r.xmas !== undefined && !Object.hasOwn(D.xmas || {}, r.xmas)) err(`${p}: "xmas" must be one of ${Object.keys(D.xmas || {}).join(', ')}`);
    if (r.alias !== undefined && !recipes.some(x => x.id === r.alias)) err(`${p}: "alias" points to a recipe that doesn't exist`);
    if (r.ahead !== undefined && r.ahead !== true) err(`${p}: "ahead" (cooked the day before) is only written as true`);
    for (const k of ['steps', 'steps_lt', 'tip', 'tip_lt']) if (k in r) err(`${p}: "${k}" belongs in site/recipe-texts.js (see tools/recipes.py)`);
    // texts
    const x = T[r.id];
    if (!x) { err(`${p}: no steps in site/recipe-texts.js`); continue; }
    const en = x.steps, lt = x.steps_lt;
    if (!Array.isArray(en) || !Array.isArray(lt) || !en.length || !lt.length) err(`${p}: needs "steps" and "steps_lt" lists in site/recipe-texts.js`);
    else if (en.length !== lt.length) err(`${p}: ${en.length} English steps but ${lt.length} Lithuanian ones (they must match one to one)`);
    if (!!x.tip !== !!x.tip_lt) err(`${p}: the tip is in one language only`);
    for (const s of [...(en || []), ...(lt || []), x.tip || '', x.tip_lt || '']) {
      if (typeof s !== 'string') { err(`${p}: a step is not text`); continue; }
      if (s !== s.trim() || /\s{2,}|\s[,.;:!?]/.test(s)) err(`${p}: extra spaces in "${s.slice(0, 50)}…"`);
      if (/\d-\d/.test(s)) warn(`${p}: write ranges with an en dash (5–7 min), not a hyphen: "${s.slice(0, 50)}…"`);
    }
    // energy per portion that is probably a typo in an amount
    const k = kc(r), main = r.slots.some(s => 'ld'.includes(s));
    if (main && (k < 150 || k > 1300)) warn(`${p}: ${Math.round(k)} kcal a portion for a lunch or dinner: check the amounts`);
    else if (r.slots.includes('b') && (k < 150 || k > 1000)) warn(`${p}: ${Math.round(k)} kcal a portion for a breakfast: check the amounts`);
    else if (r.slots.some(s => 'st'.includes(s)) && !main && k > 700) warn(`${p}: ${Math.round(k)} kcal a portion for a snack or treat: check the amounts`);
  }
  for (const id of Object.keys(T)) if (!ids.has(id)) err(`site/recipe-texts.js: "${id}" has steps but no recipe in site/planner-data.js`);
  for (const [menu, list] of Object.entries(D.xmas || {})) for (const x of list) if (!ids.has(x.id)) err(`Christmas menu "${menu}": recipe "${x.id}" doesn't exist`);
  // recipes the static pages name by id (holiday pages in build_pages.py)
  for (const m of read('build_pages.py').matchAll(/\[("[a-z0-9_]+"(?:,\s*"[a-z0-9_]+")+)\]/g))
    for (const id of JSON.parse('[' + m[1] + ']')) if (!ids.has(id) && !I.has(id) && !/^[a-z]$/.test(id)) err(`build_pages.py names recipe "${id}", which doesn't exist`);

  const by = s => recipes.filter(r => r.slots && r.slots.includes(s)).length;
  return { errors, warnings, summary: `${I.size} ingredients, ${recipes.length} recipes (breakfast ${by('b')}, lunch ${by('l')}, dinner ${by('d')}, snack ${by('s')}, treat ${by('t')})` };
}

if (process.argv[1] && fileURLToPath(import.meta.url) === process.argv[1]) {
  const { errors, warnings, summary } = checkRecipes();
  for (const w of warnings) console.log('warning: ' + w);
  for (const e of errors) console.error('ERROR: ' + e);
  console.log(errors.length ? `\n${errors.length} problem(s) in the recipe data.` : `Recipe data checks passed: ${summary}.`);
  process.exit(errors.length ? 1 : 0);
}
