import os
from pathlib import Path
from dotenv import load_dotenv
import pytest
import requests

load_dotenv(Path(__file__).resolve().parents[1] / ".env")

BASE_URL = os.environ.get("TEST_API_BASE", "http://localhost:8000/api")
ADMIN_EMAIL = os.environ.get("ADMIN_EMAIL", "admin@abcrummygames.com")
ADMIN_PASSWORD = os.environ.get("ADMIN_PASSWORD", "AbcAdmin@2026")


@pytest.fixture(scope="module")
def admin_session():
    s = requests.Session()
    resp = s.post(f"{BASE_URL}/auth/login", json={"email": ADMIN_EMAIL, "password": ADMIN_PASSWORD})
    assert resp.status_code == 200, f"Login failed: {resp.text}"
    return s


class TestSecurityAuth:
    def test_health_and_security_headers(self):
        r = requests.get(f"{BASE_URL}/health")
        assert r.status_code == 200
        assert r.json().get("status") == "ok"
        assert r.headers.get("X-Content-Type-Options") == "nosniff"
        assert r.headers.get("X-Frame-Options") == "DENY"

    def test_unauthenticated_cannot_access_order(self):
        r = requests.get(f"{BASE_URL}/admin/apps/order")
        assert r.status_code == 401

        r = requests.put(f"{BASE_URL}/admin/apps/order", json={"items": [{"id": "507f1f77bcf86cd799439011", "order": 1}]})
        assert r.status_code == 401

    def test_unauthenticated_cannot_access_seo_admin(self):
        assert requests.get(f"{BASE_URL}/admin/seo").status_code == 401
        assert requests.post(f"{BASE_URL}/admin/seo", json={}).status_code == 401
        assert requests.put(f"{BASE_URL}/admin/seo/507f1f77bcf86cd799439011", json={}).status_code == 401
        assert requests.delete(f"{BASE_URL}/admin/seo/507f1f77bcf86cd799439011").status_code == 401

    def test_unauthenticated_cannot_access_site_content_admin(self):
        assert requests.get(f"{BASE_URL}/admin/site-content").status_code == 401
        assert requests.put(f"{BASE_URL}/admin/site-content", json={}).status_code == 401
        assert requests.delete(f"{BASE_URL}/admin/site-content/home_seo").status_code == 401


class TestAppOrdering:
    def test_bulk_reorder_and_restore(self, admin_session):
        r = admin_session.get(f"{BASE_URL}/admin/apps/order")
        assert r.status_code == 200
        apps = r.json()
        if len(apps) < 2:
            pytest.skip("Need at least 2 apps to test reordering")

        original_payload = {"items": [{"id": a["id"], "order": a["order"]} for a in apps]}
        # Avoid duplicate original orders if seed has duplicates
        if len({x["order"] for x in original_payload["items"]}) != len(original_payload["items"]):
            original_payload = {"items": [{"id": a["id"], "order": i + 1} for i, a in enumerate(apps)]}

        # Reverse first two items
        swapped = [apps[1], apps[0], *apps[2:]]
        new_payload = {"items": [{"id": a["id"], "order": i + 1} for i, a in enumerate(swapped)]}

        try:
            upd = admin_session.put(f"{BASE_URL}/admin/apps/order", json=new_payload)
            assert upd.status_code == 200
            pub = requests.get(f"{BASE_URL}/apps").json()
            assert pub[0]["id"] == apps[1]["id"]
            assert pub[1]["id"] == apps[0]["id"]
            assert pub[0]["name"] == apps[1]["name"]
            assert pub[0]["slug"] == apps[1]["slug"]
        finally:
            admin_session.put(f"{BASE_URL}/admin/apps/order", json=original_payload)

    def test_reject_duplicate_orders_and_invalid_ids(self, admin_session):
        r = admin_session.put(
            f"{BASE_URL}/admin/apps/order",
            json={"items": [{"id": "invalid-id", "order": 1}]},
        )
        assert r.status_code == 422

        apps = admin_session.get(f"{BASE_URL}/admin/apps/order").json()
        if len(apps) >= 2:
            dup = admin_session.put(
                f"{BASE_URL}/admin/apps/order",
                json={"items": [{"id": apps[0]["id"], "order": 1}, {"id": apps[1]["id"], "order": 1}]},
            )
            assert dup.status_code == 400

    def test_optimistic_concurrency_conflict(self, admin_session):
        r = admin_session.get(f"{BASE_URL}/admin/apps/order")
        assert r.status_code == 200
        apps = r.json()
        if len(apps) < 1:
            pytest.skip("Need at least 1 app")
        ver = int(r.headers.get("X-Order-Version", "0"))
        stale_ver = ver + 999
        payload = {
            "items": [{"id": a["id"], "order": i + 1} for i, a in enumerate(apps)],
            "expected_version": stale_ver,
        }
        conflict = admin_session.put(f"{BASE_URL}/admin/apps/order", json=payload)
        assert conflict.status_code == 409

    def test_reject_xss_urls_on_app(self, admin_session):
        bad = admin_session.post(
            f"{BASE_URL}/apps",
            json={
                "name": "Bad App",
                "icon_url": "javascript:alert(1)",
                "download_url": "https://example.com/app.apk",
            },
        )
        assert bad.status_code == 422


class TestSeoCrud:
    def test_seo_crud_lifecycle_and_public_fallback(self, admin_session):
        route = "/test-seo-page"
        payload = {
            "page_name": "Test SEO Page",
            "page_type": "other",
            "route": route,
            "seo_title": "Test SEO Title",
            "meta_description": "Test SEO description for verification.",
            "meta_keywords": "test, rummy",
            "canonical_url": "https://abcrummygames.com/test-seo-page",
            "og_title": "Test OG Title",
            "og_description": "Test OG Desc",
            "og_image": "/banner-3.webp",
            "twitter_title": "Test TW Title",
            "twitter_description": "Test TW Desc",
            "robots": "index, follow",
            "structured_data": '{"@context":"https://schema.org","@type":"WebPage","name":"Test"}',
            "is_active": True,
        }
        created = admin_session.post(f"{BASE_URL}/admin/seo", json=payload)
        assert created.status_code == 200, created.text
        seo_id = created.json()["id"]

        try:
            # Duplicate route rejected
            dup = admin_session.post(f"{BASE_URL}/admin/seo", json=payload)
            assert dup.status_code == 409

            # Public retrieval works
            pub = requests.get(f"{BASE_URL}/seo", params={"route": f"{route}/"}).json()
            assert pub["found"] is True
            assert pub["seo"]["seo_title"] == "Test SEO Title"

            # Search and filter
            listed = admin_session.get(f"{BASE_URL}/admin/seo", params={"q": "Test SEO", "page_type": "other"}).json()
            assert any(item["id"] == seo_id for item in listed)

            # Update
            upd = admin_session.put(
                f"{BASE_URL}/admin/seo/{seo_id}",
                json={**payload, "seo_title": "Updated SEO Title"},
            )
            assert upd.status_code == 200
            pub2 = requests.get(f"{BASE_URL}/seo", params={"route": route}).json()
            assert pub2["seo"]["seo_title"] == "Updated SEO Title"
        finally:
            deleted = admin_session.delete(f"{BASE_URL}/admin/seo/{seo_id}")
            assert deleted.status_code == 200
            pub3 = requests.get(f"{BASE_URL}/seo", params={"route": route}).json()
            assert pub3["found"] is False

    def test_reject_admin_route_and_invalid_json_ld(self, admin_session):
        r1 = admin_session.post(
            f"{BASE_URL}/admin/seo",
            json={
                "page_name": "Admin",
                "page_type": "other",
                "route": "/admin",
                "seo_title": "Admin",
                "meta_description": "Admin",
            },
        )
        assert r1.status_code == 422

        r2 = admin_session.post(
            f"{BASE_URL}/admin/seo",
            json={
                "page_name": "Bad JSON",
                "page_type": "other",
                "route": "/bad-json-ld",
                "seo_title": "Bad",
                "meta_description": "Bad",
                "structured_data": "{not valid json}",
            },
        )
        assert r2.status_code == 422


class TestHomeSiteContent:
    def test_site_content_update_and_restore(self, admin_session):
        payload = {
            "content_key": "home_seo",
            "content": {
                "welcome_heading": "Custom Heading",
                "welcome_paragraphs": ["Custom paragraph 1."],
                "featured_heading": "Custom Featured",
                "featured_intro": "Custom intro:",
                "featured_apps": ["Yono Rummy", "Maha Games"],
            },
        }
        try:
            r = admin_session.put(f"{BASE_URL}/admin/site-content", json=payload)
            assert r.status_code == 200
            pub = requests.get(f"{BASE_URL}/site-content/home_seo").json()
            assert pub["found"] is True
            assert pub["content"]["welcome_heading"] == "Custom Heading"
        finally:
            res = admin_session.delete(f"{BASE_URL}/admin/site-content/home_seo")
            assert res.status_code == 200
            pub_after = requests.get(f"{BASE_URL}/site-content/home_seo").json()
            assert pub_after["found"] is False
