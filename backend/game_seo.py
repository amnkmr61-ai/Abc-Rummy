"""Individual Game SEO models, auto-generation, validation, and HTML/sitemap helpers."""

import html
import json
import os
import re
from datetime import datetime, timezone
from typing import Any, Dict, List, Optional
from urllib.parse import urlparse

from pydantic import BaseModel, Field, field_validator


def get_public_site_url() -> str:
    return os.environ.get("PUBLIC_SITE_URL", "https://abc-rummy-yz7s.vercel.app").strip().rstrip("/")


def _strip_tags(val: str) -> str:
    return re.sub(r"<[^>]*>", "", val or "").strip()


def _validate_http_url_opt(val: str, allow_relative: bool = False) -> str:
    v = (val or "").strip()
    if not v:
        return ""
    if len(v) > 500:
        raise ValueError("URL is too long (max 500 characters)")
    if allow_relative and v.startswith("/"):
        return v
    parsed = urlparse(v)
    if parsed.scheme not in ("http", "https") or not parsed.netloc:
        raise ValueError("Must be a valid http:// or https:// URL")
    return v


class GameSeoIn(BaseModel):
    focus_keyword: str = Field(..., min_length=1, max_length=120)
    seo_title: str = Field(..., min_length=1, max_length=200)
    meta_description: str = Field(..., min_length=1, max_length=500)
    secondary_keywords: List[str] = Field(default_factory=list, max_length=20)
    canonical_url: str = Field(default="", max_length=500)
    robots_index: bool = True
    robots_follow: bool = True
    og_title: str = Field(default="", max_length=200)
    og_description: str = Field(default="", max_length=500)
    og_image: str = Field(default="", max_length=500)
    twitter_title: str = Field(default="", max_length=200)
    twitter_description: str = Field(default="", max_length=500)
    schema_enabled: bool = True

    @field_validator("focus_keyword", "seo_title", "meta_description")
    @classmethod
    def clean_required(cls, v: str) -> str:
        s = _strip_tags(v)
        if not s:
            raise ValueError("Field cannot be empty")
        return s

    @field_validator("og_title", "og_description", "twitter_title", "twitter_description")
    @classmethod
    def clean_optional(cls, v: str) -> str:
        return _strip_tags(v)

    @field_validator("secondary_keywords")
    @classmethod
    def clean_keywords(cls, v: List[str]) -> List[str]:
        seen = set()
        out: List[str] = []
        for item in v:
            if not isinstance(item, str):
                continue
            cleaned = _strip_tags(item)
            key = cleaned.lower()
            if cleaned and key not in seen:
                seen.add(key)
                out.append(cleaned[:100])
        return out[:20]

    @field_validator("canonical_url")
    @classmethod
    def check_canonical(cls, v: str) -> str:
        return _validate_http_url_opt(v, allow_relative=False)

    @field_validator("og_image")
    @classmethod
    def check_og_image(cls, v: str) -> str:
        return _validate_http_url_opt(v, allow_relative=True)


def _trim_sentence(text: str, max_len: int = 160) -> str:
    s = re.sub(r"\s+", " ", _strip_tags(text)).strip()
    if len(s) <= max_len:
        return s
    cut = s[: max_len - 1].rsplit(" ", 1)[0].rstrip(",;:-")
    return f"{cut}…" if cut else s[: max_len - 1] + "…"


def generate_game_seo_payload(app_doc: Dict[str, Any], site_url: Optional[str] = None) -> Dict[str, Any]:
    """Generate factual, unique initial SEO metadata from a MongoDB app document."""
    base = (site_url or get_public_site_url()).rstrip("/")
    name = _strip_tags(app_doc.get("name") or "App")
    slug = str(app_doc.get("slug") or "").strip()
    desc_raw = _strip_tags(app_doc.get("description") or "")
    bonus = _strip_tags(app_doc.get("bonus") or "")
    min_withdraw = _strip_tags(app_doc.get("min_withdraw") or "")
    size = _strip_tags(app_doc.get("size") or "")
    icon_url = str(app_doc.get("icon_url") or "").strip()

    focus_keyword = name
    secondary_keywords = [f"{name} APK", f"{name} app", f"{name} download"]
    seo_title = f"{name} APK Download | ABC Rummy Games"
    if len(seo_title) > 65:
        seo_title = f"{name} | ABC Rummy Games"

    if desc_raw:
        if name.lower() not in desc_raw.lower():
            meta_description = _trim_sentence(f"{name}: {desc_raw}", 160)
        else:
            meta_description = _trim_sentence(desc_raw, 160)
    else:
        parts = [f"Explore {name} on ABC Rummy Games."]
        details = []
        if bonus:
            details.append(f"{bonus} signup bonus")
        if min_withdraw:
            details.append(f"{min_withdraw} minimum withdrawal")
        if size:
            details.append(f"{size} APK size")
        if details:
            parts.append("Verified details: " + ", ".join(details) + ".")
        meta_description = _trim_sentence(" ".join(parts), 160)

    canonical_url = f"{base}/game/{slug}/" if slug else f"{base}/"
    og_image = f"{base}{icon_url}" if icon_url.startswith("/") else icon_url

    return {
        "focus_keyword": focus_keyword,
        "seo_title": seo_title,
        "meta_description": meta_description,
        "secondary_keywords": secondary_keywords,
        "canonical_url": canonical_url,
        "robots_index": True,
        "robots_follow": True,
        "og_title": seo_title,
        "og_description": meta_description,
        "og_image": og_image,
        "twitter_title": seo_title,
        "twitter_description": meta_description,
        "schema_enabled": True,
    }


def compute_seo_warnings(seo: Optional[Dict[str, Any]], app_doc: Dict[str, Any]) -> List[str]:
    if not seo:
        return ["No SEO record configured yet."]
    warnings: List[str] = []
    fk = (seo.get("focus_keyword") or "").strip()
    title = (seo.get("seo_title") or "").strip()
    desc = (seo.get("meta_description") or "").strip()
    canonical = (seo.get("canonical_url") or "").strip()
    og_image = (seo.get("og_image") or app_doc.get("icon_url") or "").strip()

    if not fk:
        warnings.append("Missing focus keyword.")
    if not title:
        warnings.append("Missing SEO title.")
    if not desc:
        warnings.append("Missing meta description.")
    if not canonical:
        warnings.append("Missing canonical URL.")
    elif not (canonical.startswith("http://") or canonical.startswith("https://")):
        warnings.append("Invalid canonical URL.")
    if not og_image:
        warnings.append("Missing game image.")
    if fk and title and fk.lower() not in title.lower():
        warnings.append("Focus keyword not included in SEO title.")
    if fk and desc and fk.lower() not in desc.lower():
        warnings.append("Focus keyword not included in meta description.")
    return warnings


def public_game_seo_view(doc: Dict[str, Any]) -> Dict[str, Any]:
    """Return only public-safe SEO fields for a game detail page."""
    robots_index = bool(doc.get("robots_index", True))
    robots_follow = bool(doc.get("robots_follow", True))
    robots = (
        f"{'index' if robots_index else 'noindex'}, "
        f"{'follow' if robots_follow else 'nofollow'}, "
        "max-image-preview:large, max-snippet:-1"
    )
    return {
        "game_slug": doc.get("game_slug"),
        "game_name": doc.get("game_name"),
        "focus_keyword": doc.get("focus_keyword", ""),
        "seo_title": doc.get("seo_title", ""),
        "meta_description": doc.get("meta_description", ""),
        "secondary_keywords": doc.get("secondary_keywords", []),
        "meta_keywords": ", ".join([k for k in [doc.get("focus_keyword", ""), *(doc.get("secondary_keywords") or [])] if k]),
        "canonical_url": doc.get("canonical_url", ""),
        "robots_index": robots_index,
        "robots_follow": robots_follow,
        "robots": robots,
        "og_title": doc.get("og_title") or doc.get("seo_title", ""),
        "og_description": doc.get("og_description") or doc.get("meta_description", ""),
        "og_image": doc.get("og_image", ""),
        "twitter_title": doc.get("twitter_title") or doc.get("seo_title", ""),
        "twitter_description": doc.get("twitter_description") or doc.get("meta_description", ""),
        "schema_enabled": bool(doc.get("schema_enabled", True)),
        "updated_at": doc.get("updated_at", ""),
    }


def build_game_crawler_html(app_doc: Dict[str, Any], seo_doc: Optional[Dict[str, Any]], site_url: Optional[str] = None) -> str:
    """Render crawler-friendly initial HTML with verified game-specific metadata and JSON-LD."""
    base = (site_url or get_public_site_url()).rstrip("/")
    seo = public_game_seo_view(seo_doc) if seo_doc else public_game_seo_view({
        "game_slug": app_doc.get("slug", ""),
        "game_name": app_doc.get("name", ""),
        **generate_game_seo_payload(app_doc, base),
    })
    e = html.escape
    title = e(seo["seo_title"])
    desc = e(seo["meta_description"])
    keywords = e(seo["meta_keywords"])
    canonical = e(seo["canonical_url"] or f"{base}/game/{app_doc.get('slug', '')}/")
    robots = e(seo["robots"])
    og_title = e(seo["og_title"])
    og_desc = e(seo["og_description"])
    og_image = e(seo["og_image"] or f"{base}/abc-rummy-games-logo-512.png")
    tw_title = e(seo["twitter_title"])
    tw_desc = e(seo["twitter_description"])
    name = e(app_doc.get("name", ""))

    ld_script = ""
    if seo["schema_enabled"]:
        schema_obj = {
            "@context": "https://schema.org",
            "@type": "SoftwareApplication",
            "name": app_doc.get("name", ""),
            "operatingSystem": "ANDROID",
            "applicationCategory": "GameApplication",
            "description": seo["meta_description"],
            "url": seo["canonical_url"] or f"{base}/game/{app_doc.get('slug', '')}/",
            "image": seo["og_image"] or f"{base}/abc-rummy-games-logo-512.png",
        }
        if app_doc.get("size"):
            schema_obj["fileSize"] = app_doc["size"]
        ld_json = json.dumps(schema_obj, ensure_ascii=False).replace("</", "<\\/")
        ld_script = f'<script type="application/ld+json">{ld_json}</script>'

    return f"""<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8" />
<meta name="viewport" content="width=device-width, initial-scale=1" />
<title>{title}</title>
<meta name="description" content="{desc}" />
<meta name="keywords" content="{keywords}" />
<meta name="robots" content="{robots}" />
<link rel="canonical" href="{canonical}" />
<meta property="og:type" content="article" />
<meta property="og:title" content="{og_title}" />
<meta property="og:description" content="{og_desc}" />
<meta property="og:url" content="{canonical}" />
<meta property="og:image" content="{og_image}" />
<meta name="twitter:card" content="summary_large_image" />
<meta name="twitter:title" content="{tw_title}" />
<meta name="twitter:description" content="{tw_desc}" />
<meta name="twitter:image" content="{og_image}" />
{ld_script}
</head>
<body>
<main>
<h1>{name}</h1>
<p>{desc}</p>
<p><a href="{canonical}">Open {name}</a></p>
</main>
</body>
</html>"""


def build_game_sitemap_xml(apps: List[Dict[str, Any]], seo_by_slug: Dict[str, Dict[str, Any]], site_url: Optional[str] = None) -> str:
    """Build XML sitemap for all indexable games."""
    base = (site_url or get_public_site_url()).rstrip("/")
    today = datetime.now(timezone.utc).strftime("%Y-%m-%d")
    urls: List[str] = []
    seen = set()

    for app_doc in apps:
        slug = str(app_doc.get("slug") or "").strip()
        if not slug:
            continue
        seo = seo_by_slug.get(slug)
        if seo and seo.get("robots_index") is False:
            continue
        loc = (seo.get("canonical_url") if seo else "") or f"{base}/game/{slug}/"
        if loc in seen:
            continue
        seen.add(loc)
        lastmod = (seo.get("updated_at") if seo else app_doc.get("created_at") or today)[:10]
        icon = str((seo.get("og_image") if seo else "") or app_doc.get("icon_url") or "").strip()
        if icon.startswith("/"):
            icon = f"{base}{icon}"
        img_tag = ""
        if icon.startswith("http://") or icon.startswith("https://"):
            img_tag = (
                f"<image:image><image:loc>{html.escape(icon)}</image:loc>"
                f"<image:title>{html.escape(app_doc.get('name', ''))}</image:title></image:image>"
            )
        urls.append(
            f"  <url><loc>{html.escape(loc)}</loc><lastmod>{html.escape(lastmod)}</lastmod>{img_tag}</url>"
        )

    return (
        '<?xml version="1.0" encoding="UTF-8"?>\n'
        '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" '
        'xmlns:image="http://www.google.com/schemas/sitemap-image/1.1">\n'
        + "\n".join(urls)
        + "\n</urlset>\n"
    )
