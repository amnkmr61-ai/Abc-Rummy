import { useState } from "react";
import { useLocation } from "react-router-dom";
import { Download, X } from "lucide-react";

const DEFAULT_LINK = "https://goldrummy10.com/?code=BDMPQPE8BRH&t=1794630738";
const HIDE_ON_PATHS = new Set(["/apps", "/all-yono-games", "/yono-games", "/new-yono-games"]);

export const StickyDownload = () => {
  const { pathname } = useLocation();
  const [closed, setClosed] = useState(false);
  const normPath = pathname.length > 1 ? pathname.replace(/\/+$/, "") : pathname;
  if (closed || pathname.startsWith("/admin") || HIDE_ON_PATHS.has(normPath)) return null;
  const close = () => setClosed(true);
  const href = DEFAULT_LINK;
  return (
    <div className="sticky-dl-bar fixed bottom-0 left-1/2 z-40 w-full max-w-[560px] -translate-x-1/2 px-3 pb-[max(10px,env(safe-area-inset-bottom))] pt-2 bg-gradient-to-t from-white via-white/90 to-transparent" data-testid="sticky-download-bar">
      <a href={href} target="_blank" rel="nofollow noopener noreferrer sponsored" data-testid="sticky-download-button"
        className="sticky-dl flex items-center justify-center gap-3 rounded-full border-2 border-[#3a0012] bg-gradient-to-r from-[#ff1f6d] via-[#e8125a] to-[#c40a48] py-3 text-[17px] font-extrabold uppercase tracking-wide text-white shadow-[0_6px_18px_rgba(232,18,90,.45)] transition-transform hover:scale-[1.02] active:scale-[.98]">
        <Download size={22} strokeWidth={3} /> Download Now
      </a>
      <button type="button" onClick={close} aria-label="Close download button" data-testid="sticky-download-close"
        className="absolute right-1.5 top-0 grid h-7 w-7 place-items-center rounded-full border-2 border-white bg-[#1b1f2a] text-white shadow-md transition-transform hover:scale-110">
        <X size={14} strokeWidth={3} />
      </button>
    </div>
  );
};
