"""Which products of different shops are the same thing?

The shops publish no barcodes, so it is worked out from the names. Two products match only when
  - the brand is the same (shops write brands in CAPITALS),
  - the size is the same, and so are the fat %, pack count and other numbers when both names give them,
  - every telling word (flavour, variety, …) of one name is found in the other; words are compared by their
    stem, shops' abbreviations ("griet., sv.") and English/Lithuanian pairs (sour cream = grietinė) count,
  - and each is clearly the other's best match (a tie between two flavours is no match).
When in doubt there is no match: a missing pair is harmless, a wrong one shows a wrong comparison.
"""
import math, re, unicodedata
from collections import Counter, defaultdict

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

class P:
    __slots__ = ("rec", "store", "size", "pct", "nums", "brand", "words", "abbr", "loose")
    def __init__(self, rec):
        n = re.sub(r"\s+", " ", rec["name"].replace("\u00a0", " "))
        self.rec, self.store, self.loose = rec, rec["store"], bool(rec.get("kg"))
        amount = {}
        for m in UNITS.finditer(n):
            v, u = float(m.group(2).replace(",", ".")), m.group(3).lower()
            if u == "g": v, u = v / 1000, "kg"
            if u in ("ml", "cl"): v, u = v / (1000 if u == "ml" else 100), "l"
            if m.group(1) and u != "vnt": v *= int(m.group(1)); amount.setdefault("x", int(m.group(1)))
            amount.setdefault(u, round(v, 4))
        self.size = amount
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

def score(a, b, idf):
    """0…1: how much of what the two names say agrees. 0 when something contradicts."""
    if not (a.brand & b.brand) or not same_amount(a, b): return 0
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
def match(records):
    """records -> list of groups (lists of records, at most one per shop)."""
    ps = [P(r) for r in records]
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
                key = (id(a), id(b)) if id(a) < id(b) else (id(b), id(a))
                if key in done: continue
                done.add(key)
                s = score(a, b, idf)
                if s >= 0.5:
                    best[(id(a), b.store)].append((s, b)); best[(id(b), a.store)].append((s, a))
    for v in best.values(): v.sort(key=lambda x: -x[0])
    def clear(p, store, q):
        v = best[(id(p), store)]
        return v[0][1] is q and v[0][0] >= NEED and (len(v) < 2 or v[0][0] - v[1][0] >= LEAD)
    pairs = []
    byid = {id(p): p for p in ps}
    for (pid, store), v in best.items():
        a, (s, b) = byid[pid], v[0]
        if a.store < b.store and clear(a, b.store, b) and clear(b, a.store, a): pairs.append((s, a, b))
    group = {id(p): [p] for p in ps}
    for s, a, b in sorted(pairs, key=lambda x: -x[0]):
        ga, gb = group[id(a)], group[id(b)]
        if ga is gb or {p.store for p in ga} & {p.store for p in gb}: continue
        if any(x.store != y.store and score(x, y, idf) < 0.55 for x in ga for y in gb): continue   # all members must agree
        ga += gb
        for p in gb: group[id(p)] = ga
    seen, out = set(), []
    for p in ps:
        g = group[id(p)]
        if id(g) not in seen: seen.add(id(g)); out.append([x.rec for x in g])
    return out
