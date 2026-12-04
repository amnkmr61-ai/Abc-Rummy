import { useState } from "react";
import { CATEGORIES } from "../lib/categories";

const FIELDS = [
  ["name", "App Name", "Rummy King", true],
  ["slug", "Page URL (/game/...)", "rummy-king (khali chhodo to naam se banega)", false],
  ["icon_url", "Logo Image URL", "https://...", true],
  ["bonus", "Sign Up Bonus", "₹51", true],
  ["min_withdraw", "Min. Withdraw", "₹100", true],
  ["download_url", "APK Download Link", "https://...", false],
  ["rating", "Rating", "4.5", false],
  ["size", "APK Size", "50 MB", false],
];

export const AppForm = ({ initial, onSave, onCancel }) => {
  const [f, setF] = useState({ name: "", slug: "", icon_url: "", bonus: "₹51", min_withdraw: "₹100", download_url: "", rating: "4.5", size: "50 MB", description: "", categories: [], is_new: false, order: 1, ...initial });
  const toggleCat = (s) => setF({ ...f, categories: (f.categories || []).includes(s) ? f.categories.filter((x) => x !== s) : [...(f.categories || []), s] });
  const set = (k) => (e) => setF({ ...f, [k]: e.target.value });
  const submit = (e) => { e.preventDefault(); onSave({ ...f, order: Number(f.order) || 0 }); };
  return (
    <form onSubmit={submit} className="rounded-xl border-2 border-blue-200 p-3 space-y-2 bg-blue-50/40" data-testid="admin-app-form">
      {FIELDS.map(([k, label, ph, req]) => (
        <label key={k} className="block text-xs font-bold text-slate-600">{label}
          <input required={req} className="mt-1 w-full rounded-lg border px-3 py-2 text-sm font-medium text-black" placeholder={ph} value={f[k]} onChange={set(k)} data-testid={`app-form-${k}`} />
        </label>
      ))}
      <label className="block text-xs font-bold text-slate-600">About / SEO Description (optional)
        <textarea rows={3} className="mt-1 w-full rounded-lg border px-3 py-2 text-sm font-medium text-black" value={f.description} onChange={set("description")} data-testid="app-form-description" />
      </label>
      <div className="text-xs font-bold text-slate-600">Categories (khali = automatic)
        <div className="mt-1 flex flex-wrap gap-1.5">
          {CATEGORIES.map((c) => (
            <label key={c.slug} className="flex items-center gap-1 rounded-full border bg-white px-2 py-1 text-[12px] text-black">
              <input type="checkbox" checked={(f.categories || []).includes(c.slug)} onChange={() => toggleCat(c.slug)} data-testid={`app-form-cat-${c.slug.replace("/", "-")}`} /> {c.h1}
            </label>
          ))}
        </div>
      </div>
      <div className="flex items-center gap-4">
        <label className="text-xs font-bold text-slate-600">Order
          <input type="number" className="mt-1 w-20 rounded-lg border px-2 py-2 text-sm block" value={f.order} onChange={set("order")} data-testid="app-form-order" />
        </label>
        <label className="flex items-center gap-2 text-sm font-bold mt-4">
          <input type="checkbox" checked={f.is_new} onChange={(e) => setF({ ...f, is_new: e.target.checked })} data-testid="app-form-is-new" /> New App
        </label>
      </div>
      <div className="flex gap-2 pt-1">
        <button type="submit" className="dl-btn flex-1 rounded-lg py-2 font-bold text-white" data-testid="app-form-save-btn">Save</button>
        <button type="button" onClick={onCancel} className="flex-1 rounded-lg border py-2 font-bold" data-testid="app-form-cancel-btn">Cancel</button>
      </div>
    </form>
  );
};
