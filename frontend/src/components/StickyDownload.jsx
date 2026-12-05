import { useEffect, useState } from "react";
import { useLocation } from "react-router-dom";
import { Download, X } from "lucide-react";
import { http } from "../lib/site";

const HIDE_ON_PATHS = new Set(["/apps", "/all-yono-games", "/yono-games", "/new-yono-games"]);
const CACHE_TTL_MS = 60 * 1000;

let cachedSettings = null;
let cachedAt = 0;
let pendingFetch = null;
const listeners = new Set();

const notifyListeners = () => {
  listeners.forEach((fn) => fn(cachedSettings));
};

export const invalidateStickyDownloadCache = () => {
  cachedSettings = null;
  cachedAt = 0;
  pendingFetch = null;
  notifyListeners();
};

export const isValidHttpUrl = (val) => {
  const s = String(val || "").trim();
  if (!s || s.length > 500) return false;
  try {
    const u = new URL(s);
    return u.protocol === "http:" || u.protocol === "https:";
  } catch (e) {
    return false;
  }
};

const fetchStickySettings = () => {
  const fresh = cachedSettings && Date.now() - cachedAt < CACHE_TTL_MS;
  if (fresh) return Promise.resolve(cachedSettings);
  if (!pendingFetch) {
    pendingFetch = http
      .get("/site-content/sticky_download_button")
      .then((res) => {
        const record = res.data?.found ? res.data.content : null;
        cachedSettings = record;
        cachedAt = Date.now();
        pendingFetch = null;
        return record;
      })
      .catch(() => {
        pendingFetch = null;
        return cachedSettings;
      });
  }
  return pendingFetch;
};

export const StickyDownload = () => {
  const { pathname } = useLocation();
  const [closed, setClosed] = useState(false);
  const [settings, setSettings] = useState(() => cachedSettings);

  useEffect(() => {
    let active = true;
    const sync = () => {
      fetchStickySettings().then((data) => {
        if (active) setSettings(data);
      });
    };
    sync();
    const onInvalidate = () => {
      if (active) sync();
    };
    listeners.add(onInvalidate);
    return () => {
      active = false;
      listeners.delete(onInvalidate);
    };
  }, []);

  const normPath = pathname.length > 1 ? pathname.replace(/\/+$/, "") : pathname;
  if (closed || pathname.startsWith("/admin") || HIDE_ON_PATHS.has(normPath)) return null;
  if (!settings || settings.enabled !== true) return null;

  const href = isValidHttpUrl(settings.download_url) ? settings.download_url.trim() : null;
  const label = String(settings.text || "").trim();
  if (!href || !label) return null;

  return (
    <div
      className="sticky-dl-bar fixed bottom-0 left-1/2 z-40 w-full max-w-[560px] -translate-x-1/2 px-3 pb-[max(10px,env(safe-area-inset-bottom))] pt-2 bg-gradient-to-t from-white via-white/90 to-transparent"
      data-testid="sticky-download-bar"
    >
      <a
        href={href}
        target="_blank"
        rel="nofollow noopener noreferrer sponsored"
        data-testid="sticky-download-button"
        className="sticky-dl flex items-center justify-center gap-3 rounded-full border-2 border-[#3a0012] bg-gradient-to-r from-[#ff1f6d] via-[#e8125a] to-[#c40a48] py-3 text-[17px] font-extrabold uppercase tracking-wide text-white shadow-[0_6px_18px_rgba(232,18,90,.45)] transition-transform hover:scale-[1.02] active:scale-[.98]"
      >
        <Download size={22} strokeWidth={3} /> {label}
      </a>
      <button
        type="button"
        onClick={() => setClosed(true)}
        aria-label="Close download button"
        data-testid="sticky-download-close"
        className="absolute right-1.5 top-0 grid h-7 w-7 place-items-center rounded-full border-2 border-white bg-[#1b1f2a] text-white shadow-md transition-transform hover:scale-110"
      >
        <X size={14} strokeWidth={3} />
      </button>
    </div>
  );
};
