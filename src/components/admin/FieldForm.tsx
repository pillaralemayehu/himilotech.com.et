"use client";

import { useEffect, useRef, useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { ArrowDown, ArrowUp, Check, ChevronDown, ExternalLink, FileText, ImageIcon, Loader2, Plus, RotateCcw, Save, Trash2, Upload, X } from "lucide-react";
import type { Field } from "@/lib/content/fields";
import { ICON_NAMES, Icon } from "@/lib/icons";
import { listMedia, type ActionResult } from "@/app/admin/actions";
import { cn, slugify } from "@/lib/utils";

/* eslint-disable @typescript-eslint/no-explicit-any */
type Data = Record<string, any>;

const inputCls = "w-full rounded-lg border border-stone bg-white px-3 py-2.5 text-[14.5px] text-ink outline-none transition focus:border-gold focus:ring-4 focus:ring-gold/15";

function emptyFor(fields: Field[]): Data {
  const d: Data = {};
  for (const f of fields) d[f.name] = f.type === "list" || f.type === "tags" ? [] : f.type === "boolean" ? false : f.type === "select" ? f.options[0] : "";
  return d;
}

export async function uploadFile(file: File): Promise<{ url: string } | { error: string }> {
  const fd = new FormData();
  fd.append("file", file);
  const res = await fetch("/api/admin/upload", { method: "POST", body: fd });
  const j = await res.json().catch(() => ({}));
  if (!res.ok) return { error: j.error || "Upload failed." };
  return { url: j.media.url };
}

function MediaField({ value, onChange, kind }: { value: string; onChange: (v: string) => void; kind: "image" | "file" }) {
  const [open, setOpen] = useState(false);
  const [items, setItems] = useState<Awaited<ReturnType<typeof listMedia>>>([]);
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState<string | null>(null);
  const fileRef = useRef<HTMLInputElement>(null);

  useEffect(() => {
    if (open) listMedia(kind).then(setItems);
  }, [open, kind]);

  async function onFile(f?: File) {
    if (!f) return;
    setBusy(true);
    setErr(null);
    const r = await uploadFile(f);
    setBusy(false);
    if ("error" in r) setErr(r.error);
    else onChange(r.url);
  }

  const isImg = kind === "image" && value;
  return (
    <div className="grid gap-2">
      <div className="flex flex-wrap items-center gap-3">
        {isImg ? (
          // eslint-disable-next-line @next/next/no-img-element
          <img src={value} alt="" className="h-20 w-28 rounded-lg border border-stone object-cover" />
        ) : value ? (
          <span className="flex items-center gap-2 rounded-lg border border-stone bg-white px-3 py-2 text-sm"><FileText className="h-4 w-4 text-gold-deep" />{value.split("/").pop()}</span>
        ) : (
          <span className="grid h-20 w-28 place-items-center rounded-lg border border-dashed border-stone text-mist"><ImageIcon className="h-5 w-5" /></span>
        )}
        <div className="flex flex-wrap gap-2">
          <button type="button" onClick={() => fileRef.current?.click()} className="adm-btn-light" disabled={busy}>
            {busy ? <Loader2 className="h-4 w-4 animate-spin" /> : <Upload className="h-4 w-4" />} Upload
          </button>
          <button type="button" onClick={() => setOpen(true)} className="adm-btn-light">Choose from library</button>
          {value && <button type="button" onClick={() => onChange("")} className="adm-btn-light text-red-700">Remove</button>}
        </div>
        <input ref={fileRef} type="file" hidden accept={kind === "image" ? "image/jpeg,image/png,image/webp,image/gif,image/avif" : ".pdf,.docx,.pptx,.xlsx,image/*"} onChange={(e) => onFile(e.target.files?.[0])} />
      </div>
      <input className={inputCls} value={value ?? ""} onChange={(e) => onChange(e.target.value)} placeholder="…or paste a URL" />
      {err && <p className="text-sm text-red-700">{err}</p>}
      {open && (
        <div className="fixed inset-0 z-50 grid place-items-center bg-ink/60 p-4" role="dialog" aria-modal="true" aria-label="Media library" onClick={() => setOpen(false)}>
          <div className="max-h-[80vh] w-full max-w-3xl overflow-hidden rounded-2xl bg-ivory shadow-2xl" onClick={(e) => e.stopPropagation()}>
            <div className="flex items-center justify-between border-b border-stone px-5 py-4">
              <h3 className="font-display font-semibold">Media library</h3>
              <button type="button" onClick={() => setOpen(false)} aria-label="Close"><X className="h-5 w-5" /></button>
            </div>
            <div className="grid max-h-[65vh] grid-cols-2 gap-3 overflow-y-auto p-5 sm:grid-cols-4">
              {items.length === 0 && <p className="col-span-full text-sm text-mute">No files yet. Use Upload to add one.</p>}
              {items.map((m) => (
                <button type="button" key={m.id} onClick={() => { onChange(m.url); setOpen(false); }} className="group overflow-hidden rounded-xl border border-stone bg-white text-left hover:border-gold">
                  {m.mime.startsWith("image/") ? (
                    // eslint-disable-next-line @next/next/no-img-element
                    <img src={m.url} alt={m.alt} className="aspect-[4/3] w-full object-cover" />
                  ) : (
                    <span className="grid aspect-[4/3] place-items-center bg-sand"><FileText className="h-8 w-8 text-gold-deep" /></span>
                  )}
                  <span className="block truncate px-2 py-1.5 text-xs text-mute">{m.filename}</span>
                </button>
              ))}
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

function MarkdownField({ value, onChange }: { value: string; onChange: (v: string) => void }) {
  const [preview, setPreview] = useState(false);
  return (
    <div className="overflow-hidden rounded-lg border border-stone bg-white">
      <div className="flex items-center justify-between border-b border-stone bg-sand/60 px-3 py-1.5 text-xs">
        <span className="text-mute">Formatting: **bold**, *italic*, ## Heading, - list, [link](https://…)</span>
        <button type="button" className="font-semibold text-ink" onClick={() => setPreview((p) => !p)}>{preview ? "Edit" : "Preview"}</button>
      </div>
      {preview ? (
        <div className="prose prose-sm max-w-none p-4"><ReactMarkdown remarkPlugins={[remarkGfm]}>{value || "_Nothing yet_"}</ReactMarkdown></div>
      ) : (
        <textarea className="min-h-[220px] w-full resize-y px-3 py-2.5 font-mono text-[13.5px] leading-relaxed outline-none" value={value ?? ""} onChange={(e) => onChange(e.target.value)} />
      )}
    </div>
  );
}

function ListField({ field, value, onChange }: { field: Extract<Field, { type: "list" }>; value: Data[]; onChange: (v: Data[]) => void }) {
  const items = Array.isArray(value) ? value : [];
  const [openIdx, setOpenIdx] = useState<number | null>(items.length === 1 ? 0 : null);
  const set = (i: number, d: Data) => onChange(items.map((x, j) => (j === i ? d : x)));
  const move = (i: number, dir: -1 | 1) => {
    const j = i + dir;
    if (j < 0 || j >= items.length) return;
    const n = [...items];
    [n[i], n[j]] = [n[j], n[i]];
    onChange(n);
    setOpenIdx(j);
  };
  const summary = (d: Data) => String(d.title ?? d.label ?? d.name ?? d.q ?? d.value ?? d.platform ?? d.year ?? d.quote ?? "").slice(0, 80) || "Untitled";
  return (
    <div className="grid gap-2">
      {items.map((it, i) => (
        <div key={i} className="rounded-xl border border-stone bg-white">
          <div className="flex items-center gap-2 px-3 py-2">
            <button type="button" className="flex flex-1 items-center gap-2 text-left text-sm font-semibold" onClick={() => setOpenIdx(openIdx === i ? null : i)} aria-expanded={openIdx === i}>
              <ChevronDown className={cn("h-4 w-4 text-mute transition-transform", openIdx === i && "rotate-180")} />
              <span className="text-mute">{field.itemLabel ?? "Item"} {i + 1}:</span> <span className="truncate">{summary(it)}</span>
            </button>
            <button type="button" className="rounded p-1 hover:bg-sand" onClick={() => move(i, -1)} aria-label="Move up"><ArrowUp className="h-4 w-4" /></button>
            <button type="button" className="rounded p-1 hover:bg-sand" onClick={() => move(i, 1)} aria-label="Move down"><ArrowDown className="h-4 w-4" /></button>
            <button type="button" className="rounded p-1 text-red-700 hover:bg-red-50" onClick={() => onChange(items.filter((_, j) => j !== i))} aria-label="Remove"><Trash2 className="h-4 w-4" /></button>
          </div>
          {openIdx === i && (
            <div className="border-t border-stone p-4">
              <Fields fields={field.fields} data={it ?? {}} onChange={(d) => set(i, d)} nested />
            </div>
          )}
        </div>
      ))}
      <button type="button" className="adm-btn-light justify-self-start" onClick={() => { onChange([...items, emptyFor(field.fields)]); setOpenIdx(items.length); }}>
        <Plus className="h-4 w-4" /> Add {(field.itemLabel ?? "item").toLowerCase()}
      </button>
    </div>
  );
}

function FieldInput({ f, value, onChange, data }: { f: Field; value: any; onChange: (v: any) => void; data: Data }) {
  switch (f.type) {
    case "textarea":
      return <textarea className={cn(inputCls, "min-h-[96px] resize-y")} value={value ?? ""} onChange={(e) => onChange(e.target.value)} />;
    case "markdown":
      return <MarkdownField value={value ?? ""} onChange={onChange} />;
    case "number":
      return <input type="number" className={inputCls} value={value ?? ""} onChange={(e) => onChange(e.target.value)} />;
    case "boolean":
      return (
        <label className="inline-flex cursor-pointer items-center gap-3">
          <input type="checkbox" className="peer sr-only" checked={!!value} onChange={(e) => onChange(e.target.checked)} />
          <span className="relative h-6 w-11 rounded-full bg-stone transition peer-checked:bg-gold after:absolute after:left-0.5 after:top-0.5 after:h-5 after:w-5 after:rounded-full after:bg-white after:shadow after:transition peer-checked:after:translate-x-5" />
          <span className="text-sm text-mute">{value ? "Yes" : "No"}</span>
        </label>
      );
    case "date":
      return <input type="date" className={inputCls} value={value ? String(value).slice(0, 10) : ""} onChange={(e) => onChange(e.target.value)} />;
    case "tags":
      return <textarea className={cn(inputCls, "min-h-[96px] resize-y")} value={Array.isArray(value) ? value.join("\n") : value ?? ""} onChange={(e) => onChange(e.target.value.split("\n"))} placeholder="One per line" />;
    case "select":
      return (
        <select className={inputCls} value={value ?? f.options[0]} onChange={(e) => onChange(e.target.value)}>
          {f.options.map((o) => <option key={o} value={o}>{o}</option>)}
        </select>
      );
    case "icon":
      return (
        <div className="flex items-center gap-3">
          <span className="grid h-10 w-10 shrink-0 place-items-center rounded-lg border border-gold/40 bg-gold/10 text-gold-deep"><Icon name={value} className="h-5 w-5" /></span>
          <select className={inputCls} value={value ?? ""} onChange={(e) => onChange(e.target.value)}>
            {ICON_NAMES.map((n) => <option key={n} value={n}>{n}</option>)}
          </select>
        </div>
      );
    case "image":
    case "file":
      return <MediaField value={value ?? ""} onChange={onChange} kind={f.type} />;
    case "slug":
      return (
        <div className="flex gap-2">
          <input className={inputCls} value={value ?? ""} onChange={(e) => onChange(e.target.value)} pattern="[a-z0-9]+(?:-[a-z0-9]+)*" />
          <button type="button" className="adm-btn-light shrink-0" onClick={() => onChange(slugify(String(data.title ?? data.name ?? "")))}>Generate</button>
        </div>
      );
    case "list":
      return <ListField field={f} value={value} onChange={onChange} />;
    default:
      return <input className={inputCls} value={value ?? ""} onChange={(e) => onChange(e.target.value)} placeholder={"placeholder" in f ? f.placeholder : undefined} />;
  }
}

function Fields({ fields, data, onChange, nested }: { fields: Field[]; data: Data; onChange: (d: Data) => void; nested?: boolean }) {
  return (
    <div className={cn("grid gap-5", !nested && "md:grid-cols-2")}>
      {fields.map((f) => {
        const wide = nested || f.wide || ["markdown", "list", "image", "file", "textarea", "tags"].includes(f.type);
        return (
          <div key={f.name} className={cn("grid content-start gap-1.5", wide && "md:col-span-2")}>
            <span className="text-[13px] font-semibold text-ink">
              {f.label}
              {"required" in f && f.required && <span className="text-gold-deep"> *</span>}
            </span>
            <FieldInput f={f} value={data[f.name]} data={data} onChange={(v) => onChange({ ...data, [f.name]: v })} />
            {f.help && <span className="text-xs text-mute">{f.help}</span>}
          </div>
        );
      })}
    </div>
  );
}

export function FieldForm({
  fields,
  initial,
  save,
  reset,
  viewHref,
  afterCreate,
}: {
  fields: Field[];
  initial: Data;
  save: (data: Data) => Promise<ActionResult>;
  reset?: () => Promise<ActionResult>;
  viewHref?: string;
  afterCreate?: string;
}) {
  const [data, setData] = useState<Data>(initial);
  const [dirty, setDirty] = useState(false);
  const [msg, setMsg] = useState<{ ok: boolean; text: string } | null>(null);
  const [pending, start] = useTransition();
  const router = useRouter();

  useEffect(() => {
    if (!dirty) return;
    const h = (e: BeforeUnloadEvent) => e.preventDefault();
    window.addEventListener("beforeunload", h);
    return () => window.removeEventListener("beforeunload", h);
  }, [dirty]);

  return (
    <form
      onSubmit={(e) => {
        e.preventDefault();
        start(async () => {
          const r = await save(data);
          if (r.ok) {
            setDirty(false);
            setMsg({ ok: true, text: r.message ?? "Saved." });
            if (afterCreate && r.id) router.push(`${afterCreate}/${r.id}?created=1`);
            else router.refresh();
          } else setMsg({ ok: false, text: r.error });
        });
      }}
      className="grid gap-6"
    >
      <div className="rounded-2xl border border-stone bg-white/70 p-6">
        <Fields fields={fields} data={data} onChange={(d) => { setData(d); setDirty(true); setMsg(null); }} />
      </div>
      <div className="sticky bottom-0 z-10 -mx-1 flex flex-wrap items-center gap-3 rounded-2xl border border-stone bg-ivory/95 px-5 py-3.5 shadow-[0_-10px_30px_-20px_rgba(0,0,0,.3)] backdrop-blur">
        <button type="submit" className="adm-btn" disabled={pending}>
          {pending ? <Loader2 className="h-4 w-4 animate-spin" /> : <Save className="h-4 w-4" />} {pending ? "Saving…" : "Save & publish"}
        </button>
        {viewHref && (
          <a href={viewHref} target="_blank" rel="noreferrer" className="adm-btn-light"><ExternalLink className="h-4 w-4" /> View on site</a>
        )}
        {reset && (
          <button
            type="button"
            className="adm-btn-light"
            onClick={() => {
              if (!confirm("Restore the original default content for this section? Your saved changes will be lost.")) return;
              start(async () => {
                const r = await reset();
                if (r.ok) window.location.reload();
              });
            }}
          >
            <RotateCcw className="h-4 w-4" /> Restore defaults
          </button>
        )}
        <span className="ml-auto text-sm" role="status">
          {msg ? (
            <span className={cn("inline-flex items-center gap-1.5", msg.ok ? "text-emerald-700" : "text-red-700")}>{msg.ok && <Check className="h-4 w-4" />}{msg.text}</span>
          ) : dirty ? (
            <span className="text-gold-deep">Unsaved changes</span>
          ) : null}
        </span>
      </div>
    </form>
  );
}
