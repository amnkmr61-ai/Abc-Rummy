from dotenv import load_dotenv
from pathlib import Path

ROOT_DIR = Path(__file__).parent
load_dotenv(ROOT_DIR / '.env')

import os
import re
import json
import logging
from datetime import datetime, timezone, timedelta
from typing import Annotated, Any, Dict, List, Literal, Optional
from urllib.parse import urlparse

import bcrypt
import jwt
from bson import ObjectId
from fastapi import FastAPI, APIRouter, HTTPException, Query, Request, Response, Depends
from fastapi.responses import JSONResponse
from motor.motor_asyncio import AsyncIOMotorClient
from pydantic import BaseModel, BeforeValidator, ConfigDict, Field, field_validator, model_validator
from pymongo import ReturnDocument, UpdateOne
from pymongo.errors import DuplicateKeyError, OperationFailure, PyMongoError, ServerSelectionTimeoutError
from starlette.middleware.cors import CORSMiddleware
from db_config import build_mongo_uri, get_required_env
from seed_data import seed_docs

client = AsyncIOMotorClient(
    build_mongo_uri(),
    serverSelectionTimeoutMS=5000,
    connectTimeoutMS=5000,
)
db = client[get_required_env("DB_NAME")]
JWT_ALGORITHM = "HS256"
logger = logging.getLogger(__name__)
logging.basicConfig(level=logging.INFO)

PyObjectId = Annotated[str, BeforeValidator(lambda v: str(v) if isinstance(v, ObjectId) else v)]


class BaseDocument(BaseModel):
    model_config = ConfigDict(populate_by_name=True)
    id: Optional[PyObjectId] = Field(default=None, alias="_id")

    @classmethod
    def from_mongo(cls, doc):
        return cls.model_validate(doc)

    def to_mongo(self):
        data = self.model_dump(by_alias=True, exclude={"id"})
        data.pop("_id", None)
        return data


class AppIn(BaseModel):
    name: str = Field(..., min_length=1, max_length=200)
    slug: str = Field(default="", max_length=200)
    icon_url: str = Field(..., min_length=1, max_length=500)
    bonus: str = Field(default="₹51", max_length=50)
    min_withdraw: str = Field(default="₹100", max_length=50)
    download_url: str = Field(default="", max_length=500)
    rating: str = Field(default="4.5", max_length=20)
    size: str = Field(default="50 MB", max_length=50)
    description: str = Field(default="", max_length=5000)
    categories: List[str] = Field(default_factory=list, max_length=30)
    is_new: bool = False
    order: int = Field(default=0, ge=-1000000, le=1000000)

    @field_validator("name")
    @classmethod
    def clean_name(cls, v: str) -> str:
        s = v.strip()
        if not s:
            raise ValueError("App name cannot be empty")
        return s

    @field_validator("icon_url")
    @classmethod
    def check_icon_url(cls, v: str) -> str:
        return _validate_http_url(v, allow_relative=True)

    @field_validator("download_url")
    @classmethod
    def check_download_url(cls, v: str) -> str:
        return _validate_http_url(v, allow_relative=False)


def slugify(text: str) -> str:
    return re.sub(r"[^a-z0-9]+", "-", text.lower()).strip("-")


async def unique_slug(body: AppIn, exclude_id: Optional[ObjectId] = None) -> str:
    base = slugify(body.slug or body.name) or "app"
    slug, n = base, 2
    while await db.apps.find_one({"slug": slug, "_id": {"$ne": exclude_id}}):
        slug, n = f"{base}-{n}", n + 1
    return slug


class AppDoc(BaseDocument, AppIn):
    created_at: str = Field(default_factory=lambda: datetime.now(timezone.utc).isoformat())

    def public(self):
        return {"id": self.id, **self.model_dump(exclude={"id"})}


class LoginIn(BaseModel):
    email: str
    password: str


def normalize_route(route: str) -> str:
    raw = (route or "").strip()
    if not raw:
        raise ValueError("Route is required")
    if "?" in raw or "#" in raw:
        raise ValueError("Route must not contain query parameters or hash fragments")
    if not raw.startswith("/"):
        raw = "/" + raw
    raw = re.sub(r"/+", "/", raw)
    if len(raw) > 1:
        raw = raw.rstrip("/")
    if len(raw) > 300:
        raise ValueError("Route is too long (max 300 characters)")
    return raw


def _validate_http_url(val: str, allow_relative: bool = False) -> str:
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


class AppOrderItem(BaseModel):
    id: str
    order: int

    @field_validator("id")
    @classmethod
    def check_object_id(cls, v: str) -> str:
        if not ObjectId.is_valid(v):
            raise ValueError(f"Invalid app id: {v}")
        return v

    @field_validator("order")
    @classmethod
    def check_order_range(cls, v: int) -> int:
        if v < -1000000 or v > 1000000:
            raise ValueError("Order value out of allowed range")
        return v


class AppOrderBulkIn(BaseModel):
    items: List[AppOrderItem] = Field(..., min_length=1, max_length=1000)
    expected_version: Optional[int] = Field(default=None, ge=0)


SEO_PAGE_TYPES = Literal["home", "app", "category", "new_apps", "static", "other"]


class SeoPageIn(BaseModel):
    page_name: str = Field(..., min_length=1, max_length=200)
    page_type: SEO_PAGE_TYPES
    route: str = Field(..., min_length=1, max_length=300)
    seo_title: str = Field(..., min_length=1, max_length=200)
    meta_description: str = Field(..., min_length=1, max_length=500)
    meta_keywords: str = Field(default="", max_length=1000)
    canonical_url: str = Field(default="", max_length=500)
    og_title: str = Field(default="", max_length=200)
    og_description: str = Field(default="", max_length=500)
    og_image: str = Field(default="", max_length=500)
    twitter_title: str = Field(default="", max_length=200)
    twitter_description: str = Field(default="", max_length=500)
    robots: str = Field(default="index, follow, max-image-preview:large, max-snippet:-1", max_length=150)
    structured_data: str = Field(default="", max_length=20000)
    is_active: bool = True

    @field_validator("page_name", "seo_title", "meta_description")
    @classmethod
    def strip_required(cls, v: str) -> str:
        s = v.strip()
        if not s:
            raise ValueError("Field cannot be empty")
        return s

    @field_validator("meta_keywords", "og_title", "og_description", "twitter_title", "twitter_description", "robots")
    @classmethod
    def strip_optional(cls, v: str) -> str:
        return (v or "").strip()

    @field_validator("route")
    @classmethod
    def validate_route(cls, v: str) -> str:
        norm = normalize_route(v)
        if norm == "/admin" or norm.startswith("/admin/"):
            raise ValueError("Admin routes cannot be configured for public SEO")
        return norm

    @field_validator("canonical_url")
    @classmethod
    def validate_canonical(cls, v: str) -> str:
        return _validate_http_url(v, allow_relative=False)

    @field_validator("og_image")
    @classmethod
    def validate_og_image(cls, v: str) -> str:
        return _validate_http_url(v, allow_relative=True)

    @field_validator("structured_data")
    @classmethod
    def validate_json_ld(cls, v: str) -> str:
        s = (v or "").strip()
        if not s:
            return ""
        try:
            parsed = json.loads(s)
        except json.JSONDecodeError as exc:
            raise ValueError(f"Invalid JSON-LD structured data: {exc.msg}") from exc
        if not isinstance(parsed, (dict, list)):
            raise ValueError("Structured data must be a JSON object or array")
        return json.dumps(parsed, ensure_ascii=False)


class SeoPageDoc(BaseDocument, SeoPageIn):
    created_at: str = Field(default_factory=lambda: datetime.now(timezone.utc).isoformat())
    updated_at: str = Field(default_factory=lambda: datetime.now(timezone.utc).isoformat())

    def public(self):
        return {"id": self.id, **self.model_dump(exclude={"id"})}

    def public_render(self):
        return {
            "route": self.route,
            "page_name": self.page_name,
            "page_type": self.page_type,
            "seo_title": self.seo_title,
            "meta_description": self.meta_description,
            "meta_keywords": self.meta_keywords,
            "canonical_url": self.canonical_url,
            "og_title": self.og_title,
            "og_description": self.og_description,
            "og_image": self.og_image,
            "twitter_title": self.twitter_title,
            "twitter_description": self.twitter_description,
            "robots": self.robots,
            "structured_data": self.structured_data,
        }


class HomeSeoContent(BaseModel):
    welcome_heading: str = Field(..., min_length=1, max_length=200)
    welcome_paragraphs: List[str] = Field(..., min_length=1, max_length=20)
    featured_heading: str = Field(..., min_length=1, max_length=200)
    featured_intro: str = Field(..., min_length=1, max_length=400)
    featured_apps: List[str] = Field(..., min_length=1, max_length=100)

    @field_validator("welcome_heading", "featured_heading", "featured_intro")
    @classmethod
    def strip_text(cls, v: str) -> str:
        s = v.strip()
        if not s:
            raise ValueError("Field cannot be empty")
        return s

    @field_validator("welcome_paragraphs", "featured_apps")
    @classmethod
    def clean_list(cls, v: List[str]) -> List[str]:
        cleaned = [item.strip() for item in v if isinstance(item, str) and item.strip()]
        if not cleaned:
            raise ValueError("List must contain at least one non-empty item")
        return cleaned


class StickyDownloadButtonContent(BaseModel):
    enabled: bool = True
    text: str = Field(default="DOWNLOAD NOW", min_length=1, max_length=60)
    download_url: str = Field(default="", max_length=500)

    @field_validator("text")
    @classmethod
    def clean_text(cls, v: str) -> str:
        s = re.sub(r"<[^>]*>", "", v or "").strip()
        if not s:
            raise ValueError("Button text cannot be empty")
        if len(s) > 60:
            raise ValueError("Button text must be at most 60 characters")
        return s

    @field_validator("download_url")
    @classmethod
    def check_download_url(cls, v: str) -> str:
        return _validate_http_url(v, allow_relative=False)

    @model_validator(mode="after")
    def require_url_when_enabled(self):
        if self.enabled and not self.download_url:
            raise ValueError("Download URL is required when the button is enabled")
        return self


ALLOWED_SITE_CONTENT_KEYS = ("home_seo", "sticky_download_button")


class SiteContentIn(BaseModel):
    content_key: Literal["home_seo", "sticky_download_button"]
    content: Dict[str, Any]

    @model_validator(mode="after")
    def validate_content_payload(self):
        model_cls = HomeSeoContent if self.content_key == "home_seo" else StickyDownloadButtonContent
        validated = model_cls.model_validate(self.content)
        self.content = validated.model_dump()
        return self


class SiteContentDoc(BaseDocument):
    content_key: str
    content: Dict[str, Any]
    updated_at: str = Field(default_factory=lambda: datetime.now(timezone.utc).isoformat())

    def public(self):
        return {"id": self.id, "content_key": self.content_key, "content": self.content, "updated_at": self.updated_at}


def hash_password(p: str) -> str:
    return bcrypt.hashpw(p.encode(), bcrypt.gensalt()).decode()


def verify_password(p: str, h: str) -> bool:
    return bcrypt.checkpw(p.encode(), h.encode())


def make_token(user_id: str, email: str, kind: str, delta: timedelta) -> str:
    payload = {"sub": user_id, "email": email, "type": kind, "exp": datetime.now(timezone.utc) + delta}
    return jwt.encode(payload, os.environ["JWT_SECRET"], algorithm=JWT_ALGORITHM)


def _cookie_flags(request: Request) -> dict:
    is_https = request.url.scheme == "https" or request.headers.get("x-forwarded-proto", "").lower() == "https"
    if is_https:
        return {"httponly": True, "secure": True, "samesite": "none", "path": "/"}
    return {"httponly": True, "secure": False, "samesite": "lax", "path": "/"}


def set_auth_cookies(request: Request, response: Response, user_id: str, email: str):
    flags = _cookie_flags(request)
    response.set_cookie("access_token", make_token(user_id, email, "access", timedelta(hours=12)),
                        max_age=43200, **flags)
    response.set_cookie("refresh_token", make_token(user_id, email, "refresh", timedelta(days=7)),
                        max_age=604800, **flags)


async def get_current_user(request: Request) -> dict:
    token = request.cookies.get("access_token")
    auth = request.headers.get("Authorization", "")
    if not token and auth.startswith("Bearer "):
        token = auth[7:]
    if not token:
        raise HTTPException(401, "Not authenticated")
    try:
        payload = jwt.decode(token, os.environ["JWT_SECRET"], algorithms=[JWT_ALGORITHM])
    except jwt.ExpiredSignatureError:
        raise HTTPException(401, "Token expired")
    except jwt.InvalidTokenError:
        raise HTTPException(401, "Invalid token")
    if payload.get("type") != "access":
        raise HTTPException(401, "Invalid token type")
    sub = payload.get("sub")
    if not sub or not ObjectId.is_valid(sub):
        raise HTTPException(401, "Invalid token subject")
    user = await db.users.find_one({"_id": ObjectId(sub)})
    if not user or user.get("role") != "admin":
        raise HTTPException(401, "User not found")
    return {"id": str(user["_id"]), "email": user["email"], "name": user.get("name"), "role": user["role"]}


app = FastAPI()
api = APIRouter(prefix="/api")


@app.exception_handler(ServerSelectionTimeoutError)
async def mongo_timeout_handler(_: Request, exc: ServerSelectionTimeoutError):
    logger.error("Database connection timeout: %s", exc)
    return JSONResponse(status_code=503, content={"detail": "Database temporarily unavailable"})


@app.exception_handler(PyMongoError)
async def mongo_error_handler(_: Request, exc: PyMongoError):
    logger.error("Database error: %s", exc)
    return JSONResponse(status_code=500, content={"detail": "Database operation failed"})


@app.exception_handler(Exception)
async def unhandled_exception_handler(_: Request, exc: Exception):
    logger.error("Unhandled server error: %s", exc)
    return JSONResponse(status_code=500, content={"detail": "Internal server error"})


@api.get("/")
async def root():
    return {"message": "ABC Rummy Games API"}


@api.get("/health")
async def health():
    try:
        await db.command("ping")
        return {"status": "ok", "database": "connected"}
    except PyMongoError as exc:
        logger.warning("Health check DB failure: %s", exc)
        return JSONResponse(status_code=503, content={"status": "degraded", "database": "unavailable"})


@api.post("/auth/login")
async def login(body: LoginIn, request: Request, response: Response):
    email = body.email.strip().lower()
    ident = f"{request.client.host if request.client else 'x'}:{email}"
    attempt = await db.login_attempts.find_one({"identifier": ident})
    now = datetime.now(timezone.utc)
    if attempt and attempt.get("count", 0) >= 5:
        locked = datetime.fromisoformat(attempt["last"]) + timedelta(minutes=15)
        if now < locked:
            raise HTTPException(429, "Too many attempts. Try again in 15 minutes.")
        await db.login_attempts.delete_one({"identifier": ident})
    user = await db.users.find_one({"email": email})
    if not user or not verify_password(body.password, user["password_hash"]):
        await db.login_attempts.update_one({"identifier": ident}, {"$inc": {"count": 1}, "$set": {"last": now.isoformat()}}, upsert=True)
        raise HTTPException(401, "Invalid email or password")
    await db.login_attempts.delete_one({"identifier": ident})
    set_auth_cookies(request, response, str(user["_id"]), email)
    return {"id": str(user["_id"]), "email": email, "name": user.get("name"), "role": user["role"]}


@api.post("/auth/logout")
async def logout(request: Request, response: Response):
    flags = _cookie_flags(request)
    response.delete_cookie("access_token", path="/", secure=flags["secure"], samesite=flags["samesite"])
    response.delete_cookie("refresh_token", path="/", secure=flags["secure"], samesite=flags["samesite"])
    return {"ok": True}


@api.get("/auth/me")
async def me(user: dict = Depends(get_current_user)):
    return user


@api.post("/auth/refresh")
async def refresh(request: Request, response: Response):
    token = request.cookies.get("refresh_token")
    if not token:
        raise HTTPException(401, "No refresh token")
    try:
        payload = jwt.decode(token, os.environ["JWT_SECRET"], algorithms=[JWT_ALGORITHM])
    except jwt.InvalidTokenError:
        raise HTTPException(401, "Invalid token")
    if payload.get("type") != "refresh":
        raise HTTPException(401, "Invalid token type")
    sub = payload.get("sub")
    if not sub or not ObjectId.is_valid(sub):
        raise HTTPException(401, "Invalid token subject")
    user = await db.users.find_one({"_id": ObjectId(sub)})
    if not user:
        raise HTTPException(401, "User not found")
    set_auth_cookies(request, response, str(user["_id"]), user["email"])
    return {"ok": True}


@api.get("/apps")
async def list_apps():
    docs = await db.apps.find().sort([("order", 1), ("created_at", -1)]).to_list(500)
    return [AppDoc.from_mongo(d).public() for d in docs]


@api.get("/apps/{slug}")
async def get_app(slug: str):
    doc = await db.apps.find_one({"slug": slug})
    if not doc:
        raise HTTPException(404, "App not found")
    return AppDoc.from_mongo(doc).public()


@api.post("/apps")
async def create_app(body: AppIn, _: dict = Depends(get_current_user)):
    body.slug = await unique_slug(body)
    doc = AppDoc(**body.model_dump())
    res = await db.apps.insert_one(doc.to_mongo())
    doc.id = str(res.inserted_id)
    return doc.public()


@api.put("/apps/{app_id}")
async def update_app(app_id: str, body: AppIn, _: dict = Depends(get_current_user)):
    if not ObjectId.is_valid(app_id):
        raise HTTPException(404, "Not found")
    body.slug = await unique_slug(body, ObjectId(app_id))
    res = await db.apps.update_one({"_id": ObjectId(app_id)}, {"$set": body.model_dump()})
    if res.matched_count == 0:
        raise HTTPException(404, "Not found")
    return AppDoc.from_mongo(await db.apps.find_one({"_id": ObjectId(app_id)})).public()


@api.delete("/apps/{app_id}")
async def delete_app(app_id: str, _: dict = Depends(get_current_user)):
    if not ObjectId.is_valid(app_id):
        raise HTTPException(404, "Not found")
    res = await db.apps.delete_one({"_id": ObjectId(app_id)})
    if res.deleted_count == 0:
        raise HTTPException(404, "Not found")
    return {"ok": True}


# --- Admin: Game / App Order Management ---

async def _get_order_version() -> int:
    meta = await db.meta.find_one({"_id": "apps_order_version"})
    return int(meta.get("version", 0)) if meta else 0


@api.get("/admin/apps/order")
async def get_apps_order(response: Response, _: dict = Depends(get_current_user)):
    docs = await db.apps.find().sort([("order", 1), ("created_at", -1)]).to_list(500)
    version = await _get_order_version()
    response.headers["X-Order-Version"] = str(version)
    return [AppDoc.from_mongo(d).public() for d in docs]


@api.put("/admin/apps/order")
async def update_apps_order(body: AppOrderBulkIn, response: Response, _: dict = Depends(get_current_user)):
    ids = [item.id for item in body.items]
    if len(ids) != len(set(ids)):
        raise HTTPException(400, "Duplicate app IDs in order payload")
    orders = [item.order for item in body.items]
    if len(orders) != len(set(orders)):
        raise HTTPException(400, "Duplicate order values are not allowed")

    obj_ids = [ObjectId(i) for i in ids]
    existing = await db.apps.find({"_id": {"$in": obj_ids}}, {"_id": 1}).to_list(len(obj_ids) + 1)
    if len(existing) != len(obj_ids):
        raise HTTPException(404, "One or more app IDs do not exist")

    now_iso = datetime.now(timezone.utc).isoformat()
    if body.expected_version is not None:
        if body.expected_version == 0:
            meta_res = await db.meta.find_one_and_update(
                {"_id": "apps_order_version", "$or": [{"version": 0}, {"version": {"$exists": False}}]},
                {"$set": {"version": 1, "at": now_iso}},
                upsert=False,
                return_document=ReturnDocument.AFTER,
            )
            if not meta_res:
                try:
                    await db.meta.insert_one({"_id": "apps_order_version", "version": 1, "at": now_iso})
                    new_version = 1
                except DuplicateKeyError:
                    raise HTTPException(409, "App order was modified by another admin. Please reload and try again.")
            else:
                new_version = int(meta_res["version"])
        else:
            meta_res = await db.meta.find_one_and_update(
                {"_id": "apps_order_version", "version": body.expected_version},
                {"$inc": {"version": 1}, "$set": {"at": now_iso}},
                return_document=ReturnDocument.AFTER,
            )
            if not meta_res:
                raise HTTPException(409, "App order was modified by another admin. Please reload and try again.")
            new_version = int(meta_res["version"])
    else:
        meta_res = await db.meta.find_one_and_update(
            {"_id": "apps_order_version"},
            {"$inc": {"version": 1}, "$set": {"at": now_iso}},
            upsert=True,
            return_document=ReturnDocument.AFTER,
        )
        new_version = int(meta_res["version"]) if meta_res else 1

    ops = [UpdateOne({"_id": ObjectId(item.id)}, {"$set": {"order": item.order}}) for item in body.items]
    if ops:
        try:
            async with await client.start_session() as session:
                async with session.start_transaction():
                    await db.apps.bulk_write(ops, ordered=True, session=session)
        except OperationFailure as exc:
            # Standalone MongoDB topologies do not support multi-document transactions (code 20 / IllegalOperation)
            if exc.code in (20, 263) or "Transaction numbers are only allowed" in str(exc):
                await db.apps.bulk_write(ops, ordered=True)
            else:
                raise

    docs = await db.apps.find().sort([("order", 1), ("created_at", -1)]).to_list(500)
    response.headers["X-Order-Version"] = str(new_version)
    return {"ok": True, "version": new_version, "apps": [AppDoc.from_mongo(d).public() for d in docs]}


# --- Admin & Public: SEO Management ---

@api.get("/admin/seo")
async def list_seo_pages(
    q: Optional[str] = Query(default=None),
    page_type: Optional[str] = Query(default=None),
    _: dict = Depends(get_current_user),
):
    query: Dict[str, Any] = {}
    if page_type and page_type != "all":
        query["page_type"] = page_type
    if q and q.strip():
        escaped = re.escape(q.strip())
        query["$or"] = [
            {"page_name": {"$regex": escaped, "$options": "i"}},
            {"route": {"$regex": escaped, "$options": "i"}},
            {"seo_title": {"$regex": escaped, "$options": "i"}},
        ]
    docs = await db.seo_pages.find(query).sort([("updated_at", -1)]).to_list(500)
    return [SeoPageDoc.from_mongo(d).public() for d in docs]


@api.get("/admin/seo/{seo_id}")
async def get_seo_page_admin(seo_id: str, _: dict = Depends(get_current_user)):
    if not ObjectId.is_valid(seo_id):
        raise HTTPException(404, "Not found")
    doc = await db.seo_pages.find_one({"_id": ObjectId(seo_id)})
    if not doc:
        raise HTTPException(404, "Not found")
    return SeoPageDoc.from_mongo(doc).public()


@api.post("/admin/seo")
async def create_seo_page(body: SeoPageIn, _: dict = Depends(get_current_user)):
    if await db.seo_pages.find_one({"route": body.route}):
        raise HTTPException(409, f"An SEO record for route '{body.route}' already exists")
    now = datetime.now(timezone.utc).isoformat()
    doc = SeoPageDoc(**body.model_dump(), created_at=now, updated_at=now)
    try:
        res = await db.seo_pages.insert_one(doc.to_mongo())
    except DuplicateKeyError:
        raise HTTPException(409, f"An SEO record for route '{body.route}' already exists")
    doc.id = str(res.inserted_id)
    return doc.public()


@api.put("/admin/seo/{seo_id}")
async def update_seo_page(seo_id: str, body: SeoPageIn, _: dict = Depends(get_current_user)):
    if not ObjectId.is_valid(seo_id):
        raise HTTPException(404, "Not found")
    oid = ObjectId(seo_id)
    if await db.seo_pages.find_one({"route": body.route, "_id": {"$ne": oid}}):
        raise HTTPException(409, f"Another SEO record for route '{body.route}' already exists")
    updates = {**body.model_dump(), "updated_at": datetime.now(timezone.utc).isoformat()}
    try:
        res = await db.seo_pages.update_one({"_id": oid}, {"$set": updates})
    except DuplicateKeyError:
        raise HTTPException(409, f"Another SEO record for route '{body.route}' already exists")
    if res.matched_count == 0:
        raise HTTPException(404, "Not found")
    return SeoPageDoc.from_mongo(await db.seo_pages.find_one({"_id": oid})).public()


@api.delete("/admin/seo/{seo_id}")
async def delete_seo_page(seo_id: str, _: dict = Depends(get_current_user)):
    if not ObjectId.is_valid(seo_id):
        raise HTTPException(404, "Not found")
    res = await db.seo_pages.delete_one({"_id": ObjectId(seo_id)})
    if res.deleted_count == 0:
        raise HTTPException(404, "Not found")
    return {"ok": True}


async def _find_public_seo(raw_route: str):
    try:
        norm = normalize_route(raw_route)
    except ValueError:
        return {"found": False, "seo": None}
    if norm == "/admin" or norm.startswith("/admin/"):
        return {"found": False, "seo": None}
    doc = await db.seo_pages.find_one({"route": norm, "is_active": True})
    if not doc:
        return {"found": False, "seo": None}
    return {"found": True, "seo": SeoPageDoc.from_mongo(doc).public_render()}


@api.get("/seo")
async def get_public_seo_by_query(route: str = Query(default="/")):
    return await _find_public_seo(route)


@api.get("/seo/{route:path}")
async def get_public_seo_by_path(route: str):
    return await _find_public_seo(route)


# --- Admin & Public: Site / Homepage SEO Content ---

@api.get("/site-content/{content_key}")
async def get_public_site_content(content_key: str):
    if content_key not in ALLOWED_SITE_CONTENT_KEYS:
        raise HTTPException(404, "Not found")
    doc = await db.site_content.find_one({"content_key": content_key})
    if not doc:
        return {"found": False, "content_key": content_key, "content": None}
    return {"found": True, "content_key": content_key, "content": doc["content"]}


@api.get("/admin/site-content")
async def get_admin_site_content(_: dict = Depends(get_current_user)):
    docs = await db.site_content.find().to_list(50)
    return [SiteContentDoc.from_mongo(d).public() for d in docs]


@api.put("/admin/site-content")
async def upsert_admin_site_content(body: SiteContentIn, _: dict = Depends(get_current_user)):
    now = datetime.now(timezone.utc).isoformat()
    payload = body.content
    await db.site_content.update_one(
        {"content_key": body.content_key},
        {"$set": {"content_key": body.content_key, "content": payload, "updated_at": now}},
        upsert=True,
    )
    doc = await db.site_content.find_one({"content_key": body.content_key})
    return SiteContentDoc.from_mongo(doc).public()


@api.delete("/admin/site-content/{content_key}")
async def reset_admin_site_content(content_key: str, _: dict = Depends(get_current_user)):
    if content_key not in ALLOWED_SITE_CONTENT_KEYS:
        raise HTTPException(404, "Not found")
    await db.site_content.delete_one({"content_key": content_key})
    return {"ok": True}


app.include_router(api)

_cors_origins = [o.strip().rstrip("/") for o in os.environ.get('CORS_ORIGINS', '*').split(',') if o.strip()]


@app.middleware("http")
async def add_security_headers(request: Request, call_next):
    # CSRF defense-in-depth for cross-site cookie-authenticated mutations
    if (
        request.method in ("POST", "PUT", "DELETE", "PATCH")
        and ("access_token" in request.cookies or "refresh_token" in request.cookies)
        and _cors_origins != ["*"]
    ):
        origin = request.headers.get("origin", "").strip().rstrip("/")
        if origin and origin not in _cors_origins:
            return JSONResponse(status_code=403, content={"detail": "Cross-site request blocked"})
    response = await call_next(request)
    response.headers.setdefault("X-Content-Type-Options", "nosniff")
    response.headers.setdefault("X-Frame-Options", "DENY")
    response.headers.setdefault("Referrer-Policy", "strict-origin-when-cross-origin")
    response.headers.setdefault("Permissions-Policy", "camera=(), microphone=(), geolocation=()")
    if request.url.path.startswith("/api/admin") or request.url.path.startswith("/api/auth"):
        response.headers["Cache-Control"] = "no-store"
    return response


# Register CORSMiddleware last so it is outermost and applies headers to all responses (including 4xx/5xx)
app.add_middleware(
    CORSMiddleware,
    allow_credentials=True,
    allow_origins=_cors_origins,
    allow_methods=["GET", "POST", "PUT", "DELETE", "OPTIONS"],
    allow_headers=["Content-Type", "Authorization", "Accept"],
    expose_headers=["X-Order-Version"],
)

@app.on_event("startup")
async def startup():
    await db.users.create_index("email", unique=True)
    await db.login_attempts.create_index("identifier")
    await db.apps.create_index([("order", 1)])
    await db.apps.create_index("slug")
    await db.seo_pages.create_index("route", unique=True)
    await db.seo_pages.create_index("page_type")
    await db.site_content.create_index("content_key", unique=True)
    get_required_env("JWT_SECRET")
    email = get_required_env("ADMIN_EMAIL").lower()
    admin_password = get_required_env("ADMIN_PASSWORD")
    if not await db.users.find_one({"email": email}):
        await db.users.insert_one({"email": email, "password_hash": hash_password(admin_password),
                                   "name": "Admin", "role": "admin", "created_at": datetime.now(timezone.utc).isoformat()})
    if await db.apps.count_documents({}) == 0:
        await db.apps.insert_many([AppDoc(**d).to_mongo() for d in seed_docs()])
    await apply_logo_map()
    await apply_pins()
    await apply_batch2()
    if not await db.meta.find_one({"_id": "batch3"}):
        await db.apps.update_one({"slug": "jeet-rummy"}, {"$set": {"icon_url": "/logos/jeet-rummy.webp"}})
        await db.meta.insert_one({"_id": "batch3", "at": datetime.now(timezone.utc).isoformat()})
    if not await db.meta.find_one({"_id": "batch4"}):
        for slug in BATCH4:
            await db.apps.update_one({"slug": slug}, {"$set": {"icon_url": f"/logos/{slug}.webp"}})
        await db.meta.insert_one({"_id": "batch4", "at": datetime.now(timezone.utc).isoformat()})
    if not await db.meta.find_one({"_id": "batch5"}):
        for slug in ("123-rummy", "rush-gala"):
            await db.apps.update_one({"slug": slug}, {"$set": {"icon_url": f"/logos/{slug}.webp"}})
        await db.meta.insert_one({"_id": "batch5", "at": datetime.now(timezone.utc).isoformat()})
    if not await db.meta.find_one({"_id": "batch6"}):
        await db.apps.update_one({"slug": "vip-rummy"}, {"$set": {"icon_url": "/logos/vip-rummy.webp"}})
        await db.meta.insert_one({"_id": "batch6", "at": datetime.now(timezone.utc).isoformat()})
    if not await db.meta.find_one({"_id": "bonus_v1"}):
        apps = await db.apps.find({}, {"_id": 1}).sort("order", 1).to_list(1000)
        for i, a in enumerate(apps):
            await db.apps.update_one({"_id": a["_id"]}, {"$set": {"bonus": BONUSES[(i * 5) % len(BONUSES)]}})
        await db.meta.insert_one({"_id": "bonus_v1", "at": datetime.now(timezone.utc).isoformat()})
    if not await db.meta.find_one({"_id": "jeet_spin_v1"}):
        await db.apps.update_one({"slug": "jeet-spin"}, {"$set": {
            "download_url": "https://www.jeetspin18.com/?code=SYHB65BK34N&t=1793351497", "bonus": "₹34", "is_new": True,
            "description": "Jeet Spin is an Android gaming application where users can explore Rummy, Teen Patti, Poker, Ludo, Slot, Card, and Wheel-based games. New users may receive a ₹34 signup bonus after completing registration and mobile verification."}})
        await db.meta.insert_one({"_id": "jeet_spin_v1", "at": datetime.now(timezone.utc).isoformat()})
    if not await db.meta.find_one({"_id": "content_new_v1"}):
        await db.apps.update_many({"slug": {"$in": CONTENT_NEW_V1}}, {"$set": {"is_new": True}})
        await db.meta.insert_one({"_id": "content_new_v1", "at": datetime.now(timezone.utc).isoformat()})
    await db.apps.update_many({"slug": {"$in": CONTENT_NEW_V2}}, {"$set": {"is_new": True}})
    if not await db.meta.find_one({"_id": "download_links_v1"}):
        for name, url in DOWNLOAD_LINKS_V1.items():
            await db.apps.update_many({"name": {"$regex": f"^{re.escape(name)}$", "$options": "i"}}, {"$set": {"download_url": url}})
        await db.meta.insert_one({"_id": "download_links_v1", "at": datetime.now(timezone.utc).isoformat()})
    if not await db.meta.find_one({"_id": "download_links_fallback_v1"}):
        await db.apps.update_many({"$or": [{"download_url": ""}, {"download_url": None}, {"download_url": {"$exists": False}}]},
                                  {"$set": {"download_url": "https://goldrummy10.com/?code=BDMPQPE8BRH&t=1794630738"}})
        await db.meta.insert_one({"_id": "download_links_fallback_v1", "at": datetime.now(timezone.utc).isoformat()})


DOWNLOAD_LINKS_V1 = {
    "Yono VIP": "https://uonovipgame.com/?code=3CRDD2AY6MK&t=1794687928",
    "Spin 777": "https://spin777cc.com/?code=7V985HSK82G&t=1794687960",
    "MBM Bet": "https://www.mbmbet29.com/?code=UPHW96NCRXP&t=1794687985",
    "Yono Games": "https://youonogameearn.com/?code=6XD7S2GFZ84&t=1794688016",
    "Max Rummy": "https://www.maxrummy9.com/?code=QUM5U52XBAF&t=1794688055",
    "Slots Winner": "https://slotswinnerf.com/?code=PGVWNCBRK48&t=1794688077",
    "Yono Rummy": "https://yonorummy067.com/?code=TQJDF4DZ8GF&t=1794688099",
    "Spin 101": "https://spin101-aa.vip/?code=P4CCWSGB76R&t=1794688143",
    "Boss Rummy": "https://www.bossrummyo.com/?code=9HFG4TUEQNC&t=1794688164",
    "Jaiho Spin": "https://rummyzipl.com/?code=NSXGA6SK&t=1794688191",
    "ABC Rummy": "https://www.abcrummy9.com/?code=75CZUX3DYG5&t=1794688241",
    "101 Z": "https://101zvip2.com/?code=M3X9UUTDQWD&t=1794688269",
    "Hindi 777": "https://www.hindi777agent4.com/?code=7LFUH3DA3N1&t=1794688292",
    "789 Jackpots": "https://join789jackpots.cc/?code=XPZDNFEPQTC&t=1794688321",
    "Bingo 101": "https://bingo101aa.com/?code=3WF6CD2F98W&t=1794688342",
    "Hii Rummy": "https://joinhirummy.net/?code=RX3M684BMN1&t=1794688363",
    "Yono Arcade": "https://yonoreferral9.com/?code=F55QP3NHE1Y&t=1794688383",
    "Spin Gold": "https://spingoldl.com/?code=HLTER63BEBQ&t=1794688409",
    "Rummy 77": "https://rummy77g.vip/?code=F3VJGQGJZGA&t=1794688493",
    "Game Rummy": "https://gamerummyj.com/?code=Q6WHBBEP4V2&t=1794688519",
    "IND Slots": "https://www.indslotspromocode.com/?code=G75NM343L56&t=1794688541",
    "Rumble Rummy": "https://rumblerummyyonoapp.net/?code=UC0AE5MJPNG&t=1794688566",
    "IND Club": "https://indclubkkk.com/?code=34U454A27B5&t=1794688603",
    "Rummy 888": "https://rummy888vip38.com/?code=7WT9V1J85ZP&t=1794688628",
    "Yono Slots": "https://www.yonoslotsn.com/?code=PJBAD6CJBEP&t=1794688650",
    "Dhan Game": "https://www.dhanwinmember.com/?code=L2VP7J7LZLB&t=1794688674",
    "Joy Rummy": "https://www.joyrummyjet.com/?code=J5KT74KD2R1&t=1794688720",
    "YN 777": "https://www.y729.com/?code=4SWY9JZTZQJ&t=1794688746",
    "Maha Games": "https://mahagames-90.com/?code=J24FDY2SPJ6&t=1794688770",
    "Jeet Spin": "https://www.jeetspin18.com/?code=SYHB65BK34N&t=1794688796",
    "OK Rummy": "https://www.okrummy50.com/?code=ZS89YKYZWZ4&t=1794688820",
    "567 Slots": "https://join567slots.com/?code=5HAS7MJRCKF&t=1794688844",
    "Spin Rummy": "https://spinrummy.co/?code=7K948VQD2CB&t=1794688868",
    "Club INR": "https://www.clubinr.in/?code=9VC7LPA94FW&t=1794688893",
    "INR Rummy": "https://inrrummysvip.vip/?code=8QUB5LERG6T&t=1794688920",
    "Saga Slots": "https://www.sagaslots45.com/?code=0QH7S1XYFTX&t=1794688942",
    "Slots Spin": "https://slotsspin.xyz/?code=XT2LHN2ARW3&t=1794688965",
    "Gogo Rummy": "https://www.playgogoclub.com/?code=8FWG7PAYE2F&t=1794688993",
    "Rummy Ludo": "https://www.rummyludo1.com/?code=VK01ZMLK7TW&t=1794689018",
    "Money Rummy": "https://moneyrummyyy.com/?code=T1X2R7CC2MT&t=1794689037",
}


BONUSES = ["₹49", "₹51", "₹75", "₹99", "₹101", "₹121", "₹151", "₹175", "₹199", "₹201", "₹251", "₹299", "₹59", "₹88", "₹111", "₹149", "₹225"]


CONTENT_NEW_V1 = ["jaiho-91", "mbm-bet", "spin-777", "567-slots", "jaiho777-vip", "game-rummy", "hindi-777", "777-game",
                  "yn-777-apk", "jaiho-arcade", "saga-slots", "rummy-888", "jaiho-777-apk", "yes-spin", "good-slots-app",
                  "slots-winner", "789-jackpots", "top-rummy", "diwa-game-2", "joy-rummy-2", "diwa-777", "neta-vip",
                  "ind-club", "share-slots", "diwa-win", "diwa-vip-2", "diwa-slots"]
CONTENT_NEW_V2 = ["yono-777", "spin-crush", "love-rummy", "ever-777", "share-slots-2", "spin-gold", "jaiho-win", "spin-lucky", "mkm-bet"]


BATCH4 = ["diwa-game-2", "diwa-slots", "diwa-vip-2", "diwa-win", "hi-rummy", "hindi-777", "jaiho-91-games-2-2",
          "jaiho-arcade", "jaiho777-vip", "maha-yono-games", "slots-winner", "spin-101", "spin-101-2", "yono-slots-app"]


BATCH2 = [("spin-dost", "Spin Dost"), ("teen-patti-gold", "Teen Patti Gold"),
          ("yono-rummy-store", "Yono Rummy Store"), ("yono-rummy-games", "Yono Rummy Games")]


async def apply_batch2():
    if await db.meta.find_one({"_id": "batch2"}):
        return
    await db.apps.update_one({"slug": "yono-rummy-apk"}, {"$set": {"icon_url": "/logos/yono-rummy.webp"}})
    for i, slug in enumerate(PINNED_V1[10:]):
        await db.apps.update_one({"slug": slug}, {"$set": {"order": -986 + i}})
    for i, (slug, name) in enumerate(BATCH2):
        fields = {"icon_url": f"/logos/{slug}.webp", "order": -990 + i, "is_new": True}
        if await db.apps.find_one({"slug": slug}):
            await db.apps.update_one({"slug": slug}, {"$set": fields})
        else:
            await db.apps.insert_one(AppDoc(slug=slug, name=name, **fields).to_mongo())
    await db.meta.insert_one({"_id": "batch2", "at": datetime.now(timezone.utc).isoformat()})


PINNED_V1 = ["yono-games", "yono-rummy-apk", "567-slots", "maha-games", "yono-slots-app", "golds-rummy", "money-rummy",
             "slots-spin", "max-rummy-apk", "123-rummy", "jaiho-play", "teen-patti-master-apk", "spin-rummy", "jeet-rummy",
             "jeet-spin", "yono-vip", "jaiho-91", "vip-rummy", "abc-rummy-apk", "win-rummy-apk", "ok-rummy-app"]


async def apply_pins():
    if await db.meta.find_one({"_id": "pin_v1"}):
        return
    for i, slug in enumerate(PINNED_V1):
        await db.apps.update_one({"slug": slug}, {"$set": {"order": -1000 + i}})
    await db.meta.insert_one({"_id": "pin_v1", "at": datetime.now(timezone.utc).isoformat()})


async def apply_logo_map():
    path = ROOT_DIR / "logo_map.json"
    if not path.exists():
        return
    data = json.loads(path.read_text())
    for slug, url in data.get("logos", {}).items():
        await db.apps.update_one({"slug": slug, "icon_url": {"$regex": "^https://abcrummygames.com/wp-content/"}}, {"$set": {"icon_url": url}})
    new_apps = data.get("new_apps", [])
    for i, a in enumerate(new_apps):
        if not await db.apps.find_one({"slug": a["slug"]}):
            await db.apps.insert_one(AppDoc(**a, is_new=True, order=i - len(new_apps)).to_mongo())


@app.on_event("shutdown")
async def shutdown():
    client.close()
