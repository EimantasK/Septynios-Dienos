"""Writes site/katalogas/: every product of every shop for the /produktai page, identical ones on one row.

One file per department, one product per line in a fixed order, so a day's commit only holds what changed.
Line: [name, {shop: entry, …}] or [name, {…}, 1] when the shops' products are only similar (matched with a score under
match_products.SURE: same brand and size, but the names differ a bit), with entry keys
    p price  r usual price (crossed out)  c card price  o multi-buy offer (offers.py)  u [€, "kg"|"l"|"vnt"]
    t last day of the offer  d bottle deposit  k 1 = price per kg  l link  n the shop's own name, when it differs
    s day the price was read, when that wasn't in the latest run (IKI)
"""
import json, os, re
from collections import Counter, defaultdict
from match_products import P, match, key, load_fixes, SURE

OUT = os.path.join(os.path.dirname(os.path.abspath(__file__)), "site", "katalogas")
DEPTS = ["vaisiai", "pienas", "mesa", "duona", "bakaleja", "saldytas", "saldumynai", "kava", "gerimai", "kosmetika", "buitine", "vaikams", "gyvunams"]
ORDER = ["maxima", "rimi", "iki", "lidl"]
LINK = {"maxima": "https://barbora.lt/p/", "rimi": "https://www.rimi.lt/e-parduotuve/lt/produktai/",
        "iki": "https://www.lastmile.lt/chain/IKI/product/", "lidl": "https://www.lidl.lt/p/"}

TOOLS = re.compile(r"PARKSIDE|SILVERCREST|LIVARNO|ESMARA|LIVERGY|CRIVIT|LUPILU|\brinkinys\b|šepetys|grąžt", re.I)

def departments(recs, groups):
    """Maxima's and Rimi's products carry a department; IKI's and Lidl's are placed by their words.
    IKI gives an opaque category code, so a whole code is placed at once (and skipped when it isn't groceries)."""
    votes, n = defaultdict(Counter), Counter()
    words = {}
    for r in recs: words[id(r)] = P(r).words
    for r in recs:
        if r.get("cat") in DEPTS:
            n[r["cat"]] += 1
            for w in words[id(r)]: votes[w][r["cat"]] += 1
    def guess(r):
        score, known, total = Counter(), 0, 0
        for w in words[id(r)]:
            v = votes.get(w); total += 1
            if not v or sum(v.values()) < 2: continue
            known += 1
            share = {d: c / n[d] for d, c in v.items()}
            s = sum(share.values())
            for d, x in share.items(): score[d] += (x / s) ** 2
        return score, (known / total if total else 0)
    code = defaultdict(lambda: [Counter(), 0, 0.0])
    for g in groups:                                          # a matched product tells its code's department for sure
        sure = next((r["cat"] for r in g if r.get("cat") in DEPTS), None)
        for r in g:
            if r.get("cat") in DEPTS: continue
            s, known = guess(r); c = code[r.get("cat")]
            c[1] += 1; c[2] += known
            if sure: c[0][sure] += 5
            for d, x in s.items(): c[0][d] += x
    for r in recs:
        if r.get("cat") in DEPTS: r["group"] = r["cat"]; continue
        if r.get("cat") == "lidl:NonFood" or r["store"] == "lidl" and TOOLS.search(r["name"]): r["group"] = ""; continue
        tally, count, known = code[r.get("cat")]
        s, k = guess(r)
        if r["store"] == "iki" and r.get("cat") and count >= 4:
            r["group"] = tally.most_common(1)[0][0] if tally and known / count >= 0.45 else ""
        else:
            r["group"] = s.most_common(1)[0][0] if s and k >= 0.5 else ""

def entry(r, name, day):
    e = {"p": r["price"]}
    if r.get("regular"): e["r"] = r["regular"]
    if r.get("loyalty"): e["c"] = r["loyalty"]
    if r.get("offer"): e["o"] = r["offer"]
    if r.get("unit_price"): e["u"] = r["unit_price"]
    if r.get("until"): e["t"] = r["until"]
    if r.get("dep"): e["d"] = r["dep"]
    if r.get("kg"): e["k"] = 1
    pre = LINK[r["store"]]
    e["l"] = r["url"][len(pre):] if r["url"].startswith(pre) else r["url"]
    if r["name"] != name: e["n"] = r["name"]
    if r["store"] == "iki" and r["last_seen"][:10] != day: e["s"] = r["last_seen"][:10]
    return e

def write(db, current, live, now, fixes=None):
    """Writes the files; returns counts plus "near" (close calls not matched) and "doubts" (sizes the shop's €/kg contradicts)."""
    today = now.date().isoformat()
    fixes = fixes or load_fixes()
    recs = [r for r in db["products"].values() if current(r) and key(r) not in fixes["hide"]]
    for r in recs: r.pop("group", None)
    lives = {id(r): v for r in recs for v in [live(r, today)]}
    groups = match(recs, fixes)
    near, doubts, weakest = match.near, match.doubts, match.weakest
    departments(recs, groups)
    files, matched, total = defaultdict(list), 0, 0
    for g, w in zip(groups, weakest):
        dept = next((r["group"] for s in ORDER for r in g if r["store"] == s and r["group"]), "")
        if not dept: continue
        for r in g: r["group"] = dept
        g.sort(key=lambda r: ORDER.index(r["store"]))
        name = max((r["name"] for r in g), key=lambda n: (sum(c.islower() for c in n) and "." not in n.split(",")[0], len(n)))
        files[dept].append([name, {r["store"]: entry(lives[id(r)], name, today) for r in g}] + ([1] if w is not None and w < SURE else []))
        matched += len(g) > 1; total += len(g)
    os.makedirs(OUT, exist_ok=True)
    meta = {"generated": now.strftime("%Y-%m-%d %H:%M"), "cats": [], "matched": matched, "products": total, "link": LINK,
            "shops": {s: {"count": sum(1 for r in recs if r["store"] == s and r.get("group")),
                          "day": ((db.get("runs", {}).get(s) or {}).get("start") or "")[:10]} for s in ORDER}}
    for d in DEPTS:
        rows = sorted(files[d], key=lambda x: (x[0].lower(), json.dumps(x[1], sort_keys=True)))
        with open(os.path.join(OUT, d + ".json"), "w", encoding="utf-8", newline="\n") as f:
            f.write("[\n" + ",\n".join(json.dumps(x, ensure_ascii=False, separators=(",", ":")) for x in rows) + "\n]\n")
        meta["cats"].append([d, len(rows), sum(1 for x in rows if len(x[1]) > 1)])
    with open(os.path.join(OUT, "index.json"), "w", encoding="utf-8", newline="\n") as f:
        json.dump(meta, f, ensure_ascii=False, indent=1)
    groceries = {id(r) for r in recs if r.get("group")}
    return {"products": total, "rows": sum(c[1] for c in meta["cats"]), "matched": matched,
            "near": [x for x in near if id(x[1]) in groceries and id(x[2]) in groceries],
            "doubts": [x for x in doubts if id(x[0]) in groceries]}
