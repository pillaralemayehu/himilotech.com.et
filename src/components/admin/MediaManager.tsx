"use client";

import { useRef, useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { Check, Copy, FileText, Loader2, Trash2, Upload } from "lucide-react";
import { deleteMedia, updateMediaAlt } from "@/app/admin/actions";
import { uploadFile } from "./FieldForm";

type M = { id: string; url: string; filename: string; mime: string; size: number; alt: string };

export function MediaManager({ items }: { items: M[] }) {
  const ref = useRef<HTMLInputElement>(null);
  const [busy, setBusy] = useState(false);
  const [err, setErr] = useState<string | null>(null);
  const [copied, setCopied] = useState<string | null>(null);
  const [, start] = useTransition();
  const router = useRouter();

  async function onFiles(files: FileList | null) {
    if (!files?.length) return;
    setBusy(true);
    setErr(null);
    for (const f of Array.from(files)) {
      const r = await uploadFile(f);
      if ("error" in r) setErr(`${f.name}: ${r.error}`);
    }
    setBusy(false);
    router.refresh();
  }

  return (
    <>
      <div
        className="mb-6 grid place-items-center rounded-2xl border-2 border-dashed border-stone bg-white/60 p-10 text-center"
        onDragOver={(e) => e.preventDefault()}
        onDrop={(e) => { e.preventDefault(); onFiles(e.dataTransfer.files); }}
      >
        <Upload className="h-7 w-7 text-gold-deep" />
        <p className="mt-3 font-semibold">Drag files here, or</p>
        <button className="adm-btn mt-3" onClick={() => ref.current?.click()} disabled={busy}>
          {busy ? <Loader2 className="h-4 w-4 animate-spin" /> : <Upload className="h-4 w-4" />} Choose files
        </button>
        <input ref={ref} type="file" multiple hidden accept="image/jpeg,image/png,image/webp,image/gif,image/avif,.pdf,.docx,.pptx,.xlsx" onChange={(e) => onFiles(e.target.files)} />
        {err && <p className="mt-3 text-sm text-red-700">{err}</p>}
      </div>
      <ul className="grid grid-cols-2 gap-4 sm:grid-cols-3 lg:grid-cols-4">
        {items.length === 0 && <li className="col-span-full text-sm text-mute">No media uploaded yet.</li>}
        {items.map((m) => (
          <li key={m.id} className="overflow-hidden rounded-xl border border-stone bg-white">
            {m.mime.startsWith("image/") ? (
              // eslint-disable-next-line @next/next/no-img-element
              <img src={m.url} alt={m.alt} className="aspect-[4/3] w-full object-cover" />
            ) : (
              <span className="grid aspect-[4/3] place-items-center bg-sand"><FileText className="h-10 w-10 text-gold-deep" /></span>
            )}
            <div className="grid gap-2 p-3">
              <p className="truncate text-xs font-semibold" title={m.filename}>{m.filename}</p>
              <p className="text-[11px] text-mute">{(m.size / 1024).toFixed(0)} KB</p>
              {m.mime.startsWith("image/") && (
                <input className="adm-input py-1.5 text-xs" defaultValue={m.alt} placeholder="Alt text (describe the image)" onBlur={(e) => e.target.value !== m.alt && start(() => { updateMediaAlt(m.id, e.target.value); })} />
              )}
              <div className="flex gap-2">
                <button className="adm-btn-light flex-1 justify-center px-2 py-1.5 text-xs" onClick={() => { navigator.clipboard.writeText(m.url.startsWith("/") ? location.origin + m.url : m.url); setCopied(m.id); setTimeout(() => setCopied(null), 1500); }}>
                  {copied === m.id ? <Check className="h-3.5 w-3.5" /> : <Copy className="h-3.5 w-3.5" />} {copied === m.id ? "Copied" : "Copy URL"}
                </button>
                <button className="adm-btn-light px-2 py-1.5 text-red-700" aria-label="Delete" onClick={() => confirm("Delete this file? Pages using it will show no image.") && start(async () => { await deleteMedia(m.id); router.refresh(); })}>
                  <Trash2 className="h-3.5 w-3.5" />
                </button>
              </div>
            </div>
          </li>
        ))}
      </ul>
    </>
  );
}
