import pytest
from db_config import build_mongo_uri, get_required_env, validate_mongo_uri


def test_validate_complete_uri_not_reencoded():
    uri = "mongodb+srv://user:p%40ss%23word@cluster0.example.mongodb.net/?retryWrites=true&w=majority"
    assert validate_mongo_uri(uri) == uri


def test_rejects_unescaped_hash_without_leaking_password():
    secret = "my#Secret!Pass"
    bad_uri = f"mongodb+srv://admin:{secret}@cluster0.example.mongodb.net/"
    with pytest.raises(RuntimeError) as exc:
        validate_mongo_uri(bad_uri)
    assert secret not in str(exc.value)
    assert "quote_plus" in str(exc.value)


def test_rejects_invalid_scheme():
    with pytest.raises(RuntimeError, match="mongodb://"):
        validate_mongo_uri("https://cluster0.example.mongodb.net/")


def test_build_from_separate_credentials_encodes_special_chars(monkeypatch):
    monkeypatch.delenv("MONGO_URL", raising=False)
    monkeypatch.setenv("MONGO_HOST", "cluster0.example.mongodb.net")
    monkeypatch.setenv("MONGO_USER", "db@user")
    monkeypatch.setenv("MONGO_PASSWORD", "p@#%/:?&!word")

    uri = build_mongo_uri()
    assert uri.startswith("mongodb+srv://db%40user:p%40%23%25%2F%3A%3F%26%21word@cluster0.example.mongodb.net/")


def test_missing_required_env_raises_clear_error(monkeypatch):
    monkeypatch.delenv("JWT_SECRET", raising=False)
    with pytest.raises(RuntimeError, match="JWT_SECRET"):
        get_required_env("JWT_SECRET")
