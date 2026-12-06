import inspect
import os
import pytest
from pydantic import ValidationError

os.environ.setdefault("MONGO_URL", "mongodb://localhost:27017")
os.environ.setdefault("DB_NAME", "test_db")

from game_seo import (
    GameSeoIn,
    build_game_crawler_html,
    build_game_sitemap_xml,
    compute_seo_warnings,
    generate_game_seo_payload,
    public_game_seo_view,
)
from server import (
    bulk_generate_admin_game_seo,
    client,
    get_current_user,
    list_admin_game_seo,
    upsert_admin_game_seo,
)


@pytest.fixture(scope="module", autouse=True)
def close_mongo_client():
    yield
    client.close()


def test_generate_game_seo_uses_exact_name_and_actual_description():
    app_doc = {
        "id": "123",
        "name": "Yono Games",
        "slug": "yono-games",
        "description": "Play rummy, slots and card games on Android with instant UPI support.",
        "bonus": "₹49",
        "min_withdraw": "₹100",
        "size": "50 MB",
        "icon_url": "/logos/yono-games.webp",
    }
    seo = generate_game_seo_payload(app_doc, "https://abc-rummy-yz7s.vercel.app")
    assert seo["focus_keyword"] == "Yono Games"
    assert "Yono Games" in seo["seo_title"]
    assert "Yono Games" in seo["meta_description"]
    assert "Play rummy, slots and card games" in seo["meta_description"]
    assert seo["canonical_url"] == "https://abc-rummy-yz7s.vercel.app/game/yono-games/"
    assert seo["og_image"] == "https://abc-rummy-yz7s.vercel.app/logos/yono-games.webp"
    assert seo["secondary_keywords"] == ["Yono Games APK", "Yono Games app", "Yono Games download"]


def test_generate_game_seo_when_description_empty_uses_only_verified_fields():
    app_doc = {
        "id": "456",
        "name": "567 Slots",
        "slug": "567-slots",
        "description": "",
        "bonus": "₹251",
        "min_withdraw": "₹100",
        "size": "50 MB",
        "icon_url": "/logos/567-slots.webp",
    }
    seo = generate_game_seo_payload(app_doc, "https://abc-rummy-yz7s.vercel.app")
    assert seo["focus_keyword"] == "567 Slots"
    assert "567 Slots" in seo["meta_description"]
    assert "₹251" in seo["meta_description"]
    assert len(seo["meta_description"]) <= 160


def test_game_seo_in_rejects_invalid_canonical_and_strips_html():
    with pytest.raises(ValidationError):
        GameSeoIn(
            focus_keyword="Yono Games",
            seo_title="Yono Games APK",
            meta_description="Test description",
            canonical_url="javascript:alert(1)",
        )
    valid = GameSeoIn(
        focus_keyword="<b>Yono Games</b>",
        seo_title="Yono Games APK Download",
        meta_description="Explore Yono Games.",
        canonical_url="https://abc-rummy-yz7s.vercel.app/game/yono-games/",
    )
    assert valid.focus_keyword == "Yono Games"


def test_sitemap_excludes_noindex_and_deduplicates():
    apps = [
        {"slug": "yono-games", "name": "Yono Games", "icon_url": "/logos/yono-games.webp"},
        {"slug": "hidden-game", "name": "Hidden Game", "icon_url": "/logos/hidden.webp"},
    ]
    seo_by_slug = {
        "yono-games": {"robots_index": True, "canonical_url": "https://abc-rummy-yz7s.vercel.app/game/yono-games/", "updated_at": "2026-12-06T00:00:00Z"},
        "hidden-game": {"robots_index": False, "canonical_url": "https://abc-rummy-yz7s.vercel.app/game/hidden-game/"},
    }
    xml = build_game_sitemap_xml(apps, seo_by_slug, "https://abc-rummy-yz7s.vercel.app")
    assert "https://abc-rummy-yz7s.vercel.app/game/yono-games/" in xml
    assert "hidden-game" not in xml


def test_crawler_html_contains_game_specific_metadata_and_no_fabricated_offers():
    app_doc = {"name": "Yono Rummy", "slug": "yono-rummy-apk", "size": "50 MB", "icon_url": "/logos/yono-rummy.webp"}
    seo_doc = {
        "game_slug": "yono-rummy-apk",
        "game_name": "Yono Rummy",
        "focus_keyword": "Yono Rummy",
        "seo_title": "Yono Rummy APK Download | ABC Rummy Games",
        "meta_description": "Verified Yono Rummy details on ABC Rummy Games.",
        "secondary_keywords": ["Yono Rummy APK"],
        "canonical_url": "https://abc-rummy-yz7s.vercel.app/game/yono-rummy-apk/",
        "robots_index": True,
        "robots_follow": True,
        "og_image": "https://abc-rummy-yz7s.vercel.app/logos/yono-rummy.webp",
        "schema_enabled": True,
    }
    html_out = build_game_crawler_html(app_doc, seo_doc, "https://abc-rummy-yz7s.vercel.app")
    assert "<title>Yono Rummy APK Download | ABC Rummy Games</title>" in html_out
    assert '<link rel="canonical" href="https://abc-rummy-yz7s.vercel.app/game/yono-rummy-apk/" />' in html_out
    assert "aggregateRating" not in html_out
    assert '"Offer"' not in html_out


def test_admin_game_seo_endpoints_require_auth():
    for fn in (list_admin_game_seo, upsert_admin_game_seo, bulk_generate_admin_game_seo):
        sig = inspect.signature(fn)
        assert sig.parameters["_"].default.dependency is get_current_user
