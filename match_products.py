"""Which products of different shops are the same thing?

The shops publish no barcodes, so it is worked out from the names. Two products match only when
  - the brand is the same (shops write brands in CAPITALS),
  - the size is the same, and so are the fat %, pack count and other numbers when both names give them,
  - every telling word (flavour, variety, …) of one name is found in the other; words are compared by their
    stem, shops' abbreviations ("griet., sv.") and English/Lithuanian pairs (sour cream = grietinė) count,
  - and each is clearly the other's best match (a tie between two flavours is no match).
When in doubt there is no match: a missing pair is harmless, a wrong one shows a wrong comparison.

A size that disagrees with the shop's own price per kg / litre is not trusted, so such a product is not matched
(it is listed in prices-report.md). product-fixes.json (product_fixes.py) holds what a person decided:
pairs that are / are not the same product, products to leave out, and sizes the name gives wrongly.
"""
import json, math, os, re, unicodedata
from collections import Counter, defaultdict

FIXES_FILE = os.path.join(os.path.dirname(os.path.abspath(__file__)), "product-fixes.json")
def key(rec): return f"{rec['store']}|{rec.get('url', rec['name'])}"
def load_fixes(path=FIXES_FILE):
    """{"same": [[key, key]], "apart": [[key, key]], "hide": [key], "size": {key: "330 ml"}} with key = "shop|product link"."""
    try: f = json.load(open(path, encoding="utf-8"))
    except (OSError, ValueError): f = {}
    return {"same": [p for p in f.get("same", []) if len(p) == 2], "apart": {frozenset(p) for p in f.get("apart", []) if len(p) == 2},
            "hide": set(f.get("hide", [])), "size": dict(f.get("size", {}))}
NO_FIXES = {"same": [], "apart": set(), "hide": set(), "size": {}}

def fold(s):
    return "".join(c for c in unicodedata.normalize("NFKD", (s or "").lower()) if not unicodedata.combining(c))

NOT_BRAND = {"uht", "uat", "bbq", "xxl", "bio", "eko", "eco", "nauja", "naujiena", "kg", "ml", "vnt", "gmo", "pet", "spf", "usb", "led", "asc", "msc",
             "dha", "aaa", "max", "mini", "xl", "extra", "premium", "classic", "original", "light", "zero", "ipa", "ii", "iii", "men", "women", "ean", "and", "the", "with", "ekstra", "super", "ultra", "special", "gold", "fresh", "sensitive", "active",
             "naminis", "naminiai", "naujas", "color", "white", "black", "free", "baby", "kids", "soft", "strong", "fruit", "cream", "milk", "energy"}
def brand_words(name):
    out = []
    for w in re.findall(r"[^\W\d_]+", name or ""):
        if len(w) >= 3 and w.isupper():
            f = fold(w)
            if f not in NOT_BRAND: out.append(f)
    return out

# the same word in the other language or another spelling -> one form
SAME = {}
for group in """grietin sour cream kremin krem|svogun onion|suri cheese syr|paprik pepper|sonin bacon|bbq barbecue barbekiu|drusk salt salted sudyt|acto actas actu vinegar
original klasikin classic klassik|sokolad chocolate choco|vanil vanilla|brask strawberry|aviet raspberry raspberries|vysn cherry|melyn blueberry|apelsin orange
citrin lemon|obuol apple|persik peach|banan banana|medaus medu honey|riesut nut|lazdyn hazelnut|migdol almond|pistacij pistachio|kokos coconut
karamel caramel|mangu mango|ananas pineapple|arbuz watermelon|mėt met mint|pien milk|juodas juodasis juod dark black|balt white|raudon red|zali green
cesnak garlic|pomidor tomato|grybu gryb mushroom|vistien chicken|jautien beef|kiaulien pork|krevec shrimp prawn|zol herb|astr hot spicy cili chilli chili
malt ground|pupel bean beans|tirpi instant|be without|jogurt yogurt yoghurt|gerim drink|tamsu dark|kavos kava coffee|arbat tea|ledin ice|vaisi fruit|uog berr|pico pizza|krab crab|kecup ketchup|kepsn steak|pikant spic|duon bread|zuvi fish|tuna tunas|lasis salmon|ryzi rice|aviz oat oats|kukur corn""".replace("\n", "|").split("|"):
    ws = [fold(w) for w in group.split()]
    for w in ws: SAME[w] = ws[0]
def stem(w):
    for n in range(len(w), 2, -1):
        if w[:n] in SAME and (n >= 4 or n == len(w)): return SAME[w[:n]]
    return w[:6] if len(w) > 6 else (w[:-1] if len(w) == 5 else w)

# words that say what kind of thing it is, or nothing at all: never decide on their own
FILLER = {fold(w) for w in """su ir be iš į ar the and of with skonio skon sk naujas nauja naujiena kl klase rūšies rūš aukščiausios aukšč lietuviškas lietuviška
prekė pakuotė pak dėžutė skardinė but butelis stiklainis maišelis tetra kartu apie rieb riebumo s m įv asort asorti asortimentas šviežias šviežia šviežias šaldytas šaldyta
šald uht uat pasterizuotas past gaminys produktas užkandis sūrus traškus gėrimas gėr gaivusis gaivinantis gazuotas gaz negazuotas traškučiai trašk bulvių bulvinis skanėstas
sausainiai saus saldainiai sald batonėlis baton glaistytas glaist sūrelis varškės""".split()}
# a variety of its own: both names must say it, or neither
VARIETY = {stem(fold(w)) for w in """zero light lite diet max be laktozės nealkoholinis nealkoholinė kofeino cukraus eko ekologiškas ekologiška bio organic mini maxi vaikiškas
kids junior veganiškas vegan augalinis augalinė pilno grūdo tamsus sugar free decaf strong intense gold double dvigubas aštrus aštri hot spicy rūkytas rūkyta sūdytas nesūdytas""".split()}
UNITS = re.compile(r"(?:(\d+)\s*(?:vnt\.?)?\s*[x×*]\s*)?(\d+(?:[.,]\d+)?)\s*(kg|g|ml|cl|l|vnt)\b", re.I)

def size_doubt(rec, size, every):
    """The shop's own price per kg / litre says the pack is clearly another size than the name (a multipack, a
    misread name): the size the shop's price per unit implies (e.g. "500 g"), else None. A somewhat smaller
    implied size is the drained weight of fish in oil or pickles, not an error."""
    up = rec.get("unit_price")
    if not up or up[1] not in ("kg", "l") or not up[0] or up[1] not in size: return None
    prices = [rec[k] for k in ("price", "regular", "loyalty") if rec.get(k)]
    for x, op, y, u in re.findall(r"(\d+(?:[.,]\d+)?)\s*([/+])\s*(\d+(?:[.,]\d+)?)\s*(g|ml)\b", rec["name"], re.I):   # "680 / 340 g", "200+100 ml"
        x, y = float(x.replace(",", ".")) / 1000, float(y.replace(",", ".")) / 1000
        every = every + [("kg" if u.lower() == "g" else "l", v) for v in ((x, y) if op == "/" else (x + y,))]
    if any(0.4 <= p / v / up[0] <= 1.8 for u, v in every if u == up[1] and v for p in prices): return None
    real = rec.get("price", 0) / up[0]
    return f"{real * 1000:.0f} {'g' if up[1] == 'kg' else 'ml'}" if real < 1 else f"{real:.2f} {up[1]}"

class P:
    __slots__ = ("rec", "store", "size", "pct", "nums", "brand", "words", "abbr", "loose", "doubt")
    def __init__(self, rec, size_text=None):
        n = re.sub(r"\s+", " ", rec["name"].replace("\u00a0", " "))
        self.rec, self.store, self.loose, self.doubt = rec, rec["store"], bool(rec.get("kg")), None
        amount, every = {}, []
        for m in UNITS.finditer(size_text or n):
            v, u = float(m.group(2).replace(",", ".")), m.group(3).lower()
            if u == "g": v, u = v / 1000, "kg"
            if u in ("ml", "cl"): v, u = v / (1000 if u == "ml" else 100), "l"
            if m.group(1) and u != "vnt": v *= int(m.group(1)); amount.setdefault("x", int(m.group(1)))
            amount.setdefault(u, round(v, 4)); every.append((u, v))
        self.size = amount
        if not size_text and not self.loose: self.doubt = size_doubt(rec, amount, every)
        if self.doubt: self.size = {}                                         # a size we can't trust matches nothing
        self.pct = {float(x.replace(",", ".")) for x in re.findall(r"(\d+(?:[.,]\d+)?)\s*%", n)}
        rest = re.sub(r"\d+(?:[.,]\d+)?\s*%", " ", UNITS.sub(" ", n))
        self.nums = set(re.findall(r"(?<![\w,.])\d+(?![\w,.%])", rest))
        self.brand = set(brand_words(n))
        self.words, self.abbr = set(), set()
        for w, dot in re.findall(r"([^\W\d_]+)(\.?)", rest):
            f = fold(w)
            if f in FILLER or len(f) < 2: continue
            if dot and len(f) <= 6 and not w.isupper(): self.abbr.add(f)
            else: self.words.add(stem(f))

def same_amount(a, b):
    if a.loose or b.loose: return False
    common = [u for u in ("kg", "l", "vnt") if u in a.size and u in b.size]
    if not common: return False
    if a.size.get("x", 1) != b.size.get("x", 1) and "x" in a.size and "x" in b.size: return False
    return all(abs(a.size[u] - b.size[u]) <= 0.011 * max(a.size[u], b.size[u]) for u in common)

def has(w, other):
    return w in other.words or any(w.startswith(x) or x.startswith(w) for x in other.abbr) \
        or len(w) >= 4 and any(o.startswith(w) or w.startswith(o) for o in other.words if len(o) >= 4)

FIZZ = re.compile(r"(?<![a-z])(ne)?gaz(?:uot|\.)", re.I)
def fizz(name):
    """True = sparkling, False = still, None = not said."""
    m = FIZZ.search(fold(name))
    return None if not m else not m.group(1)

def score(a, b, idf):
    """0…1: how much of what the two names say agrees. 0 when something contradicts."""
    if not (a.brand & b.brand) or not same_amount(a, b): return 0
    fa, fb = fizz(a.rec["name"]), fizz(b.rec["name"])
    if fa is not None and fb is not None and fa != fb: return 0               # still and sparkling water
    if a.pct and b.pct and not any(abs(x - y) <= (0.5 if x >= 10 else 0.05) for x in a.pct for y in b.pct): return 0
    if a.nums and b.nums and not (a.nums & b.nums): return 0
    va, vb = {w for w in a.words if w in VARIETY}, {w for w in b.words if w in VARIETY}
    va |= {v for x in a.abbr if len(x) >= 3 for v in VARIETY if len(v) >= 5 and v.startswith(x)}     # "rūk." = smoked
    vb |= {v for x in b.abbr if len(x) >= 3 for v in VARIETY if len(v) >= 5 and v.startswith(x)}
    if any(not has(w, b) for w in va) or any(not has(w, a) for w in vb): return 0
    miss_a = [idf(w) for w in a.words if not has(w, b)] + [idf(stem(x)) for x in a.abbr if not (any(w.startswith(x) or x.startswith(w) for w in b.words | b.abbr) or stem(x) in b.words)]
    miss_b = [idf(w) for w in b.words if not has(w, a)] + [idf(stem(x)) for x in b.abbr if not (any(w.startswith(x) or x.startswith(w) for w in a.words | a.abbr) or stem(x) in a.words)]
    hit = sum(idf(w) for w in a.words if has(w, b)) + sum(idf(w) for w in b.words if has(w, a))
    total = hit + sum(miss_a) + sum(miss_b)
    s = hit / total if total else 0
    if miss_a and miss_b: s -= 0.12                                           # each says something the other doesn't: two varieties?
    if ("x" in a.size) != ("x" in b.size): s -= 0.08                          # "3 x 80 g" and "240 g"
    pa, pb = a.rec.get("price"), b.rec.get("price")
    if pa and pb and max(pa, pb) > 3 * min(pa, pb): return 0
    return max(0, s)

NEED, LEAD = 0.72, 0.06
NEAR = 0.6                                                                    # close calls listed for a person to decide
def match(records, fixes=None):
    """records -> list of groups (lists of records, at most one per shop).
    match.near: close calls that were not matched [(score, rec, rec)]; match.doubts: [(rec, size the shop's €/kg implies)];
    match.weakest: for each group, the lowest score that joined it (9 = a person said so; None for a single product)."""
    fx = fixes or NO_FIXES
    keys = {id(r): key(r) for r in records}
    ps = [P(r, fx["size"].get(keys[id(r)])) for r in records]
    apart = lambda a, b: frozenset((keys[id(a.rec)], keys[id(b.rec)])) in fx["apart"]
    match.doubts = [(p.rec, p.doubt) for p in ps if p.doubt]
    df = Counter(w for p in ps for w in p.words)
    n = max(1, len(ps))
    top = math.log(n)
    idf = lambda w: max(0.15, math.log(n / (1 + df.get(w, 0))) / top)
    block = defaultdict(list)
    for p in ps:
        for b in p.brand:
            for u in ("kg", "l", "vnt"):
                if u in p.size: block[(b, u, round(p.size[u], 2))].append(p)
    best = defaultdict(list)                                                  # (product, shop) -> [(score, other)]
    done = set()
    for members in block.values():
        if len(members) > 400: continue
        for i, a in enumerate(members):
            for b in members[i + 1:]:
                if a.store == b.store: continue
                k = (id(a), id(b)) if id(a) < id(b) else (id(b), id(a))
                if k in done: continue
                done.add(k)
                s = 0 if apart(a, b) else score(a, b, idf)
                if s >= 0.5:
                    best[(id(a), b.store)].append((s, b)); best[(id(b), a.store)].append((s, a))
    for v in best.values(): v.sort(key=lambda x: -x[0])
    def exact(p, q):                                                          # share of words that agree in full, not by their start
        a, b = {fold(w) for w in re.findall(r"[^\W\d_]{3,}", p.rec["name"])}, {fold(w) for w in re.findall(r"[^\W\d_]{3,}", q.rec["name"])}
        return len(a & b) / max(1, len(a | b))
    def choice(p, store):
        """p's clear best match in the shop, or None."""
        v = best[(id(p), store)]
        if not v or v[0][0] < NEED: return None
        if len(v) < 2 or v[0][0] - v[1][0] >= LEAD: return v[0][1]
        if v[0][0] < 0.95: return None                                        # a tie between close calls stays unmatched
        tied = sorted((x[1] for x in v if v[0][0] - x[0] < LEAD), key=lambda q: -exact(p, q))   # a tie of near-perfect ones:
        return tied[0] if exact(p, tied[0]) - exact(p, tied[1]) >= 0.15 else None             # the one whose words agree in full wins
    pairs, near = [], []
    byid = {id(p): p for p in ps}
    for (pid, store), v in best.items():
        a = byid[pid]
        if a.store >= store: continue
        b = choice(a, store)
        if b is not None and choice(b, a.store) is a: pairs.append((next(s for s, x in v if x is b), a, b))
        elif v[0][0] >= NEAR and best[(id(v[0][1]), a.store)][0][1] is a: near.append((v[0][0], a, v[0][1]))
    bykey = {k: p for p in ps for k in [keys[id(p.rec)]]}
    forced = [(bykey[x], bykey[y]) for x, y in fx["same"] if x in bykey and y in bykey and bykey[x].store != bykey[y].store]
    group = {id(p): [p] for p in ps}
    weak = {}                                                                 # id(group) -> lowest score that joined it
    for s, a, b in [(9, a, b) for a, b in forced] + sorted(pairs, key=lambda x: -x[0]):
        ga, gb = group[id(a)], group[id(b)]
        if ga is gb or {p.store for p in ga} & {p.store for p in gb}: continue
        if any(apart(x, y) for x in ga for y in gb): continue
        if s < 9 and any(x.store != y.store and score(x, y, idf) < 0.55 for x in ga for y in gb): continue   # all members must agree
        weak[id(ga)] = min(weak.get(id(ga), 9), weak.get(id(gb), 9), s)
        ga += gb
        for p in gb: group[id(p)] = ga
    match.near = sorted(((s, a.rec, b.rec) for s, a, b in near if group[id(a)] is not group[id(b)]), key=lambda x: -x[0])
    seen, out = set(), []
    match.weakest = []
    for p in ps:
        g = group[id(p)]
        if id(g) not in seen: seen.add(id(g)); out.append([x.rec for x in g]); match.weakest.append(weak.get(id(g)) if len(g) > 1 else None)
    return out
match.near, match.doubts, match.weakest = [], [], []
# A row joined with a lower score is marked "similar" on /produktai: matched on brand and size, but the names differ more
# than shortenings explain (most rows under it are still the same product; about 1 matched row in 10 gets the mark).
SURE = 0.78
