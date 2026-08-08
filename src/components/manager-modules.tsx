"use client";
import { useCallback, useEffect, useState } from "react";
import { Download, Pencil, Plus, RefreshCw, Save, Trash2, X } from "lucide-react";
import { api } from "@/lib/api";

type RecordItem = Record<string, unknown> & { _id: string };
type Field = { name: string; label: string; type?: "text" | "number" | "date" | "select" | "textarea" | "checkbox"; required?: boolean; options?: string[]; defaultValue?: string | number | boolean; help?: string };
type ModuleProps = { id: string; title: string; description: string; resource: string; fields: Field[]; columns: { key: string; label: string }[]; createLabel?: string; readOnly?: boolean; allowCreate?: boolean };

const display = (value: unknown) => {
  if (value === null || value === undefined || value === "") return "-";
  if (typeof value === "boolean") return value ? "Yes" : "No";
  if (typeof value === "object") {
    const object = value as Record<string, unknown>;
    if (object.amount !== undefined) return `SSP ${Number(object.amount).toLocaleString()}`;
    return object.name?.toString() || object.orderNumber?.toString() || object.email?.toString() || JSON.stringify(value);
  }
  if (typeof value === "string" && /^\d{4}-\d\d-\d\dT/.test(value)) return new Date(value).toLocaleDateString();
  return String(value).replaceAll("_", " ");
};

function valueAt(item: RecordItem, path: string) {
  return path.split(".").reduce<unknown>((value, key) => value && typeof value === "object" ? (value as Record<string, unknown>)[key] : undefined, item);
}
function setAt(payload: Record<string, unknown>, path: string, value: unknown) {
  const parts = path.split(".");
  let target = payload;
  parts.forEach((part, index) => {
    if (index === parts.length - 1) target[part] = value;
    else { if (!target[part] || typeof target[part] !== "object") target[part] = {}; target = target[part] as Record<string, unknown>; }
  });
}

export function ManagerModule({ id, title, description, resource, fields, columns, createLabel = "New record", readOnly = false, allowCreate = true }: ModuleProps) {
  const [items, setItems] = useState<RecordItem[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [editing, setEditing] = useState<RecordItem | null | undefined>(undefined);
  const load = useCallback(async () => {
    setLoading(true); setError("");
    try { setItems(await api<RecordItem[]>(`/management/${resource}?limit=100`)); }
    catch (cause) { setError(cause instanceof Error ? cause.message : "Could not load records"); }
    finally { setLoading(false); }
  }, [resource]);
  // Loading is intentionally tied to the selected management resource.
  // eslint-disable-next-line react-hooks/set-state-in-effect
  useEffect(() => { void load(); }, [load]);
  async function save(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault(); setError("");
    const data = new FormData(event.currentTarget); const payload: Record<string, unknown> = {};
    for (const field of fields) {
      const raw = data.get(field.name);
      setAt(payload, field.name, field.type === "checkbox" ? raw === "on" : field.type === "number" ? Number(raw) : raw);
    }
    try {
      if(resource==="orders"&&editing?._id){const status=String(payload.status||editing.status);delete payload.status;await api(`/management/orders/${editing._id}`,{method:"PATCH",body:JSON.stringify(payload)});if(status!==editing.status)await api(`/orders/${editing._id}/status`,{method:"PATCH",body:JSON.stringify({status,note:"Status updated by farm management"})})}else await api(`/management/${resource}${editing?._id ? `/${editing._id}` : ""}`, { method: editing?._id ? "PATCH" : "POST", body: JSON.stringify(payload) });
      setEditing(undefined); await load();
    } catch (cause) { setError(cause instanceof Error ? cause.message : "Could not save record"); }
  }
  async function remove(item: RecordItem) {
    if (!window.confirm("Delete this record permanently?")) return;
    try { await api(`/management/${resource}/${item._id}`, { method: "DELETE" }); await load(); }
    catch (cause) { setError(cause instanceof Error ? cause.message : "Could not delete record"); }
  }
  return <section className="panel manager-module" id={id}>
    <div className="panel-head"><div><small>Manager workspace</small><h2>{title}</h2><p>{description}</p></div><div className="module-actions"><button onClick={() => void load()} aria-label={`Refresh ${title}`}><RefreshCw /></button>{!readOnly && allowCreate && <button className="primary" onClick={() => setEditing(null)}><Plus /> {createLabel}</button>}</div></div>
    {error && <p className="form-error" role="alert">{error}</p>}
    {editing !== undefined && <form className="manager-form" onSubmit={save}>
      <div className="manager-form-title"><b>{editing?._id ? `Edit ${title.toLowerCase()} record` : createLabel}</b><button type="button" onClick={() => setEditing(undefined)}><X /></button></div>
      <div className="manager-fields">{fields.map((field) => <label className={field.type === "textarea" ? "wide" : ""} key={field.name}><span>{field.label}</span>{field.type === "select" ? <select name={field.name} required={field.required} defaultValue={String((editing ? valueAt(editing, field.name) : undefined) ?? field.defaultValue ?? "")}><option value="">Select</option>{field.options?.map((option) => <option key={option} value={option}>{option.replaceAll("_", " ")}</option>)}</select> : field.type === "textarea" ? <textarea name={field.name} required={field.required} defaultValue={String((editing ? valueAt(editing, field.name) : undefined) ?? field.defaultValue ?? "")} /> : field.type === "checkbox" ? <input name={field.name} type="checkbox" defaultChecked={Boolean((editing ? valueAt(editing, field.name) : undefined) ?? field.defaultValue)} /> : <input name={field.name} type={field.type || "text"} required={field.required} step={field.type === "number" ? "any" : undefined} defaultValue={String((editing ? valueAt(editing, field.name) : undefined) ?? field.defaultValue ?? "")} />}{field.help && <small>{field.help}</small>}</label>)}</div>
      <button className="portal-cta"><Save /> Save record</button>
    </form>}
    <div className="manager-table-wrap"><table className="manager-table"><thead><tr>{columns.map((column) => <th key={column.key}>{column.label}</th>)}<th>Actions</th></tr></thead><tbody>{items.map((item) => <tr key={item._id}>{columns.map((column) => <td key={column.key}>{display(valueAt(item, column.key))}</td>)}<td><div className="row-actions">{!readOnly && <><button onClick={() => setEditing(item)} aria-label="Edit"><Pencil /></button><button className="danger" onClick={() => void remove(item)} aria-label="Delete"><Trash2 /></button></>}</div></td></tr>)}</tbody></table></div>
    {!loading && !items.length && <div className="panel-empty"><b>No records yet</b><p>Use the action above to enter the first operational record.</p></div>}{loading && <p className="module-loading">Loading...</p>}
  </section>;
}

export function ReportTools() {
  function exportCsv() {
    const rows = Array.from(document.querySelectorAll<HTMLTableRowElement>(".manager-table tr")).map((row) => Array.from(row.cells).map((cell) => `"${cell.innerText.replaceAll('"', '""')}"`).join(","));
    const url = URL.createObjectURL(new Blob([rows.join("\n")], { type: "text/csv" })); const anchor = document.createElement("a"); anchor.href = url; anchor.download = `yasin-farms-report-${new Date().toISOString().slice(0, 10)}.csv`; anchor.click(); URL.revokeObjectURL(url);
  }
  return <section className="panel manager-module" id="reports"><div className="panel-head"><div><small>Business intelligence</small><h2>Reports</h2><p>Export the currently loaded management tables or print the complete operational report.</p></div></div><div className="report-actions"><button className="portal-cta" onClick={exportCsv}><Download /> Export CSV</button><button className="portal-cta secondary" onClick={() => window.print()}>Print report</button></div></section>;
}
