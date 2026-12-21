"""Read and write the recipe data, keeping both files exactly as they are formatted.

The planner's data is in two files, so a first visit downloads only what a plan needs:
- site/planner-data.js: ingredients (with the shops' search words), recipes (meals, ingredients, time, equipment)
  and the Christmas menus. Loaded by every page view of the planner and read by scrape_prices.py.
- site/recipe-texts.js: each recipe's steps and tip in English and Lithuanian. The planner loads it the first time
  someone opens a recipe (and after making a plan, so recipes also open offline).

    from tools.recipes import load, save
    data = load()              # recipes come back with their steps and tips merged in
    data["recipes"].append({...})
    save(data)                 # writes both files

python tools/recipes.py checks that both files load and prints how many recipes each meal has.
"""
import json
import os

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
DATA = os.path.join(ROOT, "site", "planner-data.js")
TEXTS = os.path.join(ROOT, "site", "recipe-texts.js")
TEXT_KEYS = ("steps", "steps_lt", "tip", "tip_lt")
TEXTS_HEAD = """// Steps and tips of every recipe in site/planner-data.js, in English and Lithuanian.
// The planner loads this file only when a recipe is opened. Must stay valid JSON after the '='.
// Edit it with tools/recipes.py, or by hand: every recipe id needs "steps" and "steps_lt" with the same number of steps.
window.RECIPE_TEXTS = """


def _read(path):
    s = open(path, encoding="utf-8", newline="").read()
    a, b = s.index("{"), s.rindex("}") + 1
    return s[:a], json.loads(s[a:b]), s[b:]


def load():
    """The planner data with each recipe's texts merged in (as one dict)."""
    _, data, _ = _read(DATA)
    texts = _read(TEXTS)[1] if os.path.exists(TEXTS) else {}
    for r in data["recipes"]:
        r.update(texts.get(r["id"], {}))
    return data


def save(data):
    """Writes planner-data.js (without texts) and recipe-texts.js (texts only, in recipe order)."""
    head, _, tail = _read(DATA)
    texts, recipes = {}, []
    for r in data["recipes"]:
        texts[r["id"]] = {k: r[k] for k in TEXT_KEYS if r.get(k)}
        recipes.append({k: v for k, v in r.items() if k not in TEXT_KEYS})
    out = dict(data, recipes=recipes)
    open(DATA, "w", encoding="utf-8", newline="").write(head + json.dumps(out, ensure_ascii=False, indent=1) + tail)
    open(TEXTS, "w", encoding="utf-8", newline="").write(TEXTS_HEAD + json.dumps(texts, ensure_ascii=False, indent=1) + ";\n")


if __name__ == "__main__":
    d = load()
    meals = {"b": "breakfasts", "l": "lunches", "d": "dinners", "s": "snacks", "t": "treats"}
    print(f"{len(d['items'])} ingredients, {len(d['recipes'])} recipes: "
          + ", ".join(f"{sum(k in r['slots'] for r in d['recipes'])} {v}" for k, v in meals.items()))
