import Link from "next/link";
import { notFound } from "next/navigation";
import { Check, ExternalLink, Plus, X } from "lucide-react";
import { prisma } from "@/lib/db";
import { COLLECTION_MAP } from "@/lib/content/collections";
import { formatDate } from "@/lib/utils";
import { PageHeader } from "@/components/admin/PageHeader";
import { DeleteButton } from "@/components/admin/DeleteButton";
import { deleteRecord } from "../../../actions";

/* eslint-disable @typescript-eslint/no-explicit-any */
function cell(v: any) {
  if (typeof v === "boolean") return v ? <Check className="h-4 w-4 text-emerald-700" aria-label="Yes" /> : <X className="h-4 w-4 text-mist" aria-label="No" />;
  if (v instanceof Date) return formatDate(v, { day: "numeric", month: "short", year: "numeric" });
  if (v === null || v === undefined || v === "") return <span className="text-mist">—</span>;
  const s = String(v);
  return s.length > 60 ? s.slice(0, 60) + "…" : s;
}

export default async function CollectionList({ params }: { params: Promise<{ col: string }> }) {
  const { col } = await params;
  const def = COLLECTION_MAP[col];
  if (!def) notFound();
  const rows: any[] = await (prisma as any)[def.model].findMany({ orderBy: def.orderBy });
  return (
    <>
      <PageHeader title={def.label} description={def.description} actions={<Link href={`/admin/c/${col}/new`} className="adm-btn"><Plus className="h-4 w-4" />New {def.singular.toLowerCase()}</Link>} />
      <div className="overflow-x-auto rounded-2xl border border-stone bg-white/70">
        <table className="w-full min-w-[640px] text-left text-sm">
          <thead className="border-b border-stone bg-sand/60 text-xs uppercase tracking-wide text-mute">
            <tr>
              {def.columns.map((c) => <th key={c.field} scope="col" className="px-4 py-3 font-semibold">{c.label}</th>)}
              <th scope="col" className="px-4 py-3 text-right font-semibold">Actions</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-stone">
            {rows.length === 0 && <tr><td colSpan={def.columns.length + 1} className="px-4 py-10 text-center text-mute">Nothing here yet.</td></tr>}
            {rows.map((r) => (
              <tr key={r.id} className="hover:bg-sand/40">
                {def.columns.map((c, i) => (
                  <td key={c.field} className="px-4 py-3">
                    {i === 0 ? <Link href={`/admin/c/${col}/${r.id}`} className="font-semibold hover:underline">{cell(r[c.field])}</Link> : cell(r[c.field])}
                  </td>
                ))}
                <td className="px-4 py-3">
                  <div className="flex justify-end gap-2">
                    {def.publicPath && <a href={def.publicPath(r)} target="_blank" rel="noreferrer" className="adm-btn-light px-2.5" aria-label="View on site"><ExternalLink className="h-4 w-4" /></a>}
                    <Link href={`/admin/c/${col}/${r.id}`} className="adm-btn-light">Edit</Link>
                    <DeleteButton action={deleteRecord.bind(null, col, r.id)} label={`Delete "${r[def.titleField]}"? This cannot be undone.`} />
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}
