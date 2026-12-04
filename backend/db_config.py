"""MongoDB URI construction, validation, and environment configuration helpers."""

import os
from urllib.parse import quote_plus


def get_required_env(name: str) -> str:
    """Return a non-empty required environment variable or raise RuntimeError safely."""
    value = os.environ.get(name, "").strip()
    if not value:
        raise RuntimeError(f"Missing required environment variable: {name}")
    return value


def validate_mongo_uri(uri: str) -> str:
    """Validate a complete MongoDB URI without re-encoding, DNS lookups, or leaking credentials."""
    cleaned = uri.strip()
    if not cleaned:
        raise RuntimeError("Missing required environment variable: MONGO_URL")

    if not (cleaned.startswith("mongodb://") or cleaned.startswith("mongodb+srv://")):
        raise RuntimeError(
            "Invalid MONGO_URL configuration: URI must start with 'mongodb://' or 'mongodb+srv://'."
        )

    scheme_sep = cleaned.index("://") + 3
    rest = cleaned[scheme_sep:]
    before_query = rest.split("?", 1)[0]

    # Unescaped '#' anywhere before '?' truncates the URI as a fragment
    if "#" in before_query:
        raise RuntimeError(
            "Invalid MONGO_URL configuration: unescaped '#' character detected. "
            "Percent-encode special characters in username/password using urllib.parse.quote_plus, "
            "or set MONGO_USER, MONGO_PASSWORD, and MONGO_HOST separately."
        )

    authority = before_query.split("/", 1)[0]
    if not authority:
        raise RuntimeError("Invalid MONGO_URL configuration: no MongoDB host found in URI.")

    if "@" in authority:
        if authority.count("@") > 1:
            raise RuntimeError(
                "Invalid MONGO_URL configuration: unescaped '@' character in credentials. "
                "Percent-encode username/password using urllib.parse.quote_plus, "
                "or set MONGO_USER, MONGO_PASSWORD, and MONGO_HOST separately."
            )
        userinfo, hosts_part = authority.split("@", 1)
        if not userinfo or not hosts_part:
            raise RuntimeError("Invalid MONGO_URL configuration: malformed authority section.")
    else:
        hosts_part = authority

    # Validate each host[:port] in comma-separated seedlist
    for host_entry in hosts_part.split(","):
        host_entry = host_entry.strip()
        if not host_entry:
            raise RuntimeError("Invalid MONGO_URL configuration: empty host in URI.")
        if ":" in host_entry and not host_entry.startswith("["):
            _, port_str = host_entry.rsplit(":", 1)
            if not port_str.isdigit():
                raise RuntimeError(
                    "Invalid MONGO_URL configuration: port contains non-digit characters "
                    "(often caused by unescaped ':', '@', or '#' in username/password). "
                    "Encode credentials with urllib.parse.quote_plus."
                )

    return cleaned


def build_mongo_uri() -> str:
    """Build or validate the MongoDB connection URI from environment variables."""
    raw_url = os.environ.get("MONGO_URL", "").strip()
    if raw_url:
        return validate_mongo_uri(raw_url)

    host = os.environ.get("MONGO_HOST", "").strip()
    user = os.environ.get("MONGO_USER", "").strip()
    password = os.environ.get("MONGO_PASSWORD", "")

    if not host:
        raise RuntimeError(
            "Missing MongoDB configuration: set MONGO_URL (or MONGO_HOST, MONGO_USER, MONGO_PASSWORD)."
        )

    scheme = os.environ.get("MONGO_SCHEME", "mongodb+srv").strip() or "mongodb+srv"
    if scheme not in ("mongodb", "mongodb+srv"):
        raise RuntimeError("Invalid MONGO_SCHEME: must be 'mongodb' or 'mongodb+srv'.")

    port = os.environ.get("MONGO_PORT", "").strip()
    options = os.environ.get("MONGO_OPTIONS", "retryWrites=true&w=majority").strip()

    host_part = f"{host}:{port}" if port and scheme == "mongodb" else host
    if user or password:
        auth_part = f"{quote_plus(user)}:{quote_plus(password)}@"
    else:
        auth_part = ""

    query_part = f"?{options.lstrip('?')}" if options else ""
    assembled = f"{scheme}://{auth_part}{host_part}/{query_part}"
    return validate_mongo_uri(assembled)
