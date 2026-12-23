"""The price collection log: price-log.json keeps one entry per price run, and build_pages.py shows it at
/kainu-rinkimas (in English at /en/price-log).

An entry says when the run started (Lithuanian time), how long it took, who started it, and for each shop it read:
how many products were read from the shop's website, how many of them were new, how many prices went up or down,
how many of the planner's ingredients have a price there, and how the website answered (requests, retries, pages
given up on). scrape_prices.py writes the entry at the end of every run that reads the shops (not --offline).
check_prices.py adds a sharp drop in a shop's count, and the workflow adds the step that failed:

    python price_log.py failed STEP      # STEP: setup, load, rules, scrape, pages, save, publish or coverage

Entries older than 400 days are dropped. The runs from before the log existed were rebuilt from the published
price files and GitHub's list of runs ("old": true): they have no counts of new products and price changes.
"""
import datetime, json, os, sys

HERE = os.path.dirname(os.path.abspath(__file__))
LOG_FILE = os.path.join(HERE, "price-log.json")
KEEP_DAYS = 400
STEPS = ("setup", "load", "rules", "scrape", "pages", "save", "publish", "coverage")   # the workflow's steps, in order
BY = ("timer", "github", "hand", "local")       # Cloudflare's timer, GitHub's own timer, the Actions tab's button, a computer


def lt_now():
    """Lithuanian time (the runners use UTC); local time where the time zone data is missing (Windows without tzdata)."""
    try:
        from zoneinfo import ZoneInfo
        return datetime.datetime.now(ZoneInfo("Europe/Vilnius"))
    except Exception:
        return datetime.datetime.now()


def load():
    try:
        with open(LOG_FILE, encoding="utf-8") as f:
            return json.load(f).get("runs", [])
    except (OSError, ValueError):
        return []


def save(runs, today=None):
    """Oldest first, one entry per line (so a new run is a one-line change in git)."""
    cut = ((today or lt_now().date()) - datetime.timedelta(days=KEEP_DAYS)).isoformat()
    runs = sorted((r for r in runs if r.get("at", "") >= cut), key=lambda r: r.get("at", ""))
    tmp = LOG_FILE + ".tmp"
    with open(tmp, "w", encoding="utf-8", newline="\n") as f:
        f.write('{"runs": [\n' + ",\n".join(json.dumps(r, ensure_ascii=False, separators=(",", ":")) for r in runs) + "\n]}\n")
    os.replace(tmp, LOG_FILE)


def who():
    """Who started this run: the workflow tells it in RUN_BY; outside GitHub Actions it is someone's computer."""
    if os.environ.get("GITHUB_ACTIONS") != "true":
        return "local"
    by = os.environ.get("RUN_BY", "")
    return by if by in BY else "hand"


def this_run():
    """(id, link) of this GitHub Actions run, or (None, None) elsewhere."""
    rid = os.environ.get("GITHUB_RUN_ID", "")
    if not rid.isdigit():
        return None, None
    return int(rid), f"{os.environ.get('GITHUB_SERVER_URL', 'https://github.com')}/{os.environ.get('GITHUB_REPOSITORY', '')}/actions/runs/{rid}"


def add(entry):
    """Adds a run (replacing an earlier entry of the same GitHub run, if it was started again)."""
    runs = [r for r in load() if not (entry.get("id") and r.get("id") == entry["id"])]
    save(runs + [entry])


def _this_entry(runs):
    rid, _ = this_run()
    return next((r for r in reversed(runs) if rid and r.get("id") == rid), None)


def note_drops(drops):
    """check_prices.py: {shop: how many of the planner's ingredients it had a price for before} for shops that now have far fewer."""
    runs = load()
    e = _this_entry(runs)
    if not e:
        return
    for s, before in drops.items():
        if s in e.get("shops", {}):
            e["shops"][s]["was"] = before
    save(runs)


def failed(step):
    """The workflow, when a step fails: notes it in this run's entry, or adds one when the run stopped before the scraper wrote it."""
    runs = load()
    e = _this_entry(runs)
    if e is None:
        rid, url = this_run()
        e = {"id": rid, "at": lt_now().strftime("%Y-%m-%d %H:%M"), "by": who()}
        if url:
            e["url"] = url
        runs.append(e)
    e["failed"] = step if step in STEPS else "setup"
    save(runs)


if __name__ == "__main__":
    if len(sys.argv) == 3 and sys.argv[1] == "failed":
        failed(sys.argv[2])
        try:                                    # the page too, unless building pages is what broke: the next run rebuilds it
            import build_pages
            build_pages.build_log()
        except Exception as ex:
            print(f"The log page was not rebuilt ({type(ex).__name__}: {ex}); the next run rebuilds it")
        print(f"price-log.json: noted that the step '{sys.argv[2]}' failed")
    else:
        sys.exit(__doc__)
