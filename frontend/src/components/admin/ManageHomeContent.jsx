import { useEffect, useState } from "react";
import { toast } from "sonner";
import { ArrowDown, ArrowUp, Plus, RotateCcw, Save, Trash2 } from "lucide-react";
import { http, formatErr } from "../../lib/site";
import { DEFAULT_HOME_SEO, invalidateHomeSeoCache } from "../HomeSeo";

export const ManageHomeContent = ({ apps = [] }) => {
  const [form, setForm] = useState(DEFAULT_HOME_SEO);
  const [isCustomized, setIsCustomized] = useState(false);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [newFeaturedApp, setNewFeaturedApp] = useState("");

  const loadContent = async () => {
    setLoading(true);
    try {
      const { data } = await http.get("/admin/site-content");
      const list = Array.isArray(data) ? data : [];
      const homeDoc = list.find((d) => d.content_key === "home_seo");
      if (homeDoc?.content) {
        setForm({
          welcome_heading: homeDoc.content.welcome_heading || DEFAULT_HOME_SEO.welcome_heading,
          welcome_paragraphs: homeDoc.content.welcome_paragraphs?.length
            ? homeDoc.content.welcome_paragraphs
            : [...DEFAULT_HOME_SEO.welcome_paragraphs],
          featured_heading: homeDoc.content.featured_heading || DEFAULT_HOME_SEO.featured_heading,
          featured_intro: homeDoc.content.featured_intro || DEFAULT_HOME_SEO.featured_intro,
          featured_apps: homeDoc.content.featured_apps?.length
            ? homeDoc.content.featured_apps
            : [...DEFAULT_HOME_SEO.featured_apps],
        });
        setIsCustomized(true);
      } else {
        setForm({
          ...DEFAULT_HOME_SEO,
          welcome_paragraphs: [...DEFAULT_HOME_SEO.welcome_paragraphs],
          featured_apps: [...DEFAULT_HOME_SEO.featured_apps],
        });
        setIsCustomized(false);
      }
    } catch (ex) {
      toast.error(formatErr(ex.response?.data?.detail));
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { loadContent(); }, []);

  const updateParagraph = (idx, value) => {
    setForm((prev) => {
      const next = [...prev.welcome_paragraphs];
      next[idx] = value;
      return { ...prev, welcome_paragraphs: next };
    });
  };

  const addParagraph = () => {
    setForm((prev) => ({ ...prev, welcome_paragraphs: [...prev.welcome_paragraphs, ""] }));
  };

  const removeParagraph = (idx) => {
    if (form.welcome_paragraphs.length <= 1) return;
    setForm((prev) => ({
      ...prev,
      welcome_paragraphs: prev.welcome_paragraphs.filter((_, i) => i !== idx),
    }));
  };

  const moveFeatured = (from, to) => {
    if (to < 0 || to >= form.featured_apps.length) return;
    setForm((prev) => {
      const next = [...prev.featured_apps];
      const [moved] = next.splice(from, 1);
      next.splice(to, 0, moved);
      return { ...prev, featured_apps: next };
    });
  };

  const removeFeatured = (idx) => {
    if (form.featured_apps.length <= 1) {
      toast.error("At least one featured app is required");
      return;
    }
    setForm((prev) => ({
      ...prev,
      featured_apps: prev.featured_apps.filter((_, i) => i !== idx),
    }));
  };

  const addFeatured = () => {
    const name = newFeaturedApp.trim();
    if (!name) return;
    if (form.featured_apps.some((x) => x.toLowerCase() === name.toLowerCase())) {
      toast.error(`"${name}" is already in the featured list`);
      return;
    }
    setForm((prev) => ({ ...prev, featured_apps: [...prev.featured_apps, name] }));
    setNewFeaturedApp("");
  };

  const saveContent = async (e) => {
    e.preventDefault();
    const cleanedParagraphs = form.welcome_paragraphs.map((p) => p.trim()).filter(Boolean);
    const cleanedApps = form.featured_apps.map((a) => a.trim()).filter(Boolean);
    if (!cleanedParagraphs.length) {
      toast.error("Please enter at least one SEO paragraph");
      return;
    }
    if (!cleanedApps.length) {
      toast.error("Please keep at least one featured app");
      return;
    }
    setSaving(true);
    try {
      await http.put("/admin/site-content", {
        content_key: "home_seo",
        content: {
          welcome_heading: form.welcome_heading.trim(),
          welcome_paragraphs: cleanedParagraphs,
          featured_heading: form.featured_heading.trim(),
          featured_intro: form.featured_intro.trim(),
          featured_apps: cleanedApps,
        },
      });
      invalidateHomeSeoCache();
      setIsCustomized(true);
      toast.success("Homepage SEO content saved!");
    } catch (ex) {
      toast.error(formatErr(ex.response?.data?.detail));
    } finally {
      setSaving(false);
    }
  };

  const restoreOriginal = async () => {
    if (!window.confirm("Restore original homepage SEO text and featured apps list?")) return;
    setSaving(true);
    try {
      await http.delete("/admin/site-content/home_seo");
      invalidateHomeSeoCache();
      setForm({
        ...DEFAULT_HOME_SEO,
        welcome_paragraphs: [...DEFAULT_HOME_SEO.welcome_paragraphs],
        featured_apps: [...DEFAULT_HOME_SEO.featured_apps],
      });
      setIsCustomized(false);
      toast.success("Original homepage SEO content restored!");
    } catch (ex) {
      toast.error(formatErr(ex.response?.data?.detail));
    } finally {
      setSaving(false);
    }
  };

  if (loading) return <p className="py-6 text-center text-sm text-slate-500">Loading homepage content...</p>;

  return (
    <form onSubmit={saveContent} className="space-y-4" data-testid="admin-home-content-panel">
      <div className="flex flex-wrap items-center justify-between gap-2 rounded-lg border bg-slate-50 p-2.5">
        <div>
          <p className="text-xs font-bold text-slate-800">
            Status:{" "}
            <span className={isCustomized ? "text-blue-700" : "text-emerald-700"}>
              {isCustomized ? "Customized (DB override active)" : "Original default content"}
            </span>
          </p>
        </div>
        {isCustomized && (
          <button
            type="button"
            onClick={restoreOriginal}
            disabled={saving}
            className="flex items-center gap-1 rounded-lg border bg-white px-3 py-1.5 text-xs font-bold text-red-600 hover:bg-red-50"
            data-testid="admin-home-content-restore-btn"
          >
            <RotateCcw size={13} /> Restore Original
          </button>
        )}
      </div>

      <div className="space-y-2 rounded-xl border p-3 bg-white">
        <h3 className="text-sm font-extrabold text-slate-800">Welcome SEO Section</h3>
        <label className="block text-xs font-bold text-slate-600">
          Section Heading *
          <input
            required
            maxLength={200}
            value={form.welcome_heading}
            onChange={(e) => setForm((prev) => ({ ...prev, welcome_heading: e.target.value }))}
            className="mt-1 w-full rounded-lg border px-3 py-2 text-sm font-medium text-black"
            data-testid="home-content-welcome-heading"
          />
        </label>

        <div className="space-y-2">
          <div className="flex items-center justify-between">
            <span className="text-xs font-bold text-slate-600">SEO Paragraphs</span>
            <button type="button" onClick={addParagraph} className="flex items-center gap-1 text-xs font-bold text-blue-700 hover:underline" data-testid="home-content-add-para-btn">
              <Plus size={13} /> Add Paragraph
            </button>
          </div>
          {form.welcome_paragraphs.map((p, idx) => (
            <div key={idx} className="flex gap-1.5 items-start">
              <textarea
                rows={3}
                required
                value={p}
                onChange={(e) => updateParagraph(idx, e.target.value)}
                className="flex-1 rounded-lg border px-3 py-2 text-sm text-black"
                data-testid={`home-content-para-${idx + 1}`}
              />
              {form.welcome_paragraphs.length > 1 && (
                <button type="button" onClick={() => removeParagraph(idx)} className="p-2 text-red-600" aria-label="Remove paragraph" data-testid={`home-content-remove-para-${idx + 1}`}>
                  <Trash2 size={15} />
                </button>
              )}
            </div>
          ))}
        </div>
      </div>

      <div className="space-y-2.5 rounded-xl border p-3 bg-white">
        <h3 className="text-sm font-extrabold text-slate-800">Featured Apps Section</h3>
        <label className="block text-xs font-bold text-slate-600">
          Featured Heading *
          <input
            required
            maxLength={200}
            value={form.featured_heading}
            onChange={(e) => setForm((prev) => ({ ...prev, featured_heading: e.target.value }))}
            className="mt-1 w-full rounded-lg border px-3 py-2 text-sm font-medium text-black"
            data-testid="home-content-featured-heading"
          />
        </label>
        <label className="block text-xs font-bold text-slate-600">
          Featured Intro Text *
          <input
            required
            maxLength={400}
            value={form.featured_intro}
            onChange={(e) => setForm((prev) => ({ ...prev, featured_intro: e.target.value }))}
            className="mt-1 w-full rounded-lg border px-3 py-2 text-sm font-medium text-black"
            data-testid="home-content-featured-intro"
          />
        </label>

        <div className="space-y-1.5">
          <span className="block text-xs font-bold text-slate-600">Featured Apps ({form.featured_apps.length})</span>
          <div className="flex gap-1.5">
            <input
              list="home-content-app-suggestions"
              value={newFeaturedApp}
              onChange={(e) => setNewFeaturedApp(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === "Enter") {
                  e.preventDefault();
                  addFeatured();
                }
              }}
              placeholder="Add featured app name..."
              className="flex-1 rounded-lg border px-3 py-2 text-sm"
              data-testid="home-content-add-featured-input"
            />
            <datalist id="home-content-app-suggestions">
              {apps.map((a) => <option key={a.id} value={a.name} />)}
            </datalist>
            <button
              type="button"
              onClick={addFeatured}
              className="rounded-lg border bg-slate-100 px-3 py-2 text-xs font-bold text-slate-800 hover:bg-slate-200 flex items-center gap-1"
              data-testid="home-content-add-featured-btn"
            >
              <Plus size={14} /> Add
            </button>
          </div>

          <ul className="max-h-72 overflow-y-auto space-y-1 rounded-lg border bg-slate-50 p-2" data-testid="home-content-featured-list">
            {form.featured_apps.map((name, idx) => (
              <li key={`${name}-${idx}`} className="flex items-center justify-between gap-2 rounded bg-white border px-2.5 py-1.5 text-sm">
                <span className="font-semibold truncate">{idx + 1}. {name}</span>
                <div className="flex items-center gap-1 shrink-0">
                  <button type="button" onClick={() => moveFeatured(idx, idx - 1)} disabled={idx === 0} className="p-1 text-slate-600 disabled:opacity-30" aria-label="Move up" data-testid={`featured-up-${idx + 1}`}>
                    <ArrowUp size={13} />
                  </button>
                  <button type="button" onClick={() => moveFeatured(idx, idx + 1)} disabled={idx === form.featured_apps.length - 1} className="p-1 text-slate-600 disabled:opacity-30" aria-label="Move down" data-testid={`featured-down-${idx + 1}`}>
                    <ArrowDown size={13} />
                  </button>
                  <button type="button" onClick={() => removeFeatured(idx)} className="p-1 text-red-600" aria-label="Remove" data-testid={`featured-remove-${idx + 1}`}>
                    <Trash2 size={13} />
                  </button>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <button
        type="submit"
        disabled={saving}
        className="dl-btn w-full rounded-lg py-2.5 font-bold text-white flex items-center justify-center gap-1.5 disabled:opacity-60"
        data-testid="admin-home-content-save-btn"
      >
        <Save size={16} /> {saving ? "Saving..." : "Save Homepage Content"}
      </button>
    </form>
  );
};
