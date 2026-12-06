import { useEffect, useState } from "react";
import { toast } from "sonner";
import { LogOut, Plus, Pencil, Trash2, ArrowUpDown, Globe, FileText, LayoutGrid, Download, Search } from "lucide-react";
import { http, formatErr, setAdminToken, clearAdminToken } from "../lib/site";
import { Seo } from "../components/Seo";
import { AppForm } from "./AppForm";
import { AppIcon } from "../components/AppIcon";
import { invalidateApps } from "../lib/appsCache";
import { ManageAppOrder } from "../components/admin/ManageAppOrder";
import { ManageSeo } from "../components/admin/ManageSeo";
import { ManageHomeContent } from "../components/admin/ManageHomeContent";
import { ManageStickyDownload } from "../components/admin/ManageStickyDownload";
import { ManageGameSeo } from "../components/admin/ManageGameSeo";

const Login = ({ onDone }) => {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [err, setErr] = useState("");
  const [busy, setBusy] = useState(false);
  const submit = async (e) => {
    e.preventDefault(); setBusy(true); setErr("");
    try {
      const { data } = await http.post("/auth/login", { email, password });
      if (data?.access_token) setAdminToken(data.access_token);
      onDone(data);
    }
    catch (ex) { setErr(formatErr(ex.response?.data?.detail) || ex.message); }
    finally { setBusy(false); }
  };
  return (
    <form onSubmit={submit} className="p-5 space-y-3" data-testid="admin-login-form">
      <h1 className="font-display font-extrabold text-2xl">Admin Login</h1>
      <input className="w-full rounded-lg border px-3 py-2.5" placeholder="Email" value={email} onChange={(e) => setEmail(e.target.value)} data-testid="admin-email-input" />
      <input type="password" className="w-full rounded-lg border px-3 py-2.5" placeholder="Password" value={password} onChange={(e) => setPassword(e.target.value)} data-testid="admin-password-input" />
      {err && <p className="text-sm font-semibold text-red-600" data-testid="admin-login-error">{err}</p>}
      <button disabled={busy} className="dl-btn w-full rounded-lg py-2.5 font-bold text-white disabled:opacity-60" data-testid="admin-login-button">{busy ? "..." : "Login"}</button>
    </form>
  );
};

const TABS = [
  { id: "apps", label: "Apps", icon: LayoutGrid },
  { id: "order", label: "App Order", icon: ArrowUpDown },
  { id: "seo", label: "SEO Pages", icon: Globe },
  { id: "game_seo", label: "Game SEO", icon: Search },
  { id: "home_content", label: "Home SEO", icon: FileText },
  { id: "sticky_download", label: "Sticky Button", icon: Download },
];

export default function Admin() {
  const [user, setUser] = useState(null);
  const [apps, setApps] = useState([]);
  const [editing, setEditing] = useState(null);
  const [tab, setTab] = useState("apps");

  const load = () => { invalidateApps(); return http.get("/apps").then((r) => setApps(Array.isArray(r.data) ? r.data : [])).catch(() => setApps([])); };
  useEffect(() => {
    http.get("/auth/me").then((r) => setUser(r.data)).catch(() => setUser(false));
    const onExpired = () => {
      toast.error("Session expired. Please login again.");
      setUser(false);
    };
    window.addEventListener("abc:auth-expired", onExpired);
    return () => window.removeEventListener("abc:auth-expired", onExpired);
  }, []);
  useEffect(() => { if (user) load(); }, [user]);

  const save = async (form) => {
    try {
      if (form.id) await http.put(`/apps/${form.id}`, form); else await http.post("/apps", form);
      toast.success("Saved!"); setEditing(null); load();
    } catch (ex) { toast.error(formatErr(ex.response?.data?.detail)); }
  };
  const remove = async (a) => {
    if (!window.confirm(`Delete ${a.name}?`)) return;
    await http.delete(`/apps/${a.id}`); toast.success("Deleted"); load();
  };
  const logout = async () => { clearAdminToken(); await http.post("/auth/logout").catch(() => {}); setUser(false); };

  const title = tab === "apps" ? "Manage Apps" : tab === "order" ? "Manage App Order" : tab === "seo" ? "SEO Management" : tab === "game_seo" ? "Game SEO Manager" : tab === "home_content" ? "Homepage SEO Content" : "Sticky Download Button";

  return (
    <main className="bg-white min-h-[70vh]" data-testid="admin-page">
      <Seo title="Admin - ABC Rummy Games" description="Admin panel" path="/admin" />
      {user === null && <p className="p-6 text-sm">Loading...</p>}
      {user === false && <Login onDone={setUser} />}
      {user && (
        <div className="p-3 space-y-3">
          <div className="flex items-center justify-between">
            <h1 className="font-display font-extrabold text-2xl">{title}</h1>
            <button onClick={logout} className="flex items-center gap-1 text-sm font-bold text-slate-600" data-testid="admin-logout-btn"><LogOut size={15} /> Logout</button>
          </div>

          <div className="grid grid-cols-3 sm:grid-cols-6 gap-1 rounded-lg bg-slate-100 p-1" role="tablist" data-testid="admin-tabs">
            {TABS.map(({ id, label, icon: Icon }) => (
              <button
                key={id}
                type="button"
                role="tab"
                aria-selected={tab === id}
                onClick={() => setTab(id)}
                className={`flex items-center justify-center gap-1 rounded-md py-2 px-1 text-[11px] sm:text-xs font-bold transition-colors ${
                  tab === id ? "bg-white text-blue-700 shadow-sm" : "text-slate-600 hover:text-slate-900"
                }`}
                data-testid={`admin-tab-${id}`}
              >
                <Icon size={13} />
                <span className="truncate">{label}</span>
              </button>
            ))}
          </div>

          {tab === "apps" && (
            <>
              {editing ? <AppForm initial={editing} onSave={save} onCancel={() => setEditing(null)} /> : (
                <button onClick={() => setEditing({ order: apps.length + 1 })} className="dl-btn w-full rounded-lg py-2.5 font-bold text-white flex items-center justify-center gap-1" data-testid="admin-add-app-btn"><Plus size={16} /> Add New App</button>
              )}
              <ul className="space-y-2" data-testid="admin-app-list">
                {apps.map((a, i) => (
                  <li key={a.id} className="flex items-center gap-2 rounded-lg border p-2" data-testid={`admin-app-row-${i + 1}`}>
                    <AppIcon app={a} className="w-11 h-11 rounded-md text-[14px]" />
                    <div className="flex-1 min-w-0">
                      <p className="font-bold truncate">{a.order}. {a.name} {a.is_new && <span className="ml-1 rounded bg-red-600 px-1 text-[10px] text-white">NEW</span>}</p>
                      <p className="text-xs text-slate-500 truncate">{a.bonus} · {a.min_withdraw} · {a.download_url}</p>
                    </div>
                    <button onClick={() => setEditing(a)} className="p-2 text-blue-700" data-testid={`admin-edit-btn-${i + 1}`} aria-label="Edit"><Pencil size={16} /></button>
                    <button onClick={() => remove(a)} className="p-2 text-red-600" data-testid={`admin-delete-btn-${i + 1}`} aria-label="Delete"><Trash2 size={16} /></button>
                  </li>
                ))}
              </ul>
            </>
          )}

          {tab === "order" && <ManageAppOrder onSaved={(updated) => setApps(updated)} />}
          {tab === "seo" && <ManageSeo apps={apps} />}
          {tab === "game_seo" && <ManageGameSeo />}
          {tab === "home_content" && <ManageHomeContent apps={apps} />}
          {tab === "sticky_download" && <ManageStickyDownload />}
        </div>
      )}
    </main>
  );
}
