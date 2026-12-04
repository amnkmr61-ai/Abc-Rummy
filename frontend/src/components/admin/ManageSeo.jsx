import { useCallback, useEffect, useMemo, useState } from "react";
import { toast } from "sonner";
import { Pencil, Plus, Search, Trash2, X } from "lucide-react";
import { http, formatErr } from "../../lib/site";
import { CATEGORIES } from "../../lib/categories";
import { NEW_APPS_PATH } from "../../lib/newApps";
import { PAGES } from "../../pages/InfoPage";
import { invalidateSeoCache } from "../Seo";

const PAGE_TYPES = [
  { value: "home", label: "Homepage" },
  { value: "app", label: "Game / App Detail" },
  { value: "category", label: "Category Page" },
  { value: "new_apps", label: "New Apps Page" },
  { value: "static", label: "Static Info Page" },
  { value: "other", label: "Other Public Page" },
];

const ROBOTS_PRESETS = [
  "index, follow, max-image-preview:large, max-snippet:-1",
  "index, follow",
  "noindex, follow",
  "noindex, nofollow",
];

const EMPTY_SEO = {
  page_name: "",
  page_type: "home",
  route: "/",
  seo_title: "",
  meta_description: "",
  meta_keywords: "",
  canonical_url: "",
  og_title: "",
  og_description: "",
  og_image: "",
  twitter_title: "",
  twitter_description: "",
  robots: ROBOTS_PRESETS[0],
  structured_data: "",
  is_active: true,
};

const SeoForm = ({ initial, knownRoutes, onSave, onCancel }) => {
  const [f, setF] = useState({ ...EMPTY_SEO, ...initial });
  const [busy, setBusy] = useState(false);

  const set = (k) => (e) => setF((prev) => ({ ...prev, [k]: e.target.value }));

  const applyPresetRoute = (e) => {
    const idx = e.target.value;
    if (idx === "") return;
    const picked = knownRoutes[Number(idx)];
    if (!picked) return;
    setF((prev) => ({
      ...prev,
      page_name: picked.page_name,
      page_type: picked.page_type,
      route: picked.route,
      canonical_url: prev.canonical_url || `https://abcrummygames.com${picked.route === "/" ? "/" : picked.route}`,
    }));
  };

  const submit = async (e) => {
    e.preventDefault();
    if (f.structured_data.trim()) {
      try {
        const parsed = JSON.parse(f.structured_data);
        if (typeof parsed !== "object" || parsed === null) {
          toast.error("Structured data must be a JSON object or array");
          return;
        }
      } catch (err) {
        toast.error(`Invalid JSON-LD: ${err.message}`);
        return;
      }
    }
    setBusy(true);
    try {
      await onSave(f);
    } finally {
      setBusy(false);
    }
  };

  return (
    <form onSubmit={submit} className="rounded-xl border-2 border-blue-200 bg-blue-50/40 p-3 space-y-2.5" data-testid="admin-seo-form">
      <div className="flex items-center justify-between">
        <h3 className="text-sm font-extrabold text-slate-800">{f.id ? "Edit SEO Record" : "Create SEO Record"}</h3>
        <button type="button" onClick={onCancel} className="text-slate-500 hover:text-slate-800" aria-label="Close"><X size={16} /></button>
      </div>

      {!f.id && knownRoutes.length > 0 && (
        <label className="block text-xs font-bold text-slate-600">
          Quick-fill from existing website page (optional)
          <select defaultValue="" onChange={applyPresetRoute} className="mt-1 w-full rounded-lg border bg-white px-3 py-2 text-sm font-medium text-black" data-testid="seo-form-quick-pick">
            <option value="">-- Select an existing route --</option>
            {knownRoutes.map((r, idx) => (
              <option key={r.route} value={idx}>{r.label}</option>
            ))}
          </select>
        </label>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
        <label className="block text-xs font-bold text-slate-600">
          Page Name *
          <input required maxLength={200} className="mt-1 w-full rounded-lg border bg-white px-3 py-2 text-sm font-medium text-black" placeholder="Homepage" value={f.page_name} onChange={set("page_name")} data-testid="seo-form-page-name" />
        </label>
        <label className="block text-xs font-bold text-slate-600">
          Page Type *
          <select value={f.page_type} onChange={set("page_type")} className="mt-1 w-full rounded-lg border bg-white px-3 py-2 text-sm font-medium text-black" data-testid="seo-form-page-type">
            {PAGE_TYPES.map((t) => <option key={t.value} value={t.value}>{t.label}</option>)}
          </select>
        </label>
      </div>

      <label className="block text-xs font-bold text-slate-600">
        Page URL / Route *
        <input required maxLength={300} className="mt-1 w-full rounded-lg border bg-white px-3 py-2 text-sm font-medium text-black" placeholder="/ or /game/yono-rummy-apk" value={f.route} onChange={set("route")} data-testid="seo-form-route" />
      </label>

      <label className="block text-xs font-bold text-slate-600">
        SEO Title * ({f.seo_title.length}/200)
        <input required maxLength={200} className="mt-1 w-full rounded-lg border bg-white px-3 py-2 text-sm font-medium text-black" placeholder="Page SEO Title" value={f.seo_title} onChange={set("seo_title")} data-testid="seo-form-title" />
      </label>

      <label className="block text-xs font-bold text-slate-600">
        Meta Description * ({f.meta_description.length}/500)
        <textarea required rows={2} maxLength={500} className="mt-1 w-full rounded-lg border bg-white px-3 py-2 text-sm font-medium text-black" placeholder="Meta description..." value={f.meta_description} onChange={set("meta_description")} data-testid="seo-form-description" />
      </label>

      <label className="block text-xs font-bold text-slate-600">
        Meta Keywords
        <textarea rows={2} maxLength={1000} className="mt-1 w-full rounded-lg border bg-white px-3 py-2 text-sm font-medium text-black" placeholder="keyword 1, keyword 2..." value={f.meta_keywords} onChange={set("meta_keywords")} data-testid="seo-form-keywords" />
      </label>

      <label className="block text-xs font-bold text-slate-600">
        Canonical URL
        <input type="url" maxLength={500} className="mt-1 w-full rounded-lg border bg-white px-3 py-2 text-sm font-medium text-black" placeholder="https://abcrummygames.com/..." value={f.canonical_url} onChange={set("canonical_url")} data-testid="seo-form-canonical" />
      </label>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
        <label className="block text-xs font-bold text-slate-600">
          Open Graph Title
          <input maxLength={200} className="mt-1 w-full rounded-lg border bg-white px-3 py-2 text-sm font-medium text-black" placeholder="Defaults to SEO Title" value={f.og_title} onChange={set("og_title")} data-testid="seo-form-og-title" />
        </label>
        <label className="block text-xs font-bold text-slate-600">
          Open Graph Image URL
          <input maxLength={500} className="mt-1 w-full rounded-lg border bg-white px-3 py-2 text-sm font-medium text-black" placeholder="https://... or /banner-3.webp" value={f.og_image} onChange={set("og_image")} data-testid="seo-form-og-image" />
        </label>
      </div>

      <label className="block text-xs font-bold text-slate-600">
        Open Graph Description
        <textarea rows={2} maxLength={500} className="mt-1 w-full rounded-lg border bg-white px-3 py-2 text-sm font-medium text-black" placeholder="Defaults to Meta Description" value={f.og_description} onChange={set("og_description")} data-testid="seo-form-og-description" />
      </label>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2">
        <label className="block text-xs font-bold text-slate-600">
          Twitter Title
          <input maxLength={200} className="mt-1 w-full rounded-lg border bg-white px-3 py-2 text-sm font-medium text-black" placeholder="Defaults to SEO Title" value={f.twitter_title} onChange={set("twitter_title")} data-testid="seo-form-twitter-title" />
        </label>
        <label className="block text-xs font-bold text-slate-600">
          Robots Meta Directive
          <input list="seo-robots-presets" maxLength={150} className="mt-1 w-full rounded-lg border bg-white px-3 py-2 text-sm font-medium text-black" value={f.robots} onChange={set("robots")} data-testid="seo-form-robots" />
          <datalist id="seo-robots-presets">
            {ROBOTS_PRESETS.map((r) => <option key={r} value={r} />)}
          </datalist>
        </label>
      </div>

      <label className="block text-xs font-bold text-slate-600">
        Twitter Description
        <textarea rows={2} maxLength={500} className="mt-1 w-full rounded-lg border bg-white px-3 py-2 text-sm font-medium text-black" placeholder="Defaults to Meta Description" value={f.twitter_description} onChange={set("twitter_description")} data-testid="seo-form-twitter-description" />
      </label>

      <label className="block text-xs font-bold text-slate-600">
        Structured Data / JSON-LD (optional)
        <textarea rows={3} maxLength={20000} className="mt-1 w-full rounded-lg border bg-white px-3 py-2 font-mono text-xs text-black" placeholder='{"@context": "https://schema.org", ...}' value={f.structured_data} onChange={set("structured_data")} data-testid="seo-form-structured-data" />
      </label>

      <label className="flex items-center gap-2 text-sm font-bold text-slate-800 pt-1">
        <input type="checkbox" checked={Boolean(f.is_active)} onChange={(e) => setF((prev) => ({ ...prev, is_active: e.target.checked }))} data-testid="seo-form-is-active" />
        Active (apply on public page)
      </label>

      <div className="flex gap-2 pt-1">
        <button type="submit" disabled={busy} className="dl-btn flex-1 rounded-lg py-2 font-bold text-white disabled:opacity-60" data-testid="seo-form-save-btn">
          {busy ? "Saving..." : "Save SEO"}
        </button>
        <button type="button" onClick={onCancel} className="flex-1 rounded-lg border bg-white py-2 font-bold" data-testid="seo-form-cancel-btn">Cancel</button>
      </div>
    </form>
  );
};

export const ManageSeo = ({ apps = [] }) => {
  const [records, setRecords] = useState([]);
  const [loading, setLoading] = useState(true);
  const [search, setSearch] = useState("");
  const [typeFilter, setTypeFilter] = useState("all");
  const [editing, setEditing] = useState(null);

  const loadSeo = useCallback(async () => {
    setLoading(true);
    try {
      const { data } = await http.get("/admin/seo", {
        params: {
          q: search.trim() || undefined,
          page_type: typeFilter !== "all" ? typeFilter : undefined,
        },
      });
      setRecords(Array.isArray(data) ? data : []);
    } catch (ex) {
      toast.error(formatErr(ex.response?.data?.detail));
    } finally {
      setLoading(false);
    }
  }, [search, typeFilter]);

  useEffect(() => { loadSeo(); }, [loadSeo]);

  const knownRoutes = useMemo(() => {
    const base = [
      { label: "Homepage (/)", page_name: "Homepage", page_type: "home", route: "/" },
      { label: `New Apps (${NEW_APPS_PATH})`, page_name: "New Apps", page_type: "new_apps", route: NEW_APPS_PATH.replace(/\/+$/, "") },
      ...Object.entries(PAGES).map(([slug, info]) => ({
        label: `Static: ${info.h} (/${slug})`,
        page_name: info.h,
        page_type: "static",
        route: `/${slug}`,
      })),
      ...CATEGORIES.map((c) => ({
        label: `Category: ${c.h1} (${c.path})`,
        page_name: c.h1,
        page_type: "category",
        route: c.path.replace(/\/+$/, ""),
      })),
      ...apps.map((a) => ({
        label: `App: ${a.name} (/game/${a.slug})`,
        page_name: a.name,
        page_type: "app",
        route: `/game/${a.slug}`,
      })),
    ];
    return base;
  }, [apps]);

  const handleSave = async (form) => {
    try {
      if (form.id) {
        await http.put(`/admin/seo/${form.id}`, form);
        toast.success("SEO record updated!");
      } else {
        await http.post("/admin/seo", form);
        toast.success("SEO record created!");
      }
      invalidateSeoCache();
      setEditing(null);
      loadSeo();
    } catch (ex) {
      toast.error(formatErr(ex.response?.data?.detail));
    }
  };

  const handleDelete = async (rec) => {
    if (!window.confirm(`Delete SEO record for "${rec.page_name}" (${rec.route})? The page itself will remain and fall back to default SEO.`)) return;
    try {
      await http.delete(`/admin/seo/${rec.id}`);
      invalidateSeoCache();
      toast.success("SEO record deleted");
      loadSeo();
    } catch (ex) {
      toast.error(formatErr(ex.response?.data?.detail));
    }
  };

  return (
    <div className="space-y-3" data-testid="admin-seo-panel">
      {editing ? (
        <SeoForm initial={editing} knownRoutes={knownRoutes} onSave={handleSave} onCancel={() => setEditing(null)} />
      ) : (
        <button
          type="button"
          onClick={() => setEditing(EMPTY_SEO)}
          className="dl-btn w-full rounded-lg py-2.5 font-bold text-white flex items-center justify-center gap-1"
          data-testid="admin-add-seo-btn"
        >
          <Plus size={16} /> Add SEO Record
        </button>
      )}

      <div className="flex flex-col sm:flex-row gap-2">
        <div className="relative flex-1">
          <Search size={15} className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            type="search"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
            placeholder="Search by page name, route, or title..."
            className="w-full rounded-lg border pl-8 pr-3 py-2 text-sm"
            data-testid="admin-seo-search"
          />
        </div>
        <select
          value={typeFilter}
          onChange={(e) => setTypeFilter(e.target.value)}
          className="rounded-lg border bg-white px-3 py-2 text-sm font-semibold"
          data-testid="admin-seo-filter"
        >
          <option value="all">All Page Types</option>
          {PAGE_TYPES.map((t) => <option key={t.value} value={t.value}>{t.label}</option>)}
        </select>
      </div>

      {loading ? (
        <p className="py-6 text-center text-sm text-slate-500">Loading SEO records...</p>
      ) : records.length === 0 ? (
        <p className="rounded-lg border border-dashed py-8 text-center text-sm text-slate-500" data-testid="admin-seo-empty">
          No custom SEO records found. Public pages use their built-in default SEO until you add one.
        </p>
      ) : (
        <ul className="space-y-2" data-testid="admin-seo-list">
          {records.map((rec, i) => (
            <li key={rec.id} className="rounded-lg border bg-white p-2.5 space-y-1" data-testid={`admin-seo-row-${i + 1}`}>
              <div className="flex items-start justify-between gap-2">
                <div className="min-w-0 flex-1">
                  <div className="flex flex-wrap items-center gap-1.5">
                    <span className="font-bold text-sm text-slate-900">{rec.page_name}</span>
                    <span className="rounded bg-slate-100 px-1.5 py-0.5 text-[10px] font-bold uppercase text-slate-700">{rec.page_type}</span>
                    <span className={`rounded px-1.5 py-0.5 text-[10px] font-bold ${rec.is_active ? "bg-emerald-100 text-emerald-800" : "bg-amber-100 text-amber-800"}`}>
                      {rec.is_active ? "ACTIVE" : "INACTIVE"}
                    </span>
                  </div>
                  <p className="text-xs font-mono text-blue-700 truncate">{rec.route}</p>
                </div>
                <div className="flex items-center gap-1 shrink-0">
                  <button type="button" onClick={() => setEditing(rec)} className="p-1.5 text-blue-700" aria-label="Edit SEO" data-testid={`admin-seo-edit-${i + 1}`}>
                    <Pencil size={15} />
                  </button>
                  <button type="button" onClick={() => handleDelete(rec)} className="p-1.5 text-red-600" aria-label="Delete SEO" data-testid={`admin-seo-delete-${i + 1}`}>
                    <Trash2 size={15} />
                  </button>
                </div>
              </div>
              <p className="text-xs font-semibold text-slate-800 line-clamp-1">{rec.seo_title}</p>
              <p className="text-xs text-slate-500 line-clamp-2">{rec.meta_description}</p>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};
