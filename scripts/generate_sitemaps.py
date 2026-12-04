"""Generate static sitemaps into frontend/public from the app catalog.
Run: cd /app/backend && python3 ../scripts/generate_sitemaps.py
"""
import asyncio
import os
import re
from datetime import date
from pathlib import Path
from xml.sax.saxutils import escape

from dotenv import load_dotenv
from motor.motor_asyncio import AsyncIOMotorClient

ROOT = Path(__file__).resolve().parents[1]
PUBLIC = ROOT / "frontend" / "public"
SRC = ROOT / "frontend" / "src"
SITE = "https://abcrummygames.com"
TODAY = date.today().isoformat()
load_dotenv(ROOT / "backend" / ".env")


def info_pages():
    text = (SRC / "pages" / "InfoPage.jsx").read_text()
    return re.findall(r'^  "?([a-z-]+)"?: \{', text, re.M)


def category_slugs():
    text = (SRC / "lib" / "categories.js").read_text()
    return re.findall(r'C\("([a-z0-9/-]+)"', text)


def url(loc, image=None, title=None):
    img = ""
    if image:
        img = f"<image:image><image:loc>{escape(image)}</image:loc><image:title>{escape(title or '')}</image:title></image:image>"
    return f"  <url><loc>{escape(loc)}</loc><lastmod>{TODAY}</lastmod>{img}</url>"


def write_urlset(name, rows, images=False):
    ns = ' xmlns:image="http://www.google.com/schemas/sitemap-image/1.1"' if images else ""
    body = "\n".join(rows)
    (PUBLIC / name).write_text(
        f'<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9"{ns}>\n{body}\n</urlset>\n')
    print(name, len(rows))


async def main():
    db = AsyncIOMotorClient(os.environ["MONGO_URL"])[os.environ["DB_NAME"]]
    apps = await db.apps.find({}, {"slug": 1, "name": 1, "icon_url": 1}).sort("order", 1).to_list(5000)
    pages = [url(f"{SITE}/"), url(f"{SITE}/new-apps/")] + [url(f"{SITE}/{p}") for p in info_pages()]
    cats = [url(f"{SITE}/game/category/{c}/") for c in category_slugs()]
    games, seen = [], set()
    for a in apps:
        if not a.get("slug") or a["slug"] in seen:
            continue
        seen.add(a["slug"])
        icon = a.get("icon_url") or ""
        img = f"{SITE}{icon}" if icon.startswith("/") else (icon if icon.startswith("https://abcrummygames.com") else None)
        games.append(url(f"{SITE}/game/{a['slug']}/", img, a.get("name")))
    write_urlset("page-sitemap.xml", pages)
    write_urlset("category-sitemap.xml", cats)
    write_urlset("game-sitemap.xml", games, images=True)
    write_urlset("sitemap.xml", pages + cats + [re.sub(r"<image:image>.*?</image:image>", "", g) for g in games])
    idx = "\n".join(f"  <sitemap><loc>{SITE}/{n}</loc><lastmod>{TODAY}</lastmod></sitemap>"
                    for n in ("page-sitemap.xml", "category-sitemap.xml", "game-sitemap.xml"))
    (PUBLIC / "sitemap_index.xml").write_text(
        f'<?xml version="1.0" encoding="UTF-8"?>\n<sitemapindex xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">\n{idx}\n</sitemapindex>\n')
    print("sitemap_index.xml 3")


asyncio.run(main())
