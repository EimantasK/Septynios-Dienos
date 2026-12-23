**English** | [Lietuvių](README.lt.md)

# Septynios Dienos

A budget meal planner for Lithuanian grocery shops (Maxima, Rimi, IKI, Lidl, Norfa),
with real shop prices checked every day. Live at https://7dienos.eimantask.com and
https://septynios-dienos.eimantask.com (and the same names on eimantask.lt).

[Roadmap](ROADMAP.md) · [Contributing](CONTRIBUTING.md) · Licence: code [MIT](LICENSE), recipes and texts [CC BY-NC 4.0](LICENSE-CONTENT.md)

## What's where

| Path | What it is |
|---|---|
| `site/` | The website, served as-is by Cloudflare (no build step) |
| `worker.js` | The Cloudflare Worker in front of the site: redirects http:// and the second domain to https://7dienos.eimantask.com, adds security headers and caching (scripts get `?v=<hash>` and are cached for a year); keeps shared shopping lists (`/api/list`), the suggestions inbox with notifications (`/api/feedback`) and visit counters (`/api/hit`, `/api/stats`); its timers start the price runs on GitHub (needs the `GH_TOKEN` secret; `/api/timer` shows the last starts) |
| `site/index.html` | The planner's page: layout, styles and the FAQ |
| `site/app-core.js`, `app-plan.js`, `app-pages.js`, `app.js` | The planner's code and all on-screen texts (English + Lithuanian), in four plain scripts loaded in that order; `app.js` starts the app |
| `site/features.js` | Extra planner features (freezer, swaps, shared list, aisles, receipts, the owner's inbox and statistics …), loaded before the app's files |
| `site/planner-data.js` | Ingredients (with shop search keywords and allergens), recipes, the Christmas and New Year menus |
| `site/recipe-texts.js` | Each recipe's steps and tip in both languages, loaded only when a recipe is opened; edit both files with `tools/recipes.py` |
| `site/prices.js` | Today's prices, written by the scraper – don't edit by hand |
| `site/icons.js`, `site/qr.js` | The SVG icon set and the QR code generator |
| `site/receptai/`, `site/en/recipes/`, `site/sitemap.xml` | One page per recipe in Lithuanian and in English for search engines, the holiday pages (`kucios`, `naujieji-metai`, …) – made by `build_pages.py`, don't edit by hand |
| `site/apie.html`, `site/pigus-maistas.html`, `site/og-pigus.png` | The about page, and the cheap-food page with this week's cheapest menu and its share picture – made by `build_pages.py` |
| `site/security.txt` | How to report a security problem; served at `/.well-known/security.txt` (renew its `Expires` date every year) |
| `build_pages.py` | Builds the recipe pages, the other static pages and the sitemap (run after changing recipes; the daily workflow also runs it) |
| `scrape_prices.py` | The price scraper (Python standard library only): keeps the database, picks the planner's products |
| `shops.py` | Reads each shop's public pages (full listings; IKI one page per product, in turns) |
| `offers.py` | Multi-buy offers and what the till charges |
| `match_products.py` | Finds the same product in different shops (brand + size + flavour; sizes checked against the shop's €/kg) |
| `product_fixes.py`, `product-fixes.json` | Your decisions about `/produktai` rows: same / not the same product, wrong size, leave out (each kept with a copy of the products as a test case) |
| `catalogue.py`, `site/katalogas/` | All products for the `/produktai` page |
| `test_prices.py` | Tests of the price rules; run before every scrape |
| `tools/check-site.mjs` | Checks the site's files (scripts parse, pages and their files exist, texts, sitemap, security.txt); runs on every push and before every Cloudflare deploy |
| `tools/check-recipes.mjs` | Checks the recipe data (ingredients exist, steps in both languages, valid fields); `tools/check-site.mjs` runs it too |
| `tools/recipes.py`, `tools/recipe_review.py` | Read and write the recipe data; a printable page of new recipes for a proofreader |
| `tools/screenshots.mjs` | The app's pictures for its install screen (`site/screenshots/`) |
| `tools/worker-test.mjs` | Tests of the worker, in plain Node |
| `tools/browser-check.mjs` | Tests in a real browser: plan, people, shopping mode, shared list, text size, phone width, printing, the static pages and accessibility |
| `types/`, `jsconfig.json` | Data types for editors; files starting with `// @ts-check` are type-checked |
| `prices-report.md` | Every match per shop, the ones worth checking, and how each shop's website answered |
| `price_log.py`, `price-log.json` | The price collection log: one entry per price run (when, who started it, how much was read from each shop, which step failed), shown at `/kainu-rinkimas` and `/en/price-log` – written by the scraper and the daily workflow |
| `.github/workflows/scrape.yml` | Runs the scraper every morning (and a short IKI + Lidl run on Mondays and Thursdays) and publishes the prices |
| `.github/workflows/checks.yml` | Runs all the tests on every push, and weekly |
| `.github/workflows/uptime.yml` | Checks every 3 hours that the site answers and its prices are fresh |
| `corrections.json` | (optional) Matches you confirmed/rejected – download it from the app at `?admin` |

The price database with each product's recent history (`price-db.json`) is kept on the `data` branch of a
separate private repository (the `DATA_REPO` variable; see "Keeping the price data private"), with `price-archive/`
holding the older history (one file per month). Without `DATA_REPO`, a private repository keeps it on its own `data` branch.

## Settings at the top of `site/app-core.js`

- `SUPPORT_URL` – donation link (Ko-fi etc.); empty hides the button
- `FEEDBACK_EMAIL` / `FEEDBACK_GITHUB` – where translation and recipe suggestions go
- `CF_ANALYTICS_TOKEN` – optional Cloudflare Web Analytics, on top of the site's own counters (see Visitor stats)

## Running locally

    git fetch https://github.com/EimantasK/Septynios-Dienos-PriceData.git data && git show FETCH_HEAD:price-db.json > price-db.json   # latest database (private: needs access)
    python -m http.server 8765 -d site      # then open http://localhost:8765
    python scrape_prices.py --offline       # re-match after editing keywords (instant)
    python scrape_prices.py                 # full scrape (~60 min; every product of the shops)

## Checks before anything goes live

    python test_prices.py            # price rules
    node tools/check-recipes.mjs     # the recipe data (check-site.mjs runs it too)
    node tools/check-site.mjs        # the site's files
    node tools/worker-test.mjs       # the worker
    node tools/browser-check.mjs     # in Chrome or Edge (npm install --no-save axe-core adds the full accessibility check)

GitHub runs all of them on every push (`.github/workflows/checks.yml`). Cloudflare runs `tools/check-site.mjs` before
each deploy (`build` in `wrangler.jsonc`): if it fails, the deploy stops and the site keeps its last good version.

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
  With `price-db.json` in the folder, the command also saves the products as a test case, so a later change to the
  matcher can't quietly undo your decision (`test_prices.py` replays them).
- Rows whose products only look alike (same brand and size, names differ more than shortenings explain) are marked
  "Panaši prekė" on the page.

## Suggestions inbox

Visitors' suggestions and product reports are read at `?inbox` with your key. The key is the `INBOX_KEY` secret
in Cloudflare (Workers → septynios-dienos → Settings → Variables and secrets, type Secret, at least 16 characters).
In the inbox, **Notify me about new suggestions** turns on notifications on that phone or computer (at most every
3 hours; on an iPhone, add the site to the Home Screen first). On Mondays the same notifications bring last week's
summary: visits, plans (with treats), lists used in a shop, receipt answers and new suggestions.

## Visitor stats

The site counts visits itself, without cookies and without keeping addresses: daily totals of page views, where
visits come from (search, social networks, other sites), phone or computer, browser language, and a few app events
(plan made, with treats or cooked twice a week, shopping mode, shared, printed, receipt entered). Open `?inbox` →
**Statistics**. The main measure is how many plans reach the shop (shopping mode opened); **Receipts by shop** shows in
which shop visitors paid less, about the same or more than planned, so you know whose prices to fix first. Visitors whose browser sends Do Not Track or Global Privacy
Control are not counted in the app events. Optional: Cloudflare Web Analytics, with its token in `CF_ANALYTICS_TOKEN`.

## Price health checks

- The site shows a warning when prices are 3 or more days old.
- `check_prices.py` runs at the end of the daily workflow. If a shop's number of found items drops by more than
  30% compared with the previous day, the run fails and GitHub emails you. Prices that were found are still published.
- The uptime check fails, and GitHub emails you, when the prices on the live site are more than 2 days old, and when
  Cloudflare's timer could not start a price run (`/api/timer`), for example because `GH_TOKEN` expired.

## Price runs and their tokens

Two tokens keep the prices coming. Both are fine-grained GitHub tokens (GitHub → Settings → Developer settings →
Fine-grained tokens) with an expiry date: put both dates in your calendar and make a new token a week before.

- **`GH_TOKEN`** (Cloudflare: Workers → septynios-dienos → Settings → Variables and secrets, type Secret): lets
  Cloudflare's timer start the price runs. Repository access: this repository only; permission **Actions: Read and write**.
  When it expires, GitHub's own backup timer still starts the daily run, but hours late, and the Monday/Thursday short
  runs stop; the uptime check tells you.
- **`DATA_TOKEN`** (GitHub: this repository → Settings → Secrets and variables → Actions): lets the price run read and
  write the private price database. Repository access: the `DATA_REPO` repository only; permission **Contents: Read and write**.
  When it expires, the price run stops with an error (GitHub emails you).
- `prices-report.md` shows how each shop's website answered (requests, retries, pages given up on, answer times).
- Every run is listed at [`/kainu-rinkimas`](https://7dienos.eimantask.com/kainu-rinkimas) (in English `/en/price-log`;
  the data is in `price-log.json`): when it ran, who started it (Cloudflare's timer, GitHub's backup timer or by hand),
  how many products it read from each shop, new products, price changes, requests, and which step failed. The runs up
  to 23 December 2026 were rebuilt from the published price files and GitHub's list of runs, so they lack some counts.

## Keeping the price data private

The collected prices and their history are kept out of this public repository, in a private one. To set that up
(for example in your own copy):

1. Create a private repository, e.g. `septynios-dienos-data` (empty).
2. Create a fine-grained GitHub token with **Contents: Read and write** on that repository only.
3. In this repository: Settings → Secrets and variables → Actions → add the secret `DATA_TOKEN` (the token) and the
   variable `DATA_REPO` (e.g. `EimantasK/septynios-dienos-data`).
4. The next price run copies the data there and keeps using it. Check that the private repository has a `data` branch,
   then delete this repository's `data` branch: `git push origin --delete data`. (Or copy it yourself:
   `git push https://github.com/<DATA_REPO>.git origin/data:refs/heads/data`.)
5. Locally, read the database with `git fetch https://github.com/<DATA_REPO>.git data && git show FETCH_HEAD:price-db.json > price-db.json`.

The price run stops with an error, rather than start an empty database over the saved one, when `DATA_REPO` is set but
cannot be read (for example, the token expired), and when the repository is public and `DATA_REPO` is not set.

## When Cloudflare or GitHub is down

- **Cloudflare down:** the site is down, but visitors who opened it before still have it offline (service worker,
  last downloaded prices). The uptime check runs on GitHub's own timer and emails you.
- **GitHub down or late:** nothing changes for visitors; prices simply aren't updated. Cloudflare's timer starts
  the price run once GitHub answers again; you can also start it by hand (Actions → Daily prices → Run workflow).
- **A shop changes its website:** `check_prices.py` fails the daily run and emails you; the other shops' prices are still published.

## Security

- Report problems to support@eimantask.lt (`/.well-known/security.txt`); renew its `Expires` date every year (the site check warns 45 days before).
- Secrets live only in Cloudflare (`GH_TOKEN`, `INBOX_KEY`) and GitHub (`DATA_TOKEN`); never in the code.
- What the worker stores (suggestions, shared lists, visit counters) is kept in the EU: its Durable Objects are made in
  jurisdiction `eu`. The ones made before were copied over on first use and then emptied (`adopt()` in `worker.js`).
- Once the repository is public: turn on **Secret scanning** and **Push protection** (Settings → Code security), and in
  Cloudflare check that Workers Builds doesn't build pull requests from forks (Settings → Builds → Branch control).
- GitHub Actions are pinned to exact commits; Dependabot proposes updates monthly.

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
