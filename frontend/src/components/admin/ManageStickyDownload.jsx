import { useEffect, useState } from "react";
import { toast } from "sonner";
import { Download, RotateCcw, Save } from "lucide-react";
import { http, formatErr } from "../../lib/site";
import { invalidateStickyDownloadCache, isValidHttpUrl } from "../StickyDownload";

const DEFAULT_SETTINGS = {
  enabled: false,
  text: "DOWNLOAD NOW",
  download_url: "",
};

export const ManageStickyDownload = () => {
  const [form, setForm] = useState(DEFAULT_SETTINGS);
  const [isSaved, setIsSaved] = useState(false);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  const loadSettings = async () => {
    setLoading(true);
    setError("");
    try {
      const { data } = await http.get("/admin/site-content");
      const list = Array.isArray(data) ? data : [];
      const doc = list.find((d) => d.content_key === "sticky_download_button");
      if (doc?.content) {
        setForm({
          enabled: Boolean(doc.content.enabled),
          text: doc.content.text || DEFAULT_SETTINGS.text,
          download_url: doc.content.download_url || "",
        });
        setIsSaved(true);
      } else {
        setForm(DEFAULT_SETTINGS);
        setIsSaved(false);
      }
    } catch (ex) {
      const msg = formatErr(ex.response?.data?.detail) || "Failed to load settings";
      setError(msg);
      toast.error(msg);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadSettings();
  }, []);

  const validate = () => {
    const cleanText = String(form.text || "").replace(/<[^>]*>/g, "").trim();
    if (!cleanText) return "Button text cannot be empty.";
    if (cleanText.length > 60) return "Button text must be at most 60 characters.";
    const cleanUrl = String(form.download_url || "").trim();
    if (form.enabled && !cleanUrl) return "Download URL is required when the button is enabled.";
    if (cleanUrl && !isValidHttpUrl(cleanUrl)) return "Download URL must be a valid http:// or https:// URL.";
    return "";
  };

  const handleSave = async (e) => {
    e.preventDefault();
    const validationError = validate();
    if (validationError) {
      setError(validationError);
      toast.error(validationError);
      return;
    }

    setSaving(true);
    setError("");
    try {
      const payload = {
        content_key: "sticky_download_button",
        content: {
          enabled: Boolean(form.enabled),
          text: String(form.text || "").replace(/<[^>]*>/g, "").trim(),
          download_url: String(form.download_url || "").trim(),
        },
      };
      const { data } = await http.put("/admin/site-content", payload);
      if (data?.content) {
        setForm({
          enabled: Boolean(data.content.enabled),
          text: data.content.text || DEFAULT_SETTINGS.text,
          download_url: data.content.download_url || "",
        });
      }
      setIsSaved(true);
      invalidateStickyDownloadCache();
      toast.success("Sticky download button settings saved!");
    } catch (ex) {
      const msg = formatErr(ex.response?.data?.detail) || "Failed to save settings";
      setError(msg);
      toast.error(msg);
    } finally {
      setSaving(false);
    }
  };

  const handleReset = async () => {
    if (!window.confirm("Remove saved Sticky Download Button settings?")) return;
    setSaving(true);
    setError("");
    try {
      await http.delete("/admin/site-content/sticky_download_button");
      setForm(DEFAULT_SETTINGS);
      setIsSaved(false);
      invalidateStickyDownloadCache();
      toast.success("Sticky download button settings cleared.");
    } catch (ex) {
      const msg = formatErr(ex.response?.data?.detail) || "Failed to reset settings";
      setError(msg);
      toast.error(msg);
    } finally {
      setSaving(false);
    }
  };

  if (loading) {
    return <div className="p-4 text-sm text-slate-500">Loading sticky download settings...</div>;
  }

  const previewText = String(form.text || "").trim() || "DOWNLOAD NOW";

  return (
    <form onSubmit={handleSave} className="space-y-4 rounded-xl border p-3 sm:p-4 bg-white" data-testid="manage-sticky-download">
      <div className="flex items-center justify-between gap-2">
        <div>
          <h2 className="font-display font-extrabold text-lg">Sticky Download Button</h2>
          <p className="text-xs text-slate-500">
            Status: {isSaved ? (form.enabled ? "Enabled (Live)" : "Disabled (Hidden)") : "Not configured yet"}
          </p>
        </div>
        {isSaved && (
          <button
            type="button"
            onClick={handleReset}
            disabled={saving}
            className="flex items-center gap-1 rounded-lg border px-2.5 py-1.5 text-xs font-bold text-slate-600 hover:bg-slate-50"
            data-testid="sticky-reset-btn"
          >
            <RotateCcw size={13} /> Clear
          </button>
        )}
      </div>

      <label className="flex items-center justify-between rounded-lg border p-3 cursor-pointer bg-slate-50">
        <div>
          <span className="block text-sm font-bold text-slate-800">Enable Sticky Download Button</span>
          <span className="block text-xs text-slate-500">When disabled, the floating button is hidden across the public site.</span>
        </div>
        <input
          type="checkbox"
          checked={form.enabled}
          onChange={(e) => setForm((p) => ({ ...p, enabled: e.target.checked }))}
          className="h-5 w-5 accent-blue-600"
          data-testid="sticky-enabled-toggle"
        />
      </label>

      <div className="space-y-1">
        <label className="block text-xs font-bold text-slate-700" htmlFor="sticky-text-input">
          Button Text (max 60 chars)
        </label>
        <input
          id="sticky-text-input"
          type="text"
          maxLength={60}
          value={form.text}
          onChange={(e) => setForm((p) => ({ ...p, text: e.target.value }))}
          placeholder="DOWNLOAD NOW"
          className="w-full rounded-lg border px-3 py-2 text-sm"
          data-testid="sticky-text-input"
        />
      </div>

      <div className="space-y-1">
        <label className="block text-xs font-bold text-slate-700" htmlFor="sticky-url-input">
          Download URL (http:// or https://)
        </label>
        <input
          id="sticky-url-input"
          type="url"
          maxLength={500}
          value={form.download_url}
          onChange={(e) => setForm((p) => ({ ...p, download_url: e.target.value }))}
          placeholder="https://example.com/download"
          className="w-full rounded-lg border px-3 py-2 text-sm"
          data-testid="sticky-url-input"
        />
      </div>

      {error && (
        <p className="rounded-lg border border-red-200 bg-red-50 px-3 py-2 text-xs font-semibold text-red-700" data-testid="sticky-error-msg">
          {error}
        </p>
      )}

      <div className="space-y-1.5 rounded-lg border border-dashed p-3 bg-slate-50">
        <span className="block text-xs font-bold text-slate-600">Preview</span>
        <div className="mx-auto max-w-[360px]">
          <div className="sticky-dl flex items-center justify-center gap-3 rounded-full border-2 border-[#3a0012] bg-gradient-to-r from-[#ff1f6d] via-[#e8125a] to-[#c40a48] py-3 text-[17px] font-extrabold uppercase tracking-wide text-white shadow-[0_6px_18px_rgba(232,18,90,.45)]">
            <Download size={22} strokeWidth={3} /> {previewText}
          </div>
        </div>
      </div>

      <button
        type="submit"
        disabled={saving}
        className="dl-btn w-full rounded-lg py-2.5 font-bold text-white flex items-center justify-center gap-1.5 disabled:opacity-60"
        data-testid="sticky-save-btn"
      >
        <Save size={16} /> {saving ? "Saving..." : "Save Settings"}
      </button>
    </form>
  );
};
