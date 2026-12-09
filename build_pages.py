"""Builds one static page per recipe (site/receptai/<slug>.html), the recipe index and sitemap.xml.

Search engines can't see recipes inside the planner app, so each recipe also gets a plain page in
Lithuanian with Recipe structured data. Prices per portion come from site/prices.js, so the daily
price workflow runs this script after scraping. Run locally with:  python build_pages.py
"""
import html, json, os, re, shutil
from datetime import date

ROOT = os.path.dirname(os.path.abspath(__file__))
SITE = os.path.join(ROOT, "site")
OUT = os.path.join(SITE, "receptai")
BASE = "https://7dienos.eimantask.com"


def load_js_object(name):
    s = open(os.path.join(SITE, name), encoding="utf-8").read()
    return json.loads(s[s.index("{"): s.rindex("}") + 1])


def load_icons():
    s = open(os.path.join(SITE, "icons.js"), encoding="utf-8").read()
    a = s.index("window.ICONS = ") + len("window.ICONS = ")
    icons = json.loads(s[a: s.index("};", a) + 1])
    b = s.index("window.MEAL_TONE = ") + len("window.MEAL_TONE = ")
    tone = json.loads(s[b: s.index("};", b) + 1])
    return icons, tone


DATA = load_js_object("planner-data.js")
PRICES = load_js_object("prices.js")
ICONS, TONE = load_icons()
ITEMS = {i["id"]: i for i in DATA["items"]}
SLOTS = {"b": "Pusryčiai", "l": "Pietūs", "d": "Vakarienė", "s": "Užkandžiai"}
SLOT_ONE = {"b": "Pusryčiai", "l": "Pietūs", "d": "Vakarienė", "s": "Užkandis"}
DIFF = {1: "Lengva", 2: "Vidutinė", 3: "Sudėtingesnė"}
XMAS = {"kucios": "Kūčios", "kaledos": "Kalėdos"}
TONES = {"warm": ("#fde4d6", "#b4441f"), "grain": ("#f8ecc9", "#8a6200"), "green": ("#e3f0e3", "#2d6a3e"), "earth": ("#efe6da", "#7a5530"),
         "blue": ("#e1ecf7", "#2c5f8f"), "red": ("#f9e0dd", "#a83a2c"), "yellow": ("#fbf0c6", "#8a6a00"), "pink": ("#f9e1ea", "#a8406a")}
GENERATED = (PRICES.get("meta") or {}).get("generated", "")[:10] or date.today().isoformat()

TR = str.maketrans("ąčęėįšųūžĄČĘĖĮŠŲŪŽ", "aceeisuuzACEEISUUZ")


def slugify(text):
    s = text.translate(TR).lower()
    return re.sub(r"[^a-z0-9]+", "-", s).strip("-")


def esc(s):
    return html.escape(str(s), quote=True)


def meal_icon(r):
    """Same rules as mealIcon() in index.html."""
    n = (r.get("en") or "").lower()
    by_name = [(r"soup|borscht|broth", "soup"), (r"pancake|blin|crepe|fritter|lietini", "pancake"), (r"salad", "salad"),
               (r"porridge|oat|semolina|granola|muesli", "porridge"), (r"sandwich|toast|bruschetta", "sandwich"),
               (r"pie|cake|kugel|muffin|cookie|bun", "pie"), (r"pizza", "pizza"), (r"wrap|tortilla|quesadilla|burrito", "wrap"),
               (r"omelet|scrambled|egg", "egg"), (r"smoothie|shake", "smoothie"), (r"stew|goulash|ragout|chili|curry", "stew")]
    for rx, ic in by_name:
        if re.search(rx, n):
            return ic
    by_ing = [("herring", "fish"), ("mackerel", "fish"), ("fishfillet", "fish"), ("tuna", "fish"), ("breast", "chicken"), ("thighs", "chicken"),
              ("sausages", "sausage"), ("porkneck", "meat"), ("mince", "meat"), ("bacon", "meat"), ("ham", "meat"), ("dumplings", "dumplings"),
              ("pasta", "pasta"), ("rice", "rice"), ("buckwheat", "grain"), ("barley", "grain"), ("potatoes", "potato"), ("lentils", "beans"),
              ("beans", "beans"), ("chickpeas", "beans"), ("peas", "beans"), ("tofu", "tofu"), ("eggs", "egg"), ("curd", "cheese"),
              ("cheese", "cheese"), ("mushrooms", "mushroom"), ("cabbage", "cabbage"), ("beets", "carrot"), ("zucchini", "zucchini"),
              ("apples", "apple"), ("bananas", "banana"), ("frozenberries", "berries"), ("yogurt", "milk"), ("kefir", "milk"), ("bread", "bread")]
    for k, ic in by_ing:
        if k in r["ing"]:
            return ic
    return "plate"


def svg(name, size=22):
    return (f'<svg viewBox="0 0 24 24" width="{size}" height="{size}" aria-hidden="true" fill="none" stroke="currentColor" '
            f'stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round">{ICONS.get(name, "")}</svg>')


def tile(r, size=44):
    ic = meal_icon(r)
    bg, fg = TONES.get(TONE.get(ic, "green"), TONES["green"])
    return f'<span class="tile" style="background:{bg};color:{fg};width:{size}px;height:{size}px">{svg(ic, int(size * .5))}</span>'


def pack_price(k):
    """Cheapest real shelf price for the planner pack among shops with online prices; estimate otherwise."""
    shops = PRICES.get("items", {}).get(k, {})
    real = [v["price"] for v in shops.values() if isinstance(v, dict) and v.get("price")]
    return min(real) if real else ITEMS[k].get("est", 0)


def portion_cost(r):
    return sum(q * pack_price(k) / ITEMS[k]["pack"] for k, q in r["ing"].items())


def kcal(r):
    tot = 0
    for k, q in r["ing"].items():
        it = ITEMS[k]
        tot += (it.get("kcal") or 0) * q * (1 if it["unit"] == "pcs" else 0.01)
    return round(tot)


def qty(q, unit):
    if unit == "pcs":
        return f"{q:g} vnt."
    if q >= 1000:
        return f"{q / 1000:g} {'kg' if unit == 'g' else 'l'}".replace(".", ",")
    return f"{q:g} {unit}"


def eur(x):
    return f"{x:.2f} €".replace(".", ",")


def is_veg(r):
    return not any(set(ITEMS[k].get("kind", [])) & {"pork", "beef", "poultry", "fish"} for k in r["ing"])


def steps(r, key):
    v = r.get(key) or r.get("steps") or []
    return v if isinstance(v, list) else [x.strip() for x in str(v).split("\n") if x.strip()]


CSS = """.more.kuc a{display:flex;align-items:center}.more.kuc .pc{margin-left:auto;padding-left:10px;white-space:nowrap;color:#1f5e3b}

@font-face{font-family:'Fraunces';font-weight:500 700;font-display:swap;src:url(/fonts/fraunces-latin-ext.woff2) format('woff2');unicode-range:U+0100-02BA,U+02BD-02C5,U+02C7-02CC,U+02CE-02D7,U+02DD-02FF,U+0304,U+0308,U+0329,U+1E00-1E9F,U+20A0-20AB,U+20AD-20C4,U+2C60-2C7F,U+A720-A7FF}
@font-face{font-family:'Fraunces';font-weight:500 700;font-display:swap;src:url(/fonts/fraunces-latin.woff2) format('woff2');unicode-range:U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+2000-206F,U+20AC,U+2122,U+2212,U+FEFF,U+FFFD}
@font-face{font-family:'Inter';font-weight:400 700;font-display:swap;src:url(/fonts/inter-latin-ext.woff2) format('woff2');unicode-range:U+0100-02BA,U+02BD-02C5,U+02C7-02CC,U+02CE-02D7,U+02DD-02FF,U+0304,U+0308,U+0329,U+1E00-1E9F,U+20A0-20AB,U+20AD-20C4,U+2C60-2C7F,U+A720-A7FF}
@font-face{font-family:'Inter';font-weight:400 700;font-display:swap;src:url(/fonts/inter-latin.woff2) format('woff2');unicode-range:U+0000-00FF,U+0131,U+0152-0153,U+02BB-02BC,U+02C6,U+02DA,U+02DC,U+2000-206F,U+20AC,U+2122,U+2212,U+FEFF,U+FFFD}
*{box-sizing:border-box}
body{margin:0;background:#fbf7ee;color:#2a2a24;font:16px/1.6 Inter,system-ui,-apple-system,"Segoe UI",Roboto,sans-serif}
a{color:#1f5e3b}
header{max-width:860px;margin:0 auto;padding:18px 20px 0;display:flex;align-items:center;gap:12px}
.logo{display:flex;align-items:center;gap:10px;text-decoration:none;color:#1f5e3b;font:600 20px Fraunces,Georgia,serif}
.logo i{font-style:normal;display:grid;place-items:center;width:34px;height:34px;border-radius:10px;background:#1f5e3b;color:#fff;font:700 20px Fraunces,Georgia,serif;position:relative}
.logo i:after{content:'';position:absolute;right:6px;bottom:6px;width:6px;height:6px;border-radius:50%;background:#f2a600}
main{max-width:860px;margin:0 auto;padding:10px 20px 50px}
.crumbs{font-size:13.5px;color:#6b6656;margin:14px 0 8px}
.crumbs a{color:#6b6656}
.card{background:#fff;border:1px solid #ebe3d1;border-radius:16px;padding:22px}
.head{display:flex;gap:16px;align-items:center}
.tile{display:inline-grid;place-items:center;border-radius:50%;flex:none}
h1{font:600 clamp(26px,4.5vw,36px)/1.15 Fraunces,Georgia,serif;margin:0;color:#1f5e3b}
.en{color:#6b6656;margin:2px 0 0;font-size:15px}
.facts{display:flex;flex-wrap:wrap;gap:8px;margin:16px 0 4px;padding:0;list-style:none}
.facts li{background:#f4eddd;border-radius:999px;padding:4px 12px;font-size:14px;display:flex;align-items:center;gap:6px}
.facts li.price{background:#e4efe6;color:#1f5e3b;font-weight:600}
h2{font:600 22px Fraunces,Georgia,serif;margin:26px 0 8px;color:#1f5e3b}
.ing{list-style:none;padding:0;margin:0;columns:2;column-gap:28px}
.ing li{padding:6px 0;border-bottom:1px solid #f0e9da;break-inside:avoid;display:flex;justify-content:space-between;gap:10px}
.ing b{font-weight:600;white-space:nowrap}
ol.steps{padding-left:22px;margin:0}
ol.steps li{margin:0 0 10px;padding-left:4px}
.tip{background:#fbf0d2;border-radius:12px;padding:12px 14px;margin-top:14px;color:#4f3a00}
.cta{margin-top:22px;background:#1f5e3b;color:#fbf7ee;border-radius:16px;padding:20px 22px;display:flex;gap:16px;align-items:center;justify-content:space-between;flex-wrap:wrap}
.cta p{margin:0;max-width:460px}
.cta b{display:block;font:600 20px Fraunces,Georgia,serif}
.btn{display:inline-block;background:#d9482b;color:#fff;text-decoration:none;font-weight:600;padding:11px 20px;border-radius:999px}
.btn:hover{background:#c23d22}
.more{display:grid;grid-template-columns:repeat(auto-fill,minmax(230px,1fr));gap:10px;padding:0;list-style:none;margin:0}
.more a{display:flex;gap:10px;align-items:center;background:#fff;border:1px solid #ebe3d1;border-radius:14px;padding:10px 12px;text-decoration:none;color:#2a2a24}
.more a:hover{border-color:#1f5e3b}
.more small{display:block;color:#6b6656;font-size:12.5px}
.note{font-size:13px;color:#6b6656;margin-top:8px}
footer{max-width:860px;margin:0 auto;padding:0 20px 40px;font-size:13px;color:#6b6656}
@media (max-width:600px){.ing{columns:1}.card{padding:16px}}
@media print{.cta,.more,header,footer,.crumbs{display:none}body{background:#fff}.card{border:0;padding:0}}
"""


def page(title, desc, canonical, body, ld, og="/og.png"):
    return f"""<!DOCTYPE html>
<html lang="lt">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>{esc(title)}</title>
<meta name="description" content="{esc(desc)}">
<link rel="canonical" href="{canonical}">
<meta name="theme-color" content="#1f5e3b">
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<link rel="apple-touch-icon" href="/apple-touch-icon.png">
<meta property="og:type" content="article">
<meta property="og:site_name" content="Septynios Dienos">
<meta property="og:title" content="{esc(title)}">
<meta property="og:description" content="{esc(desc)}">
<meta property="og:url" content="{canonical}">
<meta property="og:image" content="{BASE}{og}">
<meta property="og:locale" content="lt_LT">
<meta name="twitter:card" content="summary_large_image">
<script type="application/ld+json">{json.dumps(ld, ensure_ascii=False)}</script>
<style>{CSS}</style>
</head>
<body>
<header><a class="logo" href="/"><i>7</i>Septynios Dienos</a></header>
<main>
{body}
</main>
<footer>Septynios Dienos · nemokamas savaitės mitybos planuotojas su tikromis Maximos, Rimi, IKI ir Lidl kainomis. Kainos atnaujintos {GENERATED} ir parduotuvėje gali skirtis.</footer>
</body>
</html>
"""


def recipe_image(r):
    """A simple 1200x900 picture card per recipe for search results: meal icon, name, time and kcal (no price, so it stays the same every day)."""
    ic = meal_icon(r)
    bg, fg = TONES.get(TONE.get(ic, "green"), TONES["green"])
    name = r["lt"]
    words, lines, cur = name.split(), [], ""
    for w in words:                                   # wrap the name onto up to 3 lines
        if len(cur) + len(w) + 1 > 20 and cur:
            lines.append(cur); cur = w
        else:
            cur = (cur + " " + w).strip()
    lines.append(cur); lines = lines[:3]
    y0 = 560 - (len(lines) - 1) * 40
    text = "".join(f'<text x="600" y="{y0 + i * 84}" text-anchor="middle" font-family="Georgia,serif" font-size="72" font-weight="700" fill="#2a2a24">{esc(l)}</text>' for i, l in enumerate(lines))
    return f"""<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 900" width="1200" height="900">
<rect width="1200" height="900" fill="#fbf7ee"/><rect x="40" y="40" width="1120" height="820" rx="56" fill="#fff" stroke="#ebe3d1" stroke-width="4"/>
<circle cx="600" cy="290" r="150" fill="{bg}"/>
<g transform="translate(456 146) scale(12)" fill="none" stroke="{fg}" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round">{ICONS.get(ic, "")}</g>
{text}
<text x="600" y="{y0 + len(lines) * 84 + 30}" text-anchor="middle" font-family="Arial,sans-serif" font-size="40" fill="#6b6656">{r["time"]} min · ~{kcal(r)} kcal</text>
<text x="600" y="815" text-anchor="middle" font-family="Georgia,serif" font-size="34" font-weight="700" fill="#1f5e3b">Septynios Dienos</text>
</svg>"""


def recipe_page(r, slug, others):
    name = r["lt"]
    cost = portion_cost(r)
    kc = kcal(r)
    slot_names = [SLOT_ONE[s] for s in r["slots"] if s in SLOT_ONE] + ([XMAS[r["xmas"]]] if r.get("xmas") in XMAS else [])
    ing_rows = [(ITEMS[k]["lt"], qty(q, ITEMS[k]["unit"])) for k, q in r["ing"].items()]
    st = steps(r, "steps_lt")
    tip = r.get("tip_lt") or ""
    url = f"{BASE}/receptai/{slug}"
    desc = (f"{name}: {r['time']} min, apie {eur(cost)} porcijai. Ingredientai: "
            + ", ".join(n.lower() for n, _ in ing_rows[:6]) + ". Receptas su tikromis parduotuvių kainomis.")
    if len(desc) > 158:
        desc = desc[:155].rsplit(" ", 1)[0] + "…"
    facts = [f'<li>{svg("clock", 16)} {r["time"]} min</li>', f'<li>{DIFF.get(r.get("diff"), "")}</li>',
             f'<li>{" · ".join(slot_names)}</li>', f'<li>{svg("flame", 16)} ~{kc} kcal</li>']
    if is_veg(r):
        facts.append(f'<li>{svg("leaf", 16)} Vegetariškas</li>')
    facts.append(f'<li class="price">~{eur(cost)} porcijai</li>')
    more = "".join(f'<li><a href="/receptai/{s2}">{tile(r2, 34)}<span>{esc(r2["lt"])}<small>{r2["time"]} min · ~{eur(portion_cost(r2))}</small></span></a></li>'
                   for r2, s2 in others)
    body = f"""<nav class="crumbs"><a href="/">Septynios Dienos</a> › <a href="/receptai/">Receptai</a> › {esc(name)}</nav>
<article class="card">
  <div class="head">{tile(r, 56)}<div><h1>{esc(name)}</h1><p class="en" lang="en">{esc(r.get('en', ''))}</p></div></div>
  <ul class="facts">{''.join(facts)}</ul>
  <h2>Ingredientai <span style="font:400 14px Inter,sans-serif;color:#6b6656">· 1 porcijai</span></h2>
  <ul class="ing">{''.join(f'<li><span>{esc(n)}</span><b>{esc(q)}</b></li>' for n, q in ing_rows)}</ul>
  <p class="note">Kaina apskaičiuota pagal pigiausias {GENERATED} rastas Maximos, Rimi ir IKI kainas, proporcingai sunaudojamam kiekiui.</p>
  <h2>Gaminimas</h2>
  <ol class="steps">{''.join(f'<li>{esc(x)}</li>' for x in st)}</ol>
  {f'<p class="tip"><b>Patarimas.</b> {esc(tip)}</p>' if tip else ''}
</article>
<section class="cta"><p><b>Visa savaitė už jūsų biudžetą</b>Sudarykite 7 dienų meniu su šiuo ir kitais receptais bei pirkinių sąrašu pagal tikras kainas.</p><a class="btn" href="/">Sudaryti meniu</a></section>
<h2>Panašūs receptai</h2>
<ul class="more">{more}</ul>"""
    ld = [{
        "@context": "https://schema.org", "@type": "Recipe", "name": name, "alternateName": r.get("en", ""),
        "description": desc, "inLanguage": "lt", "url": url, "image": [f"{BASE}/receptai/img/{slug}.svg"],
        "author": {"@type": "Organization", "name": "Septynios Dienos", "url": BASE + "/"},
        "totalTime": f"PT{r['time']}M", "recipeYield": "1 porcija", "recipeCategory": ", ".join(slot_names),
        "recipeCuisine": "Lietuviška" if r.get("xmas") else None,
        "recipeIngredient": [f"{n} – {q}" for n, q in ing_rows],
        "recipeInstructions": [{"@type": "HowToStep", "text": x} for x in st],
        "nutrition": {"@type": "NutritionInformation", "calories": f"{kc} kcal"},
        "estimatedCost": {"@type": "MonetaryAmount", "currency": "EUR", "value": round(cost, 2)},
        **({"suitableForDiet": "https://schema.org/VegetarianDiet"} if is_veg(r) else {}),
    }, {"@context": "https://schema.org", "@type": "BreadcrumbList", "itemListElement": [
        {"@type": "ListItem", "position": 1, "name": "Septynios Dienos", "item": BASE + "/"},
        {"@type": "ListItem", "position": 2, "name": "Receptai", "item": BASE + "/receptai/"},
        {"@type": "ListItem", "position": 3, "name": name, "item": url}]}]
    ld[0] = {k: v for k, v in ld[0].items() if v is not None}
    return page(f"{name} – receptas ir kaina | Septynios Dienos", desc, url, body, ld)


def build_kucios(recipes, slugs):
    """/kucios: a plain page for "Kūčių patiekalai", "12 Kūčių patiekalų kaina" searches, with today's prices."""
    menu = (DATA.get("xmas") or {}).get("kucios", [])
    by_id = {r["id"]: r for r in recipes}
    guests = 4
    rows, total = [], 0
    for x in menu:
        r = by_id.get(x["id"])
        if not r:
            continue
        c = portion_cost(r) * x.get("f", 1) * guests
        if x.get("on"):
            total += c
        rows.append((r, c, x.get("on")))
    n_on = sum(1 for _, _, on in rows if on)
    lis = "".join(f'<li><a href="/receptai/{slugs[r["id"]]}">{tile(r, 34)}<span>{esc(r["lt"])}<small>{r["time"]} min{" · tradicinis" if on else ""}</small></span><b class="pc">~{eur(c)}</b></a></li>'
                  for r, c, on in sorted(rows, key=lambda t: (not t[2], t[0]["lt"])))
    desc = (f"12 Kūčių patiekalų {guests} asmenims – apie {eur(total)} pagal šiandienines Maximos, Rimi, IKI ir Lidl kainas. "
            "Patiekalų sąrašas, receptai ir pirkinių sąrašas.")
    body = f"""<nav class="crumbs"><a href="/">Septynios Dienos</a> › Kūčios</nav>
<h1>Kūčių stalas: 12 patiekalų ir jų kaina</h1>
<p>Kūčių vakarą tradiciškai valgoma 12 pasninko patiekalų – be mėsos, pieno ir kiaušinių. Žemiau – {len(rows)} patiekalų su receptais ir kainomis {guests} asmenims, apskaičiuotomis pagal pigiausias {GENERATED} rastas parduotuvių kainas.</p>
<section class="cta"><p><b>{n_on} tradicinių patiekalų {guests} asmenims ≈ {eur(total)}</b>Pasirinkite savo patiekalus, svečių skaičių ir biudžetą – programėlė sudarys pirkinių sąrašą pagal parduotuves ir gaminimo planą.</p><a class="btn" href="/#kaledos">Planuoti Kūčias</a></section>
<h2>Kūčių patiekalai</h2>
<ul class="more kuc">{lis}</ul>
<p class="note">Kainos – sunaudojamo kiekio kaina (be likučių). Tikslią pirkinių sumą su pakuočių dydžiais rasite programėlėje.</p>"""
    ld = [{"@context": "https://schema.org", "@type": "ItemList", "name": "Kūčių patiekalai", "url": BASE + "/kucios",
           "itemListElement": [{"@type": "ListItem", "position": i + 1, "url": f"{BASE}/receptai/{slugs[r['id']]}", "name": r["lt"]} for i, (r, _, _) in enumerate(rows)]},
          {"@context": "https://schema.org", "@type": "BreadcrumbList", "itemListElement": [
              {"@type": "ListItem", "position": 1, "name": "Septynios Dienos", "item": BASE + "/"},
              {"@type": "ListItem", "position": 2, "name": "Kūčios", "item": BASE + "/kucios"}]}]
    open(os.path.join(SITE, "kucios.html"), "w", encoding="utf-8").write(
        page("Kūčių patiekalai ir jų kaina – 12 patiekalų | Septynios Dienos", desc, BASE + "/kucios", body, ld, og="/og-kaledos.png"))


def main():
    recipes = DATA["recipes"]
    slugs, used = {}, set()
    for r in recipes:
        s = slugify(r["lt"]) or r["id"]
        while s in used:
            s += "-" + r["id"]
        used.add(s); slugs[r["id"]] = s
    if os.path.isdir(OUT):
        shutil.rmtree(OUT)
    os.makedirs(os.path.join(OUT, "img"))
    for r in recipes:
        same = [x for x in recipes if x is not r and set(x["slots"]) & set(r["slots"]) and bool(x.get("xmas")) == bool(r.get("xmas"))]
        same.sort(key=lambda x: (abs(portion_cost(x) - portion_cost(r)), x["lt"]))
        others = [(x, slugs[x["id"]]) for x in same[:6]]
        open(os.path.join(OUT, slugs[r["id"]] + ".html"), "w", encoding="utf-8").write(recipe_page(r, slugs[r["id"]], others))
        open(os.path.join(OUT, "img", slugs[r["id"]] + ".svg"), "w", encoding="utf-8").write(recipe_image(r))
    build_kucios(recipes, slugs)
    # index
    groups = [(SLOTS[k], [r for r in recipes if k in r["slots"] and not r.get("xmas")]) for k in SLOTS]
    groups.append(("Kūčių ir Kalėdų stalui", [r for r in recipes if r.get("xmas")]))
    sec = ""
    for title, lst in groups:
        if not lst:
            continue
        lst = sorted(lst, key=lambda r: r["lt"])
        sec += f'<h2>{esc(title)} <span style="font:400 14px Inter,sans-serif;color:#6b6656">· {len(lst)}</span></h2><ul class="more">' + "".join(
            f'<li><a href="/receptai/{slugs[r["id"]]}">{tile(r, 34)}<span>{esc(r["lt"])}<small>{r["time"]} min · ~{eur(portion_cost(r))} porcijai</small></span></a></li>'
            for r in lst) + "</ul>"
    n = len(recipes)
    desc = f"{n} pigių receptų su kainomis porcijai: pusryčiai, pietūs, vakarienė, užkandžiai ir Kūčių patiekalai. Kainos pagal Maximą, Rimi ir IKI."
    body = f"""<nav class="crumbs"><a href="/">Septynios Dienos</a> › Receptai</nav>
<h1>Pigūs receptai su kainomis</h1>
<p>{n} paprastų receptų iš savaitės meniu planuotojo. Prie kiekvieno – apytikslė porcijos kaina pagal šiandienines parduotuvių kainas.</p>
<section class="cta" style="margin-top:14px"><p><b>Nenorite rinktis patys?</b>Įveskite biudžetą ir gaukite visos savaitės meniu su pirkinių sąrašu.</p><a class="btn" href="/">Sudaryti meniu</a></section>
{sec}"""
    ld = {"@context": "https://schema.org", "@type": "CollectionPage", "name": "Pigūs receptai su kainomis", "url": BASE + "/receptai/", "inLanguage": "lt",
          "hasPart": [{"@type": "Recipe", "name": r["lt"], "url": f"{BASE}/receptai/{slugs[r['id']]}"} for r in recipes]}
    open(os.path.join(OUT, "index.html"), "w", encoding="utf-8").write(
        page("Pigūs receptai su kainomis | Septynios Dienos", desc, BASE + "/receptai/", body, ld))
    # sitemap
    urls = [(BASE + "/", "daily", "1.0"), (BASE + "/kucios", "daily", "0.9"), (BASE + "/receptai/", "weekly", "0.8")] + [(f"{BASE}/receptai/{slugs[r['id']]}", "weekly", "0.6") for r in recipes]
    sm = ['<?xml version="1.0" encoding="UTF-8"?>', '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">']
    sm += [f"  <url><loc>{u}</loc><lastmod>{GENERATED}</lastmod><changefreq>{c}</changefreq><priority>{p}</priority></url>" for u, c, p in urls]
    sm.append("</urlset>")
    open(os.path.join(SITE, "sitemap.xml"), "w", encoding="utf-8").write("\n".join(sm) + "\n")
    print(f"Built {len(recipes)} recipe pages, the recipe index and sitemap.xml ({len(urls)} URLs)")


if __name__ == "__main__":
    main()
