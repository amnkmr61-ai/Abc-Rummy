import { useCallback, useEffect, useMemo, useState } from "react";
import { toast } from "sonner";
import { AlertTriangle, CheckCircle2, Pencil, RefreshCw, Save, Search, Sparkles, X } from "lucide-react";
import { http, formatErr } from "../../lib/site";
import { AppIcon } from "../AppIcon";
import { invalidateGameSeoCache, invalidateSeoCache } from "../Seo";

const PAGE_SIZE = 20;

const buildWarnings = (form, row, allRows) => {
  const w = [];
  const fk = (form.focus_keyword || "").trim();
  const title = (form.seo_title || "").trim();
  const desc = (form.meta_description || "").trim();
  const canonical = (form.canonical_url || "").trim();
  const ogImg = (form.og_image || row.icon_url || "").trim();

  if (!fk) w.push("Missing focus keyword.");
  if (!title) w.push("Missing SEO title.");
  if (!desc) w.push("Missing meta description.");
  if (!canonical) w.push("Missing canonical URL.");
  else if (!/^https?:\/\/.+/i.test(canonical)) w.push("Canonical URL must start with http:// or https://.");
  if (!ogImg) w.push("Missing game image.");
  if (fk && title && !title.toLowerCase().includes(fk.toLowerCase())) {
    w.push("Focus keyword is not included in the SEO title.");
  }
  if (fk && desc && !desc.toLowerCase().includes(fk.toLowerCase())) {
    w.push("Focus keyword is not included in the meta description.");
  }

  const tLow = title.toLowerCase();
  const dLow = desc.toLowerCase();
  if (tLow && allRows.some((r) => r.game_slug !== row.game_slug && (r.seo?.seo_title || "").trim().toLowerCase() === tLow)) {
    w.push("Duplicate SEO title found on another game.");
  }
  if (dLow && allRows.some((r) => r.game_slug !== row.game_slug && (r.seo?.meta_description || "").trim().toLowerCase() === dLow)) {
    w.push("Duplicate meta description found on another game.");
  }
  return w;
};

const GameSeoEditor = ({ row, allRows, onSaved, onCancel }) => {
  const origin = typeof window !== "undefined" ? window.location.origin : "https://abc-rummy-yz7s.vercel.app";
  const initial = row.seo || {
    focus_keyword: row.game_name || "",
    secondary_keywords: [`${row.game_name} APK`, `${row.game_name} app`, `${row.game_name} download`],
    seo_title: `${row.game_name} APK Download | ABC Rummy Games`,
    meta_description: row.description || "",
    canonical_url: `${origin}/game/${row.game_slug}/`,
    robots_index: true,
    robots_follow: true,
    og_title: `${row.game_name} APK Download | ABC Rummy Games`,
    og_description: row.description || "",
    og_image: row.icon_url?.startsWith("/") ? `${origin}${row.icon_url}` : (row.icon_url || ""),
    twitter_title: `${row.game_name} APK Download | ABC Rummy Games`,
    twitter_description: row.description || "",
    schema_enabled: true,
  };

  const [form, setForm] = useState({
    ...initial,
    secondary_keywords_text: Array.isArray(initial.secondary_keywords) ? initial.secondary_keywords.join(", ") : "",
  });
  const [hasRecord, setHasRecord] = useState(Boolean(row.seo));
  const [busy, setBusy] = useState(false);

  const setField = (k) => (e) => setForm((p) => ({ ...p, [k]: e.target.value }));
  const setCheck = (k) => (e) => setForm((p) => ({ ...p, [k]: e.target.checked }));

  const warnings = useMemo(() => buildWarnings(form, row, allRows), [form, row, allRows]);

  const handleSave = async (e) => {
    e.preventDefault();
    setBusy(true);
    try {
      const payload = {
        focus_keyword: form.focus_keyword,
        seo_title: form.seo_title,
        meta_description: form.meta_description,
        secondary_keywords: String(form.secondary_keywords_text || "")
          .split(",")
          .map((s) => s.trim())
          .filter(Boolean),
        canonical_url: form.canonical_url,
        robots_index: Boolean(form.robots_index),
        robots_follow: Boolean(form.robots_follow),
        og_title: form.og_title,
        og_description: form.og_description,
        og_image: form.og_image,
        twitter_title: form.twitter_title,
        twitter_description: form.twitter_description,
        schema_enabled: Boolean(form.schema_enabled),
      };
      await http.put(`/admin/game-seo/${row.game_slug}`, payload);
      invalidateGameSeoCache(row.game_slug);
      invalidateSeoCache(`/game/${row.game_slug}`);
      toast.success(`SEO saved for ${row.game_name}`);
      onSaved();
    } catch (ex) {
      toast.error(formatErr(ex.response?.data?.detail));
    } finally {
      setBusy(false);
    }
  };

  const handleGenerate = async (regenerate = false) => {
    if (regenerate && !window.confirm(`Regenerate and overwrite SEO for ${row.game_name}?`)) return;
    setBusy(true);
    try {
      const endpoint = regenerate
        ? `/admin/game-seo/${row.game_slug}/regenerate`
        : `/admin/game-seo/${row.game_slug}/generate`;
      const { data } = await http.post(endpoint);
      if (data?.seo) {
        setForm({
          ...data.seo,
          secondary_keywords_text: Array.isArray(data.seo.secondary_keywords) ? data.seo.secondary_keywords.join(", ") : "",
        });
        setHasRecord(true);
      }
      invalidateGameSeoCache(row.game_slug);
      invalidateSeoCache(`/game/${row.game_slug}`);
      toast.success(regenerate ? "SEO regenerated!" : "Initial SEO generated!");
    } catch (ex) {
      toast.error(formatErr(ex.response?.data?.detail));
    } finally {
      setBusy(false);
    }
  };

  return (
    <form onSubmit={handleSave} className="space-y-3 rounded-xl border p-3 bg-white" data-testid="game-seo-editor">
      <div className="flex items-center justify-between gap-2 border-b pb-2">
        <div className="flex items-center gap-2 min-w-0">
          <AppIcon app={{ name: row.game_name, icon_url: row.icon_url }} className="w-9 h-9 rounded-md text-xs shrink-0" />
          <div className="min-w-0">
            <h3 className="font-bold text-sm truncate">{row.game_name}</h3>
            <p className="text-[11px] text-slate-500 truncate">/game/{row.game_slug}/</p>
          </div>
        </div>
        <button type="button" onClick={onCancel} className="p-1.5 text-slate-500 hover:text-slate-800" aria-label="Close">
          <X size={18} />
        </button>
      </div>

      <div className="flex flex-wrap gap-2">
        {!hasRecord ? (
          <button
            type="button"
            disabled={busy}
            onClick={() => handleGenerate(false)}
            className="flex items-center gap-1 rounded-lg bg-emerald-600 px-3 py-1.5 text-xs font-bold text-white hover:bg-emerald-700 disabled:opacity-60"
            data-testid="game-seo-generate-btn"
          >
            <Sparkles size={13} /> Generate SEO
          </button>
        ) : (
          <button
            type="button"
            disabled={busy}
            onClick={() => handleGenerate(true)}
            className="flex items-center gap-1 rounded-lg border border-amber-400 bg-amber-50 px-3 py-1.5 text-xs font-bold text-amber-800 hover:bg-amber-100 disabled:opacity-60"
            data-testid="game-seo-regenerate-btn"
          >
            <RefreshCw size={13} /> Regenerate SEO
          </button>
        )}
      </div>

      <div className="rounded-lg border bg-slate-50 p-3 space-y-1" data-testid="game-seo-preview">
        <span className="text-[10px] font-bold uppercase tracking-wider text-slate-500">Google Search Preview</span>
        <p className="text-[15px] font-medium text-[#1a0dab] leading-snug truncate">
          {form.seo_title || `${row.game_name} APK Download`}
        </p>
        <p className="text-[11px] text-[#006621] truncate">
          {form.canonical_url || `${origin}/game/${row.game_slug}/`}
        </p>
        <p className="text-[12px] text-[#545454] line-clamp-2">
          {form.meta_description || "Add a meta description to preview how this game appears in search results."}
        </p>
      </div>

      {warnings.length > 0 && (
        <div className="rounded-lg border border-amber-200 bg-amber-50 p-2.5 space-y-1" data-testid="game-seo-warnings">
          <p className="flex items-center gap-1 text-xs font-bold text-amber-800">
            <AlertTriangle size={13} /> SEO Suggestions ({warnings.length})
          </p>
          <ul className="list-disc pl-4 text-[11px] text-amber-800 space-y-0.5">
            {warnings.map((w) => <li key={w}>{w}</li>)}
          </ul>
        </div>
      )}

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
        <div>
          <label className="block text-xs font-bold text-slate-700 mb-1">Focus Keyword</label>
          <input className="w-full rounded-lg border px-2.5 py-2 text-sm" value={form.focus_keyword || ""} onChange={setField("focus_keyword")} required />
        </div>
        <div>
          <label className="block text-xs font-bold text-slate-700 mb-1">Secondary Keywords (comma-separated)</label>
          <input className="w-full rounded-lg border px-2.5 py-2 text-sm" value={form.secondary_keywords_text} onChange={setField("secondary_keywords_text")} />
        </div>
      </div>

      <div>
        <label className="block text-xs font-bold text-slate-700 mb-1">SEO Title ({(form.seo_title || "").length} chars)</label>
        <input className="w-full rounded-lg border px-2.5 py-2 text-sm" maxLength={200} value={form.seo_title || ""} onChange={setField("seo_title")} required />
      </div>

      <div>
        <label className="block text-xs font-bold text-slate-700 mb-1">Meta Description ({(form.meta_description || "").length} chars)</label>
        <textarea rows={3} className="w-full rounded-lg border px-2.5 py-2 text-sm" maxLength={500} value={form.meta_description || ""} onChange={setField("meta_description")} required />
      </div>

      <div>
        <label className="block text-xs font-bold text-slate-700 mb-1">Canonical URL</label>
        <input type="url" className="w-full rounded-lg border px-2.5 py-2 text-sm" value={form.canonical_url || ""} onChange={setField("canonical_url")} />
      </div>

      <div className="grid grid-cols-3 gap-2 rounded-lg border p-2.5 bg-slate-50 text-xs font-bold text-slate-700">
        <label className="flex items-center gap-1.5 cursor-pointer">
          <input type="checkbox" checked={Boolean(form.robots_index)} onChange={setCheck("robots_index")} /> Index
        </label>
        <label className="flex items-center gap-1.5 cursor-pointer">
          <input type="checkbox" checked={Boolean(form.robots_follow)} onChange={setCheck("robots_follow")} /> Follow
        </label>
        <label className="flex items-center gap-1.5 cursor-pointer">
          <input type="checkbox" checked={Boolean(form.schema_enabled)} onChange={setCheck("schema_enabled")} /> Schema
        </label>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
        <div>
          <label className="block text-xs font-bold text-slate-700 mb-1">Open Graph Title</label>
          <input className="w-full rounded-lg border px-2.5 py-2 text-sm" value={form.og_title || ""} onChange={setField("og_title")} />
        </div>
        <div>
          <label className="block text-xs font-bold text-slate-700 mb-1">Open Graph Image URL</label>
          <input className="w-full rounded-lg border px-2.5 py-2 text-sm" value={form.og_image || ""} onChange={setField("og_image")} />
        </div>
      </div>

      <div>
        <label className="block text-xs font-bold text-slate-700 mb-1">Open Graph Description</label>
        <textarea rows={2} className="w-full rounded-lg border px-2.5 py-2 text-sm" value={form.og_description || ""} onChange={setField("og_description")} />
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-2.5">
        <div>
          <label className="block text-xs font-bold text-slate-700 mb-1">Twitter Title</label>
          <input className="w-full rounded-lg border px-2.5 py-2 text-sm" value={form.twitter_title || ""} onChange={setField("twitter_title")} />
        </div>
        <div>
          <label className="block text-xs font-bold text-slate-700 mb-1">Twitter Description</label>
          <input className="w-full rounded-lg border px-2.5 py-2 text-sm" value={form.twitter_description || ""} onChange={setField("twitter_description")} />
        </div>
      </div>

      <div className="flex gap-2 pt-1">
        <button
          type="submit"
          disabled={busy}
          className="dl-btn flex-1 rounded-lg py-2.5 text-sm font-bold text-white flex items-center justify-center gap-1.5 disabled:opacity-60"
          data-testid="game-seo-save-btn"
        >
          <Save size={15} /> {busy ? "Saving..." : "Save SEO"}
        </button>
        <button type="button" onClick={onCancel} className="rounded-lg border px-4 py-2.5 text-sm font-bold text-slate-700">
          Cancel
        </button>
      </div>
    </form>
  );
};

export const ManageGameSeo = () => {
  const [rows, setRows] = useState([]);
  const [loading, setLoading] = useState(true);
  const [q, setQ] = useState("");
  const [statusFilter, setStatusFilter] = useState("all");
  const [page, setPage] = useState(1);
  const [editing, setEditing] = useState(null);
  const [bulkStatus, setBulkStatus] = useState("");
  const [error, setError] = useState("");

  const loadRows = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const { data } = await http.get("/admin/game-seo");
      if (!Array.isArray(data)) throw new Error("Unexpected response from Game SEO API");
      setRows(data);
    } catch (ex) {
      const msg = formatErr(ex.response?.data?.detail) || ex.message || "Failed to load Game SEO";
      setError(msg);
      toast.error(msg);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadRows();
  }, [loadRows]);

  const filtered = useMemo(() => {
    const term = q.trim().toLowerCase();
    return rows.filter((r) => {
      if (term && !r.game_name.toLowerCase().includes(term) && !r.game_slug.toLowerCase().includes(term)) return false;
      if (statusFilter === "completed" && !r.completed) return false;
      if (statusFilter === "incomplete" && r.completed) return false;
      return true;
    });
  }, [rows, q, statusFilter]);

  const totalPages = Math.max(1, Math.ceil(filtered.length / PAGE_SIZE));
  const safePage = Math.max(1, Math.min(page, totalPages));
  const pageRows = filtered.slice((safePage - 1) * PAGE_SIZE, safePage * PAGE_SIZE);
  const missingRows = useMemo(() => rows.filter((r) => !r.completed), [rows]);

  const runBulkGenerate = async (overwrite = false) => {
    const targets = overwrite ? rows : missingRows;
    if (targets.length === 0) {
      toast.info("All games already have SEO records.");
      return;
    }
    if (overwrite && !window.confirm(`Regenerate SEO for all ${targets.length} games? This will overwrite existing manual edits.`)) {
      return;
    }
    const BATCH = 20;
    let done = 0;
    let generated = 0;
    const failed = [];
    for (let i = 0; i < targets.length; i += BATCH) {
      const slice = targets.slice(i, i + BATCH).map((r) => r.game_slug);
      setBulkStatus(`Processing ${Math.min(i + BATCH, targets.length)} / ${targets.length}...`);
      try {
        const { data } = await http.post("/admin/game-seo/bulk-generate", { game_slugs: slice, overwrite });
        generated += data?.generated || 0;
        if (Array.isArray(data?.errors)) failed.push(...data.errors);
      } catch (ex) {
        failed.push({ slug: `batch-${i}`, error: formatErr(ex.response?.data?.detail) });
      }
      done += slice.length;
    }
    setBulkStatus("");
    invalidateGameSeoCache();
    toast.success(`Processed ${done} games (${generated} generated, ${failed.length} errors).`);
    loadRows();
  };

  if (editing) {
    return (
      <GameSeoEditor
        row={editing}
        allRows={rows}
        onSaved={() => { setEditing(null); loadRows(); }}
        onCancel={() => setEditing(null)}
      />
    );
  }

  return (
    <div className="space-y-3" data-testid="manage-game-seo">
      <div className="rounded-xl border bg-slate-50 p-3 space-y-2">
        <div className="flex flex-wrap items-center justify-between gap-2">
          <div>
            <h2 className="font-display font-extrabold text-base">Game SEO Manager</h2>
            <p className="text-xs text-slate-600">
              {rows.length - missingRows.length} / {rows.length} games completed · {missingRows.length} missing SEO
            </p>
          </div>
          <div className="flex flex-wrap gap-1.5">
            <button
              type="button"
              disabled={Boolean(bulkStatus) || missingRows.length === 0}
              onClick={() => runBulkGenerate(false)}
              className="flex items-center gap-1 rounded-lg bg-emerald-600 px-2.5 py-1.5 text-xs font-bold text-white hover:bg-emerald-700 disabled:opacity-50"
              data-testid="bulk-generate-missing-btn"
            >
              <Sparkles size={13} /> Generate Missing ({missingRows.length})
            </button>
          </div>
        </div>
        {bulkStatus && <p className="text-xs font-bold text-blue-700">{bulkStatus}</p>}
      </div>

      <div className="flex flex-wrap gap-2">
        <div className="relative flex-1 min-w-[180px]">
          <Search size={14} className="absolute left-2.5 top-1/2 -translate-y-1/2 text-slate-400" />
          <input
            type="search"
            value={q}
            onChange={(e) => { setQ(e.target.value); setPage(1); }}
            placeholder="Search game name or slug..."
            className="w-full rounded-lg border pl-8 pr-3 py-1.5 text-sm"
            data-testid="game-seo-search"
          />
        </div>
        <select
          value={statusFilter}
          onChange={(e) => { setStatusFilter(e.target.value); setPage(1); }}
          className="rounded-lg border px-2.5 py-1.5 text-xs font-bold"
          data-testid="game-seo-filter"
        >
          <option value="all">All ({rows.length})</option>
          <option value="completed">Completed ({rows.length - missingRows.length})</option>
          <option value="incomplete">Incomplete ({missingRows.length})</option>
        </select>
      </div>

      {error && (
        <div className="rounded-lg border border-red-200 bg-red-50 p-3 flex items-center justify-between gap-2" data-testid="game-seo-error">
          <p className="text-xs font-semibold text-red-700">{error}</p>
          <button type="button" onClick={loadRows} className="rounded bg-red-600 px-2.5 py-1 text-xs font-bold text-white">
            Retry
          </button>
        </div>
      )}

      {loading ? (
        <p className="p-4 text-sm text-slate-500">Loading games SEO...</p>
      ) : (
        <ul className="space-y-2" data-testid="game-seo-list">
          {pageRows.map((r) => (
            <li key={r.game_id} className="flex items-center gap-2 rounded-lg border p-2 bg-white">
              <AppIcon app={{ name: r.game_name, icon_url: r.icon_url }} className="w-10 h-10 rounded-md text-xs shrink-0" />
              <div className="flex-1 min-w-0">
                <div className="flex items-center gap-1.5">
                  <p className="font-bold text-sm truncate">{r.game_name}</p>
                  {r.completed ? (
                    <span className="inline-flex items-center gap-0.5 rounded bg-emerald-50 px-1.5 py-0.5 text-[10px] font-bold text-emerald-700">
                      <CheckCircle2 size={10} /> SEO
                    </span>
                  ) : (
                    <span className="rounded bg-amber-50 px-1.5 py-0.5 text-[10px] font-bold text-amber-700">Missing</span>
                  )}
                </div>
                <p className="text-[11px] text-slate-500 truncate">/{r.game_slug}/ · KW: {r.seo?.focus_keyword || "—"}</p>
                <p className="text-[11px] text-slate-600 truncate">{r.seo?.seo_title || "No SEO title yet"}</p>
              </div>
              <button
                type="button"
                onClick={() => setEditing(r)}
                className="flex items-center gap-1 rounded-lg border px-2.5 py-1.5 text-xs font-bold text-blue-700 hover:bg-blue-50"
                data-testid={`edit-game-seo-${r.game_slug}`}
              >
                <Pencil size={13} /> Edit
              </button>
            </li>
          ))}
        </ul>
      )}

      {totalPages > 1 && (
        <div className="flex items-center justify-center gap-2 pt-1">
          <button
            type="button"
            disabled={safePage === 1}
            onClick={() => setPage((p) => p - 1)}
            className="rounded border px-2.5 py-1 text-xs font-bold disabled:opacity-40"
          >
            Prev
          </button>
          <span className="text-xs font-bold text-slate-600">Page {safePage} / {totalPages}</span>
          <button
            type="button"
            disabled={safePage === totalPages}
            onClick={() => setPage((p) => p + 1)}
            className="rounded border px-2.5 py-1 text-xs font-bold disabled:opacity-40"
          >
            Next
          </button>
        </div>
      )}
    </div>
  );
};
