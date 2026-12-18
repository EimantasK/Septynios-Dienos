**English** | [Lietuvių](README.lt.md)

# Septynios Dienos

A budget meal planner for Lithuanian grocery shops (Maxima, Rimi, IKI, Lidl, Norfa),
with real shop prices checked every day. Live at https://7dienos.eimantask.com and
https://septynios-dienos.eimantask.com (and the same names on eimantask.lt).

## What's where

| Path | What it is |
|---|---|
| `site/` | The website, served as-is by Cloudflare (no build step) |
| `worker.js` | The Cloudflare Worker in front of the site: redirects http:// and the second domain to https://7dienos.eimantask.com, adds security headers and caching; keeps shared shopping lists (`/api/list`) and the suggestions inbox (`/api/feedback`); its timers start the price runs and the uptime check on GitHub (needs the `GH_TOKEN` secret; `/api/timer` shows the last starts) |
| `site/index.html` | The whole app: layout, code and all on-screen text (English + Lithuanian) |
| `site/planner-data.js` | Ingredients (with shop search keywords), recipes, Christmas menus |
| `site/prices.js` | Today's prices, written by the scraper – don't edit by hand |
| `site/icons.js`, `site/qr.js` | The SVG icon set and the QR code generator |
| `site/receptai/`, `site/sitemap.xml` | One page per recipe for search engines – made by `build_pages.py`, don't edit by hand |
| `build_pages.py` | Builds the recipe pages and sitemap (run after changing recipes; the daily workflow also runs it) |
| `scrape_prices.py` | The price scraper (Python standard library only): keeps the database, picks the planner's products |
| `shops.py` | Reads each shop's public pages (full listings; IKI one page per product, in turns) |
| `offers.py` | Multi-buy offers and what the till charges |
| `match_products.py` | Finds the same product in different shops (brand + size + flavour; sizes checked against the shop's €/kg) |
| `product_fixes.py`, `product-fixes.json` | Your decisions about `/produktai` rows: same / not the same product, wrong size, leave out |
| `catalogue.py`, `site/katalogas/` | All products for the `/produktai` page |
| `test_prices.py` | Tests of the price rules; run before every scrape |
| `prices-report.md` | Every match per shop, and the ones worth checking |
| `.github/workflows/scrape.yml` | Runs the scraper every morning (and a short IKI + Lidl run on Mondays and Thursdays) and publishes the prices |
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
    python scrape_prices.py                 # full scrape (~80 min; every product of the shops)

## Fixing a wrong price match

1. Open the site with `?admin` (or locally), press "No, find another" on the wrong match.
2. Download `corrections.json` from the shopping list and commit it to the repo root.
3. The next daily run uses it. Or tighten the item's `search` keywords in `site/planner-data.js`.

## Fixing the all-products page (`/produktai`)

- Visitors press **Klaida?** on a row. The report lands in the suggestions inbox: open the site with `?inbox`,
  then "Atsisiųsti viską", and run `python product_fixes.py reports pasiulymai-….json` for ready-made commands.
- `prices-report.md` lists close calls (same product or not?) and pack sizes the shop's own price per kg
  contradicts, each with the command that records your decision.
- Check the shop's page first, run the command, commit `product-fixes.json`. The next price run applies it.

## Suggestions inbox

Visitors' suggestions and product reports are read at `?inbox` with your key. The key is the `INBOX_KEY` secret
in Cloudflare (Workers → septynios-dienos → Settings → Variables and secrets, type Secret, at least 16 characters).

## Visitor stats

Cloudflare Web Analytics (free, no cookies): in the Cloudflare dashboard open **Analytics & Logs → Web Analytics**
and add the site. If it gives you a JS snippet instead of enabling it automatically, copy the token into
`CF_ANALYTICS_TOKEN` near the top of `site/index.html`.

## Price health checks

- The site shows a warning when prices are 3 or more days old.
- `check_prices.py` runs at the end of the daily workflow. If a shop's number of found items drops by more than
  30% compared with the previous day, the run fails and GitHub emails you. Prices that were found are still published.

## Visitors' dish photos

Visitors send photos of dishes they made to support@eimantask.lt (the "Siųsti nuotrauką" button in each
recipe). To put one on the site:

1. Save the attached photo, e.g. to Downloads.
2. Run `py add_photo.py <recipe> <photo file> --name "Vardas"` (leave out `--name` if the sender gave none;
   the recipe can be its id, like `kugelis`, or its Lithuanian name). The script turns the photo upright,
   shrinks it, removes its hidden data (phone model, GPS location) and rebuilds the recipe pages.
3. Publish: `git add -A`, `git commit -m "Dish photo"`, `git push`.

The photo then appears under "Taip pagamino lankytojai" on the recipe's page and in the app.
`py add_photo.py --list` lists them; `py add_photo.py --remove kugelis-a1b2c3` (the name `--list` shows) takes one down (do this when
someone asks). Needs Pillow once: `py -m pip install pillow`.
