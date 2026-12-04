import { http } from "./site";

const KEY = "abc_apps_v2";
const CACHE_TTL_MS = 5 * 60 * 1000;

const dedupeApps = (items) => {
  if (!Array.isArray(items)) return [];
  const seen = new Set();
  return items.filter((a) => {
    const key = a?.id || a?.slug;
    if (!key || seen.has(key)) return false;
    seen.add(key);
    return true;
  });
};

const readStored = () => {
  try {
    const raw = JSON.parse(localStorage.getItem(KEY));
    if (raw && Array.isArray(raw.items) && raw.items.length > 0) {
      return { items: dedupeApps(raw.items), fresh: Date.now() - (raw.ts || 0) < CACHE_TTL_MS };
    }
    return null;
  } catch (e) {
    return null;
  }
};

let list = null;
let storedMeta = readStored();
let stored = storedMeta?.items || null;
let pending = null;
let lastError = null;

const warmed = [];
const preload = (apps) => {
  apps.forEach((a) => {
    if (!a?.icon_url) return;
    const img = new Image();
    img.referrerPolicy = "no-referrer";
    img.src = a.icon_url;
    warmed.push(img);
  });
};

export const cachedApps = () => list || stored;
export const cachedApp = (slug) => (list || stored)?.find((a) => a.slug === slug) || null;
export const appsError = () => lastError;

export const invalidateApps = () => {
  list = null;
  stored = null;
  storedMeta = null;
  pending = null;
  lastError = null;
  try { localStorage.removeItem(KEY); } catch (e) { /* ignore */ }
};

if (stored) preload(stored.slice(0, 12));

export const loadApps = (force = false) => {
  if (!force && list && list.length > 0) return Promise.resolve(list);
  if (!pending || force) {
    lastError = null;
    pending = http.get("/apps")
      .then((r) => {
        if (!Array.isArray(r.data)) {
          throw new Error("Invalid /apps response format");
        }
        const cleaned = dedupeApps(r.data);
        if (cleaned.length > 0) {
          list = cleaned;
          stored = cleaned;
          preload(cleaned);
          try {
            localStorage.setItem(KEY, JSON.stringify({ ts: Date.now(), items: cleaned }));
          } catch (e) { /* storage full */ }
        } else {
          // Do not cache empty array in `list` permanently; allow future retries
          list = null;
        }
        lastError = null;
        pending = null;
        return cleaned;
      })
      .catch((err) => {
        pending = null;
        lastError = err?.message || "Failed to load apps";
        return list || stored || [];
      });
  }
  return pending;
};
