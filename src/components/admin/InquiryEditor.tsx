"use client";

import { useState, useTransition } from "react";
import { useRouter } from "next/navigation";
import { Loader2, Save } from "lucide-react";
import { updateInquiry } from "@/app/admin/actions";

export function InquiryEditor({ id, status, notes }: { id: string; status: string; notes: string }) {
  const [s, setS] = useState(status);
  const [n, setN] = useState(notes);
  const [msg, setMsg] = useState<string | null>(null);
  const [pending, start] = useTransition();
  const router = useRouter();
  return (
    <section className="h-fit rounded-2xl border border-stone bg-white/70 p-6">
      <h2 className="font-display font-semibold">Follow-up</h2>
      <label className="mt-4 grid gap-1.5 text-sm font-semibold">Status
        <select className="adm-input" value={s} onChange={(e) => setS(e.target.value)}>
          <option value="NEW">New</option><option value="IN_PROGRESS">In progress</option><option value="RESOLVED">Resolved</option><option value="ARCHIVED">Archived</option>
        </select>
      </label>
      <label className="mt-4 grid gap-1.5 text-sm font-semibold">Internal notes
        <textarea className="adm-input min-h-[160px]" value={n} onChange={(e) => setN(e.target.value)} placeholder="Visible to CMS users only" />
      </label>
      <button className="adm-btn mt-4" disabled={pending} onClick={() => start(async () => { const r = await updateInquiry(id, s, n); setMsg(r.ok ? "Saved." : r.error); router.refresh(); })}>
        {pending ? <Loader2 className="h-4 w-4 animate-spin" /> : <Save className="h-4 w-4" />} Save
      </button>
      {msg && <p className="mt-3 text-sm text-mute" role="status">{msg}</p>}
    </section>
  );
}
