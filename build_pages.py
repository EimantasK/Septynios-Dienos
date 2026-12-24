"""Builds one static page per recipe (site/receptai/<slug>.html, and in English site/en/recipes/<slug>.html),
the recipe indexes, the holiday pages, the price collection log (/kainu-rinkimas, from price-log.json) and sitemap.xml.

Search engines can't see recipes inside the planner app, so each recipe also gets a plain page in
Lithuanian and in English with Recipe structured data (the two link to each other with hreflang). Prices per portion come from site/prices.js, so the daily
price workflow runs this script after scraping. Run locally with:  python build_pages.py
"""
import html, json, os, re, shutil
from urllib.parse import quote
from datetime import date, timedelta
import price_log

ROOT = os.path.dirname(os.path.abspath(__file__))
SITE = os.path.join(ROOT, "site")
OUT = os.path.join(SITE, "receptai")
BASE = "https://7dienos.eimantask.com"
REPO_URL = "https://github.com/EimantasK/Septynios-Dienos"   # the public code: linked from /apie
SUPPORT_URL = "https://ko-fi.com/D7W62C51I3"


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
TEXTS = load_js_object("recipe-texts.js")             # steps and tips live in their own file (see tools/recipes.py)
for _r in DATA["recipes"]:
    _r.update(TEXTS.get(_r["id"], {}))
PRICES = load_js_object("prices.js")
ICONS, TONE = load_icons()
ITEMS = {i["id"]: i for i in DATA["items"]}
SLOTS = {"b": "Pusryčiai", "l": "Pietūs", "d": "Vakarienė", "s": "Užkandžiai", "t": "Skanėstai"}
SLOT_ONE = {"b": "Pusryčiai", "l": "Pietūs", "d": "Vakarienė", "s": "Užkandis", "t": "Skanėstas"}
DIFF = {1: "Lengva", 2: "Vidutinė", 3: "Sudėtingesnė"}
WEIGHT_LT = {"light": "Lengvas", "medium": "Vidutinis", "heavy": "Sotus"}
XMAS = {"kucios": "Kūčios", "kaledos": "Kalėdos"}
TONES = {"warm": ("#fde4d6", "#b4441f"), "grain": ("#f8ecc9", "#8a6200"), "green": ("#e3f0e3", "#2d6a3e"), "earth": ("#efe6da", "#7a5530"),
         "blue": ("#e1ecf7", "#2c5f8f"), "red": ("#f9e0dd", "#a83a2c"), "yellow": ("#fbf0c6", "#8a6a00"), "pink": ("#f9e1ea", "#a8406a")}
PHOTOS_FILE = os.path.join(ROOT, "photos.json")      # visitors' dish photos, added with add_photo.py
PHOTOS = json.load(open(PHOTOS_FILE, encoding="utf-8")) if os.path.exists(PHOTOS_FILE) else []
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
    by_name = [(r"soup|borscht|broth", "soup"), (r"pancake|blin|crepe|fritter|lietini", "pancake"), (r"salad", "salad"), (r"cookie|biscuit|doughnut", "cookie"),
               (r"porridge|oat|semolina|granola|muesli", "porridge"), (r"sandwich|toast|bruschetta", "sandwich"), (r"garlic bread|bread sticks", "bread"),
               (r"ice cream|sundae", "icecream"), (r"popcorn|crisps|corn sticks", "popcorn"),
               (r"chocolate|cocoa|brownie|halva|fudge|truffle", "chocolate"),
               (r"fish ?cakes?", "fish"), (r"cake|tiramisu|trifle|banana bread", "cake"), (r"pie|kugel|muffin|bun|pastr", "pie"), (r"pizza", "pizza"), (r"wrap|tortilla|quesadilla|burrito", "wrap"),
               (r"omelet|scrambled|egg", "egg"), (r"smoothie|shake", "smoothie"), (r"stew|goulash|ragout|chili|curry", "stew")]
    for rx, ic in by_name:
        if re.search(rx, n):
            return ic
    by_ing = [("herring", "fish"), ("sprats", "fish"), ("liver", "meat"), ("mackerel", "fish"), ("fishfillet", "fish"), ("tuna", "fish"), ("breast", "chicken"), ("thighs", "chicken"),
              ("sausages", "sausage"), ("porkneck", "meat"), ("mince", "meat"), ("bacon", "meat"), ("ham", "meat"), ("dumplings", "dumplings"),
              ("pasta", "pasta"), ("rice", "rice"), ("buckwheat", "grain"), ("barley", "grain"), ("potatoes", "potato"), ("lentils", "beans"),
              ("beans", "beans"), ("chickpeas", "beans"), ("peas", "beans"), ("tofu", "tofu"), ("broccoli", "leaf"), ("eggs", "egg"), ("curd", "cheese"),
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


def shown_cost(r):
    """Portion price as shown on the pages: rounded to 5 cents (it is an estimate), so a page only changes when the price really moves."""
    return max(0.05, round(portion_cost(r) * 20) / 20)


def portion_cost(r):
    return sum(q * pack_price(k) / ITEMS[k]["pack"] for k, q in r["ing"].items())


def kcal(r):
    tot = 0
    for k, q in r["ing"].items():
        it = ITEMS[k]
        tot += (it.get("kcal") or 0) * q * (1 if it["unit"] == "pcs" else 0.01)
    return round(tot)


def prot(r):
    return sum((ITEMS[k].get("prot") or 0) * q * (1 if ITEMS[k]["unit"] == "pcs" else 0.01) for k, q in r["ing"].items())


STAPLES = {"pasta", "rice", "potatoes", "buckwheat", "barley", "dumplings", "bread", "tortillas", "semolina", "oats"}


def staple(r):
    """The main starch of a dish (the one with the most grams), as in the planner."""
    best, g = None, 0
    for k, q in r["ing"].items():
        if k in STAPLES:
            w = q * (60 if ITEMS[k]["unit"] == "pcs" else 1)
            if w > g:
                best, g = k, w
    return best


def qty(q, unit):
    if unit == "pcs":
        return f"{q:g} vnt."
    if q >= 1000:
        return f"{q / 1000:g} {'kg' if unit == 'g' else 'l'}".replace(".", ",")
    return f"{q:g} {unit}"


def eur(x):
    return f"{x:.2f} €".replace(".", ",")


AL = {"gluten": ("glitimas", "gluten"), "milk": ("pienas", "milk"), "egg": ("kiaušiniai", "eggs"), "fish": ("žuvis", "fish"),
      "nuts": ("riešutai", "nuts"), "peanuts": ("žemės riešutai", "peanuts"), "soy": ("soja", "soy"), "sesame": ("sezamas", "sesame"),
      "celery": ("salierai", "celery"), "mustard": ("garstyčios", "mustard"), "sulphites": ("sulfitai", "sulphites")}


def allergens(r, en=False):
    """(always there, depends on the brand), as words in the page's language"""
    al = {a for k in r["ing"] for a in ITEMS[k].get("al", [])}
    may = {a for k in r["ing"] for a in ITEMS[k].get("may", [])} - al
    w = lambda s: [AL[a][1 if en else 0] for a in AL if a in s]
    return w(al), w(may)


def is_veg(r):
    return not any(set(ITEMS[k].get("kind", [])) & {"pork", "beef", "poultry", "fish"} for k in r["ing"])


def steps(r, key):
    v = r.get(key) or r.get("steps") or []
    return v if isinstance(v, list) else [x.strip() for x in str(v).split("\n") if x.strip()]


CSS = """.gal{display:grid;grid-template-columns:repeat(auto-fill,minmax(150px,1fr));gap:10px;margin:8px 0 16px}.gal figure{margin:0}.gal img{width:100%;height:auto;aspect-ratio:1;object-fit:cover;border-radius:12px;display:block}.gal figcaption{font-size:12.5px;color:#6b6b60;margin-top:4px}
.photo{background:#f4f1e8;border-radius:12px;padding:12px 14px;font-size:14.5px}@media (prefers-color-scheme:dark){.photo{background:#25302a}}
footer .flinks{margin-bottom:6px}footer .flinks a{color:inherit}
.cover{margin:-22px -22px 18px}.cover img{display:block;width:100%;height:auto;aspect-ratio:16/9;object-fit:cover;border-radius:16px 16px 0 0;background:#f4eddd}
@media (max-width:600px){.cover{margin:-16px -16px 14px}}
.week{overflow-x:auto}.week table{width:100%;border-collapse:collapse;font-size:14.5px}.week th,.week td{border-bottom:1px solid #ebe3d1;padding:8px 6px;text-align:left;vertical-align:top}
.week thead th{font-size:13px;color:#6b6656;font-weight:600}.week tbody th{white-space:nowrap;font-weight:600}
@media (max-width:640px){.week thead{display:none}.week tr{display:block;padding:8px 0;border-bottom:1px solid #ebe3d1}.week th,.week td{display:block;border:0;padding:1px 0}.week td:before{content:attr(data-l) " · ";color:#6b6656;font-size:13px}}
.share{display:flex;gap:14px;align-items:center;flex-wrap:wrap;margin:12px 0}.share img{width:280px;max-width:100%;height:auto;border-radius:10px;border:1px solid #ebe3d1}
.about h2{margin-top:22px}.about p{max-width:680px}
.more.kuc a{display:flex;align-items:center}.more.kuc .pc{margin-left:auto;padding-left:10px;white-space:nowrap;color:#1f5e3b}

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
.ctab{display:flex;gap:10px;flex-wrap:wrap;align-items:center}.btn2{color:#fbf7ee;font-weight:600;text-decoration:underline;text-underline-offset:3px}
.btn{display:inline-block;background:#bf4129;color:#fff;text-decoration:none;font-weight:600;padding:11px 20px;border-radius:999px}
.btn:hover{background:#c23d22}
.more{display:grid;grid-template-columns:repeat(auto-fill,minmax(230px,1fr));gap:10px;padding:0;list-style:none;margin:0}
.more a{display:flex;gap:10px;align-items:center;background:#fff;border:1px solid #ebe3d1;border-radius:14px;padding:10px 12px;text-decoration:none;color:#2a2a24}
.more a:hover{border-color:#1f5e3b}
.more small{display:block;color:#6b6656;font-size:12.5px}
.note{font-size:13px;color:#6b6656;margin-top:8px}
.sub{font:400 14px Inter,sans-serif;color:#6b6656}
.sr{position:absolute;width:1px;height:1px;margin:-1px;padding:0;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap;border:0}
footer{max-width:860px;margin:0 auto;padding:0 20px 40px;font-size:13px;color:#6b6656}
@media (max-width:600px){.ing{columns:1}.card{padding:16px}}
@media print{.cta,.more,header,footer,.crumbs{display:none}body{background:#fff}.card{border:0;padding:0}}
@media (prefers-color-scheme:dark){
body{background:#161a17;color:#e9e6dc}a,.logo,h1,h2{color:#8fd3ad}.logo i{background:#24603f}
.card,.more a{background:#1f2420;border-color:#343a35;color:#e9e6dc}.crumbs,.crumbs a,.en,.more small,.note,footer,.sub,.week thead th,.week td:before{color:#a8a596}
.facts li{background:#262c27}.facts li.price{background:#1f3a2b;color:#a8dcbd}.ing li{border-color:#343a35}
.tip{background:#3a3120;color:#f0dfaf}.week th,.week td,.week tr{border-color:#343a35}.cover img{background:#262c27}.cta{background:#24603f}.btn{background:#bf4129}.more.kuc .pc{color:#8fd3ad}
.tile{filter:brightness(.82) saturate(1.1)}}
"""


FOOT_LT = ('<nav class="flinks" aria-label="Svetainės puslapiai"><a href="/">Sudaryti meniu</a> · <a href="/receptai/">Visi receptai</a> · <a href="/produktai">Visi produktai</a> · '
           '<a href="/pigus-maistas">Pigus maistas</a> · <a href="/kucios">Kūčios</a> · <a href="/naujieji-metai">Naujieji metai</a> · <a href="/uzgavenes">Užgavėnės</a> · <a href="/velykos">Velykos</a> · '
           '<a href="/apie">Apie</a> · <a href="/privatumas">Privatumas</a> · <a href="/en/recipes/" hreflang="en" lang="en">English</a></nav>'
           'Septynios Dienos · nemokamas savaitės mitybos planuotojas su tikromis Maximos, Rimi, IKI ir Lidl kainomis. Kainos atnaujintos {d} ir parduotuvėje gali skirtis.')
FOOT_EN = ('<nav class="flinks" aria-label="Site pages"><a href="/?lang=en">Plan a week</a> · <a href="/en/recipes/">All recipes</a> · '
           '<a href="/receptai/" hreflang="lt" lang="lt">Lietuviškai</a></nav>'
           'Septynios Dienos · a free weekly meal planner with real prices from Maxima, Rimi, IKI and Lidl in Lithuania. Prices updated {d}; they may differ in the shop.')


def page(title, desc, canonical, body, ld, og="/og.png", lang="lt", alternates=None, noindex=False):
    alt = "".join(f'\n<link rel="alternate" hreflang="{l}" href="{u}">' for l, u in (alternates or {}).items())
    if alternates:
        alt += f'\n<link rel="alternate" hreflang="x-default" href="{alternates.get("lt", canonical)}">'
    if noindex:                                  # useful to read, but not as a search result (and so not in sitemap.xml)
        alt += '\n<meta name="robots" content="noindex">'
    en = lang == "en"
    return f"""<!DOCTYPE html>
<html lang="{lang}">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>{esc(title)}</title>
<meta name="description" content="{esc(desc)}">
<link rel="canonical" href="{canonical}">{alt}
<meta name="theme-color" content="#1f5e3b">
<meta name="color-scheme" content="light dark">
<link rel="icon" href="/favicon.svg" type="image/svg+xml">
<link rel="apple-touch-icon" href="/apple-touch-icon.png">
<meta property="og:type" content="article">
<meta property="og:site_name" content="Septynios Dienos">
<meta property="og:title" content="{esc(title)}">
<meta property="og:description" content="{esc(desc)}">
<meta property="og:url" content="{canonical}">
<meta property="og:image" content="{BASE}{og}">
<meta property="og:locale" content="{"en_GB" if en else "lt_LT"}">
<meta name="twitter:card" content="summary_large_image">
<script type="application/ld+json">{json.dumps(ld, ensure_ascii=False)}</script>
<style>{CSS}</style>
</head>
<body>
<header><a class="logo" href="{"/?lang=en" if en else "/"}"><i aria-hidden="true">7</i>Septynios Dienos</a></header>
<main>
{body}
</main>
<footer>{(FOOT_EN if en else FOOT_LT).format(d=GENERATED)}</footer>
</body>
</html>
"""


def recipe_image(r):
    """A simple 1200x900 picture card per recipe for search results: meal icon, name, time and kcal (no price, so it stays the same every day)."""
    ic = meal_icon(r)
    bg, fg = TONES.get(TONE.get(ic, "green"), TONES["green"])
    xm = bool(r.get("xmas"))
    page_bg, card_bg, ink, brand = ("#12321f", "#fbf7ee", "#2a2a24", "#b3261e") if xm else ("#fbf7ee", "#fff", "#2a2a24", "#1f5e3b")
    name = r["lt"]
    words, lines, cur = name.split(), [], ""
    for w in words:                                   # wrap the name onto up to 3 lines
        if len(cur) + len(w) + 1 > 16 and cur:
            lines.append(cur); cur = w
        else:
            cur = (cur + " " + w).strip()
    lines.append(cur); lines = lines[:3]
    y0 = 330 - (len(lines) - 1) * 38
    text = "".join(f'<text x="560" y="{y0 + i * 80}" font-family="Fraunces,Georgia,serif" font-size="70" font-weight="700" fill="{ink}">{esc(l)}</text>' for i, l in enumerate(lines))
    stripe = ('<rect x="40" y="603" width="1120" height="16" fill="url(#cane)"/><defs><pattern id="cane" width="40" height="16" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">'
              '<rect width="20" height="16" fill="#c8372d"/><rect x="20" width="20" height="16" fill="#fbf7ee"/></pattern></defs>') if xm else ""
    kick = '<text x="560" y="150" font-family="Inter,Arial,sans-serif" font-size="30" font-weight="700" letter-spacing="3" fill="#b3261e">KŪČIOS · KALĖDOS</text>' if xm else ""
    return f"""<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 675" width="1200" height="675">
<rect width="1200" height="675" fill="{page_bg}"/><rect x="40" y="40" width="1120" height="595" rx="48" fill="{card_bg}" stroke="#ebe3d1" stroke-width="3"/>{stripe}
<circle cx="300" cy="330" r="190" fill="{bg}"/>
<g transform="translate(120 150) scale(15)" fill="none" stroke="{fg}" stroke-width="1.5" stroke-linecap="round" stroke-linejoin="round">{ICONS.get(ic, "")}</g>
{kick}{text}
<text x="560" y="{y0 + len(lines) * 80 + 20}" font-family="Inter,Arial,sans-serif" font-size="36" fill="#6b6656">{r["time"]} min · ~{kcal(r)} kcal</text>
<text x="560" y="560" font-family="Fraunces,Georgia,serif" font-size="34" font-weight="700" fill="{brand}">Septynios Dienos</text>
</svg>"""


def photos_of(rid):
    return [p for p in PHOTOS if p["recipe"] == rid and os.path.exists(os.path.join(SITE, "foto", p["file"] + ".jpg"))]


def gallery(r):
    ph = photos_of(r["id"])
    if not ph:
        return ""
    figs = "".join(f'<figure><a href="/foto/{p["file"]}.jpg"><img src="/foto/{p["file"]}-s.jpg" width="{p["sw"]}" height="{p["sh"]}" loading="lazy" alt="{esc(r["lt"])} – lankytojo nuotrauka"></a><figcaption>{"Nuotr. " + esc(p["name"]) if p.get("name") else "Lankytojo nuotrauka"}</figcaption></figure>' for p in ph)
    return f'<h2>Taip pagamino lankytojai</h2><div class="gal">{figs}</div>'


def write_photos_js():
    by = {}
    for p in PHOTOS:
        if os.path.exists(os.path.join(SITE, "foto", p["file"] + ".jpg")):
            by.setdefault(p["recipe"], []).append({"f": p["file"], "n": p.get("name", ""), "w": p["sw"], "h": p["sh"]})
    with open(os.path.join(SITE, "photos.js"), "w", encoding="utf-8") as f:
        f.write("// Generated by build_pages.py from photos.json: visitors' photos of dishes.\n")
        f.write("window.PHOTOS = " + json.dumps(by, ensure_ascii=False, separators=(",", ":")) + ";\n")


def cover(r, slug):
    """Top picture of a recipe page: the first visitor photo, otherwise the recipe's illustrated card."""
    ph = photos_of(r["id"])
    if ph:
        src, alt = f'/foto/{ph[0]["file"]}.jpg', f'{r["lt"]} – lankytojo nuotrauka'
    else:
        png = os.path.exists(os.path.join(OUT, "img", slug + ".png"))
        src, alt = f'/receptai/img/{slug}.{"png" if png else "svg"}', f'{r["lt"]} – iliustracija'
    return f'<figure class="cover"><img src="{src}" width="1200" height="675" alt="{esc(alt)}" decoding="async" fetchpriority="high"></figure>'


def recipe_page(r, slug, others, en_slug=None):
    name = r["lt"]
    cost = shown_cost(r)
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
    facts = [f'<li>{svg("clock", 16)} {r["time"]} min</li>', f'<li title="Sudėtingumas">{svg("hat", 16)} {DIFF.get(r.get("diff"), "")}</li>',
             *([f'<li title="Sotumas">{svg("weight", 16)} {WEIGHT_LT.get(r.get("weight"), "")}</li>'] if "s" not in r.get("slots", []) and r.get("weight") else []),
             f'<li>{" · ".join(slot_names)}</li>', f'<li>{svg("flame", 16)} ~{kc} kcal</li>']
    if is_veg(r):
        facts.append(f'<li>{svg("leaf", 16)} Vegetariškas</li>')
    facts.append(f'<li class="price" title="Porcijai sunaudotų produktų kaina">~{eur(cost)} porcijai</li>')
    al, may = allergens(r)
    more = "".join(f'<li><a href="/receptai/{s2}">{tile(r2, 34)}<span>{esc(r2["lt"])}<small>{r2["time"]} min · ~{eur(shown_cost(r2))}</small></span></a></li>'
                   for r2, s2 in others)
    body = f"""<nav class="crumbs" aria-label="Naršymo kelias"><a href="/">Septynios Dienos</a> › <a href="/receptai/">Receptai</a> › {esc(name)}</nav>
<article class="card">
  {cover(r, slug)}
  <div class="head"><div><h1>{esc(name)}</h1><p class="en" lang="en">{esc(r.get('en', ''))}</p></div></div>
  <ul class="facts">{''.join(facts)}</ul>
  <h2>Ingredientai <span class="sub">· 1 porcijai</span></h2>
  <ul class="ing">{''.join(f'<li><span>{esc(n)}</span><b>{esc(q)}</b></li>' for n, q in ing_rows)}</ul>
  {f'<p class="note"><b>Alergenai:</b> {", ".join(al)}.</p>' if al else ''}{f'<p class="note"><b>Patikrinkite etiketę</b> (priklauso nuo gamintojo): {", ".join(may)}.</p>' if may else ''}
  <p class="note"><b>~{eur(cost)} porcijai</b> – tiek kainuoja porcijai sunaudoti produktai (pagal pigiausias {GENERATED} rastas Maximos, Rimi, IKI ir Lidl kainas). Kasoje mokėsite už visas pakuotes, todėl pirkinių suma didesnė, o likučiai lieka kitiems patiekalams. Kiek tiksliai sumokėsite kasoje, parodo savaitės planas.</p>
  <h2>Gaminimas</h2>
  <ol class="steps">{''.join(f'<li>{esc(x)}</li>' for x in st)}</ol>
  {f'<p class="tip"><b>Patarimas.</b> {esc(tip)}</p>' if tip else ''}
</article>
{gallery(r)}
<p class="photo"><b>Pagaminote?</b> Atsiųskite savo patiekalo nuotrauką el. paštu <a href="mailto:support@eimantask.lt?subject={quote('Nuotrauka: ' + name)}">support@eimantask.lt</a> – geriausios bus parodytos šiame puslapyje kaip pavyzdys. Siųsdami patvirtinate, kad nuotrauką darėte patys ir leidžiate ją rodyti svetainėje.</p>
<section class="cta"><p><b>Visa savaitė už jūsų biudžetą</b>Sudarykite 7 dienų meniu su šiuo ir kitais receptais bei pirkinių sąrašu pagal tikras kainas.</p><span class="ctab"><a class="btn" href="/?add={r['id']}">Įtraukti į mano savaitę</a><a class="btn2" href="/">Sudaryti meniu</a></span></section>
<h2>Panašūs receptai</h2>
<ul class="more">{more}</ul>{f'<p class="note"><a href="/en/recipes/{en_slug}" hreflang="en" lang="en">This recipe in English →</a></p>' if en_slug else ''}"""
    ld = [{
        "@context": "https://schema.org", "@type": "Recipe", "name": name, "alternateName": r.get("en", ""),
        "description": desc, "inLanguage": "lt", "url": url, "image": [f"{BASE}/foto/{p['file']}.jpg" for p in photos_of(r["id"])] + [f"{BASE}/receptai/img/{slug}.png", f"{BASE}/receptai/img/{slug}.svg"],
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
    return page(f"{name} – receptas ir kaina | Septynios Dienos", desc, url, body, ld, og=f"/receptai/img/{slug}.png",
                alternates={"lt": url, "en": f"{BASE}/en/recipes/{en_slug}"} if en_slug else None)


SLOT_EN = {"b": "Breakfast", "l": "Lunch", "d": "Dinner", "s": "Snack", "t": "Treat"}
SLOTS_EN = {"b": "Breakfasts", "l": "Lunches", "d": "Dinners", "s": "Snacks", "t": "Treats"}
DIFF_EN = {1: "Easy", 2: "Medium", 3: "Harder"}
WEIGHT_EN = {"light": "Light", "medium": "Medium", "heavy": "Hearty"}
XMAS_EN = {"kucios": "Christmas Eve (Kūčios)", "kaledos": "Christmas"}


def qty_en(q, unit):
    if unit == "pcs":
        return f"{q:g} pcs"
    if q >= 1000:
        return f"{q / 1000:g} {'kg' if unit == 'g' else 'L'}"
    return f"{q:g} {unit}"


def eur_en(x):
    return f"€{x:.2f}"


def recipe_page_en(r, slug, lt_slug, others):
    """The same recipe in English (/en/recipes/<slug>): for visitors who don't read Lithuanian, and for searches in English."""
    name = r.get("en") or r["lt"]
    cost, kc = shown_cost(r), kcal(r)
    slot_names = [SLOT_EN[s] for s in r["slots"] if s in SLOT_EN] + ([XMAS_EN[r["xmas"]]] if r.get("xmas") in XMAS_EN else [])
    ing_rows = [(ITEMS[k]["name"], qty_en(q, ITEMS[k]["unit"])) for k, q in r["ing"].items()]
    st, tip = steps(r, "steps"), r.get("tip") or ""
    url, lt_url = f"{BASE}/en/recipes/{slug}", f"{BASE}/receptai/{lt_slug}"
    desc = (f"{name}: {r['time']} min, about {eur_en(cost)} a portion. Ingredients: " + ", ".join(n.lower() for n, _ in ing_rows[:6])
            + ". A budget recipe with real Lithuanian shop prices.")
    if len(desc) > 158:
        desc = desc[:155].rsplit(" ", 1)[0] + "…"
    facts = [f'<li>{svg("clock", 16)} {r["time"]} min</li>', f'<li title="Difficulty">{svg("hat", 16)} {DIFF_EN.get(r.get("diff"), "")}</li>',
             *([f'<li title="How filling">{svg("weight", 16)} {WEIGHT_EN.get(r.get("weight"), "")}</li>'] if not set(r.get("slots", [])) & {"s", "t"} and r.get("weight") else []),
             f'<li>{" · ".join(slot_names)}</li>', f'<li>{svg("flame", 16)} ~{kc} kcal</li>']
    if is_veg(r):
        facts.append(f'<li>{svg("leaf", 16)} Vegetarian</li>')
    facts.append(f'<li class="price" title="What the food one portion uses costs">~{eur_en(cost)} a portion</li>')
    al, may = allergens(r, en=True)
    more = "".join(f'<li><a href="/en/recipes/{s2}">{tile(r2, 34)}<span>{esc(r2.get("en") or r2["lt"])}<small>{r2["time"]} min · ~{eur_en(shown_cost(r2))}</small></span></a></li>'
                   for r2, s2 in others)
    body = f"""<nav class="crumbs" aria-label="Breadcrumb"><a href="/?lang=en">Septynios Dienos</a> › <a href="/en/recipes/">Recipes</a> › {esc(name)}</nav>
<article class="card">
  {cover(r, lt_slug).replace(f'{r["lt"]} – iliustracija', f'{name} – illustration').replace(f'{r["lt"]} – lankytojo nuotrauka', f'{name} – a visitor’s photo')}
  <div class="head"><div><h1>{esc(name)}</h1><p class="en" lang="lt">{esc(r["lt"])}</p></div></div>
  <ul class="facts">{''.join(facts)}</ul>
  <h2>Ingredients <span class="sub">· 1 portion</span></h2>
  <ul class="ing">{''.join(f'<li><span>{esc(n)}</span><b>{esc(q)}</b></li>' for n, q in ing_rows)}</ul>
  {f'<p class="note"><b>Allergens:</b> {", ".join(al)}.</p>' if al else ''}{f'<p class="note"><b>Check the label</b> (depends on the brand): {", ".join(may)}.</p>' if may else ''}
  <p class="note"><b>~{eur_en(cost)} a portion</b> is what the food one portion uses costs, at the cheapest prices found on {GENERATED} at Maxima, Rimi, IKI and Lidl. At the till you pay for whole packs, so the bill is higher and the rest is left for other meals; the weekly plan shows what you will actually pay.</p>
  <h2>Method</h2>
  <ol class="steps">{''.join(f'<li>{esc(x)}</li>' for x in st)}</ol>
  {f'<p class="tip"><b>Tip.</b> {esc(tip)}</p>' if tip else ''}
</article>
<section class="cta"><p><b>A whole week for your budget</b>Plan 7 days of meals with this and other recipes, and get a shopping list at real Lithuanian prices.</p><span class="ctab"><a class="btn" href="/?add={r['id']}&amp;lang=en">Add to my week</a><a class="btn2" href="/?lang=en">Plan a week</a></span></section>
<h2>Similar recipes</h2>
<ul class="more">{more}</ul>
<p class="note"><a href="/receptai/{lt_slug}" hreflang="lt" lang="lt">Šis receptas lietuviškai →</a></p>"""
    ld = [{
        "@context": "https://schema.org", "@type": "Recipe", "name": name, "alternateName": r["lt"], "description": desc, "inLanguage": "en", "url": url,
        "image": [f"{BASE}/foto/{p['file']}.jpg" for p in photos_of(r["id"])] + [f"{BASE}/receptai/img/{lt_slug}.png", f"{BASE}/receptai/img/{lt_slug}.svg"],
        "author": {"@type": "Organization", "name": "Septynios Dienos", "url": BASE + "/"},
        "totalTime": f"PT{r['time']}M", "recipeYield": "1 portion", "recipeCategory": ", ".join(slot_names),
        "recipeIngredient": [f"{n} – {q}" for n, q in ing_rows],
        "recipeInstructions": [{"@type": "HowToStep", "text": x} for x in st],
        "nutrition": {"@type": "NutritionInformation", "calories": f"{kc} kcal"},
        "estimatedCost": {"@type": "MonetaryAmount", "currency": "EUR", "value": round(cost, 2)},
        **({"suitableForDiet": "https://schema.org/VegetarianDiet"} if is_veg(r) else {}),
    }, {"@context": "https://schema.org", "@type": "BreadcrumbList", "itemListElement": [
        {"@type": "ListItem", "position": 1, "name": "Septynios Dienos", "item": BASE + "/"},
        {"@type": "ListItem", "position": 2, "name": "Recipes", "item": BASE + "/en/recipes/"},
        {"@type": "ListItem", "position": 3, "name": name, "item": url}]}]
    return page(f"{name} – recipe and price | Septynios Dienos", desc, url, body, ld, og=f"/receptai/img/{lt_slug}.png", lang="en",
                alternates={"lt": lt_url, "en": url})


def lt_count(n, one, few, many):
    """Lithuanian number agreement: 1 patiekalas, 2 patiekalai, 10 patiekalų"""
    return one if n % 10 == 1 and n % 100 != 11 else few if 2 <= n % 10 <= 9 and not 12 <= n % 100 <= 19 else many


NEW_YEAR_NOTE = ("Porcijos kaina – sunaudojamo kiekio kaina. Suma viršuje – perkant visas pakuotes; tikslią sumą pagal jūsų parduotuves, "
                 "svečių skaičių ir pasirinktus patiekalus parodo planuotojas.")


def build_newyear(recipes, slugs, state):
    """/naujieji-metai: a New Year's Eve table on a budget (party snacks, salads, a main and desserts) with today's prices."""
    menu = (DATA.get("xmas") or {}).get("naujieji", [])
    by_id = {r["id"]: r for r in recipes}
    guests, rows, total, needs = 4, [], 0, {}
    for x in menu:
        r = by_id.get(x["id"])
        if not r:
            continue
        c = portion_cost(r) * x.get("f", 1) * guests
        if x.get("on"):
            total += c
            for k, q in r["ing"].items():
                needs[k] = needs.get(k, 0) + q * x.get("f", 1) * guests
        rows.append((r, c, x.get("on")))
    packs = whole_pack_cost(needs)
    n_on = sum(1 for _, _, on in rows if on)
    lis = "".join(f'<li><a href="/receptai/{slugs[r["id"]]}">{tile(r, 34)}<span>{esc(r["lt"])}<small>{r["time"]} min{" · siūlomas" if on else ""}</small></span><b class="pc">~{eur(c)}</b></a></li>'
                  for r, c, on in sorted(rows, key=lambda t: (not t[2], t[0]["lt"])))
    desc = (f"Naujųjų metų stalas {guests} asmenims – apie {eur(packs)} pagal šiandienines Maximos, Rimi, IKI ir Lidl kainas: "
            "užkandžiai, mišrainės, karštas patiekalas ir desertai su receptais.")
    body = f"""<nav class="crumbs" aria-label="Naršymo kelias"><a href="/">Septynios Dienos</a> › Naujieji metai</nav>
<h1>Naujųjų metų stalas pigiai: patiekalai ir jų kaina</h1>
<p>Naujųjų metų naktį ant stalo – užkandžiai, mišrainės, kas nors karšto ir saldaus. Žemiau – {len(rows)} patiekalų su receptais ir kainomis {guests} asmenims, apskaičiuotomis pagal pigiausias {GENERATED} rastas parduotuvių kainas. Daug ką galima pagaminti iš anksto, gruodžio 30–31 d.</p>
<section class="cta"><p><b>{n_on} {lt_count(n_on, "siūlomas patiekalas", "siūlomi patiekalai", "siūlomų patiekalų")} {guests} asmenims ≈ {eur(packs)}</b>Perkant visas pakuotes; iš jų sunaudojama produktų už ≈ {eur(total)}, kiti liks. Pasirinkite savo patiekalus, svečių skaičių ir biudžetą – planuotojas sudarys pirkinių sąrašą pagal parduotuves ir parodys, ką gaminti iš anksto.</p><a class="btn" href="/#naujieji">Planuoti Naujuosius</a></section>
<h2>Patiekalai</h2>
<ul class="more kuc">{lis}</ul>
<p class="note">{NEW_YEAR_NOTE}</p>"""
    ld = [{"@context": "https://schema.org", "@type": "ItemList", "name": "Naujųjų metų stalo patiekalai", "url": BASE + "/naujieji-metai",
           "itemListElement": [{"@type": "ListItem", "position": i + 1, "url": f"{BASE}/receptai/{slugs[r['id']]}", "name": r["lt"]} for i, (r, _, _) in enumerate(rows)]},
          {"@context": "https://schema.org", "@type": "BreadcrumbList", "itemListElement": [
              {"@type": "ListItem", "position": 1, "name": "Septynios Dienos", "item": BASE + "/"},
              {"@type": "ListItem", "position": 2, "name": "Naujieji metai", "item": BASE + "/naujieji-metai"}]}]
    names = [r["lt"] for r, _, on in sorted(rows, key=lambda t: (not t[2], t[0]["lt"])) if on][:7]
    render_one(newyear_image(packs, guests, names), os.path.join(SITE, "og-naujieji-metai.png"), 1200, 630, state, "og-naujieji-metai")
    open(os.path.join(SITE, "naujieji-metai.html"), "w", encoding="utf-8").write(
        page("Naujųjų metų stalas pigiai – patiekalai ir kainos | Septynios Dienos", desc, BASE + "/naujieji-metai", body, ld, og="/og-naujieji-metai.png"))


def newyear_image(total, guests, names):
    """1200x630 picture of the New Year page for sharing: the price for the table and the dishes."""
    price = f"{total:.0f}"
    rows = "".join(f'<text x="600" y="{178 + i * 58}" font-family="Inter,Arial,sans-serif" font-size="28" fill="#2a2a24">{esc(n if len(n) <= 34 else n[:33].rsplit(" ", 1)[0] + "…")}</text>'
                   for i, n in enumerate(names))
    stars = "".join(f'<circle cx="{x}" cy="{y}" r="{r}" fill="#f2c14e"/>' for x, y, r in [(470, 80, 5), (430, 150, 3), (490, 210, 4), (90, 470, 3), (480, 470, 5), (400, 560, 3)])
    return f"""<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 630" width="1200" height="630">
<rect width="1200" height="630" fill="#fbf7ee"/><rect x="0" y="0" width="550" height="630" fill="#14324a"/>{stars}
<text x="60" y="110" font-family="Inter,Arial,sans-serif" font-size="24" font-weight="700" letter-spacing="3" fill="#f2c14e">NAUJŲJŲ METŲ STALAS</text>
<text x="56" y="250" font-family="Fraunces,Georgia,serif" font-size="118" font-weight="700" fill="#fbf7ee">≈ {price} €</text>
<text x="60" y="310" font-family="Inter,Arial,sans-serif" font-size="34" fill="#fbf7ee">{guests} asmenims, visos pakuotės</text>
<text x="60" y="360" font-family="Inter,Arial,sans-serif" font-size="24" fill="#cdd9e6">tikros Maximos, Rimi, IKI ir Lidl kainos</text>
<text x="60" y="560" font-family="Fraunces,Georgia,serif" font-size="34" font-weight="700" fill="#fbf7ee">7dienos.eimantask.com</text>
<text x="600" y="110" font-family="Fraunces,Georgia,serif" font-size="36" font-weight="700" fill="#14324a">Ant stalo</text>
{rows}
</svg>"""


def build_kucios(recipes, slugs):
    """/kucios: a plain page for "Kūčių patiekalai", "12 Kūčių patiekalų kaina" searches, with today's prices."""
    menu = (DATA.get("xmas") or {}).get("kucios", [])
    by_id = {r["id"]: r for r in recipes}
    guests = 4
    rows, total, needs = [], 0, {}
    for x in menu:
        r = by_id.get(x["id"])
        if not r:
            continue
        c = portion_cost(r) * x.get("f", 1) * guests
        if x.get("on"):
            total += c
            for k, q in r["ing"].items():
                needs[k] = needs.get(k, 0) + q * x.get("f", 1) * guests
        rows.append((r, c, x.get("on")))
    packs = whole_pack_cost(needs)
    n_on = sum(1 for _, _, on in rows if on)
    lis = "".join(f'<li><a href="/receptai/{slugs[r["id"]]}">{tile(r, 34)}<span>{esc(r["lt"])}<small>{r["time"]} min{" · tradicinis" if on else ""}</small></span><b class="pc">~{eur(c)}</b></a></li>'
                  for r, c, on in sorted(rows, key=lambda t: (not t[2], t[0]["lt"])))
    desc = (f"12 Kūčių patiekalų {guests} asmenims – apie {eur(packs)} pagal šiandienines Maximos, Rimi, IKI ir Lidl kainas. "
            "Patiekalų sąrašas, receptai ir pirkinių sąrašas.")
    body = f"""<nav class="crumbs" aria-label="Naršymo kelias"><a href="/">Septynios Dienos</a> › Kūčios</nav>
<h1>Kūčių stalas: 12 patiekalų ir jų kaina</h1>
<p>Kūčių vakarą tradiciškai valgoma 12 pasninko patiekalų – be mėsos, pieno ir kiaušinių. Žemiau – {len(rows)} patiekalų su receptais ir kainomis {guests} asmenims, apskaičiuotomis pagal pigiausias {GENERATED} rastas parduotuvių kainas.</p>
<section class="cta"><p><b>{n_on} tradicinių patiekalų {guests} asmenims ≈ {eur(packs)}</b>Perkant visas pakuotes; iš jų sunaudojama produktų už ≈ {eur(total)}, kiti liks. Pasirinkite savo patiekalus, svečių skaičių ir biudžetą – programėlė sudarys pirkinių sąrašą pagal parduotuves ir gaminimo planą.</p><a class="btn" href="/#kaledos">Planuoti Kūčias</a></section>
<h2>Kūčių patiekalai</h2>
<ul class="more kuc">{lis}</ul>
<p class="note">Prie patiekalų – sunaudojamo kiekio kaina. Suma viršuje – perkant visas pakuotes; tikslią sumą pagal tikrus pakuočių dydžius ir jūsų pasirinkimus parodo planuotojas.</p>"""
    ld = [{"@context": "https://schema.org", "@type": "ItemList", "name": "Kūčių patiekalai", "url": BASE + "/kucios",
           "itemListElement": [{"@type": "ListItem", "position": i + 1, "url": f"{BASE}/receptai/{slugs[r['id']]}", "name": r["lt"]} for i, (r, _, _) in enumerate(rows)]},
          {"@context": "https://schema.org", "@type": "BreadcrumbList", "itemListElement": [
              {"@type": "ListItem", "position": 1, "name": "Septynios Dienos", "item": BASE + "/"},
              {"@type": "ListItem", "position": 2, "name": "Kūčios", "item": BASE + "/kucios"}]}]
    open(os.path.join(SITE, "kucios.html"), "w", encoding="utf-8").write(
        page("Kūčių patiekalai ir jų kaina – 12 patiekalų | Septynios Dienos", desc, BASE + "/kucios", body, ld, og="/og-kaledos.png"))


STATE = os.path.join(ROOT, "pages-state.json")


def load_state():
    try:
        return json.load(open(STATE, encoding="utf-8"))
    except (OSError, ValueError):
        return {}


def save_state(state):
    json.dump(state, open(STATE, "w", encoding="utf-8"), ensure_ascii=False, indent=0, sort_keys=True)


def content_hash(path):
    """Hash of a page without its "prices updated on <date>" text, so a new date alone is not a change."""
    import hashlib
    try:
        t = open(path, encoding="utf-8").read()
    except OSError:
        return ""
    # prices, dates and the price-sorted "similar recipes" list change daily; only real content changes count
    t = re.sub(r'<ul class="more">.*?</ul>', "", t, flags=re.S)
    t = re.sub(r"\d{4}-\d{2}-\d{2}( \d{2}:\d{2})?", "", t)
    t = re.sub(r"[~≈]?\s?\d+[,.]\d{2}\s?(€|EUR)", "", t)
    t = re.sub(r'"(price|lowPrice|highPrice|value)":\s?"?[\d.]+"?', "", t)
    return hashlib.sha1(t.encode("utf-8")).hexdigest()[:16]


def find_browser():
    import shutil as sh
    for c in [os.environ.get("CHROME"), "google-chrome", "chromium", "chromium-browser", "chrome",
              r"C:\Program Files (x86)\Microsoft\Edge\Application\msedge.exe", r"C:\Program Files\Google\Chrome\Application\chrome.exe"]:
        if c and (sh.which(c) or os.path.exists(c)):
            return sh.which(c) or c
    return None


def render_pngs(slugs, state):
    """PNG copies of the picture cards for link previews (Facebook, Messenger… don't show SVG).
    Rendered with headless Chrome/Edge, and only when a card's SVG changed; skipped if no browser is installed."""
    import hashlib, subprocess, tempfile
    done = state.setdefault("png", {})
    todo = []
    for sl in slugs:
        svgp, pngp = os.path.join(OUT, "img", sl + ".svg"), os.path.join(OUT, "img", sl + ".png")
        # read as text, so Windows line endings give the same hash as the Linux build
        h = hashlib.sha1(open(svgp, encoding="utf-8").read().encode("utf-8")).hexdigest()[:16]
        if done.get(sl) != h or not os.path.exists(pngp):
            todo.append((sl, svgp, pngp, h))
    if not todo:
        return
    br = find_browser()
    if not br:
        print(f"  {len(todo)} picture PNGs not rendered: no Chrome/Edge found"); return
    prof = tempfile.mkdtemp()
    for sl, svgp, pngp, h in todo:
        wrap = os.path.join(prof, "card.html")
        open(wrap, "w", encoding="utf-8").write(
            f'<!DOCTYPE html><html><head><style>@font-face{{font-family:Fraunces;font-weight:500 700;src:url("{FONTS_URL}/fraunces-latin.woff2")}}'
            f'@font-face{{font-family:Fraunces;font-weight:500 700;src:url("{FONTS_URL}/fraunces-latin-ext.woff2");unicode-range:U+0100-02FF}}'
            f'@font-face{{font-family:Inter;font-weight:400 700;src:url("{FONTS_URL}/inter-latin.woff2")}}'
            f'@font-face{{font-family:Inter;font-weight:400 700;src:url("{FONTS_URL}/inter-latin-ext.woff2");unicode-range:U+0100-02FF}}'
            f'html,body{{margin:0;width:1200px;height:675px;overflow:hidden}}</style></head><body>{open(svgp, encoding="utf-8").read()}</body></html>')
        subprocess.run([br, "--headless=new", "--disable-gpu", "--no-sandbox", f"--user-data-dir={prof}/p", "--hide-scrollbars",
                        "--window-size=1200,675", "--virtual-time-budget=1500", f"--screenshot={pngp}", "file:///" + wrap.replace(os.sep, "/")],
                       stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL, timeout=60)
        if os.path.exists(pngp):
            done[sl] = h
    shutil.rmtree(prof, ignore_errors=True)
    print(f"  rendered {len(todo)} picture PNGs")


FONTS_URL = "file:///" + os.path.join(SITE, "fonts").replace(os.sep, "/")


def whole_pack_cost(needs):
    """What the shopping costs when whole packs are bought (cheapest real price per planner pack)."""
    import math
    return sum(math.ceil(q / ITEMS[k]["pack"] - 1e-9) * pack_price(k) for k, q in needs.items() if q > 0)


DAYS_LT = ["Pirmadienis", "Antradienis", "Trečiadienis", "Ketvirtadienis", "Penktadienis", "Šeštadienis", "Sekmadienis"]
DAYS_SHORT = ["Pr", "An", "Tr", "Kt", "Pn", "Št", "Sk"]


def week_needs(grid):
    n = {}
    for row in grid:
        for r in row.values():
            for k, q in r["ing"].items():
                n[k] = n.get(k, 0) + q
    return n


def week_faults(grid):
    """How many rules a week breaks: a dish more than twice or two days running, the same starch in more than
    3 lunches and dinners, a day under 1,200 kcal or 40 g protein."""
    bad, count, starch = 0, {}, {}
    for d, row in enumerate(grid):
        for s, r in row.items():
            count[r["id"]] = count.get(r["id"], 0) + 1
            if d and grid[d - 1][s]["id"] == r["id"]:
                bad += 1
            x = staple(r) if s in "ld" else None
            if x:
                starch[x] = starch.get(x, 0) + 1
        bad += (sum(kcal(r) for r in row.values()) < 1200) + (sum(prot(r) for r in row.values()) < 40)
    bad += sum(max(0, n - 2) for n in count.values()) + sum(max(0, n - 3) for n in starch.values())
    return bad


def cheapest_week(recipes):
    """A cheap, varied week for one adult (breakfast, lunch, dinner), costed as whole packs at today's cheapest prices.
    Starts from a rotation of the cheapest dishes, then swaps single meals while the week gets cheaper or breaks fewer rules."""
    pools = {s: sorted((r for r in recipes if s in r["slots"] and not r.get("xmas")), key=lambda r: (portion_cost(r), r["id"]))[:30] for s in "bld"}
    grid = [{s: pools[s][d % 4] for s in "bld"} for d in range(7)]
    score = lambda g: whole_pack_cost(week_needs(g)) + 100 * week_faults(g)
    cur = score(grid)
    for _ in range(8):
        better = False
        for d in range(7):
            for s in "bld":
                for r in pools[s]:
                    if r is grid[d][s]:
                        continue
                    g = [dict(row) for row in grid]
                    g[d][s] = r
                    v = score(g)
                    if v < cur - 1e-9:
                        grid, cur, better = g, v, True
        if not better:
            break
    return grid, whole_pack_cost(week_needs(grid)), week_faults(grid)


def week_image(total, grid):
    """1200x630 picture of the cheapest week for sharing (Facebook, Messenger): the price and the 7 dinners."""
    price = f"{total:.2f}".replace(".", ",")
    rows = ""
    for d, row in enumerate(grid):
        name = row["d"]["lt"]
        name = name if len(name) <= 38 else name[:37].rsplit(" ", 1)[0] + "…"
        y = 178 + d * 58
        rows += (f'<text x="590" y="{y}" font-family="Inter,Arial,sans-serif" font-size="24" font-weight="700" fill="#b4441f">{DAYS_SHORT[d]}</text>'
                 f'<text x="650" y="{y}" font-family="Inter,Arial,sans-serif" font-size="27" fill="#2a2a24">{esc(name)}</text>')
    return f"""<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 1200 630" width="1200" height="630">
<rect width="1200" height="630" fill="#fbf7ee"/><rect x="0" y="0" width="540" height="630" fill="#1f5e3b"/>
<text x="60" y="110" font-family="Inter,Arial,sans-serif" font-size="24" font-weight="700" letter-spacing="3" fill="#f2c14e">SAVAITĖS MENIU</text>
<text x="56" y="250" font-family="Fraunces,Georgia,serif" font-size="118" font-weight="700" fill="#fbf7ee">{price} €</text>
<text x="60" y="310" font-family="Inter,Arial,sans-serif" font-size="34" fill="#fbf7ee">visa savaitė vienam žmogui</text>
<text x="60" y="360" font-family="Inter,Arial,sans-serif" font-size="24" fill="#cfe3d6">21 patiekalas per savaitę</text>
<text x="60" y="396" font-family="Inter,Arial,sans-serif" font-size="24" fill="#cfe3d6">tikros Maximos, Rimi, IKI ir Lidl kainos</text>
<text x="60" y="560" font-family="Fraunces,Georgia,serif" font-size="34" font-weight="700" fill="#fbf7ee">7dienos.eimantask.com</text>
<text x="590" y="110" font-family="Fraunces,Georgia,serif" font-size="36" font-weight="700" fill="#1f5e3b">Vakarienės</text>
{rows}
</svg>"""


def render_one(svg_text, pngp, w, h, state, key):
    """PNG of one SVG picture with the site's fonts (headless Chrome/Edge), only when the picture changed."""
    import hashlib, subprocess, tempfile
    done = state.setdefault("png", {})
    hsh = hashlib.sha1(svg_text.encode("utf-8")).hexdigest()[:16]
    if done.get(key) == hsh and os.path.exists(pngp):
        return
    br = find_browser()
    if not br:
        print(f"  {key}.png not rendered: no Chrome/Edge found"); return
    prof = tempfile.mkdtemp()
    wrap = os.path.join(prof, "card.html")
    open(wrap, "w", encoding="utf-8").write(
        f'<!DOCTYPE html><html><head><style>@font-face{{font-family:Fraunces;font-weight:500 700;src:url("{FONTS_URL}/fraunces-latin.woff2")}}'
        f'@font-face{{font-family:Fraunces;font-weight:500 700;src:url("{FONTS_URL}/fraunces-latin-ext.woff2");unicode-range:U+0100-02FF}}'
        f'@font-face{{font-family:Inter;font-weight:400 700;src:url("{FONTS_URL}/inter-latin.woff2")}}'
        f'@font-face{{font-family:Inter;font-weight:400 700;src:url("{FONTS_URL}/inter-latin-ext.woff2");unicode-range:U+0100-02FF}}'
        f'html,body{{margin:0;width:{w}px;height:{h}px;overflow:hidden}}</style></head><body>{svg_text}</body></html>')
    subprocess.run([br, "--headless=new", "--disable-gpu", "--no-sandbox", f"--user-data-dir={prof}/p", "--hide-scrollbars",
                    f"--window-size={w},{h}", "--virtual-time-budget=1500", f"--screenshot={pngp}", "file:///" + wrap.replace(os.sep, "/")],
                   stdout=subprocess.DEVNULL, stderr=subprocess.DEVNULL, timeout=60)
    if os.path.exists(pngp):
        done[key] = hsh
    shutil.rmtree(prof, ignore_errors=True)


def build_cheap(recipes, slugs, state):
    """/pigus-maistas: the cheapest recipes per meal and a sample cheapest day, at today's prices."""
    normal = [r for r in recipes if not r.get("xmas")]
    secs, day = "", []
    for k, title in [("b", "Pigiausi pusryčiai"), ("l", "Pigiausi pietūs"), ("d", "Pigiausios vakarienės"), ("s", "Pigiausi užkandžiai")]:
        lst = sorted((r for r in normal if k in r["slots"]), key=portion_cost)[:8]
        if not lst:
            continue
        if k in "bld":
            day.append(lst[0])
        secs += f'<h2>{title}</h2><ul class="more">' + "".join(
            f'<li><a href="/receptai/{slugs[r["id"]]}">{tile(r, 34)}<span>{esc(r["lt"])}<small>{r["time"]} min · ~{eur(shown_cost(r))} porcijai</small></span></a></li>' for r in lst) + "</ul>"
    day_cost = sum(portion_cost(r) for r in day)
    grid, total, faults = cheapest_week(normal)
    total = round(total, 1)
    render_one(week_image(total, grid), os.path.join(SITE, "og-pigus.png"), 1200, 630, state, "og-pigus")
    labels = {"b": "Pusryčiai", "l": "Pietūs", "d": "Vakarienė"}
    link = lambda r: f'<a href="/receptai/{slugs[r["id"]]}">{esc(r["lt"])}</a>'
    week_rows = "".join(f'<tr><th scope="row">{DAYS_LT[d]}</th>' + "".join(f'<td data-l="{labels[s]}">{link(row[s])}</td>' for s in "bld") + "</tr>" for d, row in enumerate(grid))
    kc = round(sum(kcal(r) for row in grid for r in row.values()) / 7)
    week_sec = f"""<h2 id="savaite">Pigiausia savaitė vienam: apie {eur(total)}</h2>
<p>Įvairus 7 dienų meniu vienam suaugusiajam: patiekalas kartojasi ne daugiau kaip du kartus, kasdien bent 40 g baltymų (vidutiniškai ~{format(kc, ",").replace(",", " ")} kcal per dieną iš šių patiekalų). Perkant visas pakuotes pigiausiose parduotuvėse viskas kainuotų apie <b>{eur(total)}</b> ({GENERATED} kainos), o dalis produktų dar liks kitai savaitei.</p>
<div class="week"><table><thead><tr><th scope="col">Diena</th><th scope="col">Pusryčiai</th><th scope="col">Pietūs</th><th scope="col">Vakarienė</th></tr></thead><tbody>{week_rows}</tbody></table></div>
<div class="share"><img src="/og-pigus.png" width="1200" height="630" alt="Savaitės meniu vienam žmogui už {eur(total)}: septynios vakarienės" loading="lazy"><p>Pasidalinkite šiuo meniu: nuoroda į šį puslapį rodo paveikslėlį su kaina.<br><a href="/og-pigus.png" download="savaites-meniu.png">Atsisiųsti paveikslėlį</a></p></div>"""
    if faults:
        print(f"  cheapest week breaks {faults} rule(s)")
    desc = (f"Pigus maistas: savaitės meniu vienam už ~{eur(total)} ir pigiausi pusryčiai, pietūs bei vakarienės su kainomis pagal šiandienines Maximos, Rimi, IKI ir Lidl kainas.")
    body = f"""<nav class="crumbs" aria-label="Naršymo kelias"><a href="/">Septynios Dienos</a> › Pigus maistas</nav>
<h1>Pigus maistas: savaitės meniu ir pigiausi receptai</h1>
<p>Taupote? Čia – pigiausi receptai iš {len(normal)} planuotojo receptų, surikiuoti pagal porcijos kainą {GENERATED}. Pigiausia diena (pusryčiai, pietūs ir vakarienė) kainuotų apie <b>{eur(day_cost)}</b> žmogui.</p>
{week_sec}
<section class="cta"><p><b>Visa savaitė už jūsų biudžetą</b>Įveskite sumą – planuotojas sudarys įvairų 7 dienų meniu ir pirkinių sąrašą pagal pigiausias parduotuves.</p><a class="btn" href="/">Sudaryti meniu</a></section>
{secs}
<p class="note">Porcijos kaina – sunaudojamo kiekio kaina. Perkant visas pakuotes savaitės sąrašas išeina kiek brangiau – tikslią sumą parodo planuotojas.</p>"""
    ld = [{"@context": "https://schema.org", "@type": "CollectionPage", "name": "Pigus maistas: pigiausi receptai ir savaitės meniu su kainomis", "url": BASE + "/pigus-maistas", "inLanguage": "lt",
           "image": BASE + "/og-pigus.png"},
          {"@context": "https://schema.org", "@type": "ItemList", "name": f"Pigiausia savaitė vienam: apie {eur(total)}", "url": BASE + "/pigus-maistas#savaite",
           "itemListElement": [{"@type": "ListItem", "position": n + 1, "name": f'{DAYS_LT[n // 3]}: {r["lt"]}', "url": f'{BASE}/receptai/{slugs[r["id"]]}'}
                               for n, r in enumerate(x for row in grid for x in row.values())]}]
    open(os.path.join(SITE, "pigus-maistas.html"), "w", encoding="utf-8").write(
        page("Pigus maistas – savaitės meniu ir pigiausi receptai su kainomis | Septynios Dienos", desc, BASE + "/pigus-maistas", body, ld, og="/og-pigus.png"))


def easter(y):
    a, b, c = y % 19, y // 100, y % 100
    d, e = b // 4, b % 4
    g = (8 * b + 13) // 25
    h = (19 * a + b - d - g + 15) % 30
    i, k = c // 4, c % 4
    l = (32 + 2 * e + 2 * i - h - k) % 7
    m = (a + 11 * h + 19 * l) // 433
    return date(y, (h + l - 7 * m + 90) // 25, (h + l - 7 * m + 33 * ((h + l - 7 * m + 90) // 25) + 19) % 32)


LT_MONTHS = ["sausio", "vasario", "kovo", "balandžio", "gegužės", "birželio", "liepos", "rugpjūčio", "rugsėjo", "spalio", "lapkričio", "gruodžio"]


def next_day(offset):
    """The next date of a feast that moves with Easter (offset in days from Easter Sunday)."""
    today = date.today()
    for y in (today.year, today.year + 1):
        d = easter(y) + timedelta(days=offset)
        if d >= today:
            return d
    return d


def build_season(recipes, slugs, slug, offset, title, h1, intro, ids, note):
    """A page for a feast (Užgavėnės, Velykos): its dishes with today's prices, linked to the planner."""
    by_id = {r["id"]: r for r in recipes}
    lst = [by_id[i] for i in ids if i in by_id]
    when = next_day(offset)
    people = 4
    total = sum(portion_cost(r) for r in lst) * people
    lis = "".join(f'<li><a href="/receptai/{slugs[r["id"]]}">{tile(r, 34)}<span>{esc(r["lt"])}<small>{r["time"]} min · ~{eur(shown_cost(r))} porcijai</small></span></a></li>' for r in lst)
    day = f'{when.year} m. {LT_MONTHS[when.month - 1]} {when.day} d.'
    desc = f"{h1}: {len(lst)} receptai su kainomis. {day} – visų patiekalų po porciją {people} asmenims ≈ {eur(total)} pagal šiandienines parduotuvių kainas."
    body = f"""<nav class="crumbs" aria-label="Naršymo kelias"><a href="/">Septynios Dienos</a> › {esc(title)}</nav>
<h1>{esc(h1)}</h1>
<p>{intro} Artimiausios – <b>{day}</b></p>
<section class="cta"><p><b>Visi {len(lst)} patiekalai {people} asmenims ≈ {eur(total)}</b>Po porciją kiekvieno, pagal pigiausias {GENERATED} rastas kainas. Planuotojas sudarys visos savaitės meniu ir pirkinių sąrašą pagal jūsų biudžetą.</p><a class="btn" href="/">Sudaryti meniu</a></section>
<h2>Patiekalai</h2><ul class="more">{lis}</ul>
<p class="note">{note}</p>"""
    ld = [{"@context": "https://schema.org", "@type": "ItemList", "name": h1, "url": f"{BASE}/{slug}",
           "itemListElement": [{"@type": "ListItem", "position": n + 1, "url": f'{BASE}/receptai/{slugs[r["id"]]}', "name": r["lt"]} for n, r in enumerate(lst)]},
          {"@context": "https://schema.org", "@type": "BreadcrumbList", "itemListElement": [
              {"@type": "ListItem", "position": 1, "name": "Septynios Dienos", "item": BASE + "/"},
              {"@type": "ListItem", "position": 2, "name": title, "item": f"{BASE}/{slug}"}]}]
    open(os.path.join(SITE, slug + ".html"), "w", encoding="utf-8").write(page(f"{h1} | Septynios Dienos", desc, f"{BASE}/{slug}", body, ld, og=f"/og-{slug}.png"))


def build_products():
    """The page of all shop products (/produktai). The products themselves come from /katalogas/*.json (catalogue.py)."""
    css = """<style>main{max-width:980px}.kbar{position:sticky;top:0;z-index:5;background:#fbf7ee;padding:10px 0;display:flex;gap:10px;flex-wrap:wrap;align-items:center}
.ksim{flex-basis:100%;order:3;margin:2px 0 0;font-size:12.5px;color:#8a5a00}
.kbar input[type=search]{flex:1 1 260px;min-width:0;font:inherit;padding:11px 14px;border:1px solid #d9cfb8;border-radius:999px;background:#fff;color:inherit}
.kbar select{font:inherit;font-size:14.5px;padding:9px 10px;border:1px solid #d9cfb8;border-radius:10px;background:#fff;color:inherit}
.kchips{display:flex;flex-wrap:wrap;gap:8px;margin:8px 0}.kchips button{font:inherit;font-size:14.5px;border:1px solid #d9cfb8;background:#fff;color:inherit;border-radius:999px;padding:7px 13px;cursor:pointer}
.kchips button[aria-pressed=true]{background:#1f5e3b;border-color:#1f5e3b;color:#fff}.kchips small{opacity:.7}
.kopts{display:flex;flex-wrap:wrap;gap:6px 18px;font-size:14.5px;margin:10px 0}.kopts label{display:flex;gap:7px;align-items:center;min-height:30px}
#kInfo{color:#6b6656;margin:12px 0}#kList{display:grid;grid-template-columns:minmax(0,1fr);gap:12px;overflow-wrap:anywhere}
.kr{background:#fff;border:1px solid #ebe3d1;border-radius:16px;padding:14px 16px}.kr header{max-width:none;margin:0;padding:0;display:flex;justify-content:space-between;align-items:flex-start;gap:12px;flex-wrap:wrap}
.kr h2{font:600 17px/1.3 Inter,system-ui,sans-serif;margin:0;color:inherit}.kr ul{list-style:none;margin:8px 0 0;padding:0}
.kr li{display:grid;grid-template-columns:84px 170px minmax(0,1fr) auto;gap:4px 12px;align-items:baseline;padding:7px 8px;border-top:1px solid #f0e9da;font-size:14.5px}
.kr li.best{background:#e4efe6;border-radius:8px}.ks{font-weight:600}.ks:before{content:'';display:inline-block;width:9px;height:9px;border-radius:50%;background:var(--c);margin-right:7px}
.kp b{font-size:17px}.kp small,.kn{color:#6b6656}.kn{font-size:13.5px}.kn .ko{background:#fbf0d2;color:#4f3a00;border-radius:6px;padding:1px 6px}.kn .ko.on{background:#1f5e3b;color:#fff}
.kr li a{font-size:13px;max-width:210px;text-align:right}.kd{margin:8px 0 0;font-size:13.5px;color:#6b6656}
.kadd,.btnmore{font:inherit;font-size:14px;border:1px solid #1f5e3b;color:#1f5e3b;background:none;border-radius:999px;padding:6px 13px;cursor:pointer;white-space:nowrap}.btnmore{justify-self:center;padding:10px 22px}
.kfoot{display:flex;justify-content:space-between;align-items:center;gap:10px;margin-top:8px}.kfoot .kd{margin:0}
.krep{font:inherit;font-size:13px;border:0;background:none;color:#6b6656;text-decoration:underline;cursor:pointer;padding:4px 2px;margin-left:auto}
.kform{margin-top:10px;border-top:1px solid #f0e9da;padding-top:10px;font-size:14.5px}.kform fieldset{border:0;margin:0 0 8px;padding:0;display:flex;flex-wrap:wrap;gap:4px 16px}
.kform legend{font-weight:600;margin-bottom:4px;padding:0}.kform label{display:flex;gap:7px;align-items:center;min-height:30px}.kform .knote{display:block}
.kform .knote input{display:block;width:100%;box-sizing:border-box;font:inherit;padding:8px 10px;border:1px solid #d9cfb8;border-radius:10px;margin-top:4px;background:#fff;color:inherit}
.kform .kbtns{display:flex;flex-wrap:wrap;gap:8px;align-items:center;margin-top:10px}.kform .hint{color:#6b6656;font-size:13px;margin:8px 0 0}
#kSay{position:fixed;left:50%;bottom:22px;transform:translateX(-50%);background:#22261f;color:#fff;border-radius:12px;padding:11px 18px;opacity:0;pointer-events:none;transition:opacity .2s}#kSay.on{opacity:1}
@media (max-width:700px){.kr li{grid-template-columns:78px minmax(0,1fr)}.kn,.kr li a{grid-column:2;text-align:left;max-width:none}.kn:empty{display:none}.kbar{position:static}.kbar select{flex:1 1 40%;min-width:0}#kDepts{flex-wrap:nowrap;overflow-x:auto;margin-right:-20px;padding-bottom:6px}#kDepts button{white-space:nowrap}}
@media (prefers-color-scheme:dark){.ksim{color:#e3b04b}.kbar{background:#191d1a}.kbar input[type=search],.kbar select,.kchips button,.kr{background:#222824;border-color:#3a433c}.kr li{border-color:#333b35}.kr li.best{background:#21402c}.kp small,.kn,.kd,#kInfo{color:#b5b9ac}.kn .ko{background:#4a3d18;color:#f3dfa5}.kadd,.btnmore{color:#9fd3b1;border-color:#9fd3b1}.krep,.kform .hint{color:#b5b9ac}.kform{border-color:#333b35}.kform .knote input{background:#191d1a;border-color:#3a433c}}
</style>"""
    body = css + """<nav class="crumbs" aria-label="Naršymo kelias"><a href="/">Septynios Dienos</a> › Visi produktai</nav>
<h1>Visi produktai ir kainos</h1>
<p>Maximos (Barbora), Rimi, IKI ir Lidl produktai vienoje vietoje. Tas pats kelių parduotuvių produktas rodomas vienoje eilutėje, o kaina suskaičiuojama su akcijomis „2 už 1 kainą“, „3 už 1,99 €“ ir kortelėmis.</p>
<div id="kat">
<div class="kbar"><input type="search" id="kQ" placeholder="Ieškoti, pvz., pringles grietinės" aria-label="Ieškoti produktų" autocomplete="off">
<select id="kSort" aria-label="Rikiuoti"><option value="diff">Didžiausias kainų skirtumas</option><option value="price">Pigiausi</option><option value="unit">Mažiausia kilogramo / litro kaina</option><option value="deal">Didžiausia nuolaida</option><option value="name">Pagal pavadinimą</option></select>
<select id="kQty" aria-label="Kiek vienetų perkate"><option value="1">Perku 1 vnt.</option><option value="2">Perku 2 vnt.</option><option value="3">Perku 3 vnt.</option><option value="4">Perku 4 vnt.</option><option value="5">Perku 5 vnt.</option><option value="6">Perku 6 vnt.</option></select></div>
<div class="kchips" id="kDepts" role="group" aria-label="Skyriai"></div>
<div class="kchips" id="kShops" role="group" aria-label="Parduotuvės"></div>
<div class="kopts"><label><input type="checkbox" id="kMulti"> Tik parduodami keliose parduotuvėse</label><label><input type="checkbox" id="kDeals"> Tik su nuolaida</label></div>
<div class="kopts"><span>Turiu kortelę:</span><label><input type="checkbox" data-card="maxima"> AČIŪ</label><label><input type="checkbox" data-card="rimi"> Mano Rimi</label><label><input type="checkbox" data-card="iki"> IKI</label><label><input type="checkbox" data-card="lidl"> Lidl Plus</label></div>
<p id="kInfo" role="status">Kraunama…</p><div id="kList"></div><div id="kSay" role="status"></div>
</div>
<noscript><p>Produktų sąrašui reikia „JavaScript“.</p></noscript>
<h2>Iš kur kainos</h2>
<p class="note" id="kWhen"></p>
<p class="note">Kainos surenkamos kasdien iš viešų e. parduotuvių puslapių: kada ir kiek surinkta, matyti <a href="/kainu-rinkimas">kainų rinkimo žurnale</a>. Fizinėse parduotuvėse jos gali skirtis ir net to paties tinklo parduotuvės kainuoja nevienodai: pavyzdžiui, ta pati prekė mažoje Rimi miesto centre gali būti brangesnė nei didelėje Rimi prekybos centre. Prieš pirkdami tikrinkite kainą lentynoje. IKI produktų puslapiai tikrinami paeiliui, prie senesnės kainos parašyta, kada ji tikrinta. IKI „2 už 1“ tipo akcijų internete neskelbia, todėl jų čia nėra. Lidl internete rodo tik akcijų kainas, Norfa kainų neskelbia. Tas pats produktas atpažįstamas iš prekės ženklo, pavadinimo ir kiekio; jei pastebėjote klaidą, parašykite mums per „Pasiūlymai“ pradiniame puslapyje. Alkoholis ir tabakas nerodomi.</p>
<script src="/produktai.js" defer></script>"""
    ld = {"@context": "https://schema.org", "@type": "WebPage", "name": "Visi produktai ir kainos", "url": f"{BASE}/produktai", "inLanguage": "lt"}
    open(os.path.join(SITE, "produktai.html"), "w", encoding="utf-8").write(
        page("Maisto produktų kainos: Maxima, Rimi, IKI, Lidl | Septynios Dienos",
             "Palyginkite tų pačių maisto produktų kainas Maximoje, Rimi, IKI ir Lidl: akcijos, kortelių kainos ir „2 už 1“ pasiūlymai, atnaujinama kasdien.",
             f"{BASE}/produktai", body, ld))


def build_about():
    """/apie: who makes the site, why, how prices are collected and how accurate they are."""
    repo = f' Kodas – <a href="{REPO_URL}">GitHub</a>.' if REPO_URL else ""
    body = f"""<nav class="crumbs" aria-label="Naršymo kelias"><a href="/">Septynios Dienos</a> › Apie</nav>
<div class="about">
<h1>Apie Septynias Dienas</h1>
<p>Septynios Dienos – nemokamas savaitės mitybos planuotojas Lietuvai. Įvedate biudžetą, kiek žmonių valgys ir ko nevalgote – gaunate 7 dienų meniu su receptais ir pirkinių sąrašu pagal tikras parduotuvių kainas.</p>
<h2>Kodėl</h2>
<p>Kad sotus ir įvairus savaitės maistas kainuotų mažiau, o mažiau produktų liktų nesuvalgytų. Planuotojas renkasi patiekalus, kuriems tinka tie patys produktai, skaičiuoja visas pakuotes, kurias tikrai pirksite, ir parodo, kas liks kitam kartui.</p>
<h2>Iš kur kainos</h2>
<p>Kasdien anksti ryte programa perskaito viešus Maximos (Barbora), Rimi, IKI (LastMile) ir Lidl puslapius – tik tai, ką mato kiekvienas lankytojas, be prisijungimo. Tas pats produktas skirtingose parduotuvėse susiejamas pagal prekės ženklą, pakuotės dydį ir pavadinimą. Akcijos („2 už 1 kainą“, „3 už 1,99 €“) ir lojalumo kortelių kainos skaičiuojamos taip, kaip kasoje. Norfa kainų internete neskelbia, o Lidl rodo tik akcijas, todėl šios kainos apytikslės ir pažymėtos ≈. Kiekvienas rinkimas – kada vyko ir kiek produktų perskaityta kiekvienoje parduotuvėje – matyti <a href="/kainu-rinkimas">kainų rinkimo žurnale</a>.</p>
<h2>Kiek tikslios kainos</h2>
<p>E. parduotuvių kainos gali skirtis nuo fizinių parduotuvių ir net tarp to paties tinklo parduotuvių, todėl laikykite sumas orientacinėmis. Pastebėjote neteisingai susietą produktą? Spauskite „Klaida?“ <a href="/produktai">produktų sąraše</a> – pataisome rankiniu būdu, o kitas kainų atnaujinimas pataisymą pritaiko.</p>
<h2>Mityba</h2>
<p>Kalorijos ir baltymai skaičiuojami apytiksliai pagal produktus. Palyginimui naudojama ES nuoroda suaugusiajam: 2 000 kcal ir 50 g baltymų per dieną. Tai ne gydytojo ar dietologo patarimas.</p>
<h2>Privatumas</h2>
<p>Be paskyrų ir be slapukų: planai ir nustatymai saugomi tik jūsų naršyklėje, o lankomumas skaičiuojamas tik dienos sumomis. Plačiau – <a href="/privatumas">Privatumas</a>.</p>
<h2>Atviras kodas ir licencija</h2>
<p>Svetainės kodas atviras pagal MIT licenciją, o receptai, tekstai ir paveikslėliai – pagal CC BY-NC 4.0 (galima naudoti nekomerciškai, nurodžius šaltinį). Lankytojų nuotraukos lieka jų autorių.{repo}</p>
<h2>Parama ir kontaktai</h2>
<p>Svetainė nemokama ir be reklamų. Jei ji padeda sutaupyti, galite <a href="{SUPPORT_URL}">nupirkti kavos</a>. Klausimai, pasiūlymai ir receptų idėjos – <a href="mailto:support@eimantask.lt">support@eimantask.lt</a> arba mygtukais planuotojo apačioje.</p>
</div>"""
    ld = {"@context": "https://schema.org", "@type": "AboutPage", "name": "Apie Septynias Dienas", "url": BASE + "/apie", "inLanguage": "lt",
          "about": {"@type": "WebApplication", "name": "Septynios Dienos", "url": BASE + "/", "applicationCategory": "LifestyleApplication", "offers": {"@type": "Offer", "price": "0", "priceCurrency": "EUR"}}}
    open(os.path.join(SITE, "apie.html"), "w", encoding="utf-8").write(
        page("Apie | Septynios Dienos", "Septynios Dienos – nemokamas savaitės mitybos planuotojas su tikromis Maximos, Rimi, IKI ir Lidl kainomis: kaip renkamos kainos, kiek jos tikslios ir kas kuria svetainę.", BASE + "/apie", body, ld))


def build_privacy():
    body = """<nav class="crumbs" aria-label="Naršymo kelias"><a href="/">Septynios Dienos</a> › Privatumas</nav>
<h1>Privatumas</h1>
<p>Septynios Dienos veikia be paskyrų ir be slapukų. Čia trumpai, kas kur saugoma ir kiek laiko.</p>
<h2>Kur saugoma</h2>
<p>Viskas, kas saugoma svetainės serveryje (bendrinami sąrašai, pasiūlymai ir lankomumo sumos), laikoma Europos Sąjungoje: „Cloudflare“ duomenų saugyklose, kurios veikia tik ES. Kita – tik jūsų įrenginyje.</p>
<h2>Jūsų įrenginyje</h2>
<p>Planai, nustatymai, pažymėti pirkiniai, jūsų įvestos kainos ir receptai saugomi tik jūsų naršyklėje (localStorage). Jie niekur nesiunčiami. Ištrinti galite išvalę šios svetainės duomenis naršyklėje.</p>
<h2>Bendrinamas pirkinių sąrašas</h2>
<p>Jei įjungiate „Bendras sąrašas“, prekių sąrašas, kainos ir pažymėjimai saugomi svetainės serveryje (Cloudflare), kad matytų visi, turintys nuorodą. Sąrašas ištrinamas praėjus 45 dienoms nuo paskutinio pakeitimo arba iškart, kai paspaudžiate „Nustoti bendrinti“. Vardų ar kitų asmens duomenų sąraše nėra, nebent juos įrašote patys.</p>
<h2>Pasiūlymai</h2>
<p>Kai siunčiate vertimo, recepto ar kainos pasiūlymą, jo tekstas ir, jei nurodėte, jūsų el. pašto adresas saugomi svetainės serveryje. Juos skaito tik svetainės autorius, kad galėtų pataisyti svetainę ir, jei prašote, atsakyti. Pasiūlymai automatiškai ištrinami po 6 mėnesių.</p>
<h2>Patiekalų nuotraukos</h2>
<p>Jei atsiunčiate savo patiekalo nuotrauką el. paštu, ji gali būti parodyta recepto puslapyje kaip pavyzdys, su jūsų nurodytu vardu arba be jo. Jūsų el. pašto adresas neskelbiamas. Paprašius nuotrauka pašalinama.</p>
<h2>Plano nuoroda ir QR kodas</h2>
<p>Dalijantis planu nuoroda ar QR kodu, planas užrašomas pačioje nuorodoje – serveryje jis nesaugomas.</p>
<h2>Lankomumo statistika</h2>
<p>Svetainė skaičiuoja tik dienos sumas: kiek kartų atidarytas kiekvienas puslapis, iš kur apytiksliai atėjote (paieška, socialiniai tinklai, kita svetainė), telefonas ar kompiuteris, naršyklės kalba ir kiek kartų naudotasi kai kuriomis funkcijomis (pvz., sudarytas planas ir ar jame yra skanėstų, atidarytas apsipirkimo režimas). Nenaudojami slapukai, nesaugomi IP adresai ir niekas nesiejama su jumis. Jei naršyklėje įjungėte „Do Not Track“ arba „Global Privacy Control“, funkcijų naudojimas visai neskaičiuojamas. Šios sumos saugomos 400 dienų.</p>
<h2>Kasos suma ir kiti jūsų įrašai</h2>
<p>Jūsų įrašyta kasos čekio suma, mėnesio biudžetas, teksto dydis ir parduotuvės skyrių tvarka saugomi tik jūsų naršyklėje. Į svetainę siunčiama tik tai, ar sumokėjote mažiau, maždaug tiek pat ar daugiau nei planuota, ir kurioje parduotuvėje – be sumos – kad žinotume, kurios parduotuvės kainas taisyti pirmiausia.</p>
<h2>Ištrynimas ir klausimai</h2>
<p>Norite, kad jūsų pasiūlymas ar bendrinamas sąrašas būtų ištrintas anksčiau? Rašykite <a href="mailto:support@eimantask.lt">support@eimantask.lt</a>.</p>"""
    ld = {"@context": "https://schema.org", "@type": "WebPage", "name": "Privatumas", "url": BASE + "/privatumas", "inLanguage": "lt"}
    open(os.path.join(SITE, "privatumas.html"), "w", encoding="utf-8").write(
        page("Privatumas | Septynios Dienos", "Kokie duomenys saugomi Septynių Dienų planuotojuje: be paskyrų ir slapukų; bendrinami sąrašai ir pasiūlymai – kiek laiko ir kaip juos ištrinti.", BASE + "/privatumas", body, ld))


# ---------- the price collection log: /kainu-rinkimas and /en/price-log, from price-log.json (price_log.py) ----------
LOG_SHOPS = {"maxima": ("Maxima", "barbora.lt", "barbora.lt"), "rimi": ("Rimi", "rimi.lt", "rimi.lt"),
             "iki": ("IKI", "lastmile.lt", "lastmile.lt"), "lidl": ("Lidl", "lidl.lt (tik akcijos)", "lidl.lt (offers only)")}
LOG_SHOWN = 60                                 # runs shown one by one; all of them count in the monthly totals
MONTHS = ("sausis", "vasaris", "kovas", "balandis", "gegužė", "birželis", "liepa", "rugpjūtis", "rugsėjis", "spalis", "lapkritis", "gruodis")
MONTHS_EN = ("January", "February", "March", "April", "May", "June", "July", "August", "September", "October", "November", "December")
LOG_T = {   # (Lithuanian, English)
    "title": ("Kainų rinkimo žurnalas", "Price collection log"),
    "desc": ("Kada, iš kurių parduotuvių ir kiek kainų surinko Septynios Dienos: kiekvienas kainų rinkimas su perskaitytų produktų skaičiais, kainų pokyčiais ir trukme.",
             "When, from which shops and how many prices Septynios Dienos collected: every price collection with the number of products read, price changes and how long it took."),
    "intro": ("Čia matyti kiekvienas kainų rinkimas: kada jis vyko, iš kurių parduotuvių svetainių ir kiek surinkta. Kainos renkamos kasdien anksti ryte, o IKI ir Lidl, "
              "kurių akcijos prasideda pirmadieniais ir ketvirtadieniais, dar ir tų dienų popietę. Skaitoma tik tai, ką e. parduotuvėse mato kiekvienas lankytojas, be prisijungimo.",
              "Every price collection is listed here: when it ran, which shop websites were read and how much was collected. Prices are collected every day early in the morning, "
              "and IKI and Lidl, whose offers start on Mondays and Thursdays, again on those afternoons. Only what any visitor sees in the online shops is read, without signing in."),
    "shops_h": ("Paskutinis kiekvienos parduotuvės rinkimas", "Each shop's last collection"),
    "shop": ("Parduotuvė", "Shop"), "when": ("Kada", "When"), "read": ("Perskaityta produktų", "Products read"), "new": ("Naujų", "New"),
    "up": ("Pabrango", "Went up"), "down": ("Atpigo", "Went down"), "found": ("Planuotojo produktų su kaina", "Planner items priced"),
    "req": ("Užklausų", "Requests"), "took": ("Truko", "Took"),
    "norfa": ("nerenkama: Norfa kainų internete neskelbia", "not collected: Norfa publishes no prices online"),
    "turns": ("IKI produktų puslapiai skaitomi paeiliui, todėl per vieną kartą perskaitoma tik dalis jų, o visi – per 2–3 dienas. Lidl internete skelbia tik akcijas.",
              "IKI's product pages are read in turns, so one collection reads only some of them, and all of them take 2–3 days. Lidl publishes only its offers online."),
    "days30": ("Per 30 dienų", "In the last 30 days"),
    "runs": ("Rinkimų", "Collections"), "failed": ("Nepavyko", "Failed"), "changes": ("Kainų pokyčių", "Price changes"),
    "changes_v": ("{n} (pabrango {u}, atpigo {d})", "{n} ({u} up, {d} down)"), "new_p": ("Naujų produktų", "New products"),
    "db_now": ("Produktų duomenų bazėje", "Products in the database"),
    "list_h": ("Rinkimai", "Collections"), "list_sub": ("naujausi {n}", "the latest {n}"),
    "products": (("produktas", "produktai", "produktų"), ("product", "products", "products")),
    "by_timer": ("Paleido Cloudflare laikmatis", "Started by the Cloudflare timer"), "by_github": ("Paleido GitHub laikmatis", "Started by GitHub's timer"),
    "by_hand": ("Paleista rankiniu būdu", "Started by hand"), "by_local": ("Paleista kompiuteryje", "Run on a computer"),
    "db_after": ("Produktų duomenų bazėje po rinkimo: {n}", "Products in the database afterwards: {n}"), "details": ("Išsamiau GitHub", "Details on GitHub"),
    "ok": ("Paskelbta", "Published"), "partial": ("Ne visos parduotuvės", "Not every shop"), "warn": ("Paskelbta su įspėjimu", "Published with a warning"),
    "bad": ("Nepavyko", "Failed"),
    "incomplete": ("nepilnas sąrašas: lieka ankstesnės kainos", "incomplete list: the earlier prices stay"),
    "was": ("anksčiau {n}", "was {n}"), "retry": ("pakartota {n}", "{n} retried"), "gave_up": ("nepavyko {n}", "{n} failed"),
    "blank": ("tuščių atsakymų: {n}", "{n} came back empty"), "blank_left": ("liko tuščias:", "still empty:"),
    "not_published": ("Kainos neskelbtos: lieka ankstesnės.", "No prices were published: the earlier ones stay."),
    "s_setup": ("Nepavyko pasiruošti rinkimui.", "The run could not get ready."),
    "s_load": ("Nepavyko įkelti kainų duomenų bazės.", "The price database could not be loaded."),
    "s_rules": ("Neišlaikyti kainų taisyklių testai.", "The price rule tests failed."),
    "s_scrape": ("Rinkimas nutrūko dėl klaidos.", "The collection stopped with an error."),
    "s_pages": ("Nepavyko perkurti puslapių.", "The pages could not be rebuilt."),
    "s_save": ("Nepavyko išsaugoti kainų duomenų bazės.", "The price database could not be saved."),
    "s_publish": ("Skelbiant įvyko klaida.", "Something went wrong while publishing."),
    "s_coverage": ("Kainos paskelbtos, bet kurioje nors parduotuvėje rasta daug mažiau planuotojo produktų nei anksčiau – gal pasikeitė jos svetainė.",
                   "The prices were published, but far fewer of the planner's items were found at a shop than before: its website may have changed."),
    "old": ("— tada dar neskaičiuota: rinkimai iki {d} imtinai atkurti iš paskelbtų kainų failų ir GitHub rinkimų sąrašo.",
            "— not counted then: the collections up to {d} were rebuilt from the published price files and GitHub's list of runs."),
    "part": ("* ne visi rinkimai turi šį skaičių: rinkimai iki {d} imtinai atkurti iš senesnių failų, kuriuose jo nebuvo.",
             "* not every collection has this count: the ones up to {d} were rebuilt from older files without it."),
    "month_h": ("Per mėnesį", "By month"), "month": ("Mėnuo", "Month"),
    "empty": ("Įrašų dar nėra.", "No entries yet."),
}


def log_num(n, en):
    """18 132 in Lithuanian (no space below 10 000), 18,132 in English; — when it is not known"""
    if n is None:
        return "—"
    return f"{n:,}" if en else (f"{n:,}".replace(",", " ") if n >= 10000 else str(n))


def log_took(s, en):
    if s is None:
        return "—"
    if s < 60:
        return f"{s} s"
    m = round(s / 60)
    if m < 60:
        return f"{m} min" if en else f"{m} min."
    return f"{m // 60} h {m % 60} min" if en else f"{m // 60} val. {m % 60} min."


def log_status(r):
    """(css class, symbol, text) of a run: published, published with a warning, or failed"""
    shops = r.get("shops", {}).values()
    if r.get("failed") and r["failed"] != "coverage":
        return "bad", "✗", "bad"
    if r.get("failed") == "coverage" or any(x.get("was") is not None for x in shops):
        return "warn", "⚠", "warn"
    if any(x.get("ok") is False for x in shops):
        return "warn", "⚠", "partial"
    return "ok", "✓", "ok"


def log_total(runs, keys, en):
    """The total of these counts over the runs, as text: — when no run counted them, with * when only some did
    (runs rebuilt from older files lack some counts). Runs that stopped before reading a shop don't count either way."""
    read = [r for r in runs if r.get("shops")]
    has = [r for r in read if all(x.get(k) is not None for x in r["shops"].values() for k in keys)]
    if not has:
        return "—"
    return log_num(sum(x[k] for r in has for x in r["shops"].values() for k in keys), en) + ("*" if len(has) < len(read) else "")


def log_run(r, en, open_):
    i, T = int(en), {k: v[int(en)] for k, v in LOG_T.items()}
    cls, sym, key = log_status(r)
    shops = [s for s in LOG_SHOPS if s in r.get("shops", {})]
    reads = [r["shops"][s].get("read") for s in shops]
    head = [f'<time datetime="{esc(r["at"].replace(" ", "T"))}">{esc(r["at"])}</time>']
    if shops:
        head.append(", ".join(LOG_SHOPS[s][0] for s in shops))
    if shops and None not in reads:
        n = sum(reads)
        head.append(f"{log_num(n, en)} " + (T["products"][1 if n != 1 else 0] if en else lt_count(n, *T["products"])))
    if r.get("secs") is not None:
        head.append(log_took(r["secs"], en))
    head.append(f'<span class="st {cls}">{sym} {T[key]}</span>')
    body = []
    if r.get("failed"):
        body.append(f'<p>{T["s_" + r["failed"]]}' + ("" if r["failed"] in ("coverage", "publish") else " " + T["not_published"]) + "</p>")
    about = [T["by_" + (r.get("by") if r.get("by") in price_log.BY else "hand")]]
    if r.get("db"):
        about.append(T["db_after"].format(n=log_num(r["db"], en)))
    if r.get("url"):
        about.append(f'<a href="{esc(r["url"])}">{T["details"]}</a>')
    body.append(f'<p class="note">{" · ".join(about)}</p>')
    if shops:
        # columns this run counted (the runs rebuilt from older files lack some)
        field = {"read": "read", "new": "new", "up": "up", "down": "down", "found": "found", "req": "req", "took": "secs"}
        cols = [c for c in field if c in ("read", "found") or any(r["shops"][s].get(field[c]) is not None for s in shops)]
        rows = ""
        for s in shops:
            x = r["shops"][s]
            found = f'{x.get("found", "—")} / {r["items"]}' if r.get("items") else str(x.get("found", "—"))
            if x.get("was") is not None:
                found += f' ({T["was"].format(n=x["was"])})'
            req = log_num(x.get("req"), en)
            more = ([T["retry"].format(n=x["retry"])] if x.get("retry") else []) + ([T["gave_up"].format(n=x["fail"])] if x.get("fail") else []) \
                + ([T["blank"].format(n=x["empty"])] if x.get("empty") else [])
            if more:
                req += " (" + ", ".join(more) + ")"
            read = log_num(x.get("read"), en) + (f'<br><small>{T["incomplete"]}</small>' if x.get("ok") is False and x.get("was") is None else "")
            for u in x.get("empty_pages", []):              # the listing page that stayed empty, as a short link
                read += f'<br><small>{T["blank_left"]} <a href="{esc(u)}" rel="nofollow">{esc(re.sub(r"^https?://(www[.])?", "", u))}</a></small>'
            cells = {"read": read, "new": log_num(x.get("new"), en), "up": log_num(x.get("up"), en), "down": log_num(x.get("down"), en),
                     "found": found, "req": req, "took": log_took(x.get("secs"), en)}
            rows += (f'<tr><th scope="row">{LOG_SHOPS[s][0]} <span class="sub">{esc(LOG_SHOPS[s][1 + i])}</span></th>'
                     + "".join(f'<td data-l="{esc(T[c])}">{cells[c]}</td>' for c in cols) + "</tr>")
        body.append('<div class="week"><table><thead><tr>' + "".join(f'<th scope="col">{T[c]}</th>' for c in ["shop"] + cols)
                    + f"</tr></thead><tbody>{rows}</tbody></table></div>")
    return f'<details{" open" if open_ else ""}><summary>{" · ".join(head)}</summary>{"".join(body)}</details>'


LOG_CSS = """<style>.plog td small a{overflow-wrap:anywhere}.plog .runs details{background:#fff;border:1px solid #ebe3d1;border-radius:14px;padding:10px 14px;margin:8px 0}
.plog .runs summary{cursor:pointer}.plog .runs p{margin:8px 0}.plog .week{margin:6px 0}.plog .week td small{color:#6b6656}.plog .week td.nol:before{content:none}
.st{font-weight:600;white-space:nowrap}.st.ok{color:#1f5e3b}.st.warn{color:#8a5a00}.st.bad{color:#a83a2c}.plog .facts li b{font-weight:600;margin-left:4px}
@media (prefers-color-scheme:dark){.plog .runs details{background:#1f2420;border-color:#343a35}.st.ok{color:#8fd3ad}.st.warn{color:#e3b04b}.st.bad{color:#f19a8a}.plog .week td small{color:#a8a596}}
</style>"""


def build_log():
    """/kainu-rinkimas and /en/price-log: when, from which shops and how much the price runs collected (price-log.json)."""
    runs = price_log.load()
    urls = {"lt": BASE + "/kainu-rinkimas", "en": BASE + "/en/price-log"}
    last_day = date.fromisoformat(runs[-1]["at"][:10]) if runs else date.today()     # not today: a rebuild changes nothing
    recent = [r for r in runs if r.get("at", "")[:10] > (last_day - timedelta(days=30)).isoformat()]
    old_until = max((r["at"][:10] for r in runs if r.get("old")), default="")     # the runs rebuilt from older files
    for lang in ("lt", "en"):
        en = lang == "en"
        T = {k: v[int(en)] for k, v in LOG_T.items()}
        # each shop's last collection whose prices were published
        rows = ""
        for s, (name, site_lt, site_en) in LOG_SHOPS.items():
            last = next((r for r in reversed(runs) if s in r.get("shops", {}) and log_status(r)[0] != "bad"), None)
            if not last:
                continue
            x = last["shops"][s]
            found = f'{x.get("found", "—")} / {last["items"]}' if last.get("items") else str(x.get("found", "—"))
            read = log_num(x.get("read"), en) + (f'<br><small>{T["incomplete"]}</small>' if x.get("ok") is False and x.get("was") is None else "")
            rows += (f'<tr><th scope="row">{name} <span class="sub">{esc(site_en if en else site_lt)}</span></th><td data-l="{T["when"]}">{esc(last["at"])}</td>'
                     f'<td data-l="{T["read"]}">{read}</td><td data-l="{T["found"]}">{found}</td></tr>')
        rows += f'<tr><th scope="row">Norfa</th><td class="nol" colspan="3">{T["norfa"]}</td></tr>'
        shops_table = (f'<div class="week"><table><thead><tr><th scope="col">{T["shop"]}</th><th scope="col">{T["when"]}</th><th scope="col">{T["read"]}</th>'
                       f'<th scope="col">{T["found"]}</th></tr></thead><tbody>{rows}</tbody></table></div>')
        # the last 30 days
        failed = lambda rs: log_num(sum(1 for r in rs if log_status(r)[0] == "bad"), en)
        changes = log_total(recent, ("up", "down"), en)
        if changes != "—":
            changes = T["changes_v"].format(n=changes, u=log_total(recent, ("up",), en).rstrip("*"), d=log_total(recent, ("down",), en).rstrip("*"))
        facts = [(T["runs"], log_num(len(recent), en)), (T["failed"], failed(recent)), (T["read"], log_total(recent, ("read",), en)),
                 (T["changes"], changes), (T["new_p"], log_total(recent, ("new",), en)),
                 (T["db_now"], log_num(next((r["db"] for r in reversed(runs) if r.get("db")), None), en))]
        facts_html = '<ul class="facts">' + "".join(f"<li>{k}:<b>{v}</b></li>" for k, v in facts) + "</ul>"
        star = f'<p class="note">{T["part"].format(d=old_until)}</p>'
        if any("*" in v for _, v in facts):
            facts_html += star
        # the latest runs, newest first
        shown = runs[::-1][:LOG_SHOWN]
        list_html = '<div class="runs">' + "".join(log_run(r, en, k == 0) for k, r in enumerate(shown)) + "</div>" if shown else f"<p>{T['empty']}</p>"
        if any(r.get("old") for r in shown):
            list_html += f'<p class="note">{T["old"].format(d=old_until)}</p>'
        # by month, newest first
        months = {}
        for r in runs:
            months.setdefault(r["at"][:7], []).append(r)
        cols = (T["runs"], T["failed"], T["read"], T["changes"], T["new_p"])
        mrows = ""
        for m, rs in sorted(months.items(), reverse=True):
            y, mo = int(m[:4]), int(m[5:7])
            cells = (log_num(len(rs), en), failed(rs), log_total(rs, ("read",), en), log_total(rs, ("up", "down"), en), log_total(rs, ("new",), en))
            mrows += (f'<tr><th scope="row">{f"{MONTHS_EN[mo - 1]} {y}" if en else f"{y} m. {MONTHS[mo - 1]}"}</th>'
                      + "".join(f'<td data-l="{k}">{v}</td>' for k, v in zip(cols, cells)) + "</tr>")
        month_html = (f'<div class="week"><table><thead><tr><th scope="col">{T["month"]}</th>' + "".join(f'<th scope="col">{k}</th>' for k in cols)
                      + f"</tr></thead><tbody>{mrows}</tbody></table></div>") if months else f"<p>{T['empty']}</p>"
        if "*" in mrows:
            month_html += star
        home, other = ("/?lang=en", f'<a href="/kainu-rinkimas" hreflang="lt" lang="lt">Lietuviškai</a>') if en else ("/", '<a href="/en/price-log" hreflang="en" lang="en">English</a>')
        body = f"""{LOG_CSS}<nav class="crumbs" aria-label="{"Breadcrumb" if en else "Naršymo kelias"}"><a href="{home}">Septynios Dienos</a> › {T["title"]} · {other}</nav>
<div class="plog">
<h1>{T["title"]}</h1>
<p>{T["intro"]}</p>
<h2>{T["shops_h"]}</h2>
{shops_table}
<p class="note">{T["turns"]}</p>
<h2>{T["days30"]}</h2>
{facts_html}
<h2>{T["list_h"]} <span class="sub">· {T["list_sub"].format(n=min(len(runs), LOG_SHOWN))}</span></h2>
{list_html}
<h2>{T["month_h"]}</h2>
{month_html}
</div>"""
        ld = {"@context": "https://schema.org", "@type": "WebPage", "name": T["title"], "url": urls[lang], "inLanguage": lang}
        out = os.path.join(SITE, "en", "price-log.html") if en else os.path.join(SITE, "kainu-rinkimas.html")
        os.makedirs(os.path.dirname(out), exist_ok=True)
        open(out, "w", encoding="utf-8").write(page(f'{T["title"]} | Septynios Dienos', T["desc"], urls[lang], body, ld, lang=lang, alternates=urls, noindex=True))


def main():
    recipes = [r for r in DATA["recipes"] if not r.get("alias")]       # an alias is the same dish under an old id: no page of its own
    slugs, used = {}, set()
    for r in recipes:
        s = slugify(r["lt"]) or r["id"]
        while s in used:
            s += "-" + r["id"]
        used.add(s); slugs[r["id"]] = s
    en_slugs, used = {}, set()                                  # English pages: /en/recipes/<slug of the English name>
    for r in recipes:
        s = slugify(r.get("en") or r["lt"]) or r["id"]
        while s in used:
            s += "-" + r["id"]
        used.add(s); en_slugs[r["id"]] = s
    OUT_EN = os.path.join(SITE, "en", "recipes")
    os.makedirs(OUT_EN, exist_ok=True)
    for f in os.listdir(OUT_EN):
        if f.endswith(".html"):
            os.remove(os.path.join(OUT_EN, f))
    os.makedirs(os.path.join(OUT, "img"), exist_ok=True)
    for f in os.listdir(OUT):                                   # old pages (a recipe may have been renamed)
        if f.endswith(".html"):
            os.remove(os.path.join(OUT, f))
    state = load_state()
    for r in recipes:
        same = [x for x in recipes if x is not r and set(x["slots"]) & set(r["slots"]) and bool(x.get("xmas")) == bool(r.get("xmas"))]
        same.sort(key=lambda x: (abs(portion_cost(x) - portion_cost(r)), x["lt"]))
        others = [(x, slugs[x["id"]]) for x in same[:6]]
        open(os.path.join(OUT, slugs[r["id"]] + ".html"), "w", encoding="utf-8").write(recipe_page(r, slugs[r["id"]], others, en_slugs[r["id"]]))
        open(os.path.join(OUT_EN, en_slugs[r["id"]] + ".html"), "w", encoding="utf-8").write(
            recipe_page_en(r, en_slugs[r["id"]], slugs[r["id"]], [(x, en_slugs[x["id"]]) for x, _ in others]))
        open(os.path.join(OUT, "img", slugs[r["id"]] + ".svg"), "w", encoding="utf-8").write(recipe_image(r))
    keep = {slugs[r["id"]] for r in recipes}
    for f in os.listdir(os.path.join(OUT, "img")):              # pictures of recipes that no longer exist
        if f.rsplit(".", 1)[0] not in keep:
            os.remove(os.path.join(OUT, "img", f))
    render_pngs(sorted(keep), state)
    build_kucios(recipes, slugs)
    build_newyear(recipes, slugs, state)
    build_cheap(recipes, slugs, state)
    write_photos_js()
    build_season(recipes, slugs, "uzgavenes", -47, "Užgavėnės", "Užgavėnių blynai ir patiekalai su kainomis",
                 "Užgavėnės – riebiausia metų diena prieš Gavėnią: valgoma sočiai ir daug kartų, o svarbiausi stalo patiekalai – blynai.",
                 ["pancakes", "potpancakes", "applepancakes", "oatbananapancakes", "zucchinipancakes", "varsketukai", "cepelinai", "kopustiene"],
                 "Porcijos kaina – sunaudojamo kiekio kaina. Perkant visas pakuotes išeina kiek brangiau – tikslią sumą parodo planuotojas.")
    build_season(recipes, slugs, "velykos", 0, "Velykos", "Velykų stalas: patiekalai su kainomis",
                 "Velykų rytą stalą puošia margučiai, įdaryti kiaušiniai, balta mišrainė ir kepta mėsa, o po pusryčių – pyragas.",
                 ["x_idaryti_kiausiniai", "boiledeggs", "olivje", "porkroast", "x_kepta_kiauliena", "curdbake", "x_obuoliu_pyragas", "x_silke_pataluose"],
                 "Porcijos kaina – sunaudojamo kiekio kaina. Margučiams skaičiuokite po 1–2 kiaušinius žmogui.")
    build_privacy()
    build_about()
    build_products()
    build_log()
    # index
    groups = [(SLOTS[k], [r for r in recipes if k in r["slots"] and not r.get("xmas")]) for k in SLOTS]
    groups.append(("Kūčių ir Kalėdų stalui", [r for r in recipes if r.get("xmas")]))
    sec = ""
    for title, lst in groups:
        if not lst:
            continue
        lst = sorted(lst, key=lambda r: r["lt"])
        sec += f'<h2>{esc(title)} <span class="sub">· {len(lst)}</span></h2><ul class="more">' + "".join(
            f'<li><a href="/receptai/{slugs[r["id"]]}">{tile(r, 34)}<span>{esc(r["lt"])}<small>{r["time"]} min · ~{eur(shown_cost(r))} porcijai</small></span></a></li>'
            for r in lst) + "</ul>"
    n = len(recipes)
    desc = f"{n} pigių receptų su kainomis porcijai: pusryčiai, pietūs, vakarienė, užkandžiai ir Kūčių patiekalai. Kainos pagal Maximą, Rimi, IKI ir Lidl."
    body = f"""<nav class="crumbs" aria-label="Naršymo kelias"><a href="/">Septynios Dienos</a> › Receptai</nav>
<h1>Pigūs receptai su kainomis</h1>
<p>{n} paprastų receptų iš savaitės meniu planuotojo. Prie kiekvieno – apytikslė porcijos kaina pagal šiandienines parduotuvių kainas.</p>
<p><a href="/pigus-maistas">Pigiausi receptai pagal porcijos kainą →</a> · <a href="/kucios">Kūčių patiekalai ir kainos →</a> · <a href="/naujieji-metai">Naujųjų metų stalas →</a> · <a href="/uzgavenes">Užgavėnių blynai →</a> · <a href="/velykos">Velykų stalas →</a> · <a href="/en/recipes/" hreflang="en" lang="en">Recipes in English →</a></p>
<section class="cta" style="margin-top:14px"><p><b>Nenorite rinktis patys?</b>Įveskite biudžetą ir gaukite visos savaitės meniu su pirkinių sąrašu.</p><a class="btn" href="/">Sudaryti meniu</a></section>
{sec}"""
    ld = {"@context": "https://schema.org", "@type": "CollectionPage", "name": "Pigūs receptai su kainomis", "url": BASE + "/receptai/", "inLanguage": "lt",
          "hasPart": [{"@type": "Recipe", "name": r["lt"], "url": f"{BASE}/receptai/{slugs[r['id']]}"} for r in recipes]}
    open(os.path.join(OUT, "index.html"), "w", encoding="utf-8").write(
        page("Pigūs receptai su kainomis | Septynios Dienos", desc, BASE + "/receptai/", body, ld, alternates={"lt": BASE + "/receptai/", "en": BASE + "/en/recipes/"}))
    # the English index
    sec = ""
    for k in SLOTS:
        lst = sorted([r for r in recipes if k in r["slots"] and not r.get("xmas")], key=lambda r: r.get("en") or r["lt"])
        if lst:
            sec += f'<h2>{SLOTS_EN[k]} <span class="sub">· {len(lst)}</span></h2><ul class="more">' + "".join(
                f'<li><a href="/en/recipes/{en_slugs[r["id"]]}">{tile(r, 34)}<span>{esc(r.get("en") or r["lt"])}<small>{r["time"]} min · ~{eur_en(shown_cost(r))} a portion</small></span></a></li>'
                for r in lst) + "</ul>"
    xl = sorted([r for r in recipes if r.get("xmas")], key=lambda r: r.get("en") or r["lt"])
    if xl:
        sec += f'<h2>For Christmas Eve and Christmas <span class="sub">· {len(xl)}</span></h2><ul class="more">' + "".join(
            f'<li><a href="/en/recipes/{en_slugs[r["id"]]}">{tile(r, 34)}<span>{esc(r.get("en") or r["lt"])}<small>{r["time"]} min · ~{eur_en(shown_cost(r))} a portion</small></span></a></li>' for r in xl) + "</ul>"
    body = f"""<nav class="crumbs" aria-label="Breadcrumb"><a href="/?lang=en">Septynios Dienos</a> › Recipes</nav>
<h1>Budget recipes with Lithuanian shop prices</h1>
<p>{n} simple recipes from the weekly meal planner, each with the price of a portion at today's prices in Maxima, Rimi, IKI and Lidl. Every recipe is also in Lithuanian.</p>
<section class="cta" style="margin-top:14px"><p><b>Rather not choose?</b>Enter your budget and get a whole week of meals with a shopping list.</p><a class="btn" href="/?lang=en">Plan a week</a></section>
{sec}"""
    ld = {"@context": "https://schema.org", "@type": "CollectionPage", "name": "Budget recipes with Lithuanian shop prices", "url": BASE + "/en/recipes/", "inLanguage": "en",
          "hasPart": [{"@type": "Recipe", "name": r.get("en") or r["lt"], "url": f"{BASE}/en/recipes/{en_slugs[r['id']]}"} for r in recipes]}
    open(os.path.join(OUT_EN, "index.html"), "w", encoding="utf-8").write(
        page("Budget recipes with prices | Septynios Dienos", f"{n} budget recipes with the price of a portion at Lithuanian shops (Maxima, Rimi, IKI, Lidl): breakfasts, lunches, dinners, snacks and treats.",
             BASE + "/en/recipes/", body, ld, lang="en", alternates={"lt": BASE + "/receptai/", "en": BASE + "/en/recipes/"}))
    # sitemap
    urls = [(BASE + "/", "daily", "1.0", "index.html"), (BASE + "/kucios", "weekly", "0.9", "kucios.html"), (BASE + "/pigus-maistas", "weekly", "0.9", "pigus-maistas.html"),
            (BASE + "/produktai", "daily", "0.9", "produktai.html"), (BASE + "/uzgavenes", "weekly", "0.7", "uzgavenes.html"), (BASE + "/velykos", "weekly", "0.7", "velykos.html"), (BASE + "/privatumas", "monthly", "0.3", "privatumas.html"), (BASE + "/apie", "monthly", "0.4", "apie.html"),
            (BASE + "/naujieji-metai", "weekly", "0.8", "naujieji-metai.html"), (BASE + "/receptai/", "weekly", "0.8", "receptai/index.html"), (BASE + "/en/recipes/", "weekly", "0.6", "en/recipes/index.html")] \
        + [(f"{BASE}/receptai/{slugs[r['id']]}", "weekly", "0.6", f"receptai/{slugs[r['id']]}.html") for r in recipes] \
        + [(f"{BASE}/en/recipes/{en_slugs[r['id']]}", "weekly", "0.4", f"en/recipes/{en_slugs[r['id']]}.html") for r in recipes]
    sm = ['<?xml version="1.0" encoding="UTF-8"?>', '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">']
    pages = state.setdefault("pages", {})
    for u, c, p, f in urls:
        h = content_hash(os.path.join(SITE, f))
        old = pages.get(u)
        if not old or old[0] != h:
            pages[u] = old = [h, GENERATED]
        sm.append(f"  <url><loc>{u}</loc><lastmod>{old[1]}</lastmod><changefreq>{c}</changefreq><priority>{p}</priority></url>")
    save_state(state)
    sm.append("</urlset>")
    open(os.path.join(SITE, "sitemap.xml"), "w", encoding="utf-8").write("\n".join(sm) + "\n")
    print(f"Built {len(recipes)} recipe pages in Lithuanian and in English, the recipe indexes and sitemap.xml ({len(urls)} URLs)")


if __name__ == "__main__":
    main()
