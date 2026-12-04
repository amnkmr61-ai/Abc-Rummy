import { http } from "./site";

const KEY = "abc_apps_v1";
const readStored = () => {
  try { const v = JSON.parse(localStorage.getItem(KEY)); return Array.isArray(v) && v.length ? v : null; } catch (e) { return null; }
};

let list = null;
let stored = readStored();
let pending = null;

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

export const invalidateApps = () => {
  list = null;
  stored = null;
  pending = null;
  try { localStorage.removeItem(KEY); } catch (e) { /* ignore */ }
};

if (stored) preload(stored.slice(0, 12));

export const loadApps = () => {
  if (list) return Promise.resolve(list);
  if (!pending) {
    pending = http.get("/apps")
      .then((r) => {
        list = Array.isArray(r.data) ? r.data : [];
        preload(list);
        try { localStorage.setItem(KEY, JSON.stringify(list)); } catch (e) { /* storage full */ }
        return list;
      })
      .catch(() => { pending = null; return list || stored || []; });
  }
  return pending;
};
