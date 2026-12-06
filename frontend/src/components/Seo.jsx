import { useEffect } from "react";
import { http } from "../lib/site";

export const SITE_KEYWORDS =
  "abc rummy, abc rummy games, abc rummy apk, abc rummy apk download, abcrummygames, abcrummygames.com, all rummy app, all yono games, all yono app, yono games, yono rummy, yono rummy apk, yono slots, yono 777, yono vip, yono arcade, all yono games list, new yono games, new rummy app, best rummy app, rummy apk download, teen patti apk, teen patti master, real cash rummy app, rummy sign up bonus, yono free bonus, ₹51 bonus rummy, ₹500 bonus yono app, upi withdrawal rummy, ₹100 withdrawal rummy, latest yono games 2026, yono promo code, rummy telegram, yono telegram";

const DEFAULT_OG_IMAGE = "https://abcrummygames.com/abc-rummy-games-logo-512.png";
const DEFAULT_ROBOTS = "index, follow, max-image-preview:large, max-snippet:-1";

export const normalizeSeoRoute = (raw = "/") => {
  let r = String(raw || "/").trim().split("?")[0].split("#")[0];
  if (!r.startsWith("/")) r = `/${r}`;
  r = r.replace(/\/+/g, "/");
  if (r.length > 1) r = r.replace(/\/+$/, "");
  return r || "/";
};

const seoCache = new Map();
const gameSeoCache = new Map();
const GAME_SEO_TTL_MS = 60 * 1000;

export const invalidateSeoCache = (route) => {
  if (route) seoCache.delete(normalizeSeoRoute(route));
  else seoCache.clear();
};

export const invalidateGameSeoCache = (slug) => {
  if (slug) gameSeoCache.delete(String(slug).trim());
  else gameSeoCache.clear();
};

const setMeta = (sel, attr, val, createTag) => {
  let el = document.querySelector(sel);
  if (!el && createTag) {
    el = document.createElement(createTag.tag);
    Object.entries(createTag.attrs).forEach(([k, v]) => el.setAttribute(k, v));
    document.head.appendChild(el);
  }
  if (el) el.setAttribute(attr, val);
};

const removeCustomJsonLd = () => {
  document.querySelectorAll('script[type="application/ld+json"][data-seo-custom="1"]').forEach((el) => el.remove());
};

export const Seo = ({ title, description, path = "/", keywords = SITE_KEYWORDS, type = "website", robots, gameSlug, onGameSeoLoaded }) => {
  useEffect(() => {
    let active = true;
    const normPath = normalizeSeoRoute(path);
    const isAdmin = normPath === "/admin" || normPath.startsWith("/admin/");

    const applyMeta = (custom) => {
      if (!active) return;
      const origin = typeof window !== "undefined" && window.location?.origin ? window.location.origin : "https://abc-rummy-yz7s.vercel.app";
      const defaultUrl = `${origin}${path}`;
      const finalTitle = custom?.seo_title || title;
      const finalDesc = custom?.meta_description || description;
      const finalKeywords = custom?.meta_keywords || keywords;
      const finalCanonical = custom?.canonical_url || defaultUrl;
      const finalOgTitle = custom?.og_title || finalTitle;
      const finalOgDesc = custom?.og_description || finalDesc;
      const finalOgImage = custom?.og_image || DEFAULT_OG_IMAGE;
      const finalTwTitle = custom?.twitter_title || finalTitle;
      const finalTwDesc = custom?.twitter_description || finalDesc;
      const finalRobots = isAdmin ? "noindex, nofollow" : (robots || custom?.robots || DEFAULT_ROBOTS);

      document.title = finalTitle;
      setMeta('meta[name="description"]', "content", finalDesc, { tag: "meta", attrs: { name: "description" } });
      setMeta('meta[name="keywords"]', "content", finalKeywords, { tag: "meta", attrs: { name: "keywords" } });
      setMeta('meta[property="og:title"]', "content", finalOgTitle, { tag: "meta", attrs: { property: "og:title" } });
      setMeta('meta[property="og:description"]', "content", finalOgDesc, { tag: "meta", attrs: { property: "og:description" } });
      setMeta('meta[property="og:url"]', "content", finalCanonical, { tag: "meta", attrs: { property: "og:url" } });
      setMeta('meta[property="og:image"]', "content", finalOgImage, { tag: "meta", attrs: { property: "og:image" } });
      setMeta('meta[property="og:type"]', "content", type, { tag: "meta", attrs: { property: "og:type" } });
      setMeta('meta[name="twitter:title"]', "content", finalTwTitle, { tag: "meta", attrs: { name: "twitter:title" } });
      setMeta('meta[name="twitter:description"]', "content", finalTwDesc, { tag: "meta", attrs: { name: "twitter:description" } });
      setMeta('meta[name="twitter:image"]', "content", finalOgImage, { tag: "meta", attrs: { name: "twitter:image" } });
      setMeta('link[rel="canonical"]', "href", finalCanonical, { tag: "link", attrs: { rel: "canonical" } });
      setMeta('meta[name="robots"]', "content", finalRobots, { tag: "meta", attrs: { name: "robots" } });

      removeCustomJsonLd();
      if (!isAdmin && custom?.structured_data) {
        try {
          JSON.parse(custom.structured_data);
          const script = document.createElement("script");
          script.type = "application/ld+json";
          script.dataset.seoCustom = "1";
          script.text = custom.structured_data;
          document.head.appendChild(script);
        } catch (e) {
          /* ignore invalid json-ld */
        }
      }
    };

    // Apply defaults immediately on route change so stale metadata never lingers
    applyMeta(null);

    if (isAdmin) {
      return () => { active = false; removeCustomJsonLd(); };
    }

    if (gameSlug) {
      const slugKey = String(gameSlug).trim();
      const cachedEntry = gameSeoCache.get(slugKey);
      if (cachedEntry && Date.now() - cachedEntry.ts < GAME_SEO_TTL_MS) {
        if (cachedEntry.record) applyMeta(cachedEntry.record);
        if (onGameSeoLoaded) onGameSeoLoaded(cachedEntry.record);
        return () => { active = false; removeCustomJsonLd(); };
      }

      http.get(`/game-seo/${encodeURIComponent(slugKey)}`)
        .then((res) => {
          if (!active) return;
          const record = res.data?.found ? res.data.seo : null;
          gameSeoCache.set(slugKey, { ts: Date.now(), record });
          if (record) applyMeta(record);
          if (onGameSeoLoaded) onGameSeoLoaded(record);
        })
        .catch(() => {
          if (active && onGameSeoLoaded) onGameSeoLoaded(null);
        });

      return () => {
        active = false;
        removeCustomJsonLd();
      };
    }

    if (seoCache.has(normPath)) {
      const cached = seoCache.get(normPath);
      if (cached) applyMeta(cached);
      return () => { active = false; removeCustomJsonLd(); };
    }

    http.get("/seo", { params: { route: normPath } })
      .then((res) => {
        if (!active) return;
        const record = res.data?.found ? res.data.seo : null;
        seoCache.set(normPath, record);
        if (record) applyMeta(record);
      })
      .catch(() => { /* keep default fallback metadata */ });

    return () => {
      active = false;
      removeCustomJsonLd();
    };
  }, [title, description, path, keywords, type, robots, gameSlug, onGameSeoLoaded]);
  return null;
};
