import json
import re
import sys
from pathlib import Path

from PIL import Image

sys.path.insert(0, "/app/backend")
from seed_data import SITEMAP_APPS, name_from_slug  # noqa: E402

SRC = Path(sys.argv[1])
OUT = Path("/app/frontend/public/logos")
OUT.mkdir(parents=True, exist_ok=True)


def norm(s: str) -> str:
    s = re.sub(r"\blogo\b", "", s, flags=re.I)
    return re.sub(r"[^a-z0-9]", "", s.lower())


def slugify(s: str) -> str:
    return re.sub(r"[^a-z0-9]+", "-", re.sub(r"\blogo\b", "", s, flags=re.I).lower()).strip("-")


ALIASES = {"teenpattimaster": "teenpattimaster", "goldrummy": "goldsrummy", "bet213slots": "bet213", "goodslots": "goodslots"}
app_keys = {}
for slug, _ in SITEMAP_APPS:
    app_keys.setdefault(norm(name_from_slug(slug)), []).append(slug)

logos, new_apps = {}, []
for f in sorted(SRC.iterdir()):
    if f.suffix.lower() not in {".png", ".jpg", ".jpeg", ".webp"}:
        continue
    key = ALIASES.get(norm(f.stem), norm(f.stem))
    fname = f"{slugify(f.stem)}.webp"
    img = Image.open(f).convert("RGB")
    img.thumbnail((256, 256))
    img.save(OUT / fname, "WEBP", quality=85)
    url = f"/logos/{fname}"
    if key in app_keys:
        for s in app_keys[key]:
            logos[s] = url
    else:
        name = re.sub(r"\s+", " ", re.sub(r"\blogo\b", "", f.stem, flags=re.I)).strip()
        new_apps.append({"slug": slugify(f.stem), "name": name, "icon_url": url})

json.dump({"logos": logos, "new_apps": new_apps}, open("/app/backend/logo_map.json", "w"), indent=1, ensure_ascii=False)
missing = [name_from_slug(s) for s, _ in SITEMAP_APPS if s not in logos]
print("matched apps:", len(logos))
print("new apps:", [a["name"] for a in new_apps])
print("missing logo:", sorted(set(missing)))
