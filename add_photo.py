"""Add a visitor's photo of a dish to the site (or remove one).

    py add_photo.py kugelis C:\\Users\\me\\Downloads\\IMG_1234.jpg --name "Rūta"
    py add_photo.py "bulviniai blynai" photo.heic.jpg           # recipe by name works too
    py add_photo.py --list
    py add_photo.py --remove kugelis-1

The photo is turned upright, shrunk to at most 1200 px, saved without its hidden data (EXIF: phone
model, GPS location, time) as site/foto/<recipe>-<n>.jpg plus a small copy, and listed in photos.json.
Then the recipe pages are rebuilt. Publish with git commit + push.

Needs Pillow:  py -m pip install pillow
"""
import argparse, json, os, sys
from datetime import date

ROOT = os.path.dirname(os.path.abspath(__file__))
FOTO = os.path.join(ROOT, "site", "foto")
LIST = os.path.join(ROOT, "photos.json")


def load():
    return json.load(open(LIST, encoding="utf-8")) if os.path.exists(LIST) else []


def save(photos):
    with open(LIST, "w", encoding="utf-8") as f:
        json.dump(photos, f, ensure_ascii=False, indent=1)
        f.write("\n")


def find_recipe(q):
    import build_pages as bp
    q0 = q.strip().lower()
    recipes = bp.DATA["recipes"]
    for r in recipes:
        if r["id"].lower() == q0 or bp.slugify(r["lt"]) == bp.slugify(q):
            return r
    hits = [r for r in recipes if bp.slugify(q) in bp.slugify(r["lt"]) or q0 in r.get("en", "").lower()]
    if len(hits) == 1:
        return hits[0]
    if hits:
        sys.exit("Several recipes match – use the id:\n" + "\n".join(f"  {r['id']:<22} {r['lt']}" for r in hits))
    sys.exit(f"No recipe matches '{q}'.")


def add(recipe_q, path, name):
    try:
        from PIL import Image, ImageOps
    except ImportError:
        sys.exit("Pillow is missing. Install it with:  py -m pip install pillow")
    r = find_recipe(recipe_q)
    photos = load()
    n = 1
    while os.path.exists(os.path.join(FOTO, f"{r['id']}-{n}.jpg")) or any(p["file"] == f"{r['id']}-{n}" for p in photos):
        n += 1
    base = f"{r['id']}-{n}"
    os.makedirs(FOTO, exist_ok=True)
    im = ImageOps.exif_transpose(Image.open(path)).convert("RGB")   # upright; the EXIF itself is not copied
    big = im.copy(); big.thumbnail((1200, 1200), Image.LANCZOS)
    small = im.copy(); small.thumbnail((480, 480), Image.LANCZOS)
    big.save(os.path.join(FOTO, base + ".jpg"), "JPEG", quality=82, optimize=True, progressive=True)
    small.save(os.path.join(FOTO, base + "-s.jpg"), "JPEG", quality=78, optimize=True, progressive=True)
    photos.append({"recipe": r["id"], "file": base, "name": (name or "").strip()[:40], "date": date.today().isoformat(),
                   "w": big.width, "h": big.height, "sw": small.width, "sh": small.height})
    save(photos)
    print(f"Added {base}.jpg to “{r['lt']}”" + (f", photo by {name}" if name else "") + ".")


def remove(base):
    photos = load()
    left = [p for p in photos if p["file"] != base]
    if len(left) == len(photos):
        sys.exit(f"No photo called {base}. See: py add_photo.py --list")
    for suf in (".jpg", "-s.jpg"):
        f = os.path.join(FOTO, base + suf)
        if os.path.exists(f):
            os.remove(f)
    save(left)
    print(f"Removed {base}.")


def main():
    ap = argparse.ArgumentParser(description="Add a visitor's dish photo to the site.")
    ap.add_argument("recipe", nargs="?", help="recipe id or Lithuanian name")
    ap.add_argument("photo", nargs="?", help="path to the photo file")
    ap.add_argument("--name", help="name to show under the photo (only if the sender asked for it)")
    ap.add_argument("--remove", metavar="FILE", help="remove a photo, e.g. kugelis-1")
    ap.add_argument("--list", action="store_true", help="list the photos on the site")
    ap.add_argument("--no-build", action="store_true", help="do not rebuild the recipe pages")
    a = ap.parse_args()
    if a.list:
        for p in load():
            print(f"  {p['file']:<26} {p['date']}  {p.get('name') or '(no name)'}")
        return
    if a.remove:
        remove(a.remove)
    elif a.recipe and a.photo:
        add(a.recipe, a.photo, a.name)
    else:
        ap.print_help(); return
    if not a.no_build:
        import build_pages
        build_pages.PHOTOS = load()          # it may have been imported before photos.json changed
        build_pages.main()
        print("Pages rebuilt. Publish:  git add -A && git commit -m \"Dish photo\" && git push")


if __name__ == "__main__":
    main()
