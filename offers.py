"""Offers as the till counts them.

A product's price fields mean:
    price     what anyone pays for one
    regular   the crossed-out price, when `price` is reduced
    loyalty   the price for one with the shop's card
    offer     a multi-buy deal, one of
                {"n": 2, "t": 4.99}   every 2 packs together cost 4.99 ("2 už 4,99 €", "2 už 1 kainą")
                {"n": 2, "e": 1.56}   from 2 packs on, each costs 1.56 ("2 ar daugiau su -20 %")
              plus "c": 1 when the shop's card is needed and "x": the shop's own wording

till() is the single definition of what a number of packs costs. site/app-core.js has the same function
(tillCost); test_prices.py checks both against the same examples.
"""
import re

NUM = r"(\d+(?:[.,]\d+)?)"
def _f(s): return float(s.replace(",", "."))

def parse_offer(text, price, card=False, label_price=None):
    """The shop's badge text -> offer, None (no multi-buy deal in it) or "?" (a deal we can't read)."""
    t = re.sub(r"\s+", " ", (text or "").replace("\u00a0", " ")).strip()
    if not t or not price:
        return None
    low = t.lower().replace("–", "-").replace("−", "-")
    o = None
    m = re.search(rf"(\d+)\s*už\s*(\d+)\s*kain", low)                       # 3 už 2 kainą
    if m:
        n, pay = int(m.group(1)), int(m.group(2))
        o = {"n": n, "t": round(pay * price, 2)} if n > pay > 0 else "?"
    if o is None and (m := re.search(r"\b(\d)\s*\+\s*(\d)\b", low)):          # 1+1, 2+1
        a, b = int(m.group(1)), int(m.group(2))
        o = {"n": a + b, "t": round(a * price, 2)} if a and b else "?"
    if o is None and (m := re.search(rf"(\d+)\s*už\s*{NUM}\s*(?:€|eur)", low)):  # 2 už 4,99 €
        o = {"n": int(m.group(1)), "t": _f(m.group(2))}
    if o is None and (m := re.search(r"(\d+)\s*(?:ar|ir) daugiau", low)):      # 2 ar daugiau su -20 %
        n = int(m.group(1))
        pct = re.search(rf"-\s*{NUM}\s*%", low)
        if label_price: o = {"n": n, "e": label_price}                       # the label prints the price of each
        elif pct: o = {"n": n, "e": round(price * (1 - _f(pct.group(1)) / 100) + 1e-9, 2)}
        else: o = "?"
    if o is None and (m := re.search(r"pirk (\d+) už", low)):                  # Rimi: the label prints the price of all
        o = {"n": int(m.group(1)), "t": label_price} if label_price else "?"
    if o is None and (m := re.search(rf"antr\w*.{{0,25}}?-\s*{NUM}\s*%", low)):  # antra prekė -50 %
        o = {"n": 2, "t": round(price * (2 - _f(m.group(1)) / 100), 2)}
    if o is None:
        return "?" if re.search(r"\d+\s*už|pirk|daugiau|antr|dovan", low) else None
    if o == "?":
        return o
    each = o["t"] / o["n"] if "t" in o else o["e"]
    if o["n"] < 2 or not 0.1 * price < each < price - 0.004:                 # no saving, or too good to be read correctly
        return None if o["n"] >= 2 and abs(each - price) <= 0.004 else "?"
    if card: o["c"] = 1
    o["x"] = re.sub(r"\s*Visos pasiūlymo prekės\s*", "", t)[:60]
    euro = lambda v: f"{v:.2f}".replace(".", ",") + " €"
    if "pirk" in low and "t" in o: o["x"] = f"{o['n']} už {euro(o['t'])}"       # the shop's badge and price are separate: join them
    elif label_price and "e" in o: o["x"] = f"{o['n']} ir daugiau – po {euro(o['e'])}"
    return o

def till(q, price, loyalty=None, offer=None, card=False):
    """Cheapest total for q packs: multi-buy bundles first, the rest at the single (or card) price."""
    one = min(price, loyalty) if card and loyalty else price
    if not offer or (offer.get("c") and not card) or q < offer["n"]:
        return round(q * one, 2)
    if "e" in offer:
        return round(q * min(one, offer["e"]), 2)
    k, rest = divmod(q, offer["n"])
    return round(min(q * one, k * offer["t"] + rest * one), 2)
