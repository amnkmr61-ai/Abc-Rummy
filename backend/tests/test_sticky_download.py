import inspect
import os
import pytest
from pydantic import ValidationError

os.environ.setdefault("MONGO_URL", "mongodb://localhost:27017")
os.environ.setdefault("DB_NAME", "test_db")

from server import (
    SiteContentIn,
    StickyDownloadButtonContent,
    client,
    get_current_user,
    upsert_admin_site_content,
)


@pytest.fixture(scope="module", autouse=True)
def close_mongo_client():
    yield
    client.close()


def test_sticky_download_valid_enabled():
    m = SiteContentIn(
        content_key="sticky_download_button",
        content={"enabled": True, "text": "DOWNLOAD NOW", "download_url": "https://example.com/app.apk"},
    )
    assert m.content["enabled"] is True
    assert m.content["text"] == "DOWNLOAD NOW"
    assert m.content["download_url"] == "https://example.com/app.apk"


def test_sticky_download_rejects_javascript_url():
    with pytest.raises(ValidationError):
        StickyDownloadButtonContent(enabled=True, text="DOWNLOAD NOW", download_url="javascript:alert(1)")


def test_sticky_download_requires_url_when_enabled():
    with pytest.raises(ValidationError):
        StickyDownloadButtonContent(enabled=True, text="DOWNLOAD NOW", download_url="")


def test_sticky_download_allows_empty_url_when_disabled():
    m = StickyDownloadButtonContent(enabled=False, text="DOWNLOAD NOW", download_url="")
    assert m.enabled is False


def test_sticky_download_strips_html_and_rejects_empty():
    m = StickyDownloadButtonContent(enabled=True, text="<b>GET APP</b>", download_url="https://example.com/a")
    assert m.text == "GET APP"
    with pytest.raises(ValidationError):
        StickyDownloadButtonContent(enabled=True, text="   ", download_url="https://example.com/a")


def test_admin_site_content_requires_auth_dependency():
    sig = inspect.signature(upsert_admin_site_content)
    dep = sig.parameters["_"].default
    assert dep.dependency is get_current_user
