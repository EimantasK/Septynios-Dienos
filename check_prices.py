"""Health check for the daily scrape. Compares the new site/prices.js with the previous one and
exits with an error (so GitHub emails the repo owner) when a shop's coverage drops sharply.
A sharp drop is also written into this run's entry of the price collection log (price_log.py).

    python check_prices.py OLD_prices.js NEW_prices.js
"""
import json, sys

def load(path):
    try:
        t = open(path, encoding="utf-8").read()
        return json.loads(t[t.index("{"):t.rindex("}") + 1])["meta"]
    except (OSError, ValueError, KeyError):
        return None

old, new = load(sys.argv[1]), load(sys.argv[2])
if not new:
    sys.exit("::error::New prices.js is missing or broken")
problems, drops = [], {}
for store, m in new.get("stores", {}).items():
    found = m.get("found", 0)
    before = ((old or {}).get("stores", {}).get(store) or {}).get("found")
    if m.get("error"):                                     # its listing broke off or shrank: yesterday's prices are still shown
        problems.append(f"{store}: today's prices could not be read completely; the last complete ones stay on the site ({found} items found)")
    if store != "lidl" and before and before >= 3 and found < before * 0.7:   # each shop against its own previous count
        problems.append(f"{store}: items found dropped from {before} to {found}")
        drops[store] = before
for p in problems:
    print(f"::error::{p}")
if drops:
    try:
        import price_log
        price_log.note_drops(drops)
    except Exception as e:                                 # the alarm above matters more than the log
        print(f"(price-log.json was not updated: {e})")
if problems:
    sys.exit("A shop's prices need a look: its website may have changed. See the report above.")
print("Coverage OK:", ", ".join(f"{s} {m.get('found')}" for s, m in new.get("stores", {}).items()))
