# Septynios Dienos

A budget meal planner for Lithuanian grocery shops (Maxima, Rimi, IKI, Lidl, Norfa),
with real shop prices checked every day. Live at https://7dienos.eimantask.com and
https://septynios-dienos.eimantask.com (and the same names on eimantask.lt).

## What's where

| Path | What it is |
|---|---|
| `site/` | The website, served as-is by Cloudflare (no build step) |
| `worker.js` | Tiny front door: redirects http:// and the second domain to https://7dienos.eimantask.com, adds security headers and caching |
| `site/index.html` | The whole app: layout, code and all on-screen text (English + Lithuanian) |
| `site/planner-data.js` | Ingredients (with shop search keywords), recipes, Christmas menus |
| `site/prices.js` | Today's prices, written by the scraper – don't edit by hand |
| `site/icons.js`, `site/qr.js` | The SVG icon set and the QR code generator |
| `site/receptai/`, `site/sitemap.xml` | One page per recipe for search engines – made by `build_pages.py`, don't edit by hand |
| `build_pages.py` | Builds the recipe pages and sitemap (run after changing recipes; the daily workflow also runs it) |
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

## Visitor stats

Cloudflare Web Analytics (free, no cookies): in the Cloudflare dashboard open **Analytics & Logs → Web Analytics**
and add the site. If it gives you a JS snippet instead of enabling it automatically, copy the token into
`CF_ANALYTICS_TOKEN` near the top of `site/index.html`.

## Price health checks

- The site shows a warning when prices are 3 or more days old.
- `check_prices.py` runs at the end of the daily workflow. If a shop's number of found items drops by more than
  30% compared with the previous day, the run fails and GitHub emails you. Prices that were found are still published.
