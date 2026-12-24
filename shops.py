"""Reading the shops' public web pages. Each parser turns a page into products:

    {name, url, price, regular, loyalty, offer, unit_price [€, kg|l|vnt], until, dep, kg, cat}

dep = bottle deposit, kg = 1 for goods sold by weight (price is per kg), cat = the shop's own category.
The shops' carts are off limits to automatic visitors (robots.txt), so totals are worked out from the
published prices and offer terms instead (offers.py).
"""
import gzip, html, json, re, threading, time, urllib.error, urllib.parse, urllib.request
from offers import parse_offer

UA = "Mozilla/5.0 (Windows NT 10.0; Win64; x64) AppleWebKit/537.36 (KHTML, like Gecko) Chrome/131.0 Safari/537.36"
DELAY = {"barbora": 1.0, "rimi": 1.0, "lastmile": 0.8, "lidl": 1.0}          # seconds between requests per site
_last, _locks = {}, {s: threading.Lock() for s in DELAY}
unread_offers = {}                                                           # badge texts we couldn't read -> example

OVERLAP = {"lastmile"}          # sites read by two threads: requests may overlap, but start at least DELAY apart

# per site, for the run report: requests, retried ones, pages given up on, refused or gone (403/404/410),
# listing pages that came back without products (and were asked for again), seconds waited, slowest answer
site_stats = {}
empty_pages = {}                # site -> listing pages still without products after asking again
_stats_lock = threading.Lock()
def _stats(site):
    return site_stats.setdefault(site, {"requests": 0, "retries": 0, "failed": 0, "refused": 0, "empty": 0, "seconds": 0.0, "slowest": 0.0})
def _note(site, seconds, retry):
    with _stats_lock:
        s = _stats(site)
        s["requests"] += 1; s["seconds"] += seconds; s["slowest"] = max(s["slowest"], seconds); s["retries"] += bool(retry)
def _end(site, kind):
    with _stats_lock: _stats(site)[kind] += 1

def fetch(url, site, tries=3):
    """One page, politely: one request at a time per site (DELAY after the previous one ended; for OVERLAP sites,
    DELAY after the previous one started), retried twice. None when it can't be read."""
    for n in range(tries):
        with _locks[site]:
            wait = DELAY[site] * (1 + 4 * n) - (time.time() - _last.get(site, 0))
            if wait > 0: time.sleep(wait)
            _last[site] = time.time()
            if site in OVERLAP: got = None
            else: t0 = time.time(); got = _get(url); _note(site, time.time() - t0, n)
        if site in OVERLAP: t0 = time.time(); got = _get(url); _note(site, time.time() - t0, n)
        if site not in OVERLAP: _last[site] = time.time()
        if got is None: _end(site, "refused")
        if got is not False: return got
    _end(site, "failed")
    return None

def _get(url):
    """The page's text; None when refused or gone (403, 404, 410: don't insist); False when worth retrying."""
    req = urllib.request.Request(url, headers={"User-Agent": UA, "Accept-Language": "lt-LT,lt;q=0.9,en;q=0.5", "Accept-Encoding": "gzip"})
    try:
        with urllib.request.urlopen(req, timeout=40) as r:
            data = r.read()
            if r.headers.get("Content-Encoding") == "gzip": data = gzip.decompress(data)
            return data.decode("utf-8", "replace")
    except urllib.error.HTTPError as e:
        return None if e.code in (403, 404, 410) else False
    except Exception:
        return False

EMPTY_WAIT = 20                 # seconds before asking again for a listing page that came back empty

def listing_page(url, site, parse, must):
    """A listing page's (body, products). A page that should have products (must) but answered without any - the shop's
    search sometimes hiccups for a moment - is asked for once more after a pause; if it is still empty it goes in empty_pages."""
    body = fetch(url, site)
    prods = parse(body) if body else []
    if prods or not must or body is None:
        return body, prods
    _end(site, "empty"); _end(site, "retries")
    time.sleep(EMPTY_WAIT)
    again = fetch(url, site)
    if again:
        body, prods = again, parse(again)
    if not prods:
        with _stats_lock: empty_pages.setdefault(site, []).append(url)
    return body, prods

def num(s): return float(str(s).replace("\u00a0", "").replace(" ", "").replace(",", "."))
def text(h): return html.unescape(re.sub(r"\s+", " ", re.sub(r"<[^>]+>", " ", re.sub(r"<(svg|script|style)\b.*?</\1>", " ", h, flags=re.S)))).strip()
UNITPRICE = re.compile(r"(\d+(?:[.,]\d+)?)\s*€\s*/\s*(kg|l|vnt)", re.I)
def unit_price(t):
    m = UNITPRICE.search(t or "")
    return [num(m.group(1)), m.group(2).lower()] if m else None
def read_offer(badge, price, card, label_price, url):
    o = parse_offer(badge, price, card, label_price)
    if o == "?":
        unread_offers.setdefault(re.sub(r"\d+([.,]\d+)?", "N", badge)[:80], f"{badge[:80]} — {url}")
        return None
    return o

# ---------------------------------------------------------------- alcohol and tobacco are never collected
ALCOHOL = re.compile(r"\b(alus|alaus|vynas|vyno gėrimas|degtinė|viskis|brendis|konjakas|romas|džinas|likeris|tekila|trauktinė|sidras|"
                     r"šampanas|putojantis vynas|midus|vermutas|cigaretės|cigarilės|tabakas|el\. cigaretė)\b", re.I)
def restricted(name):
    n = name.lower()
    if re.search(r"nealkohol|be alkohol|0[.,]0\s*%|\b0\s*%|acto|actas|prieskon|padaž|ledai|taur|skonio|stikl", n): return False
    return bool(ALCOHOL.search(n)) or bool(re.search(r"\d\s*%\s*(tūrio|vol|alk)", n))

# ---------------------------------------------------------------- Maxima (barbora.lt)
# the shop's department -> the site's (catalogue.py); home and leisure goods are left out
BARBORA = {"darzoves-ir-vaisiai": "vaisiai", "pieno-gaminiai-kiausiniai-ir-majonezas": "pienas", "mesa-zuvis-ir-kulinarija": "mesa",
           "duonos-gaminiai-ir-konditerija": "duona", "saldytas-maistas": "saldytas", "kosmetika-ir-higiena": "kosmetika", "kudikiu-ir-vaiku-prekes": "vaikams"}
BARBORA_SUB = {"bakaleja": "bakaleja", "svaros-ir-gyvunu-prekes": "buitine", "gerimai": None}   # read shelf by shelf
BARBORA_SHELF = {"saldumynai": "saldumynai", "sausainiai-pyragaiciai-kukuruzai-ir-javinukai": "saldumynai", "baltyminiai-batoneliai-ir-misiniai": "saldumynai",
                 "traskuciai-krekeriai-ir-surios-lazdeles": "saldumynai", "riesutai-seklos-dziovinti-vaisiai-ir-uogos": "saldumynai", "gyvunu-prekes": "gyvunams",
                 "kava-kavos-gerimai-ir-kakava": "kava", "arbata": "kava",
                 "gaivieji-gerimai": "gerimai", "vanduo": "gerimai", "sultys-nektarai-sulciu-gerimai-ir-berzu-sula": "gerimai", "nealkoholiniai-gerimai": "gerimai"}
def barbora_categories():
    body = fetch("https://barbora.lt/sitemap-categories.xml", "barbora") or ""
    out = []
    for u in sorted(set(re.findall(r"<loc>(https://barbora\.lt/c/[^<]+)</loc>", body))):
        parts = u.split("/c/")[1].split("/")[1:]
        if len(parts) == 1 and parts[0] in BARBORA: out.append((BARBORA[parts[0]], u))
        if len(parts) == 2 and parts[0] in BARBORA_SUB:
            cat = BARBORA_SHELF.get(parts[1], BARBORA_SUB[parts[0]])
            if cat: out.append((cat, u))
    return out

def barbora_products(body, cat=None):
    out = []
    for card in re.split(r'(?=<div id="category-product-card-\d)', body)[1:]:
        name = re.search(r'id="category-product-title-\d+"[^>]*>([^<]+)<', card)
        href = re.search(r'href="(/p/[^"]+)"', card)
        if not (name and href): continue
        name, url = html.unescape(name.group(1)).strip(), "https://barbora.lt" + href.group(1)
        current = regular = loyalty = up = up_reg = None
        for lab in re.findall(r'aria-label="([^"]*[Kk]aina[^"]*)"', card):
            pm = re.search(r":\s*([\d.,]*\d)\s*€", lab)
            if not pm: continue
            v = num(pm.group(1))
            if lab.startswith("Kaina su"): loyalty = loyalty or v             # "Kaina su AČIŪ kortele: 1,79€, …"
            elif lab.startswith("Įprasta"): regular = regular or v; up_reg = up_reg or unit_price(lab)
            elif current is None: current, up = v, unit_price(lab)
        if current is None:                                                  # a card price: everyone else pays the usual one
            current, up, regular = regular, up_reg, None
        if "schema.org/OutOfStock" in card or "Į krepšelį" not in card: current = None
        head = card[:card.find("category-product-title")]
        badge = text(head[:head.rfind("<h3")])
        until = re.search(r'itemProp="priceValidUntil" content="(\d{4}-\d\d-\d\d)', card)
        dep = re.search(r"Tara\s*\+\s*([\d.,]*\d)\s*€", text(card))
        p = dict(name=name, url=url, price=current, regular=regular if regular and current and regular > current else None,
                 loyalty=loyalty if loyalty and current and loyalty < current else None, unit_price=up, cat=cat,
                 dep=num(dep.group(1)) if dep else None,
                 offer=read_offer(badge, current, "/aciu" in head, None, url) if current else None)
        if (cat in ("vaisiai", "mesa") and up and up[1] == "kg" and current and abs(up[0] - current) < 0.005
                and re.search(r",\s*(apie\s*)?1 kg$|,\s*kg$", name)): p["kg"] = 1      # loose goods are listed as "…, 1 kg"
        p["until"] = until.group(1) if until and (p["regular"] or p["loyalty"] or p["offer"]) else None
        out.append(p)
    return out

def barbora_crawl(on_page):
    """Every product in the food, drinks, hygiene, baby and pet departments. True when all pages were read."""
    ok = bool(cats := barbora_categories())
    for cat, url in cats:
        page, pages = 1, 1
        while page <= pages:
            body, prods = listing_page(url + (f"?page={page}" if page > 1 else ""), "barbora",
                                       lambda b: barbora_products(b, cat), page == 1 or page < pages)
            if page == 1 and body:
                m = re.search(r'data-cnstrc-num-results="(\d+)"', body)
                pages = -(-int(m.group(1)) // 60) if m else 1
            if not prods and page < pages or page == 1 and not prods: ok = False
            on_page(prods)
            page += 1
    return ok

# ---------------------------------------------------------------- Rimi
RIMI_TOP = {"77": "pienas", "2": "bakaleja", "2-2": "kava", "2-8": "kava",   # coffee and tea are read again to get their own department
            "3": "duona", "4": "gerimai", "5": "gyvunams", "6": "kosmetika", "7": "vaikams", "9": "mesa",
            "11": "pienas", "13": "saldytas", "15": "vaisiai", "16": "buitine", "23": "saldumynai", "34": "mesa", "1-7": "gerimai"}
def rimi_categories():
    body = fetch("https://www.rimi.lt/e-parduotuve/sitemaps/categories/siteMap_rimiLtSite_Category_lt_1.xml", "rimi") or ""
    urls = {u.rsplit("/c/SH-", 1)[1]: u for u in re.findall(r"<loc>([^<]+/c/SH-[\d-]+)</loc>", body)}
    return [(c, urls[k]) for k, c in RIMI_TOP.items() if k in urls]

def rimi_products(body, cat=None):
    out = []
    for card in body.split('class="js-product-container')[1:]:
        m = re.search(r"data-gtm-eec-product='([^']+)'", card)
        if not m: continue
        try: d = json.loads(html.unescape(m.group(1)))
        except ValueError: continue
        href = re.search(r'href="(/e-parduotuve/[^"]+/p/\d+)"', card)
        if not href: continue
        url, name = "https://www.rimi.lt" + href.group(1), d.get("name", "").strip()
        tag = re.search(r'price-tag card__price">\s*<span class="sr-only">\s*([\d.,]*\d)\s*€\s*už\s*(\w+)', card)
        price = num(tag.group(1)) if tag else None                           # no price tag = not sold now
        per = re.search(r'card__price-per">(.*?)</p>', card, re.S)
        old = re.search(r'card__old-price">\s*<span class="sr-only">[^<]*?([\d.,]*\d)\s*€', card)
        regular = num(old.group(1)) if old else None
        dep = re.search(r"Užstatas už tarą:\s*([\d.,]*\d)\s*€", text(card))
        p = dict(name=name, url=url, price=price, regular=regular if regular and price and regular > price else None,
                 loyalty=None, offer=None, unit_price=unit_price(text(per.group(1))) if per else None, cat=cat,
                 dep=num(dep.group(1)) if dep else None, until=None)
        if tag and tag.group(2) == "kg": p["kg"] = 1
        i = card.find('<div class="price-label"')
        if i >= 0 and price:
            lab = card[i:card.find('class="type-badge', i)]
            major, cents = re.search(r'class="major">(\d+)', lab), re.search(r'class="cents">(\d+)', lab)
            shown = float(f"{major.group(1)}.{cents.group(1)}") if major and cents else None
            words = re.search(r'price-label__text">(.*?)</div>', lab, re.S)
            needs_card = "rimi-card" in lab
            if words: p["offer"] = read_offer(text(words.group(1)), price, needs_card, shown, url)
            elif shown and shown < price:
                if needs_card: p["loyalty"] = shown
                else: p["regular"], p["price"] = p["regular"] or price, shown  # a plain reduced price
        out.append(p)
    return out

def rimi_crawl(on_page):
    ok = bool(cats := rimi_categories())
    for cat, url in cats:
        page, pages = 1, 1
        while page <= pages:
            body, prods = listing_page(f"{url}?currentPage={page}&pageSize=80", "rimi",
                                       lambda b: rimi_products(b, cat), page == 1 or page < pages)
            if page == 1 and body: pages = max([1] + [int(x) for x in re.findall(r"currentPage=(\d+)", body)])
            if not prods and page < pages or page == 1 and not prods: ok = False
            on_page(prods)
            page += 1
    return ok

# ---------------------------------------------------------------- Lidl: only products on offer have prices
def lidl_products(body):
    try: data = json.loads(body)
    except ValueError: return [], 0
    out = []
    for it in data.get("items", []):
        d = it.get("gridbox", {}).get("data", {})
        p = d.get("price") or {}
        name = d.get("fullTitle") or d.get("title") or ""
        if not p.get("price") or not name: continue
        disc = p.get("discount") or {}
        pack = (p.get("packaging") or {}).get("text", "") or (disc.get("discountTitle") or "").strip()
        if not re.search(r"\d\s*(kg|g|l|ml|vnt|rink)|^kg|€/kg", pack): pack = ""
        base = re.match(r"\s*1\s*(kg|l|vnt)\.?\s*=\s*([\d.,]*\d)", (p.get("basePrice") or {}).get("text", ""))
        old = disc.get("deletedPrice") or p.get("oldPrice")
        rec = dict(name=f"{name}, {pack}" if pack else name, url="https://www.lidl.lt" + d.get("canonicalPath", d.get("canonicalUrl", "")),
                   price=p["price"], regular=old if old and old > p["price"] else None, loyalty=None,
                   unit_price=[num(base.group(2)), base.group(1)] if base else None, until=None, dep=None, cat="lidl:" + str(d.get("category", "")))
        rec["offer"] = read_offer(disc.get("discountText") or "", p["price"], False, None, rec["url"])
        if re.match(r"(1\s*)?kg\b", pack): rec["kg"] = 1
        out.append(rec)
    return out, data.get("numFound", 0)

def lidl_crawl(on_page, queries):
    ok = True
    for q in [""] + queries:
        off = 0
        while True:
            body = fetch("https://www.lidl.lt/q/api/search?assortment=LT&locale=lt_LT&version=v2.0.0&fetchsize=60&offset="
                         f"{off}&q=" + urllib.parse.quote(q), "lidl")
            if body is None: ok = False; break
            prods, total = lidl_products(body)
            on_page(prods)
            off += 60
            if off >= total: break
    return ok

# ---------------------------------------------------------------- IKI (lastmile.lt): one page per product
def iki_urls():
    index = fetch("https://www.lastmile.lt/sitemap.xml", "lastmile") or ""
    urls = []
    for sm in re.findall(r"<loc>([^<]+sitemap-\d+\.xml)</loc>", index):
        urls += re.findall(r"<loc>(https://www\.lastmile\.lt/chain/IKI/product/[^<]+)</loc>", fetch(sm, "lastmile") or "")
    return list(dict.fromkeys(urls))

def iki_product(url):
    """None = the page couldn't be read; price None = not sold now."""
    body = fetch(url, "lastmile")
    if body is None: return None
    slug = url.rsplit("/", 1)[1]
    title = re.search(r"<title>(.*?)\s*\|", body)
    at = next((m.start() for m in re.finditer(r"slugs:\$R\[\d+\]=\[([^\]]*)\]", body) if f'"{slug}"' in m.group(1)), -1)
    if at < 0 or not title: return None                                      # another page layout: better no price than a wrong one
    start = body.rfind("product:$R", 0, at)
    end = body.find("chainSlug:", at)
    rec = body[max(0, start):end if end > 0 else at + 8000]
    def g(key):
        m = re.search(rf"\b{key}:(\"[^\"]*\"|[^,}}]*)", rec)
        v = m.group(1).strip('"') if m else None
        return None if v in (None, "null", "void 0", "") else v
    prc = re.search(r"\bprc:\$R\[\d+\]=\{([^}]*)\}", rec)
    if not prc: return None
    f = dict(re.findall(r'(\w+):("[^"]*"|[^,]*)', prc.group(1)))
    val = lambda k: None if f.get(k) in (None, "null", "void 0", "") else f[k].strip('"')
    usual, sale, card = (float(val(k)) if val(k) else None for k in ("p", "s", "l"))
    name = html.unescape(title.group(1)).strip()
    sold = usual and g("isActive") != "!1" and g("isInStock") != "!1"
    price = (sale if sale and sale < usual else usual) if sold else None
    regular = usual if price and price < usual else None
    loyalty = card if price and card and card < price else None
    until = (val("still") if regular else None) or (val("ltill") if loyalty else None)
    conv, measure = g("conversionValue"), (g("conversionMeasure") or "").lower()
    up = None
    if price and conv and float(conv) > 0 and measure in ("kg", "l"): up = [round(price / float(conv), 2), measure]
    out = dict(name=name, url=url, price=price, regular=regular, loyalty=loyalty, offer=None, unit_price=up,
               until=until[:10] if until else None, dep=float(g("depositPrice") or 0) or None, cat="iki:" + (g("categoryId") or ""))
    if (g("unitOfMeasure") or "").upper() == "KG":
        out["kg"] = 1; out["unit_price"] = [price, "kg"] if price else None
    return out
