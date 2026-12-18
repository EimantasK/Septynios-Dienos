#!/usr/bin/env python3
"""Records what a person decided about products in product-fixes.json; the daily price run uses it.

A product is named by its key "shop|link", as prices-report.md and the visitors' reports give it.

    python product_fixes.py same  "maxima|https://…" "rimi|https://…"   # the same product: always on one row
    python product_fixes.py apart "maxima|https://…" "rimi|https://…"   # different products: never on one row
    python product_fixes.py size  "rimi|https://…" "330 ml"              # the name gives the pack size wrongly
    python product_fixes.py hide  "iki|https://…"                        # wrong data: leave it out everywhere
    python product_fixes.py undo  "iki|https://…"                        # forget every decision about a product
    python product_fixes.py reports pasiulymai-2026-12-20.json           # visitors' reports -> commands to run

Visitors report mistakes with "Klaida?" on /produktai. Their reports land in the site's suggestions inbox
(open https://7dienos.eimantask.com/?inbox, then "Atsisiųsti viską"). Reports are claims, not facts: check the
shop's page before running a command. Then commit product-fixes.json; the next price run applies it
(or run `python scrape_prices.py --offline` to see it at once).

Each decision also keeps a copy of the products as they were then (name, link, price, size) under "cases", taken from a
price-db.json in this folder. test_prices.py replays them, so a change to the matcher can't quietly undo a decision.
"""
import json, os, re, sys

FILE = os.path.join(os.path.dirname(os.path.abspath(__file__)), "product-fixes.json")
DB = os.path.join(os.path.dirname(os.path.abspath(__file__)), "price-db.json")
KEY = re.compile(r"^(maxima|rimi|iki|lidl)\|https?://\S+$")
SIZE = re.compile(r"^\d+(?:[.,]\d+)?\s*(?:kg|g|ml|cl|l|vnt)$|^\d+\s*[x×]\s*\d+(?:[.,]\d+)?\s*(?:kg|g|ml|cl|l)$", re.I)

def load():
    try: f = json.load(open(FILE, encoding="utf-8"))
    except OSError: f = {}
    for k, v in (("same", []), ("apart", []), ("hide", []), ("size", {}), ("cases", {})): f.setdefault(k, v)
    return f

def snapshot(f, keys):
    """Keep the products of a decision as they are now, for test_prices.py."""
    try: db = json.load(open(DB, encoding="utf-8"))["products"]
    except (OSError, ValueError, KeyError):
        print("(no price-db.json here: the decision is saved, but without a test case)"); return
    for k in keys:
        r = db.get(k)
        if r: f["cases"][k] = {x: r[x] for x in ("store", "url", "name", "price", "unit_price", "kg") if r.get(x) is not None}

def save(f):
    f["same"].sort(); f["apart"].sort(); f["hide"].sort()
    used = {k for p in f["same"] + f["apart"] for k in p} | set(f["hide"]) | set(f["size"])
    f["cases"] = {k: v for k, v in f["cases"].items() if k in used}              # a forgotten decision takes its case along
    with open(FILE, "w", encoding="utf-8", newline="\n") as out:
        json.dump({k: f[k] for k in ("same", "apart", "hide", "size", "cases")}, out, ensure_ascii=False, indent=1, sort_keys=True)
        out.write("\n")

def need_key(k):
    if not KEY.match(k): sys.exit(f"not a product key: {k!r} (expected \"shop|https://…\" as in prices-report.md)")
    return k

def pair(f, kind, a, b):
    a, b = need_key(a), need_key(b)
    if a.split("|")[0] == b.split("|")[0]: sys.exit("both products are from the same shop: one row holds one product per shop")
    p, other = sorted([a, b]), "apart" if kind == "same" else "same"
    f[other] = [x for x in f[other] if sorted(x) != p]
    if p not in [sorted(x) for x in f[kind]]: f[kind].append(p)
    return f"{kind}: {a}  ↔  {b}"

def reports(path):
    """The inbox export -> one block per product report, with the command that would fix it."""
    msgs = json.load(open(path, encoding="utf-8"))
    n = 0
    for m in msgs:
        line = next((l for l in (m.get("body") or "").splitlines() if l.startswith("#fix ")), None)
        if not line: continue
        try: r = json.loads(line[5:])
        except ValueError: continue
        keys = [k for k in r.get("shops", []) if KEY.match(str(k))]
        row = [k for k in r.get("row", []) if KEY.match(str(k))]
        if not keys: continue
        n += 1
        print(f"\n[{m.get('at', '')[:16]}] {r.get('name', '')[:90]}\n  problem: {r.get('kind')}" + (f"; note: {r['note']!r}" if r.get("note") else ""))
        for k in keys: print(f"  {k}")
        if r.get("kind") == "same":
            for k in keys:
                for o in row:
                    if o != k and o.split("|")[0] != k.split("|")[0]: print(f'  python product_fixes.py apart "{k}" "{o}"')
        elif r.get("kind") == "size":
            sz = re.search(r"\d+(?:[.,]\d+)?\s*(?:kg|g|ml|cl|l|vnt)\b", r.get("note", ""), re.I)
            for k in keys: print(f'  python product_fixes.py size "{k}" "{sz.group(0) if sz else "<the real size, e.g. 330 ml>"}"')
        elif r.get("kind") == "price":
            print("  Open the shop's page: the next daily read usually fixes a changed price. If the shop's own data is wrong:")
            for k in keys: print(f'  python product_fixes.py hide "{k}"')
        else:
            print("  Read the note; there is no command for this kind of report.")
    print(f"\n{n} product report(s) in {path}." if n else f"No product reports in {path}.")

def main(argv):
    if len(argv) < 2 or argv[0] not in ("same", "apart", "size", "hide", "undo", "reports"): sys.exit(__doc__)
    cmd, args = argv[0], argv[1:]
    if cmd == "reports": return reports(args[0])
    f = load()
    if cmd in ("same", "apart"):
        if len(args) != 2: sys.exit(f"{cmd} needs two product keys")
        said = pair(f, cmd, *args); snapshot(f, args)
    elif cmd == "size":
        if len(args) != 2 or not SIZE.match(args[1].strip()): sys.exit('size needs a product key and a size such as "330 ml", "1 kg" or "6 x 1.5 l"')
        f["size"][need_key(args[0])] = args[1].strip(); said = f"size: {args[0]} = {args[1].strip()}"; snapshot(f, args[:1])
    elif cmd == "hide":
        k = need_key(args[0])
        if k not in f["hide"]: f["hide"].append(k)
        said = f"hidden: {k}"; snapshot(f, [k])
    else:
        k = args[0]
        f["same"] = [p for p in f["same"] if k not in p]; f["apart"] = [p for p in f["apart"] if k not in p]
        f["hide"] = [x for x in f["hide"] if x != k]; f["size"].pop(k, None); said = f"forgot every decision about {k}"
    save(f)
    print(said + "\nSaved in product-fixes.json: commit it, or run `python scrape_prices.py --offline` to apply it now.")

if __name__ == "__main__":
    try: sys.stdout.reconfigure(encoding="utf-8")
    except Exception: pass
    main(sys.argv[1:])
