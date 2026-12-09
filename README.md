# Septynios Dienos

A budget meal planner for Lithuanian grocery shops (Maxima, Rimi, IKI, Lidl, Norfa),
with real shop prices checked every day. Live at https://7dienos.eimantask.com and
https://septynios-dienos.eimantask.com (and the same names on eimantask.lt).

## What's where

| Path | What it is |
|---|---|
| `site/` | The website, served as-is by Cloudflare Pages (no build step) |
| `site/index.html` | The whole app: layout, code and all on-screen text (English + Lithuanian) |
| `site/planner-data.js` | Ingredients (with shop search keywords), recipes, Christmas menus |
| `site/prices.js` | Today's prices, written by the scraper – don't edit by hand |
| `scrape_prices.py` | The price scraper (Python standard library only) |
| `prices-report.md` | Every match per shop, and the ones worth checking |
| `.github/workflows/scrape.yml` | Runs the scraper every morning and publishes the prices |
| `corrections.json` | (optional) Matches you confirmed/rejected – download it from the app at `?admin` |

The price database with each product's history (`price-db.json`) is kept on the `data`
branch, not on `main`.

## Settings in `site/index.html`

- `SUPPORT_URL` – donation link (Ko-fi etc.); empty hides the button
- `FEEDBACK_EMAIL` / `FEEDBACK_GITHUB` – where translation and recipe suggestions go

## Running locally

    git fetch origin data && git show origin/data:price-db.json > price-db.json   # latest database
    python -m http.server 8765 -d site      # then open http://localhost:8765
    python scrape_prices.py --offline       # re-match after editing keywords (instant)
    python scrape_prices.py                 # full scrape (~15–25 min)

## Fixing a wrong price match

1. Open the site with `?admin` (or locally), press "No, find another" on the wrong match.
2. Download `corrections.json` from the shopping list and commit it to the repo root.
3. The next daily run uses it. Or tighten the item's `search` keywords in `site/planner-data.js`.
