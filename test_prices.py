"""Tests of the price rules: python test_prices.py (no network). The daily run does this first."""
import json, re, shutil, subprocess, sys
import scrape_prices as sp, shops
from match_products import match
from offers import parse_offer, till

fails = 0
def eq(got, want, what):
    global fails
    if isinstance(got, tuple): got = tuple(round(x, 4) if isinstance(x, float) else x for x in got)
    if got != want: fails += 1; print(f"FAIL {what}: got {got!r}, expected {want!r}")

# offer wordings as the shops write them
OFFERS = [("2 už 4,99€ Visos pasiūlymo prekės", 3.49, None, {"n": 2, "t": 4.99}), ("2 už 1 kainą", 2.49, None, {"n": 2, "t": 2.49}),
          ("3 už 2 kainą", 1.50, None, {"n": 3, "t": 3.0}), ("2 ar daugiau su –20%", 1.95, None, {"n": 2, "e": 1.56}),
          ("1+1", 2.00, None, {"n": 2, "t": 2.0}), ("Pirk 3 už", 0.65, 1.19, {"n": 3, "t": 1.19}), ("2 ir daugiau", 5.99, 3.59, {"n": 2, "e": 3.59}),
          ("–25%", 1.00, None, None), ("", 1.00, None, None), ("3 už dovaną", 1.00, None, "?"), ("2 už 0,01€", 5.00, None, "?")]
for txt, price, label, want in OFFERS:
    got = parse_offer(txt, price, False, label)
    if isinstance(got, dict): got = {k: v for k, v in got.items() if k != "x"}
    eq(got, want, f"offer {txt!r}")

# what the till asks for: (packs, price, card price, offer, has card) -> total
TILL = [(1, 2.49, None, {"n": 2, "t": 2.49}, 0, 2.49), (2, 2.49, None, {"n": 2, "t": 2.49}, 0, 2.49), (3, 2.49, None, {"n": 2, "t": 2.49}, 0, 4.98),
        (3, 1.09, None, {"n": 3, "t": 1.99}, 0, 1.99), (7, 1.09, None, {"n": 3, "t": 1.99}, 0, 5.07), (2, 3.49, None, {"n": 2, "t": 4.99, "c": 1}, 0, 6.98),
        (2, 3.49, None, {"n": 2, "t": 4.99, "c": 1}, 1, 4.99), (1, 1.95, None, {"n": 2, "e": 1.56}, 0, 1.95), (3, 1.95, None, {"n": 2, "e": 1.56}, 0, 4.68),
        (2, 1.99, 1.29, None, 0, 3.98), (2, 1.99, 1.29, None, 1, 2.58), (2, 2.0, 1.2, {"n": 2, "t": 3.0}, 1, 2.4), (4, 0.65, None, {"n": 3, "t": 1.19}, 0, 1.84)]
for q, p, c, o, card, want in TILL: eq(till(q, p, c, o, bool(card)), want, f"till {q} x {p} {o} card={card}")
if shutil.which("node"):                                    # the website's two copies must agree
    app, cat = open("site/app-core.js", encoding="utf-8").read(), open("site/produktai.js", encoding="utf-8").read()
    f1 = app[app.index("const r2="):app.index("// Products worth weighing up")]
    f2 = cat[cat.index("const r2 ="):cat.index("// the page may be open")]
    js = f"""const T={json.dumps(TILL)};const a=(()=>{{{f1};return tillCost}})(),b=(()=>{{{f2};return till}})();
    console.log(JSON.stringify(T.map(([q,p,c,o,k])=>[a(q,p,c,o,!!k),b(q,{{p,c,o}},!!k)])))"""
    res = json.loads(subprocess.run(["node", "-e", js], capture_output=True, text=True, check=True).stdout)
    for t, (a, b) in zip(TILL, res): eq((a, b), (t[5], t[5]), f"website till {t[:5]}")

# product-fixes.json: every decision, replayed on the products as they were when it was made (product_fixes.py keeps them)
import match_products as mp
_fx = json.load(open("product-fixes.json", encoding="utf-8")); _cases = _fx.get("cases", {})
if _cases:
    _fixes = mp.load_fixes()
    def _rows(fixes):
        groups = match([dict(v) for v in _cases.values()], fixes)
        return {mp.key(r): i for i, g in enumerate(groups) for r in g}
    _with, _alone, _kept = _rows(_fixes), _rows(None), 0
    for _a, _b in _fixes["same"]:
        if _a in _with and _b in _with: eq(_with[_a] == _with[_b], True, f"decision 'same' {_a} {_b}"); _kept += _alone.get(_a) == _alone.get(_b)
    for _p in _fixes["apart"]:
        _a, _b = tuple(_p)
        if _a in _with and _b in _with: eq(_with[_a] == _with[_b], False, f"decision 'apart' {_a} {_b}"); _kept += _alone.get(_a) != _alone.get(_b)
    print(f"product-fixes.json: {len(_fixes['same']) + len(_fixes['apart'])} same/apart decisions; the matcher alone agrees with {_kept} of them")

# pack sizes
MILK = {"unit": "ml", "pack": 1000, "cat": "Dairy & eggs"}; BEANS = {"unit": "g", "pack": 400, "cat": "Pantry"}; EGG = {"unit": "pcs", "pack": 10, "cat": "Dairy & eggs"}
eq(sp.to_pack(MILK, {"name": "Pienas, 2 l", "price": 2.0, "unit_price": [1.0, "l"]}), (1.0, 2000, None), "2 l milk")
eq(sp.to_pack(BEANS, {"name": "Pupelės, 400 g / 240 g", "price": 0.99, "unit_price": [4.13, "kg"]}), (0.99, 400, None), "drained weight")
eq(sp.to_pack(BEANS, {"name": "Pupelės, 400 g", "price": 0.99, "unit_price": [9.9, "kg"]})[2] is not None, True, "size and unit price disagree")
eq(sp.to_pack(BEANS, {"name": "Pupelės, 1 kg", "price": 2.0, "kg": 1}), (0.8, None, None), "loose goods")
eq(sp.to_pack(EGG, {"name": "Kiaušiniai L, 15 vnt.", "price": 3.0}), (2.0, 15, None), "15 eggs")
r = {"price": 1.0, "regular": 2.0, "unit_price": [10.0, "kg"], "until": "2026-01-01", "loyalty": 0.8, "offer": {"n": 2, "t": 1.5}}
eq(sp.live(r, "2026-01-02"), {"price": 2.0, "unit_price": [20.0, "kg"]}, "an expired offer is gone")
eq(sp.live(r, "2026-01-01"), r, "an offer counts on its last day")

# identical products
def same(*names):
    recs = [{"name": n, "store": s, "price": p} for s, n, p in names]
    return sorted(len(g) for g in match(recs + [{"name": f"Filler {w} KITAS, {i + 3} kg", "store": "lidl", "price": 1} for i, w in enumerate("abc def ghi jkl mno".split())]) if g[0]["store"] != "lidl")
M, R, I = "maxima", "rimi", "iki"
eq(same((M, "Traškučiai PRINGLES, grietinės ir svogūnų skonio, 165 g", 1.99), (R, "Bulvių trašk. su griet., sv. PRINGLES, 165 g", 2.99), (I, "Bulvių traškučiai grietinės ir svogūnų skonio PRINGLES, 165 g", 2.99)), [3], "Pringles sour cream & onion in three shops")
eq(same((M, "Traškučiai PRINGLES, grietinės ir svogūnų skonio, 165 g", 1.99), (R, "Traškučiai PRINGLES SOUR CREAM & ONION, 70 g", 1.89)), [1, 1], "another size")
eq(same((M, "Traškučiai PRINGLES, sūrio ir svogūnų skonio, 165 g", 1.99), (R, "Bulvių trašk. su griet., sv. PRINGLES, 165 g", 2.99)), [1, 1], "another flavour")
eq(same((M, "Sviestas ROKIŠKIO NAMINIS, 82 % rieb., 180 g", 1.49), (R, "Sviestas ROKIŠKIO NAMINIS, 72 % rieb., 180 g", 1.49)), [1, 1], "another fat %")
eq(same((M, "Gazuotas gėrimas COCA-COLA ZERO, 1.5 l", 2.49), (I, "Gazuotas gėrimas COCA-COLA, 1,5 l", 2.69)), [1, 1], "Coca-Cola and Coca-Cola Zero")

# a tie between look-alikes goes to the one whose words agree in full
eq(same((I, "Makaronai LA MOLISANA GNOCCHETTI, 500 g", 1.5), (R, "Makaronai LA MOLISANA GNOCCHI, 500 g", 1.5), (R, "Makaronai LA MOLISANA GNOCCHETTI, 500 g", 1.6)), [1, 2], "GNOCCHETTI, not GNOCCHI")

eq(same((M, "Negazuotas natūralus mineralinis vanduo TICHĖ, 1.5 l", 0.79), (R, "Gaz. natūral. mineralinis vanduo TICHĖ, 1,5 l", 0.79)), [1, 1], "still and sparkling water")
# the shop's own price per litre shows a six-pack
def recs(*xs): return [{"name": n, "store": s, "url": s + "/" + str(i), "price": p, **({"unit_price": u} if u else {})} for i, (s, n, p, u) in enumerate(xs)]
six = recs((M, "Mineralinis vanduo AKVILĖ, 1,5 l", 5.10, [0.57, "l"]), (R, "Mineralinis vanduo AKVILĖ, 1,5 l", 0.85, [0.57, "l"]))
eq(sorted(len(g) for g in match(six)), [1, 1], "a six-pack sold as '1,5 l' isn't matched with one bottle")
eq(match.doubts[0][1] if match.doubts else None, "8.95 l", "the size the shop's €/l implies")
fish = recs((M, "Skumbrės filė aliejuje KAIJA, 170 g", 2.79, [23.45, "kg"]), (R, "Skumbrės filė aliejuje KAIJA, 170 g", 2.99, None))
eq(sorted(len(g) for g in match(fish)), [2], "drained weight (fish in oil) is no doubt")

# a person's decisions (product-fixes.json)
from match_products import key
pair = recs((M, "Sūris DŽIUGAS, 40% rieb., 100 g", 2.0, None), (R, "Kiet. sūris DŽIUGAS, 40% rieb., 100g", 2.1, None))
fx = lambda **k: {"same": [], "apart": set(), "hide": set(), "size": {}, **k}
eq(sorted(len(g) for g in match(pair, fx(apart={frozenset(map(key, pair))}))), [1, 1], "apart keeps a pair off one row")
odd = recs((M, "Sūris DŽIUGAS GOURMET, 100 g", 2.0, None), (R, "Kiet. sūris DŽIUGAS, 40% rieb., 100g", 2.1, None))
eq(sorted(len(g) for g in match(odd, fx(same=[[key(odd[0]), key(odd[1])]]))), [2], "same puts a pair on one row")
size = recs((M, "Kietasis sūris DŽIUGAS, 40% rieb.", 2.0, None), (R, "Kiet. sūris DŽIUGAS, 40% rieb., 100g", 2.1, None))
eq(sorted(len(g) for g in match(size, fx(size={key(size[0]): "100 g"}))), [2], "a size given by hand")
eq(sp.to_pack({"unit": "g", "pack": 100}, {"name": "Sūris DŽIUGAS", "price": 2.0, "size_fix": "100 g", "unit_price": [5.0, "kg"]})[:2], (2.0, 100.0), "the planner uses a size given by hand")

# cross-store check: far cheaper is probably a wrong product, unless it is an offer whose usual price is normal
items_ = {"x": {"est": 2.0}}
res_ = {"x": {"maxima": {"price": 2.0, "conf": "high"}, "rimi": {"price": 2.2, "conf": "high"}, "iki": {"price": 0.6, "conf": "high"}, "lidl": {"price": 0.6, "regular": 2.1, "conf": "high"}}}
sp.flag_outliers(items_, res_)
eq((res_["x"]["iki"]["conf"], res_["x"]["lidl"]["conf"]), ("check", "high"), "much cheaper is checked, unless its regular price is normal (an offer)")

# the price collection log (price_log.py): what a run counts, its entry, a failed step, a sharp drop; a copy in a temporary folder
import os, tempfile, price_log
price_log.LOG_FILE = os.path.join(tempfile.mkdtemp(), "price-log.json")
os.environ.update(GITHUB_ACTIONS="true", GITHUB_RUN_ID="111", GITHUB_REPOSITORY="o/r", GITHUB_SERVER_URL="https://github.com", RUN_BY="timer")
sp.RUN.clear()
_db = {"products": {}, "runs": {}}
for _p in ({"url": "u1", "name": "A", "price": 1.0}, {"url": "u1", "name": "A", "price": 1.0}, {"url": "u2", "name": "B", "price": 2.0},
           {"url": "u1", "name": "A", "price": 1.2}, {"url": "u2", "name": "B", "price": 1.5, "regular": 2.0}):
    sp.upsert(_db, "rimi", _p)
_r = sp.RUN["rimi"]
eq((len(_r["read"]), _r["new"], _r["up"], _r["down"]), (2, 2, 1, 1), "log: products read, new ones, prices up and down")
shops.site_stats["rimi"] = {"requests": 10, "retries": 1, "failed": 0, "refused": 0, "seconds": 5.0, "slowest": 1.0}
_e = sp.log_entry(["rimi"], {"stores": {"rimi": {"found": 80, "check": 2, "offers": 5, "multi": 1, "error": False}}}, _db, "2026-12-24 04:15", 61.4, 86)
eq((_e["id"], _e["url"], _e["by"], _e["secs"], _e["items"], _e["db"]), (111, "https://github.com/o/r/actions/runs/111", "timer", 61, 86, 2), "log: the run's entry")
eq(_e["shops"]["rimi"], {"read": 2, "new": 2, "up": 1, "down": 1, "found": 80, "check": 2, "offers": 5, "multi": 1, "req": 10, "retry": 1, "fail": 0,
                         "refused": 0, "empty": 0, "secs": 0, "ok": True}, "log: what was read from a shop")
price_log.add(_e); price_log.add(dict(_e, secs=70))
eq([r["secs"] for r in price_log.load()], [70], "log: a run started again replaces its entry")
price_log.note_drops({"rimi": 85, "iki": 80})
eq((price_log.load()[0]["shops"]["rimi"].get("was"), "iki" in price_log.load()[0]["shops"]), (85, False), "log: a sharp drop, only for shops the run read")
price_log.failed("coverage")
os.environ["GITHUB_RUN_ID"] = "222"; price_log.failed("load")
os.environ["GITHUB_RUN_ID"] = "333"; price_log.failed("nonsense")
_L = {r["id"]: r for r in price_log.load()}
eq((_L[111]["failed"], _L[222]["failed"], _L[222]["by"], "shops" in _L[222], _L[333]["failed"]), ("coverage", "load", "timer", False, "setup"),
   "log: the failed step goes in the run's entry, or in a new one when the run stopped before scraping")
os.environ.pop("GITHUB_ACTIONS"); eq(price_log.who(), "local", "log: a run outside GitHub")
price_log.save([{"at": "2000-01-01 04:15"}] + price_log.load())
eq(len(price_log.load()), 3, "log: entries older than 400 days go")
import build_pages as bp
eq((bp.log_num(18132, False), bp.log_num(9999, False), bp.log_num(18132, True), bp.log_num(None, True)), ("18 132", "9999", "18,132", "—"), "log page: numbers")
eq((bp.log_took(45, False), bp.log_took(2785, False), bp.log_took(4210, True)), ("45 s", "46 min.", "1 h 10 min"), "log page: how long")
eq([bp.log_status(r)[2] for r in ({"failed": "save"}, {"failed": "coverage"}, {"shops": {"a": {"ok": False}}}, {"shops": {"a": {"ok": True}}})],
   ["bad", "warn", "partial", "ok"], "log page: a run's status")
eq((bp.log_total([{"shops": {"a": {"new": 1}}}, {"shops": {"a": {}}}, {"failed": "load"}], ("new",), False), bp.log_total([{"shops": {"a": {}}}], ("new",), True)),
   ("1*", "—"), "log page: a total some runs lack is marked, one no run has is a dash")
_h = bp.log_run(_L[111], False, True)
eq(all(x in _h for x in ("<details open>", "Paleido Cloudflare laikmatis", "80 / 86 (anksčiau 85)", "10 (pakartota 1)", "Paskelbta su įspėjimu")), True, "log page: a run")

# a listing page that comes back without products is asked for once more; one still empty is noted, and the log page shows it
_answers, _real = [], (shops.fetch, shops.EMPTY_WAIT)
shops.fetch, shops.EMPTY_WAIT = (lambda url, site, tries=3: _answers.pop(0)), 0
_parse = lambda b: [b] if b != "none" else []
shops.site_stats.clear(); shops.empty_pages.clear()
_answers[:] = ["none", "ok"]; eq(shops.listing_page("p1", "barbora", _parse, True)[1], ["ok"], "an empty page asked for again gives its products")
_answers[:] = ["none"]; eq(shops.listing_page("p9", "barbora", _parse, False)[1], [], "an empty last page is not asked for again")
_answers[:] = ["none", "none"]; eq(shops.listing_page("p2", "barbora", _parse, True)[1], [], "a page empty twice stays empty")
_answers[:] = [None]; eq(shops.listing_page("p3", "barbora", _parse, True), (None, []), "a page that couldn't be read is not asked for again")
eq((shops.site_stats["barbora"]["empty"], shops.site_stats["barbora"]["retries"], shops.empty_pages), (2, 2, {"barbora": ["p2"]}),
   "empty pages are counted, and the one still empty is noted")
shops.fetch, shops.EMPTY_WAIT = _real
shops.site_stats["barbora"]["failed"] = 0
eq((sp.trouble("maxima"), sp.trouble("lidl")), ("1 listing page came back empty twice", "read incompletely"), "why a shop was read incompletely")
_e2 = sp.log_entry(["maxima"], {"stores": {"maxima": {"found": 85, "check": 1, "offers": 0, "multi": 1, "error": True}}}, _db, "2026-12-24 04:15", 9, 86)
eq((_e2["shops"]["maxima"]["empty"], _e2["shops"]["maxima"]["empty_pages"], _e2["shops"]["maxima"]["ok"]), (2, ["p2"], False), "log: empty pages in the entry")
_e2["shops"]["maxima"]["empty_pages"] = ["https://barbora.lt/c/pieno-gaminiai?page=3"]
_h = bp.log_run(_e2, False, True)
eq(all(x in _h for x in ("tuščių atsakymų: 2", "liko tuščias:", ">barbora.lt/c/pieno-gaminiai?page=3</a>")), True, "log page: the empty page shows")
shops.site_stats.clear(); shops.empty_pages.clear()

print("price rules:", "all tests passed" if not fails else f"{fails} FAILED")
sys.exit(1 if fails else 0)
