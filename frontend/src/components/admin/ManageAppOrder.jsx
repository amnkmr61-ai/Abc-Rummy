import { useEffect, useState } from "react";
import { toast } from "sonner";
import { ArrowDown, ArrowUp, GripVertical, RotateCcw, Save } from "lucide-react";
import { http, formatErr } from "../../lib/site";
import { AppIcon } from "../AppIcon";
import { invalidateApps } from "../../lib/appsCache";

export const ManageAppOrder = ({ onSaved }) => {
  const [items, setItems] = useState([]);
  const [original, setOriginal] = useState([]);
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [dragIdx, setDragIdx] = useState(null);
  const [dirty, setDirty] = useState(false);
  const [manualInputs, setManualInputs] = useState({});
  const [orderVersion, setOrderVersion] = useState(null);

  const loadOrder = async () => {
    setLoading(true);
    try {
      const res = await http.get("/admin/apps/order");
      const list = Array.isArray(res.data) ? res.data : [];
      const hdrVer = res.headers?.["x-order-version"];
      setOrderVersion(hdrVer !== undefined ? Number(hdrVer) : null);
      setItems(list);
      setOriginal(list);
      setDirty(false);
      setManualInputs({});
    } catch (ex) {
      toast.error(formatErr(ex.response?.data?.detail));
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => { loadOrder(); }, []);

  const moveItem = (fromIndex, toIndex) => {
    if (toIndex < 0 || toIndex >= items.length || fromIndex === toIndex) return;
    const next = [...items];
    const [moved] = next.splice(fromIndex, 1);
    next.splice(toIndex, 0, moved);
    setItems(next);
    setDirty(true);
    setManualInputs({});
  };

  const handleManualCommit = (index) => {
    const raw = manualInputs[items[index]?.id];
    if (raw === undefined) return;
    const parsed = parseInt(raw, 10);
    if (Number.isNaN(parsed)) {
      setManualInputs((prev) => {
        const copy = { ...prev };
        delete copy[items[index].id];
        return copy;
      });
      return;
    }
    const targetIdx = Math.max(0, Math.min(items.length - 1, parsed - 1));
    moveItem(index, targetIdx);
  };

  const resetOrder = () => {
    setItems(original);
    setDirty(false);
    setManualInputs({});
  };

  const saveOrder = async () => {
    if (items.length === 0) return;
    setSaving(true);
    try {
      const payload = {
        items: items.map((a, idx) => ({ id: a.id, order: idx + 1 })),
        ...(orderVersion !== null && !Number.isNaN(orderVersion) ? { expected_version: orderVersion } : {}),
      };
      const { data } = await http.put("/admin/apps/order", payload);
      const updated = Array.isArray(data?.apps) ? data.apps : items.map((a, idx) => ({ ...a, order: idx + 1 }));
      if (typeof data?.version === "number") setOrderVersion(data.version);
      setItems(updated);
      setOriginal(updated);
      setDirty(false);
      setManualInputs({});
      invalidateApps();
      if (onSaved) onSaved(updated);
      toast.success("App order saved!");
    } catch (ex) {
      if (ex.response?.status === 409) {
        toast.error(formatErr(ex.response?.data?.detail) || "Order changed by another admin. Reloading...");
        loadOrder();
      } else {
        toast.error(formatErr(ex.response?.data?.detail));
      }
    } finally {
      setSaving(false);
    }
  };

  if (loading) return <p className="py-6 text-center text-sm text-slate-500">Loading app order...</p>;

  return (
    <div className="space-y-3" data-testid="admin-order-panel">
      <div className="flex flex-wrap items-center justify-between gap-2 rounded-lg border bg-slate-50 p-2.5">
        <div className="text-xs text-slate-600">
          <p className="font-bold text-slate-800">Drag rows, use arrows, or type a position (1–{items.length})</p>
          <p>{dirty ? "Unsaved order changes" : `${items.length} apps in saved order`}</p>
        </div>
        <div className="flex items-center gap-2">
          {dirty && (
            <button
              type="button"
              onClick={resetOrder}
              disabled={saving}
              className="flex items-center gap-1 rounded-lg border bg-white px-3 py-2 text-xs font-bold text-slate-700 hover:bg-slate-100"
              data-testid="admin-order-reset-btn"
            >
              <RotateCcw size={14} /> Reset
            </button>
          )}
          <button
            type="button"
            onClick={saveOrder}
            disabled={saving || items.length === 0}
            className="dl-btn flex items-center gap-1.5 rounded-lg px-4 py-2 text-xs font-bold text-white disabled:opacity-60"
            data-testid="admin-order-save-btn"
          >
            <Save size={14} /> {saving ? "Saving..." : "Save Order"}
          </button>
        </div>
      </div>

      <ul className="space-y-1.5" data-testid="admin-order-list">
        {items.map((a, idx) => {
          const val = manualInputs[a.id] !== undefined ? manualInputs[a.id] : String(idx + 1);
          return (
            <li
              key={a.id}
              draggable
              onDragStart={() => setDragIdx(idx)}
              onDragOver={(e) => { e.preventDefault(); }}
              onDrop={() => {
                if (dragIdx !== null && dragIdx !== idx) moveItem(dragIdx, idx);
                setDragIdx(null);
              }}
              onDragEnd={() => setDragIdx(null)}
              className={`flex items-center gap-2 rounded-lg border bg-white p-2 transition-colors ${
                dragIdx === idx ? "border-blue-500 bg-blue-50/50 opacity-75" : "hover:border-slate-300"
              }`}
              data-testid={`admin-order-row-${idx + 1}`}
            >
              <span className="cursor-grab text-slate-400 hover:text-slate-600" title="Drag to reorder">
                <GripVertical size={16} />
              </span>
              <input
                type="number"
                min={1}
                max={items.length}
                aria-label={`Order position for ${a.name}`}
                value={val}
                onChange={(e) => setManualInputs((prev) => ({ ...prev, [a.id]: e.target.value }))}
                onBlur={() => handleManualCommit(idx)}
                onKeyDown={(e) => {
                  if (e.key === "Enter") {
                    e.preventDefault();
                    handleManualCommit(idx);
                  }
                }}
                className="w-12 rounded border px-1.5 py-1 text-center text-xs font-bold text-slate-800"
                data-testid={`admin-order-input-${idx + 1}`}
              />
              <AppIcon app={a} className="w-9 h-9 rounded-md text-[12px] shrink-0" />
              <div className="flex-1 min-w-0">
                <p className="text-sm font-bold truncate">
                  {a.name}
                  {a.is_new && <span className="ml-1 rounded bg-red-600 px-1 text-[10px] text-white">NEW</span>}
                </p>
                <p className="text-[11px] text-slate-500 truncate">/{a.slug} · DB order: {a.order}</p>
              </div>
              <div className="flex items-center gap-1">
                <button
                  type="button"
                  onClick={() => moveItem(idx, idx - 1)}
                  disabled={idx === 0}
                  aria-label={`Move ${a.name} up`}
                  className="rounded border p-1.5 text-slate-600 hover:bg-slate-100 disabled:opacity-30"
                  data-testid={`admin-order-up-${idx + 1}`}
                >
                  <ArrowUp size={14} />
                </button>
                <button
                  type="button"
                  onClick={() => moveItem(idx, idx + 1)}
                  disabled={idx === items.length - 1}
                  aria-label={`Move ${a.name} down`}
                  className="rounded border p-1.5 text-slate-600 hover:bg-slate-100 disabled:opacity-30"
                  data-testid={`admin-order-down-${idx + 1}`}
                >
                  <ArrowDown size={14} />
                </button>
              </div>
            </li>
          );
        })}
      </ul>
    </div>
  );
};
