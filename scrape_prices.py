#!/usr/bin/env python3
"""
Septynios Dienos price scraper.

Reads the full grocery range of the Lithuanian online shops once a day, keeps every product with its
price history in a database (price-db.json), and writes
    site/prices.js, prices-alts.js   the products the planner uses (one best match per ingredient and shop)
    site/katalogas/*.json            every product, with identical products of the shops on one row (/produktai)
    prices-report.md                 what to check
    price-log.json                   one entry per run: when, who started it, how much was read from each shop (price_log.py)

    python scrape_prices.py                    # everything (about an hour; IKI's pages take the longest)
    python scrape_prices.py --stores rimi      # some shops only
    python scrape_prices.py --offline          # no network: re-match the saved database (after editing keywords)
    python scrape_prices.py --items milk --offline -v   # show every candidate for one ingredient

Sources (shops.py)
  maxima  barbora.lt: every page of every grocery department (usual, offer, AČIŪ-card and multi-buy prices)
  rimi    rimi.lt/e-parduotuve: the same (with Mano Rimi card prices)
  iki     lastmile.lt: one page per product, found in the public sitemap. The planner's products are re-read
          every day, the rest take turns (--iki-minutes a day, two pages at a time, so the whole range in 2-3 days)
  lidl    lidl.lt: products on offer (Lidl shows no other prices)
  norfa   no online prices, not scraped

What makes a price count as current
  - Maxima, Rimi, Lidl: the product was in the shop's latest complete listing. If a listing breaks off or
    suddenly shrinks, the last complete one stays in use (up to 7 days) and check_prices.py raises the alarm.
  - IKI: its page was read in the last 12 days.
  - An offer past its last day no longer counts, whatever the page said.

Ingredients and their search keywords live in site/planner-data.js (shared with the app).
corrections.json (downloaded from the app's shopping list) tells the scraper which
matches you confirmed or rejected. Only the Python standard library is needed.
"""
import argparse, datetime, json, os, re, statistics, sys, threading, time, unicodedata
import catalogue, match_products, price_log, shops

HERE = os.path.dirname(os.path.abspath(__file__))
SITE_DIR = os.path.join(HERE, "site")                 # the public website (Cloudflare Pages serves this folder)
DATA_JS = os.path.join(SITE_DIR, "planner-data.js")
OUT_JS = os.path.join(SITE_DIR, "prices.js")
OUT_ALTS = os.path.join(SITE_DIR, "prices-alts.js")   # other matching products: loaded by the site only when needed
OUT_REPORT = os.path.join(HERE, "prices-report.md")
DB_FILE = os.path.join(HERE, "price-db.json")
CORRECTIONS = os.path.join(HERE, "corrections.json")

STORES = ["maxima", "rimi", "iki", "lidl"]
SOURCE = {"maxima": "barbora.lt", "rimi": "rimi.lt", "iki": "lastmile.lt (IKI)", "lidl": "lidl.lt (offers only)"}
SITE_OF = {"maxima": "barbora", "rimi": "rimi", "iki": "lastmile", "lidl": "lidl"}    # each shop's website in shops.site_stats
LOYALTY = {"maxima": "AČIŪ card", "iki": "IKI card", "lidl": "Lidl Plus", "rimi": "Mano Rimi"}

KEEP_DAYS = {"maxima": 7, "rimi": 7, "lidl": 7, "iki": 12}      # a price not seen for longer is never used
# Older price history leaves price-db.json (each product keeps its last 30 changes; products gone for 120 days go) but is
# not lost: it is added to price-archive/<year-month>.jsonl, one line per entry: [key, date, price, usual price, card price],
# or [key, "gone", last seen] when a product left the shops. The daily run keeps the folder next to the database.
ARCHIVE_DIR = os.path.join(HERE, "price-archive")
archive_rows = []
# this run, per shop, for price-log.json: products read (their addresses), new ones, prices up and down, seconds spent
RUN = {}
def run_of(store):
    return RUN.setdefault(store, {"read": set(), "new": 0, "up": 0, "down": 0})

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
    return {"version": 2, "products": {}, "runs": {}}

def write_archive():
    """Adds this run's retired history to price-archive/<year-month>.jsonl."""
    if not archive_rows: return
    os.makedirs(ARCHIVE_DIR, exist_ok=True)
    with open(os.path.join(ARCHIVE_DIR, lt_now().strftime("%Y-%m") + ".jsonl"), "a", encoding="utf-8", newline="\n") as f:
        for row in archive_rows: f.write(json.dumps(row, ensure_ascii=False, separators=(",", ":")) + "\n")
    say(f"Archived {len(archive_rows)} old history entries in price-archive/.")
    archive_rows.clear()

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
        run = run_of(store); run["read"].add(p["url"])
        if rec is None:
            rec = db["products"][key] = {"store": store, "url": p["url"], "first_seen": t, "history": []}
            run["new"] += 1
        if not rec["history"] or rec["history"][-1][1:] != snap:
            was = rec["history"][-1][1] if rec["history"] else None
            if was and snap[0] and snap[0] != was: run["up" if snap[0] > was else "down"] += 1
            if rec["history"] and rec["history"][-1][0] == t[:10]: rec["history"].pop()     # one entry a day: the latest
            rec["history"].append([t[:10]] + snap)
            if len(rec["history"]) > 30:
                archive_rows.extend([key] + h for h in rec["history"][:-30])
                rec["history"] = rec["history"][-30:]
        rec.update(name=p["name"], price=p.get("price"), last_seen=t)
        for k in ("regular", "loyalty", "offer", "unit_price", "until", "dep", "kg", "cat"):
            if p.get(k): rec[k] = p[k]
            else: rec.pop(k, None)

def is_current(rec, db):
    """Can this saved price still be used? See "What makes a price count as current" above."""
    if not rec.get("price") or age_days(rec.get("last_seen")) > KEEP_DAYS[rec["store"]]: return False
    start = (db.get("runs", {}).get(rec["store"]) or {}).get("start")
    return rec["store"] == "iki" or not start or rec["last_seen"] >= start

def live(rec, today=None):
    """The record as it counts today: an offer past its last day is gone."""
    today = today or lt_now().date().isoformat()
    if not rec.get("until") or rec["until"] >= today: return rec
    r = {k: v for k, v in rec.items() if k not in ("until", "loyalty", "offer", "regular")}
    if rec.get("regular"):
        f = rec["regular"] / rec["price"]
        r["price"] = rec["regular"]
        if r.get("unit_price"): r["unit_price"] = [round(r["unit_price"][0] * f, 2), r["unit_price"][1]]
    return r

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

def head_match(item, nm, words=4):
    """The main word is among the first words and not after 'su' (with):
    'Pienas DVARO…' yes; 'Sausainiai su pienu…' and 'Sultinys su krapais' no.
    Used to flag uncertain matches."""
    for i, t in enumerate(nm.toks[:words]):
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

def to_pack(item, rec):
    """(price of the planner's pack, e.g. 1 kg or 10 eggs; size of the real pack in the item's unit, None = sold
    by weight; a doubt to check or None), or None when the product can't be used."""
    name, price, up, pack = rec["name"], rec.get("price"), rec.get("unit_price"), item["pack"]
    if rec.get("size_fix"): name, up = rec["size_fix"] + " " + name, None
    if not price or price <= 0:
        return None
    size = parse_size(name)
    f = fold(name)
    if item["unit"] == "pcs":
        m = re.search(r"(\d+)\s*(?:vnt|x\b|kiau)", f)
        cnt = int(m.group(1)) if m else None
        if item.get("piece_max_kg"):                    # bunches, single curd bars
            if cnt and cnt > 1: return price / cnt * pack, cnt, None
            if rec.get("kg"): return None
            if size and size[1] == "kg" and size[0] > item["piece_max_kg"]: return None
            return price * pack, 1, None
        if not (cnt and cnt >= 2) and size and size[1] == "vnt" and size[0] >= 2: cnt = size[0]
        return (price / cnt * pack, cnt, None) if cnt and cnt >= 2 else None
    want = "kg" if item["unit"] == "g" else "l"
    amount = pack / 1000
    if want == "l":                                      # kefir, milk etc. are often sold by weight (900 g ≈ 0.9 l)
        if size and size[1] == "kg": size = (size[0], "l")
        if up and up[1] == "kg": up = [up[0], "l"]
    if rec.get("kg"):                                    # loose: the price is per kg, any weight can be bought
        return price * amount, None, None
    if size and size[1] == want:
        if not 0.3 * amount <= size[0] <= 3 * amount:
            return None                                  # sample-size or catering pack
        doubt = None
        if up and up[1] == want:                         # price ÷ size must agree with the shop's own €/kg
            sizes = [(num(m.group(2)) * (int(m.group(1)) if m.group(1) else 1)) / (1000 if m.group(3).lower() in ("g", "ml") else 1)
                     for m in SIZE_RE.finditer(name) if m.group(3).lower() != "vnt"]   # "400 g / 240 g": net and drained weight
            if not any(abs(price / x / up[0] - 1) < 0.06 for x in sizes if x):
                doubt = "the size in the name and the shop's price per kg don't agree"
        return price / size[0] * amount, size[0] * 1000, doubt
    if up and up[1] == want:
        real = price / up[0]
        return (up[0] * amount, round(real * 1000), None) if 0.3 * amount <= real <= 3 * amount else None
    pk = item.get("piece_kg")                            # sold per piece ("Cukinija, 1 vnt."): typical piece weight
    if pk and want == "kg" and (not size or size[1] == "vnt"):
        n = size[0] if size and size[1] == "vnt" else 1
        return price / (n * pk) * amount, n * pk * 1000, None
    return None

# ---------------------------------------------------------------------------
# phase 1: refresh the database from the shops (one thread per store)
# ---------------------------------------------------------------------------
def refresh_listing(store, db, errors, counters):
    """Maxima, Rimi, Lidl: read the whole range. Only a complete listing replaces the previous one."""
    start, seen = now_iso(), set()
    def on_page(prods):
        for p in prods:
            if not shops.restricted(p["name"]):
                upsert(db, store, p); seen.add(p["url"])
        if len(seen) // 1000 != counters[store] // 1000: say(f"[{store}] {len(seen)} products…")
        counters[store] = len(seen)
    if store == "maxima": ok = shops.barbora_crawl(on_page)
    elif store == "rimi": ok = shops.rimi_crawl(on_page)
    else: ok = shops.lidl_crawl(on_page, ["daržovės", "vaisiai", "mėsa", "pienas", "sūris", "duona", "žuvis"])
    runs = db.setdefault("runs", {})
    before = (runs.get(store) or {}).get("count", 0)
    if ok and len(seen) >= (0.7 if store != "lidl" else 0.2) * before and seen:
        runs[store] = {"start": start, "count": len(seen)}
    else:
        errors.add(store)
        say(f"[{store}] INCOMPLETE listing ({len(seen)} products, {before} last time): earlier prices stay in use")
    say(f"[{store}] done: {len(seen)} products")

def refresh_iki(items, db, args, errors, counters):
    """IKI has no listing pages we can read, only one page per product, so they take turns."""
    end = time.time() + args.iki_minutes * 60
    urls = shops.iki_urls()
    if len(urls) < 1000:
        errors.add("iki"); say("[iki] could not read the LastMile sitemap"); return
    known = {r["url"]: r for r in db["products"].values() if r["store"] == "iki"}
    other = {}                                             # shop category -> share of non-grocery, learnt from earlier reads
    for r in known.values():
        if r.get("group") is not None: other.setdefault(r.get("cat"), []).append(r["group"] == "")
    skip = {c for c, v in other.items() if c and len(v) >= 8 and sum(v) / len(v) > 0.8}
    brands = {w for r in list(db["products"].values()) if r["store"] in ("maxima", "rimi") for w in match_products.brand_words(r["name"])}
    first, twins, rest = [], [], []
    for u in urls:
        nm, rec = Name(u.rsplit("/", 1)[1].replace("-", " ")), known.get(u)
        if shops.restricted(" ".join(nm.toks)) or rec and rec.get("cat") in skip and age_days(rec["last_seen"]) < 45: continue
        age = age_days(rec.get("last_seen")) if rec else 999
        if any(matches(it, nm) for it in items.values()):
            if age >= 0.75: first.append((-age, u))        # the planner's products: every day
        elif age >= 2.5: (twins if any(w in brands for w in nm.toks) else rest).append((-age, u))
    for q in (first, twins, rest): q.sort(key=lambda x: x[0])
    todo = [u for q in (first, twins, rest) for _, u in q]
    say(f"[iki] {len(urls)} products in the sitemap; to read: {len(first)} used by the planner, {len(twins)} of brands "
        f"the other shops sell, {len(rest)} more")
    lock, queue, st = threading.Lock(), iter(enumerate(todo, 1)), {"failed": 0, "stop": False}
    def worker():                                          # two of them: shops.fetch keeps their requests DELAY apart
        while not st["stop"] and time.time() <= end:
            with lock: n, u = next(queue, (0, None))
            if u is None: return
            p = shops.iki_product(u)
            with lock:
                if p is None:
                    st["failed"] += 1
                    if st["failed"] >= 40 and st["failed"] > 0.5 * n: say("[iki] most pages can't be read: stopping"); st["stop"] = True
                    continue
                if shops.restricted(p["name"]): continue
                upsert(db, "iki", p); counters["iki"] += 1
                if counters["iki"] % 500 == 0: say(f"[iki] {n}/{len(todo)} pages"); save_db(db)
    workers = [threading.Thread(target=worker, daemon=True) for _ in range(2)]
    for w in workers: w.start()
    for w in workers: w.join()
    failed = st["failed"]
    if counters["iki"] and failed <= 0.3 * (failed + counters["iki"]):
        db.setdefault("runs", {})["iki"] = {"start": now_iso(), "count": counters["iki"]}
    elif todo: errors.add("iki")
    say(f"[iki] done: {counters['iki']} pages read, {failed} unreadable, {max(0, len(todo) - counters['iki'] - failed)} left for the next days")

def refresh_store(store, items, db, args, errors, counters):
    t0 = time.time()
    try:
        if store == "iki": refresh_iki(items, db, args, errors, counters)
        else: refresh_listing(store, db, errors, counters)
    except Exception as e:                                  # one shop's trouble must not stop the others
        errors.add(store); say(f"[{store}] FAILED: {type(e).__name__}: {e}")
    finally:
        with db_lock: run_of(store)["secs"] = round(time.time() - t0)

def log_entry(stores, meta, db, started, secs, n_items):
    """This run for price-log.json (price_log.py): when it started and who started it, and per shop what was read and found."""
    rid, url = price_log.this_run()
    e = {"id": rid, "at": started, "secs": round(secs), "by": price_log.who(), "items": n_items, "db": len(db["products"]), "shops": {}}
    if url: e["url"] = url
    for s in stores:
        r, m, w = run_of(s), meta["stores"][s], shops.site_stats.get(SITE_OF[s], {})
        e["shops"][s] = {"read": len(r["read"]), "new": r["new"], "up": r["up"], "down": r["down"], "found": m["found"], "check": m["check"],
                         "offers": m["offers"], "multi": m["multi"], "req": w.get("requests", 0), "retry": w.get("retries", 0),
                         "fail": w.get("failed", 0), "refused": w.get("refused", 0), "empty": w.get("empty", 0),
                         "secs": r.get("secs", 0), "ok": not m["error"]}
        if shops.empty_pages.get(SITE_OF[s]):               # which listing pages stayed empty, so the next look starts there
            e["shops"][s]["empty_pages"] = shops.empty_pages[SITE_OF[s]][:5]
    return e

def trouble(store):
    """Why a shop's prices were not read completely, in a few words for the run's output."""
    w, left = shops.site_stats.get(SITE_OF[store], {}), len(shops.empty_pages.get(SITE_OF[store], []))
    why = ([f"{left} listing page{'s' if left > 1 else ''} came back empty twice"] if left else []) \
        + ([f"{w['failed']} requests failed"] if w.get("failed") else []) + ([f"{w['refused']} refused"] if w.get("refused") else [])
    return "; ".join(why) or "read incompletely"

# ---------------------------------------------------------------------------
# phase 2: pick the best match per ingredient and store from the database
# ---------------------------------------------------------------------------
# The department a product must be in (Maxima and Rimi tell it): keeps "herring-flavoured", "with mushrooms", crisps and cosmetics out.
SHELF_OF = {"Grains & pasta": "bakaleja", "Bakery": "duona bakaleja", "Vegetables & fruit": "vaisiai", "Frozen": "saldytas", "Dairy & eggs": "pienas",
            "Meat & fish": "mesa", "Pantry": "bakaleja", "Snacks & nuts": "saldumynai bakaleja"}
SHELF_ITEM = {"crispbread": "duona bakaleja saldumynai", "cranberries": "vaisiai saldytas", "fishfillet": "saldytas mesa", "mayo": "pienas bakaleja",
              "herring": "mesa saldytas", "tuna": "mesa bakaleja", "tofu": "pienas bakaleja", "pickles": "bakaleja vaisiai", "poppy": "saldumynai bakaleja",
              "sauerkraut": "vaisiai bakaleja", "cocoa": "bakaleja kava saldumynai", "condmilk": "pienas bakaleja saldumynai",
              "icecream": "saldytas saldumynai", "puffpastry": "saldytas duona pienas", "sprats": "mesa bakaleja", "broccoli": "saldytas vaisiai"}
# words that make it another thing, whatever the department
NOT_THIS = {"herring": r"garnyr|salot|sumuštin|neišdarin|galva", "mushrooms": r"marin|konserv|džiov|troškin", "pepper": r"leč|marin|konserv|malt", "ham": r"marinuot|paršel|salot|žali|avien",
            "potatoes": r"virt|kept|skiltel|tark|saldžiosios", "corn": r"šaldyt", "beets": r"virt|karpač|salot|marin", "onions": r"laišk|rinkin|kepin",
            "lentils": r"daigint|konserv|virt|garuose|be skysč|vapeur|\d+ g ?/", "curd": r"grūdel|grūdėt", "tomatoes": r"džiov|konserv|marin", "apples": r"džiov|trint|salot", "mackerel": r"salot|paštet", "thighs": r"k\. ?r|rūk|rūkyt|karšt|kept", "breast": r"k\. ?r|rūk|karšt|kept",
            "porkneck": r"k\. ?r|rūk|karšt|kept", "starch": r"padaž|be krakm", "sunflower": r"skonio|sk\.|sviest"}

def right_shelf(item, rec):
    cat = rec.get("cat")
    if cat in catalogue.DEPTS and cat not in SHELF_ITEM.get(item["id"], SHELF_OF.get(item["cat"], cat)).split(): return False
    if cat == "lidl:NonFood": return False
    bad = NOT_THIS.get(item["id"])
    return not (bad and re.search(r"\b(" + bad + ")", rec["name"].lower()))

def pick(items, ids, stores, db, rejects, confirms, offline, verbose, fixes=match_products.NO_FIXES):
    by_store = {s: [] for s in stores}
    today = lt_now().date().isoformat()
    for rec in db["products"].values():
        k = match_products.key(rec)
        if rec["store"] in by_store and k not in fixes["hide"] and (rec.get("price") if offline else is_current(rec, db)):
            r = live(rec, today)
            if k in fixes["size"]: r = {**r, "size_fix": fixes["size"][k]}     # product-fixes.json: the name gives the size wrongly
            by_store[rec["store"]].append((r, Name(rec["name"])))
    result = {}
    for iid in ids:
        item = items[iid]
        for store in stores:
            cands = []
            for rec, nm in by_store[store]:
                if not matches(item, nm) or not right_shelf(item, rec): continue
                url = rec["url"]
                got = to_pack(item, rec)
                ok = got is not None and 0.25 * item["est"] <= got[0] <= 4 * item["est"]
                rejected = url in rejects.get(iid, ())
                if verbose:
                    flag = "✗rejected" if rejected else ("✓" if ok else "·")
                    say(f"    {store:6s} {flag:9s} shelf {rec['price']:6.2f}  pack {'-' if got is None else f'{got[0]:.2f}':>6}  {rec['name']}")
                if not ok or rejected: continue
                pp, size, doubt = got
                ratio = pp / rec["price"]
                conf = "confirmed" if url in confirms.get(iid, ()) else ("high" if head_match(item, nm, 8 if rec.get("cat") in catalogue.DEPTS else 4) and not doubt else "check")
                c = dict(price=round(pp, 2), product=rec["name"], shelf=rec["price"], url=url, conf=conf)
                if size: c["size"] = round(size, 1) if size % 1 else int(size)
                else: c["kg"] = 1
                if rec.get("regular"):
                    c["regular"] = round(rec["regular"] * ratio, 2)
                    c["discount"] = round((1 - rec["price"] / rec["regular"]) * 100)
                if rec.get("loyalty"):
                    c["loyalty"] = round(rec["loyalty"] * ratio, 2)
                    c["cardShelf"] = rec["loyalty"]
                if rec.get("offer"): c["offer"] = rec["offer"]         # multi-buy, in shelf prices (offers.py)
                if rec.get("dep"): c["dep"] = rec["dep"]
                if rec.get("until"): c["until"] = rec["until"]         # last day of the offer / card price
                if age_days(rec["last_seen"]) >= 1.5: c["seen"] = rec["last_seen"][:10]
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
                    c["reason"] = doubt or "the name doesn't start with the ingredient's usual word"
                elif conf == "high" and len(hist) > 1 and not rec.get("regular") and c["price"] < 0.4 * hist[-2][1]:
                    c["conf"], c["reason"] = "check", "the price fell sharply without an offer"
                cands.append(c)
            cands.sort(key=lambda c: c["price"])
            if not cands:
                continue
            sure = [c for c in cands if c["conf"] != "check"]
            best = dict(sure[0] if sure else cands[0])
            skip = ("hist", "low30", "since", "_h", "_r")
            # The best buy depends on how much you need and which cards you have, so the app also gets: the product that is
            # cheapest with the card, the best multi-buy deal, and the cheapest single pack.
            per = lambda c, card: min([c["price"]] + ([c["loyalty"]] if card and c.get("loyalty") else [])
                                      + ([c["price"] / c["shelf"] * (c["offer"].get("e") or c["offer"]["t"] / c["offer"]["n"])]
                                         if c.get("offer") and (card or not c["offer"].get("c")) else []))
            more = []
            for x in (min(sure, key=lambda c: per(c, True), default=None), min(sure, key=lambda c: per(c, False), default=None),
                      min((c for c in sure if c.get("loyalty")), key=lambda c: c["loyalty"], default=None),
                      min((c for c in sure if not c.get("kg")), key=lambda c: c["shelf"], default=None)):
                if x and x["url"] != best["url"] and x["url"] not in [m["url"] for m in more] and per(x, True) > 0.4 * best["price"]: more.append(x)
            if more: best["more"] = [{k: v for k, v in c.items() if k not in skip} for c in more]
            # backups for the site's product picker: likely matches first, then the doubtful ones, cheapest first in each
            # (alternatives skip their own price history to keep prices.js small: only the chosen product's history is shown)
            best["alts"] = [{k: v for k, v in c.items() if k not in skip}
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
            # judged by the usual price: a big offer (regular price known) is a bargain, not a wrong product
            if (r.get("regular") or r["price"]) < 0.45 * min(ref, item["est"]):
                r["conf"], r["reason"] = "check", "much cheaper than at the other stores"
            elif r["price"] > 2.5 * max(ref, item["est"]):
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
                             "offers": on_offer, "multi": sum(1 for i in items if (result.get(i, {}).get(s) or {}).get("offer")),
                             "listed": (db.get("runs", {}).get(s) or {}).get("count", 0), "error": s in errors, "loyalty": LOYALTY[s]}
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
        if shops.site_stats:
            f.write("## Shop websites this run\n\nRequests per site: a sudden jump in retries or pages given up on usually means the shop changed its website or is limiting visitors.\n\n"
                    "| Site | Requests | Retried | Given up | Refused or gone | Empty pages | Average answer | Slowest |\n|---|---|---|---|---|---|---|---|\n")
            for site, s in sorted(shops.site_stats.items()):
                f.write(f"| {site} | {s['requests']} | {s['retries']} | {s['failed']} | {s['refused']} | {s.get('empty', 0)} | "
                        f"{s['seconds'] / max(1, s['requests']):.2f} s | {s['slowest']:.1f} s |\n")
            f.write("\n")
            left = [(site, u) for site, us in sorted(shops.empty_pages.items()) for u in us]
            if left:
                f.write("Listing pages still without products after asking twice (their products kept the earlier prices):\n\n")
                for site, u in left: f.write(f"- {site}: {u}\n")
                f.write("\n")
        if shops.unread_offers:
            f.write("## Offer wordings the scraper can't read yet (ignored, so the usual price is used)\n\n")
            for x in sorted(shops.unread_offers.values()): f.write(f"- {x}\n")
            f.write("\n")
        f.write("## All matches\n\n| Item | Store | Pack price | Offer | Product | Options |\n|---|---|---|---|---|---|\n")
        for i in items:
            for s in STORES:
                r = result.get(i, {}).get(s)
                if not r:
                    f.write(f"| {i} | {s} | — | | not found | 0 |\n"); continue
                offer = (f"−{r['discount']}% (was €{r['regular']:.2f})" if r.get("discount") else "") + \
                        (f" card €{r['loyalty']:.2f}" if r.get("loyalty") else "") + \
                        (f" {r['offer']['x']}" if r.get("offer") else "")
                mark = "⚠ " if r["conf"] == "check" else ("✓ " if r["conf"] == "confirmed" else "")
                f.write(f"| {i} | {s} | {mark}€{r['price']:.2f} | {offer} | [{r['product']}]({r['url']}) | {r['matches']} |\n")
    return meta

def report_matching(rows):
    """Adds to prices-report.md what a person should decide about the /produktai rows (product_fixes.py records it)."""
    q = lambda r: '"' + match_products.key(r) + '"'
    link = lambda r: f"[{r['name']}]({r['url']}) ({r['store']}, €{r['price']:.2f})"
    with open(OUT_REPORT, "a", encoding="utf-8") as f:
        f.write("\n## /produktai: same product or not?\n\nClose calls the matcher left apart: they share brand and size and most words. "
                "If a pair is the same product, run the first command; if not, the second (it stops it from coming back here).\n\n")
        for s, a, b in rows["near"][:60]:
            f.write(f"- {s:.2f} {link(a)} ↔ {link(b)}\n  `python product_fixes.py same {q(a)} {q(b)}` · `python product_fixes.py apart {q(a)} {q(b)}`\n")
        if len(rows["near"]) > 60: f.write(f"- … and {len(rows['near']) - 60} more with lower scores\n")
        f.write("\n## /produktai: pack size the shop's own price per kg / l contradicts\n\nThese aren't matched with other shops until the size is "
                "settled. Check the shop's page and record the right size: the implied one below when the name is wrong (a multipack), or the name's own when the shop's price per kg is the mistake.\n\n")
        for r, real in rows["doubts"][:60]:
            f.write(f"- {link(r)}: €{r['unit_price'][0]}/{r['unit_price'][1]} means {real}\n  `python product_fixes.py size {q(r)} \"{real}\"`\n")
        if len(rows["doubts"]) > 60: f.write(f"- … and {len(rows['doubts']) - 60} more\n")
        if rows.get("stale"):
            f.write("\n## product-fixes.json: decisions about products the shops no longer sell\n\nHarmless, but they can go: "
                    "`python product_fixes.py undo \"<key>\"`.\n\n" + "".join(f"- `{k}`\n" for k in rows["stale"][:60]))

def main():
    ap = argparse.ArgumentParser(description=__doc__, formatter_class=argparse.RawDescriptionHelpFormatter)
    ap.add_argument("--stores", default=",".join(STORES), help="comma list of: " + ",".join(STORES))
    ap.add_argument("--items", help="comma list of ingredient ids (default: all)")
    ap.add_argument("--offline", action="store_true", help="don't download anything; re-match the saved database")
    ap.add_argument("--iki-minutes", type=float, default=45, help="how long to read IKI product pages (default 45)")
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
    fixes = match_products.load_fixes()
    errors, t0, started = set(), time.time(), lt_now().strftime("%Y-%m-%d %H:%M")
    if not args.offline:
        counters = {s: 0 for s in stores}
        threads = [threading.Thread(target=refresh_store, args=(s, items, db, args, errors, counters), daemon=True)
                   for s in stores]
        try:
            for th in threads: th.start()
            for th in threads:
                while th.is_alive(): th.join(0.5)
        except KeyboardInterrupt:
            say("\nInterrupted: saving what was fetched so far…"); save_db(db); sys.exit(1)
        save_db(db)
    picked = pick(items, ids, stores, db, rejects, confirms, args.offline, args.verbose and bool(args.items), fixes)

    # keep results for ingredients/stores that were not part of this run
    result = load_existing_prices() if (args.items or len(stores) < len(STORES)) else {}
    for iid in ids:
        for s in stores:
            result.setdefault(iid, {}).pop(s, None)
        result[iid] = {**result.get(iid, {}), **picked.get(iid, {})}
    result = {i: v for i, v in result.items() if v and i in items}
    flag_outliers(items, result)
    for k in [k for k, r in db["products"].items() if age_days(r.get("last_seen")) > 120]:     # long gone from the shops
        r = db["products"].pop(k)
        archive_rows.extend([k] + h for h in r.get("history", [])); archive_rows.append([k, "gone", (r.get("last_seen") or "")[:10]])
    write_archive()
    meta = write_outputs(items, result, errors, args.offline, db)
    if not args.items:
        rows = catalogue.write(db, lambda r: is_current(r, db), live, lt_now(), fixes)
        save_db(db)                                         # the departments learnt for IKI's products
        say(f"Catalogue: {rows['products']} products on {rows['rows']} rows, {rows['matched']} of them sold by more than one shop; "
            f"{len(rows['near'])} close calls and {len(rows['doubts'])} doubtful sizes listed in prices-report.md")
        known = set(db["products"])
        rows["stale"] = sorted({k for p in fixes["same"] for k in p} | {k for p in fixes["apart"] for k in p} | set(fixes["hide"]) | set(fixes["size"]) - known)
        rows["stale"] = [k for k in rows["stale"] if k not in known]
        report_matching(rows)

    say(f"\nDone in {time.time() - t0:.0f}s. Database: {len(db['products'])} products.")
    for s in STORES:
        m = meta["stores"][s]
        say(f"  {s:7s} found {m['found']:2d}/{len(items)}  ⚠ check {m['check']:2d}  on offer {m['offers']:2d}"
            + (f"  ({trouble(s)})" if m["error"] else ""))
    if not args.offline:                                    # a run that read the shops goes in the price collection log
        price_log.add(log_entry(stores, meta, db, started, time.time() - t0, len(items)))
    say("Wrote prices.js, prices-report.md, price-db.json" + (" and price-log.json." if not args.offline else "."))

if __name__ == "__main__":
    main()
