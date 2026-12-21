"""A printable page of recipes in Lithuanian, for a native speaker to read and mark up: python tools/recipe_review.py

    python tools/recipe_review.py                      # every recipe added since commit 3747d63 (the treats and after)
    python tools/recipe_review.py --since <git ref>    # recipes added since another commit
    python tools/recipe_review.py --all                # every recipe

Writes recipe-review.html (not part of the site, not committed): open it in a browser and print, or send it as a file.
Each recipe shows its Lithuanian name, ingredients for one portion, steps and tip, with room for notes.
"""
import html
import json
import os
import subprocess
import sys

sys.path.insert(0, os.path.dirname(os.path.abspath(__file__)))
import recipes  # noqa: E402

ROOT = recipes.ROOT
OUT = os.path.join(ROOT, "recipe-review.html")


def ids_at(ref):
    """Recipe ids in site/planner-data.js at a git commit."""
    s = subprocess.run(["git", "show", f"{ref}:site/planner-data.js"], cwd=ROOT, capture_output=True, text=True, encoding="utf-8", check=True).stdout
    return {r["id"] for r in json.loads(s[s.index("{"): s.rindex("}") + 1])["recipes"]}


def qty(q, unit):
    if unit == "pcs":
        return f"{q:g} vnt."
    return (f"{q / 1000:g} {'kg' if unit == 'g' else 'l'}" if q >= 1000 else f"{q:g} {unit}").replace(".", ",")


def main():
    args = sys.argv[1:]
    data = recipes.load()
    items = {i["id"]: i for i in data["items"]}
    if "--all" in args:
        chosen = [r for r in data["recipes"] if not r.get("alias")]
        what = "visi receptai"
    else:
        ref = args[args.index("--since") + 1] if "--since" in args else "3747d63^"
        old = ids_at(ref)
        chosen = [r for r in data["recipes"] if r["id"] not in old and not r.get("alias")]
        what = "nauji receptai"
    e = html.escape
    meal = {"b": "pusryčiai", "l": "pietūs", "d": "vakarienė", "s": "užkandis", "t": "skanėstas"}
    cards = []
    for n, r in enumerate(chosen, 1):
        ing = "".join(f"<li>{e(items[k]['lt'])} – {qty(q, items[k]['unit'])}</li>" for k, q in r["ing"].items())
        st = "".join(f"<li>{e(x)}</li>" for x in r.get("steps_lt", []))
        tip = f"<p class=\"tip\"><b>Patarimas.</b> {e(r['tip_lt'])}</p>" if r.get("tip_lt") else ""
        cards.append(f"""<section class="rec"><h2>{n}. {e(r['lt'])}</h2>
<p class="meta">{', '.join(meal[s] for s in r['slots'])} · {r['time']} min · id: {e(r['id'])}</p>
<h3>Produktai 1 porcijai</h3><ul>{ing}</ul><h3>Gaminimas</h3><ol>{st}</ol>{tip}
<div class="notes">Pastabos:</div></section>""")
    page = f"""<!DOCTYPE html><html lang="lt"><head><meta charset="utf-8"><title>Septynios Dienos – receptų peržiūra</title>
<style>body{{font:15px/1.5 Georgia,serif;max-width:760px;margin:24px auto;padding:0 16px;color:#222}}h1{{font-size:24px}}
.rec{{border-top:2px solid #333;padding:10px 0 6px;break-inside:avoid}}h2{{font-size:19px;margin:6px 0 0}}h3{{font-size:14px;margin:10px 0 2px;text-transform:uppercase;letter-spacing:.04em}}
.meta{{color:#666;font-size:13px;margin:2px 0}}ul,ol{{margin:4px 0;padding-left:24px}}li{{margin:2px 0}}.tip{{background:#f6f1e2;padding:6px 10px}}
.notes{{border:1px dashed #999;min-height:70px;margin:10px 0 4px;padding:4px 8px;color:#888;font-size:13px}}
@media print{{body{{margin:0;font-size:12.5pt}}.rec{{page-break-inside:avoid}}}}</style></head><body>
<h1>Septynios Dienos: {what} ({len(chosen)})</h1>
<p>Prašome perskaityti kaip kalbos redaktorių: ar tekstas skamba natūraliai lietuviškai, ar aišku, ką daryti, ar nėra rašybos, skyrybos ar linksnių klaidų. Taisymus rašykite tiesiai ant lapo (laukelyje „Pastabos“) arba nurodykite recepto numerį ir žingsnį el. laiške. Produktų kiekiai – vienai suaugusiojo porcijai.</p>
{''.join(cards)}</body></html>"""
    open(OUT, "w", encoding="utf-8").write(page)
    print(f"{len(chosen)} recipes written to {os.path.relpath(OUT, ROOT)}")


if __name__ == "__main__":
    main()
