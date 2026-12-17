#!/usr/bin/env python3
"""
Septynios Dienos price scraper.

Finds the planner's ingredients in Lithuanian online grocery shops, keeps every
product it sees in a price database (price-db.json) and writes the best match
per store to site/prices.js, which the website (site/index.html) loads.

    python scrape_prices.py                    # refresh everything (first run ~25 min, later runs faster)
    python scrape_prices.py --items milk,eggs  # refresh some ingredients only
    python scrape_prices.py --offline          # no network: re-match the saved database
                                               #   (instant; use it after editing keywords)
    python scrape_prices.py --items milk --offline -v   # show every candidate for one ingredient

Sources
  maxima  barbora.lt search, every results page (regular, offer and AČIŪ-card prices)
  rimi    rimi.lt/e-parduotuve search, every results page (regular and offer prices)
  iki     lastmile.lt: every IKI product page whose name matches, found via the public sitemap;
          pages checked in the last --max-age days are not fetched again
  lidl    lidl.lt search: Lidl only shows prices for products on offer
  norfa   no online prices, not scraped

Ingredients and their search keywords live in site/planner-data.js (shared with the app).
corrections.json (downloaded from the app's shopping list) tells the scraper which
matches you confirmed or rejected. Only the Python standard library is needed.
"""
import argparse, datetime, gzip, html, json, os, re, statistics, sys, threading, time, unicodedata
import urllib.parse, urllib.request

HERE = os.path.dirname(os.path.abspath(__file__))
SITE_DIR = os.path.join(HERE, "site")                 # the public website (Cloudflare Pages serves this folder)
DATA_JS = os.path.join(SITE_DIR, "planner-data.js")
OUT_JS = os.path.join(SITE_DIR, "prices.js")
OUT_ALTS = os.path.join(SITE_DIR, "prices-alts.js")   # other matching products: loaded by the site only when needed
OUT_REPORT = os.path.join(HERE, "prices-report.md")
DB_FILE = os.path.join(HERE, "price-db.json")
CORRECTIONS = os.path.join(HERE, "corrections.json")
CACHE_DIR = os.path.join(HERE, ".scrape-cache")
UA = "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0 Safari/537.36"

STORES = ["maxima", "rimi", "iki", "lidl"]
SITE = {"maxima": "barbora", "rimi": "rimi", "iki": "lastmile", "lidl": "lidl"}
DELAY = {"barbora": 1.0, "rimi": 1.0, "lastmile": 0.8, "lidl": 1.0}   # seconds between requests per site
SOURCE = {"maxima": "barbora.lt", "rimi": "rimi.lt", "iki": "lastmile.lt (IKI)", "lidl": "lidl.lt (offers only)"}
LOYALTY = {"maxima": "AČIŪ card", "iki": "IKI card", "lidl": "Lidl Plus", "rimi": "Mano Rimi"}

print_lock = threading.Lock()
db_lock = threading.Lock()
def say(*a):
    with print_lock:
        print(*a, flush=True)

# ---------------------------------------------------------------------------
# data
# ---------------------------------------------------------------------------
def load_items():
    txt = open(DATA_JS, encoding="utf-8").read()
    m = re.search(r"window\.PLANNER_DATA\s*=\s*(\{.*\})\s*;\s*$", txt, re.S)
    if not m:
        sys.exit("planner-data.js: could not find window.PLANNER_DATA = {...};")
    data = json.loads(m.group(1))
    items = {}
    for it in data["items"]:
        d = dict(it); d.update(it["search"]); items[it["id"]] = d
    return items

def load_db():
    if os.path.exists(DB_FILE):
        try:
            return json.load(open(DB_FILE, encoding="utf-8"))
        except ValueError:
            os.replace(DB_FILE, DB_FILE + ".broken")
            say("! price-db.json was unreadable; kept it as price-db.json.broken and started fresh")
    return {"version": 1, "products": {}}

def save_db(db):
    with db_lock:
        tmp = DB_FILE + ".tmp"
        with open(tmp, "w", encoding="utf-8") as f:
            json.dump(db, f, ensure_ascii=False, separators=(",", ":"))
        os.replace(tmp, DB_FILE)

def load_corrections():
    if not os.path.exists(CORRECTIONS):
        return {}, {}
    try:
        c = json.load(open(CORRECTIONS, encoding="utf-8"))
    except ValueError:
        say("! corrections.json is not valid JSON, ignoring it")
        return {}, {}
    return ({k: set(v) for k, v in c.get("reject", {}).items()},
            {k: set(v) for k, v in c.get("confirm", {}).items()})

def now_iso():
    return datetime.datetime.now().replace(microsecond=0).isoformat()

def age_days(iso):
    try:
        return (datetime.datetime.now() - datetime.datetime.fromisoformat(iso)).total_seconds() / 86400
    except (TypeError, ValueError):
        return 9999

def upsert(db, store, p):
    """Store a scraped product, keeping a history of price changes."""
    key = f"{store}|{p['url']}"
    t = now_iso()
    with db_lock:
        rec = db["products"].get(key)
        snap = [p.get("price"), p.get("regular"), p.get("loyalty")]
        if rec is None:
            rec = db["products"][key] = {"store": store, "url": p["url"], "first_seen": t, "history": []}
        if not rec["history"] or rec["history"][-1][1:] != snap:
            rec["history"].append([t[:10]] + snap)
            rec["history"] = rec["history"][-30:]
        rec.update(name=p["name"], price=p.get("price"), regular=p.get("regular"), loyalty=p.get("loyalty"),
                   unit_price=p.get("unit_price"), until=p.get("until"), last_seen=t)

# ---------------------------------------------------------------------------
# text matching
# ---------------------------------------------------------------------------
def fold(s):
    s = unicodedata.normalize("NFKD", (s or "").lower())
    return "".join(c for c in s if not unicodedata.combining(c))

def tokens(s):
    return re.findall(r"[a-z0-9]+", fold(s))

def kw_hit(toks, padded, kw):
    """Keyword rules: 'grik' = a word starting with grik; 'su ' or 'kon.' = exactly that word;
    'be laktoz' = that phrase (last word may be a prefix)."""
    exact = kw.endswith(" ") or kw.endswith(".")
    ktoks = tokens(kw)
    if not ktoks:
        return False
    if len(ktoks) == 1:
        k = ktoks[0]
        return (k in toks) if exact else any(t.startswith(k) for t in toks)
    phrase = " " + " ".join(ktoks)
    return (phrase + " ") in padded if exact else phrase in padded

class Name:
    __slots__ = ("raw", "toks", "padded")
    def __init__(self, raw):
        self.raw = raw; self.toks = tokens(raw); self.padded = " " + " ".join(self.toks) + " "

def matches(item, nm):
    if not all(any(kw_hit(nm.toks, nm.padded, k) for k in grp) for grp in item["inc"]):
        return False
    return not any(kw_hit(nm.toks, nm.padded, k) for k in item["exc"])

def head_match(item, nm):
    """The main word is among the first four words and not after 'su' (with):
    'Pienas DVARO…' yes; 'Sausainiai su pienu…' and 'Sultinys su krapais' no.
    Used to flag uncertain matches."""
    for i, t in enumerate(nm.toks[:4]):
        if any(kw_hit([t], f" {t} ", k) for k in item["inc"][0]):
            return "su" not in nm.toks[:i]
    return False

def num(s):
    return float(str(s).replace(",", ".").strip())

SIZE_RE = re.compile(r"(?:(\d+)\s*[x×]\s*)?(\d+(?:[.,]\d+)?)\s*(kg|g|ml|l|vnt)\b\.?", re.I)
def parse_size(name):
    """First size in a product name -> (amount, kg|l|vnt). '400 g / 240 g' -> net weight."""
    for m in SIZE_RE.finditer((name or "").replace(" ", " ")):
        mult = int(m.group(1)) if m.group(1) else 1
        amount, u = num(m.group(2)) * mult, m.group(3).lower()
        if u == "g": amount, u = amount / 1000, "kg"
        if u == "ml": amount, u = amount / 1000, "l"
        if amount > 0:
            return (amount, u)
    return None

UNITPRICE_RE = re.compile(r"(\d+(?:[.,]\d+)?)\s*€\s*/\s*(kg|l|vnt)", re.I)
def parse_unit_price(text):
    m = UNITPRICE_RE.search(text or "")
    return [num(m.group(1)), m.group(2).lower()] if m else None

def to_pack(item, name, price, up):
    """Price of the planner's pack size (e.g. 1 kg, 10 eggs) for a scraped product, or None."""
    if not price or price <= 0:
        return None
    size = parse_size(name)
    f = fold(name)
    if item["unit"] == "pcs":
        m = re.search(r"(\d+)\s*(?:vnt|x\b|kiau)", f)
        cnt = int(m.group(1)) if m else None
        if item.get("piece_max_kg"):                    # bunches, single curd bars
            if cnt and cnt > 1: return price / cnt * item["pack"]
            if size and size[1] == "kg" and size[0] > item["piece_max_kg"]: return None
            return price * item["pack"]
        if cnt and cnt >= 2: return price / cnt * item["pack"]
        if size and size[1] == "vnt" and size[0] >= 2: return price / size[0] * item["pack"]
        return None
    want = "kg" if item["unit"] == "g" else "l"
    amount = item["pack"] / 1000
    if want == "l":                                      # kefir, milk etc. are often sold by weight (900 g ≈ 0.9 l)
        if size and size[1] == "kg": size = (size[0], "l")
        if up and up[1] == "kg": up = [up[0], "l"]
    # loose produce is listed as "Česnakai, 1 kg" with a €/kg price but sold by weight in any amount
    loose = (item.get("cat") == "Vegetables & fruit" and size and size[1] == want and abs(size[0] - 1) < 1e-9
             and up and up[1] == want)
    if size and size[1] == want and not loose and not (0.3 * amount <= size[0] <= 3 * amount):
        return None                                      # sample-size or catering pack
    if up and up[1] == want:                             # the shop's own €/kg is the most reliable
        return up[0] * amount
    if size and size[1] == want:
        return price / size[0] * amount
    pk = item.get("piece_kg")                            # sold per piece ("Cukinija, 1 vnt."): typical piece weight
    if pk and want == "kg" and (not size or size[1] == "vnt"):
        n = size[0] if size and size[1] == "vnt" else 1
        return price / (n * pk) * amount
    return None

# ---------------------------------------------------------------------------
# network
# ---------------------------------------------------------------------------
_last_hit = {}
_site_locks = {s: threading.Lock() for s in DELAY}
def fetch(url, site, verbose=False):
    with _site_locks[site]:
        wait = DELAY[site] - (time.time() - _last_hit.get(site, 0))
        if wait > 0:
            time.sleep(wait)
        req = urllib.request.Request(url, headers={"User-Agent": UA, "Accept-Language": "lt-LT,lt;q=0.9,en;q=0.5",
                                                   "Accept-Encoding": "gzip"})
        try:
            with urllib.request.urlopen(req, timeout=40) as r:
                data = r.read()
                if r.headers.get("Content-Encoding") == "gzip":
                    data = gzip.decompress(data)
                return data.decode("utf-8", "replace")
        except Exception as e:
            if verbose:
                say(f"    ! {site}: {e}")
            return None
        finally:
            _last_hit[site] = time.time()

# ---------------------------------------------------------------------------
# store parsers: each page -> list of products
#   {name, price (what everyone pays now), regular (if on offer), loyalty (card price), unit_price, url}
# ---------------------------------------------------------------------------
def page_rimi(q, page, v):
    url = (f"https://www.rimi.lt/e-parduotuve/lt/paieska?query={urllib.parse.quote(q)}"
           f"&currentPage={page}&pageSize=80")
    body = fetch(url, "rimi", v)
    if body is None: return None
    out = []
    for card in body.split('class="js-product-container')[1:]:
        m = re.search(r"data-gtm-eec-product='([^']+)'", card)
        if not m: continue
        try: d = json.loads(html.unescape(m.group(1)))
        except ValueError: continue
        href = re.search(r'href="(/e-parduotuve/[^"]+)"', card)
        per = re.search(r'card__price-per">\s*<span class="sr-only">([^<]*)', card)
        old = re.search(r'card__old-price">\s*<span class="sr-only">[^<]*?([\d.,]+)\s*€', card)
        regular = num(old.group(1)) if old else None
        price = d.get("price")
        out.append(dict(name=d.get("name", ""), price=price,
                        regular=regular if regular and price and regular > price else None, loyalty=None,
                        unit_price=parse_unit_price(per.group(1) if per else ""),
                        url="https://www.rimi.lt" + href.group(1) if href else url))
    return out

def page_barbora(q, page, v):
    url = f"https://barbora.lt/paieska?q={urllib.parse.quote(q)}" + (f"&page={page}" if page > 1 else "")
    body = fetch(url, "barbora", v)
    if body is None: return None
    out = []
    for card in re.split(r'(?=<a [^>]*href="/p/[^"]+"[^>]*>\s*<span [^>]*id="category-product-title-)', body)[1:]:
        href = re.search(r'href="(/p/[^"]+)"', card)
        name = re.search(r'id="category-product-title-\d+"[^>]*>([^<]+)<', card)
        if not (href and name): continue
        current = regular = loyalty = up = up_reg = None
        for lab in re.findall(r'aria-label="((?:[^"]*[Kk]aina)[^"]*)"', card):
            pm = re.search(r":\s*([\d.,]+)\s*€", lab)       # "Kaina su AČIŪ kortele: 1,79€" / "Įprasta kaina: 1,99€"
            if not pm: continue
            val = num(pm.group(1))
            if lab.startswith("Kaina su"):            # "Kaina su AČIŪ kortele: 1,79€, …"
                loyalty = loyalty or val
            elif lab.startswith("Įprasta"):           # "Įprasta kaina: 1,99€, …"
                regular = regular or val; up_reg = up_reg or parse_unit_price(lab)
            elif current is None:                     # "kaina: 0,89€, Litro kaina: 0,89€/l"
                current = val; up = parse_unit_price(lab)
        if current is None:
            ip = re.search(r'itemProp="price" content="([\d.]+)"', card)
            current = regular if regular else (float(ip.group(1)) if ip else None)
            up = up or up_reg
        if current is None: continue
        regular = regular if regular and regular > current else None
        loyalty = loyalty if loyalty and loyalty < current else None
        vu = re.search(r'itemProp="priceValidUntil" content="(\d{4}-\d\d-\d\d)', card)
        out.append(dict(name=html.unescape(name.group(1)).strip(), price=current, regular=regular, loyalty=loyalty,
                        unit_price=up, url="https://barbora.lt" + href.group(1),
                        until=vu.group(1) if vu and (regular or loyalty) else None))
    return out

def page_lidl(q, page, v):
    if page > 1: return []
    url = ("https://www.lidl.lt/q/api/search?assortment=LT&locale=lt_LT&version=v2.0.0&fetchsize=96&q="
           + urllib.parse.quote(q))
    body = fetch(url, "lidl", v)
    if body is None: return None
    try: data = json.loads(body)
    except ValueError: return None
    out = []
    for it in data.get("items", []):
        d = it.get("gridbox", {}).get("data", {})
        p = d.get("price") or {}
        if not p.get("price"): continue
        name = d.get("fullTitle") or d.get("title") or ""
        pack = (p.get("packaging") or {}).get("text", "")
        mb = re.match(r"\s*1\s*(kg|l)\s*=\s*([\d.,]+)", (p.get("basePrice") or {}).get("text", ""))
        old = (p.get("discount") or {}).get("deletedPrice")
        out.append(dict(name=f"{name}, {pack}" if pack else name, price=p["price"],
                        regular=old if old and old > p["price"] else None, loyalty=None,
                        unit_price=[num(mb.group(2)), mb.group(1)] if mb else None,
                        url="https://www.lidl.lt" + d.get("canonicalPath", d.get("canonicalUrl", ""))))
    return out

PAGERS = {"rimi": (page_rimi, 80), "maxima": (page_barbora, 60), "lidl": (page_lidl, 96)}

def search_all_pages(store, item, max_pages, v):
    fn, size = PAGERS[store]
    found = []
    for page in range(1, max_pages + 1):
        prods = fn(item["q"], page, v)
        if prods is None:
            return found if found else None
        found += prods
        relevant = sum(1 for p in prods if matches(item, Name(p["name"])))
        if len(prods) < size or relevant == 0:   # last page, or results stopped being relevant
            break
    return found

# ----- IKI (LastMile): sitemap + product pages
def iki_sitemap(v=False):
    os.makedirs(CACHE_DIR, exist_ok=True)
    cache = os.path.join(CACHE_DIR, "iki_sitemap.txt")
    if os.path.exists(cache) and time.time() - os.path.getmtime(cache) < 86400:
        return open(cache, encoding="utf-8").read().split()
    index = fetch("https://www.lastmile.lt/sitemap.xml", "lastmile", v) or ""
    urls = []
    for sm in re.findall(r"<loc>([^<]+sitemap-\d+\.xml)</loc>", index):
        body = fetch(sm, "lastmile", v) or ""
        urls += re.findall(r"<loc>(https://www\.lastmile\.lt/chain/IKI/product/[^<]+)</loc>", body)
    if urls:
        open(cache, "w", encoding="utf-8").write("\n".join(urls))
    elif os.path.exists(cache):
        return open(cache, encoding="utf-8").read().split()
    return urls

def iki_next_data(body, url):
    """Read the product from the page's embedded Next.js data (LastMile's older page layout)."""
    m = re.search(r'<script id="__NEXT_DATA__" type="application/json">(.*?)</script>', body, re.S)
    if not m: return None
    try:
        props = json.loads(m.group(1))["props"]["pageProps"]
        slug = props.get("productSlug") or url.rsplit("/", 1)[1]
        for q in props["dehydratedState"]["queries"]:
            key = q.get("queryKey") or []
            if key[:2] != ["product", slug]: continue
            data = q["state"]["data"]
            rec = (data[0] if isinstance(data, list) and data else data)["product"]
            break
        else:
            return None
    except (ValueError, KeyError, IndexError, TypeError):
        return None
    name = rec.get("name")
    if isinstance(name, dict): name = name.get("lt") or next(iter(name.values()), "")
    name = (name or slug).strip()
    prc = rec.get("prc") or {}
    p, s, l = prc.get("p"), prc.get("s"), prc.get("l")
    if not p or rec.get("isActive") is False or rec.get("isInStock") is False:
        return dict(name=name, price=None, regular=None, loyalty=None, unit_price=None, url=url)
    current = s if s and s < p else p
    up = [current, "kg"] if str(rec.get("unitOfMeasure", "")).upper() == "KG" else None
    loyalty = l if l and l < current else None
    until = (prc.get("still") if current < p else None) or (prc.get("ltill") if loyalty else None)
    return dict(name=name, price=current, regular=p if current < p else None,
                loyalty=loyalty, unit_price=up, url=url, until=until[:10] if until else None)

def iki_product(url, v=False):
    body = fetch(url, "lastmile", v)
    if body is None: return None
    title = re.search(r"<title>(.*?)\s*\|", body)
    if not title:                      # LastMile sometimes serves its old page shell: try once more
        time.sleep(2)
        body = fetch(url, "lastmile", v) or body
        title = re.search(r"<title>(.*?)\s*\|", body)
    if not title:                      # older page layout: the product record is embedded in __NEXT_DATA__
        p = iki_next_data(body, url)
        if p: return p
        return dict(name=url.rsplit("/", 1)[1].replace("-", " "), price=None, regular=None, loyalty=None,
                    unit_price=None, url=url)
    name = html.unescape(title.group(1)) if title else url.rsplit("/", 1)[1]
    slug = url.rsplit("/", 1)[1]
    at = body.find('"' + slug + '"')
    window = body[max(0, at - 6000): at + 6000] if at >= 0 else body
    def nearest(pattern):
        best = None
        for m in re.finditer(pattern, window):
            d = abs(m.start() - (6000 if at >= 0 else 0))
            if best is None or d < best[0]: best = (d, m)
        return best[1] if best else None
    prc = nearest(r'prc:\$R\[\d+\]=\{p:([\d.]+|null),s:([\d.]+|null),l:([\d.]+|null)(?:,still:(?:"([^"]*)"|[^,}]*))?(?:,ltill:(?:"([^"]*)"|[^,}]*))?')
    shown = re.search(r'data-testid="productPage-[a-zA-Z]*Price-text"[^>]*>\s*([\d.,]+)\s*€', body)
    up = parse_unit_price(re.sub(r"<[^>]+>", " ", body[shown.end(): shown.end() + 600]) if shown else "")
    f = lambda s: None if s in (None, "null") else float(s)
    until = None
    if prc:
        p, s, l = f(prc.group(1)), f(prc.group(2)), f(prc.group(3))
        current = s if s and p and s < p else p
        regular = p if current and p and p > current else None
        loyalty = l if l and current and l < current else None
        until = (prc.group(4) if regular else None) or (prc.group(5) if loyalty else None)
    elif shown:
        current, regular, loyalty = num(shown.group(1)), None, None
    else:
        current = regular = loyalty = None              # unavailable / not sold now
    if up and current and shown and abs(num(shown.group(1)) - current) > 0.005:
        up = [round(up[0] * current / num(shown.group(1)), 2), up[1]]   # unit price shown for another price
    return dict(name=name, price=current, regular=regular, loyalty=loyalty, unit_price=up, url=url,
                until=until[:10] if until else None)

# ---------------------------------------------------------------------------
# phase 1: refresh the database from the shops (one thread per store)
# ---------------------------------------------------------------------------
def refresh_store(store, items, ids, db, args, errors, counters):
    v = args.verbose
    if store == "iki":
        urls = iki_sitemap(v)
        if not urls:
            errors.add(store); say("[iki] could not read the LastMile sitemap"); return
        slugs = [(u, Name(u.rsplit("/", 1)[1].replace("-", " "))) for u in urls]
        todo = []
        for iid in ids:
            for u, nm in slugs:
                if matches(items[iid], nm):
                    todo.append(u)
        todo = list(dict.fromkeys(todo))
        def is_fresh(u):
            rec = db["products"].get("iki|" + u) or {}
            return rec.get("price") is not None and age_days(rec.get("last_seen")) < args.max_age
        fresh = {u for u in todo if is_fresh(u)}
        need = [u for u in todo if u not in fresh]
        say(f"[iki] {len(todo)} matching product pages: {len(fresh)} checked recently, fetching {len(need)} "
            f"(~{len(need) * DELAY['lastmile'] / 60:.0f} min)")
        for n, u in enumerate(need, 1):
            p = iki_product(u, v)
            if p is None:
                errors.add(store); continue
            upsert(db, "iki", p); counters["iki"] += 1
            if n % 100 == 0:
                say(f"[iki] {n}/{len(need)} pages"); save_db(db)
        say(f"[iki] done: {counters['iki']} pages fetched")
        return
    for iid in ids:
        prods = search_all_pages(store, items[iid], args.pages, v)
        if prods is None:
            errors.add(store); say(f"[{store}] {iid}: request failed"); continue
        for p in prods:
            upsert(db, store, p)
        counters[store] += len(prods)
        if v: say(f"[{store}] {iid}: {len(prods)} products")
    say(f"[{store}] done: {counters[store]} products seen")

# ---------------------------------------------------------------------------
# phase 2: pick the best match per ingredient and store from the database
# ---------------------------------------------------------------------------
def pick(items, ids, stores, db, rejects, confirms, max_age, verbose):
    by_store = {s: [] for s in stores}
    for rec in db["products"].values():
        if rec["store"] in by_store and rec.get("price") and age_days(rec.get("last_seen")) < max_age:
            by_store[rec["store"]].append((rec, Name(rec["name"])))
    result = {}
    for iid in ids:
        item = items[iid]
        for store in stores:
            cands = []
            for rec, nm in by_store[store]:
                if not matches(item, nm): continue
                url = rec["url"]
                pp = to_pack(item, rec["name"], rec["price"], rec.get("unit_price"))
                ok = pp is not None and 0.25 * item["est"] <= pp <= 4 * item["est"]
                rejected = url in rejects.get(iid, ())
                if verbose:
                    flag = "✗rejected" if rejected else ("✓" if ok else "·")
                    say(f"    {store:6s} {flag:9s} shelf {rec['price']:6.2f}  pack {'-' if pp is None else f'{pp:.2f}':>6}  {rec['name']}")
                if not ok or rejected: continue
                ratio = pp / rec["price"]
                conf = "confirmed" if url in confirms.get(iid, ()) else ("high" if head_match(item, nm) else "check")
                c = dict(price=round(pp, 2), product=rec["name"], shelf=rec["price"], url=url, conf=conf)
                if rec.get("regular"):
                    c["regular"] = round(rec["regular"] * ratio, 2)
                    c["discount"] = round((1 - rec["price"] / rec["regular"]) * 100)
                if rec.get("loyalty"):
                    c["loyalty"] = round(rec["loyalty"] * ratio, 2)
                if rec.get("until") and (rec.get("regular") or rec.get("loyalty")):
                    c["until"] = rec["until"]                      # last day of the offer / card price
                # price history as pack prices: [[date, price], ...] (one point per change, last 10)
                byday = {}
                for h in rec.get("history", []):
                    if h[1]: byday[h[0]] = round(h[1] * ratio, 2)          # last price of each day
                hist = [[d, p] for d, p in sorted(byday.items())]
                c["_h"] = hist
                c["_r"] = ratio                                   # pack price ÷ shelf price
                if hist:
                    c["hist"] = hist[-10:]
                    recent = [p for d, p in hist if age_days(d) <= 30]
                    if recent: c["low30"] = min(recent + [c["price"]])
                    c["since"] = rec.get("first_seen", "")[:10]
                if conf == "check":
                    c["reason"] = "the name doesn't start with the ingredient's usual word"
                cands.append(c)
            cands.sort(key=lambda c: c["price"])
            if not cands:
                continue
            sure = [c for c in cands if c["conf"] != "check"]
            best = dict(sure[0] if sure else cands[0])
            # backups for the site's product picker: likely matches first, then the doubtful ones, cheapest first in each
            # (alternatives skip their own price history to keep prices.js small: only the chosen product's history is shown)
            best["alts"] = [{k: v for k, v in c.items() if k not in ("hist", "low30", "since", "_h", "_r")}
                            for c in sorted((c for c in cands if c["url"] != best["url"]), key=lambda c: (c["conf"] == "check", c["price"]))[:8]]
            best["matches"] = len(cands)
            best["series"] = best_price_series(sure or cands)
            for c in cands: c.pop("_h", None); c.pop("_r", None)
            best.pop("_h", None); best.pop("_r", None)
            result.setdefault(iid, {})[store] = best
    return result

def best_price_series(cands, days=120):
    """The shop's cheapest matching pack price over time: [[date, pack price, product, shelf price], ...],
    one point per change of price or product. Pack price = shelf price scaled to the planner's pack size,
    so packs of different sizes compare fairly. Each product keeps its last known price until its next change."""
    dates = sorted({d for c in cands for d, _ in c.get("_h", [])})
    cutoff = (datetime.date.today() - datetime.timedelta(days=days)).isoformat()
    out = []
    def point(day, c, p):
        return [day, p, c["product"], round(p / c["_r"], 2) if c.get("_r") else c["shelf"]]
    for day in dates:
        best = None
        for c in cands:
            prior = [p for d, p in c.get("_h", []) if d <= day]
            if prior and (best is None or prior[-1] < best[1]): best = (c, prior[-1])
        if best and (not out or out[-1][1] != best[1] or out[-1][2] != best[0]["product"]):
            out.append(point(day, *best))
    today = lt_now().date().isoformat()
    cnow = min(cands, key=lambda c: c["price"])
    now = point(today, cnow, cnow["price"]); now[3] = cnow["shelf"]
    if not out or out[-1][1:3] != now[1:3]: out.append(now)      # a new point only when price or product changed
    old = [x for x in out if x[0] < cutoff]
    return (old[-1:] if old else []) + [x for x in out if x[0] >= cutoff]

def flag_outliers(items, result):
    """Cross-store sanity check on the merged results: a price far from the other stores'
    prices is probably a wrong product. Run after merging so partial runs compare with every store."""
    for iid, per in result.items():
        item = items[iid]
        for store, r in per.items():
            if r["conf"] == "confirmed": continue
            if r.get("reason", "").startswith("much "):        # recompute from scratch
                r["conf"] = "high"; r.pop("reason")
            if r["conf"] == "check": continue
            others = [o["price"] for s, o in per.items() if s != store]
            ref = statistics.median(others) if len(others) >= 2 else item["est"]
            if r["price"] < 0.45 * ref:
                r["conf"], r["reason"] = "check", "much cheaper than at the other stores"
            elif r["price"] > 2.5 * ref:
                r["conf"], r["reason"] = "check", "much dearer than at the other stores"

# ---------------------------------------------------------------------------
def lt_now():
    """Lithuanian time: the site shows when prices were updated, and the server runs on UTC."""
    try:
        from zoneinfo import ZoneInfo
        return datetime.datetime.now(ZoneInfo("Europe/Vilnius"))
    except Exception:
        return datetime.datetime.now()


def load_existing_prices():
    if not os.path.exists(OUT_JS): return {}
    m = re.search(r"window\.SCRAPED_PRICES = (\{.*\});", open(OUT_JS, encoding="utf-8").read(), re.S)
    items = json.loads(m.group(1)).get("items", {}) if m else {}
    if os.path.exists(OUT_ALTS):                                  # put the alternatives back for partial runs
        a = re.search(r"window\.SCRAPED_ALTS = (\{.*\});", open(OUT_ALTS, encoding="utf-8").read(), re.S)
        for k, per in (json.loads(a.group(1)) if a else {}).items():
            for s, alts in per.items():
                if items.get(k, {}).get(s):
                    items[k][s]["alts"] = alts
    return items

def write_outputs(items, result, errors, offline, db):
    t = lt_now().strftime("%Y-%m-%d %H:%M")
    meta = {"generated": t, "offline": offline, "stores": {}}
    for s in STORES:
        found = sum(1 for i in items if result.get(i, {}).get(s))
        check = sum(1 for i in items if (result.get(i, {}).get(s) or {}).get("conf") == "check")
        on_offer = sum(1 for i in items if (result.get(i, {}).get(s) or {}).get("discount"))
        meta["stores"][s] = {"source": SOURCE[s], "found": found, "check": check, "missing": len(items) - found,
                             "offers": on_offer, "error": s in errors, "loyalty": LOYALTY[s]}
    meta["stores"]["norfa"] = {"source": None, "note": "Norfa has no online prices; estimates are used."}
    with open(OUT_JS, "w", encoding="utf-8") as f:
        f.write("// Generated by scrape_prices.py. Do not edit by hand: rerun the scraper.\n")
        slim, alts = {}, {}
        for k, per in result.items():
            slim[k] = {}
            for s, rec in per.items():
                if isinstance(rec, dict) and "alts" in rec:
                    if rec["alts"]: alts.setdefault(k, {})[s] = rec["alts"]
                    rec = {x: y for x, y in rec.items() if x != "alts"}
                slim[k][s] = rec
        f.write("window.SCRAPED_PRICES = " + json.dumps({"meta": meta, "items": slim}, ensure_ascii=False, separators=(",", ":")) + ";\n")
    with open(OUT_ALTS, "w", encoding="utf-8") as f:
        f.write("// Generated by scrape_prices.py: other matching products per item and shop.\n")
        f.write("window.SCRAPED_ALTS = " + json.dumps(alts, ensure_ascii=False, separators=(",", ":")) + ";\n")
    with open(OUT_REPORT, "w", encoding="utf-8") as f:
        f.write(f"# Scraped prices — {t}\n\n")
        f.write(f"Database: {len(db['products'])} products. Pack price = shelf price scaled to the planner's pack size.\n")
        f.write("⚠ = please check: the match may be the wrong product. Reject it in the app's shopping list "
                "(then download corrections.json into this folder) or tighten the keywords in planner-data.js, "
                "then run `python scrape_prices.py --offline`.\n\n")
        flagged = [(i, s, r) for i in items for s, r in result.get(i, {}).items() if r["conf"] == "check"]
        if flagged:
            f.write("## Please check\n\n")
            for i, s, r in flagged:
                f.write(f"- **{i}** at {s}: [{r['product']}]({r['url']}) — €{r['price']:.2f} per pack; {r.get('reason', '')}\n")
            f.write("\n")
        f.write("## All matches\n\n| Item | Store | Pack price | Offer | Product | Options |\n|---|---|---|---|---|---|\n")
        for i in items:
            for s in STORES:
                r = result.get(i, {}).get(s)
                if not r:
                    f.write(f"| {i} | {s} | — | | not found | 0 |\n"); continue
                offer = (f"−{r['discount']}% (was €{r['regular']:.2f})" if r.get("discount") else "") + \
                        (f" card €{r['loyalty']:.2f}" if r.get("loyalty") else "")
                mark = "⚠ " if r["conf"] == "check" else ("✓ " if r["conf"] == "confirmed" else "")
                f.write(f"| {i} | {s} | {mark}€{r['price']:.2f} | {offer} | [{r['product']}]({r['url']}) | {r['matches']} |\n")
    return meta

def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("--stores", default=",".join(STORES), help="comma list of: " + ",".join(STORES))
    ap.add_argument("--items", help="comma list of ingredient ids (default: all)")
    ap.add_argument("--offline", action="store_true", help="don't download anything; re-match the saved database")
    ap.add_argument("--max-age", type=float, default=3, help="days a saved price counts as current (default 3)")
    ap.add_argument("--pages", type=int, default=10, help="max search result pages per ingredient (default 10)")
    ap.add_argument("-v", "--verbose", action="store_true", help="show every candidate product")
    args = ap.parse_args()
    try: sys.stdout.reconfigure(encoding="utf-8")
    except Exception: pass

    items = load_items()
    stores = [s.strip() for s in args.stores.split(",") if s.strip()]
    bad = [s for s in stores if s not in STORES]
    if bad: ap.error(f"unknown store(s) {bad}. Norfa has no online prices.")
    ids = [i.strip() for i in args.items.split(",")] if args.items else list(items)
    bad = [i for i in ids if i not in items]
    if bad: ap.error(f"unknown ingredient(s) {bad}. Known: {', '.join(items)}")

    db = load_db()
    rejects, confirms = load_corrections()
    errors, t0 = set(), time.time()
    if not args.offline:
        counters = {s: 0 for s in stores}
        threads = [threading.Thread(target=refresh_store, args=(s, items, ids, db, args, errors, counters), daemon=True)
                   for s in stores]
        try:
            for th in threads: th.start()
            for th in threads:
                while th.is_alive(): th.join(0.5)
        except KeyboardInterrupt:
            say("\nInterrupted: saving what was fetched so far…"); save_db(db); sys.exit(1)
        save_db(db)
    max_age = args.max_age if not args.offline else 1e9
    picked = pick(items, ids, stores, db, rejects, confirms, max_age, args.verbose and bool(args.items))

    # keep results for ingredients/stores that were not part of this run
    result = load_existing_prices() if (args.items or len(stores) < len(STORES)) else {}
    for iid in ids:
        for s in stores:
            result.setdefault(iid, {}).pop(s, None)
        result[iid] = {**result.get(iid, {}), **picked.get(iid, {})}
    result = {i: v for i, v in result.items() if v and i in items}
    flag_outliers(items, result)
    meta = write_outputs(items, result, errors, args.offline, db)

    say(f"\nDone in {time.time() - t0:.0f}s. Database: {len(db['products'])} products.")
    for s in STORES:
        m = meta["stores"][s]
        say(f"  {s:7s} found {m['found']:2d}/{len(items)}  ⚠ check {m['check']:2d}  on offer {m['offers']:2d}"
            + ("  (some requests failed)" if m["error"] else ""))
    say("Wrote prices.js, prices-report.md and price-db.json.")

if __name__ == "__main__":
    main()
