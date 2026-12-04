import { useEffect, useState } from "react";
import { Search } from "lucide-react";
import { Link } from "react-router-dom";
import { loadApps, cachedApps } from "../lib/appsCache";
import { NEW_APPS, NEW_APPS_PATH } from "../lib/newApps";
import { AppRow } from "./AppRow";

const TAB = "relative flex-1 py-2.5 text-center text-[17px] sm:text-[19px] font-extrabold border-2 border-[#ddd] transition-colors";
const ACTIVE_BAR = <span className="absolute left-1/2 -bottom-[2px] h-[3px] w-10 -translate-x-1/2 bg-[var(--gold)] rounded-full" />;

// Tabs: "All Apps" -> home, "New Apps" -> its own page (/new-apps/).
export const AppTabs = ({ active }) => (
  <div className="flex" data-testid="category-tabs-container">
    {[{ id: "all", label: "All Apps", to: "/" }, { id: "new", label: "New Apps", to: NEW_APPS_PATH }].map((t) => (
      <Link key={t.id} to={t.to} data-testid={`tab-${t.id}-apps`}
        className={`${TAB} ${active === t.id ? "tab-active" : "bg-[#f2f2f2] text-black hover:bg-white"}`}>
        {t.label}
        {active === t.id && ACTIVE_BAR}
      </Link>
    ))}
  </div>
);

export const useApps = () => {
  const [apps, setApps] = useState(() => cachedApps() || []);
  const [loading, setLoading] = useState(() => !cachedApps());
  useEffect(() => {
    loadApps().then((l) => { setApps(Array.isArray(l) ? l : []); setLoading(false); });
  }, []);
  return { apps, loading };
};

export const pickNewApps = (apps) => apps.filter((a) => NEW_APPS.includes(a?.slug));

export const AppRows = ({ apps, loading, prefix }) => (
  <ul className="flex flex-col gap-[6px] p-1.5 bg-white" data-testid="app-list">
    {loading && [0, 1, 2, 3].map((i) => <li key={i} className="h-[78px] rounded-[10px] bg-slate-100 animate-pulse" />)}
    {!loading && apps.length === 0 && (
      <li data-testid="app-list-empty" className="py-10 text-center text-sm font-semibold text-slate-500">Apps jald hi add honge. Telegram join karein!</li>
    )}
    {apps.map((a, i) => <AppRow key={`${prefix}-${a.id}`} app={a} index={i} />)}
  </ul>
);

const AppSearch = ({ value, onChange }) => (
  <form role="search" onSubmit={(e) => e.preventDefault()} className="bg-white px-2.5 py-1.5" data-testid="app-search-form">
    <div className="flex items-center rounded-full border border-slate-200 bg-slate-50 pl-4 pr-[3px] py-[3px] shadow-sm transition-colors focus-within:border-[#1e7be0] focus-within:bg-white">
      <input type="search" value={value} onChange={(e) => onChange(e.target.value)} placeholder="App search" aria-label="App search"
        className="min-w-0 flex-1 bg-transparent text-[14px] text-slate-800 placeholder:text-slate-500 outline-none" data-testid="app-search-input" />
      <button type="submit" aria-label="Search" className="grid h-8 w-8 shrink-0 place-items-center rounded-full bg-[#1e7be0] text-white hover:bg-[#1667c0] transition-colors" data-testid="app-search-button">
        <Search size={16} strokeWidth={2.5} />
      </button>
    </div>
  </form>
);

export const AppList = () => {
  const { apps, loading } = useApps();
  const [q, setQ] = useState("");
  const term = q.trim().toLowerCase();
  const shown = term ? apps.filter((a) => (a?.name || "").toLowerCase().includes(term)) : apps;
  return (
    <section data-testid="app-list-section">
      <AppSearch value={q} onChange={setQ} />
      <AppTabs active="all" />
      {term && !loading && shown.length === 0
        ? <p className="bg-white py-8 text-center text-sm font-semibold text-slate-600" data-testid="app-search-empty">"{q}" naam ka koi app nahi mila.</p>
        : <AppRows apps={shown} loading={loading} prefix="all" />}
    </section>
  );
};
