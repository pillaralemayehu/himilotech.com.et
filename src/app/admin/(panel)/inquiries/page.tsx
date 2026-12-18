import Link from "next/link";
import { Download, Search } from "lucide-react";
import type { InquiryStatus, InquiryType, Prisma } from "@prisma/client";
import { prisma } from "@/lib/db";
import { formatDate, cn } from "@/lib/utils";
import { PageHeader } from "@/components/admin/PageHeader";
import { StatusBadge, TypeBadge, TYPE_LABELS } from "@/components/admin/badges";

const STATUSES = ["NEW", "IN_PROGRESS", "RESOLVED", "ARCHIVED"];
const PER = 25;

export default async function Inquiries({ searchParams }: { searchParams: Promise<{ status?: string; type?: string; q?: string; page?: string }> }) {
  const sp = await searchParams;
  const page = Math.max(1, Number(sp.page) || 1);
  const where: Prisma.InquiryWhereInput = {
    ...(sp.status && STATUSES.includes(sp.status) ? { status: sp.status as InquiryStatus } : { status: { not: "ARCHIVED" } }),
    ...(sp.type && TYPE_LABELS[sp.type] ? { type: sp.type as InquiryType } : {}),
    ...(sp.q ? { OR: ["name", "email", "company", "message", "service", "subject"].map((f) => ({ [f]: { contains: sp.q } })) } : {}),
  };
  const [rows, total] = await Promise.all([
    prisma.inquiry.findMany({ where, orderBy: { createdAt: "desc" }, take: PER, skip: (page - 1) * PER }),
    prisma.inquiry.count({ where }),
  ]);
  const qs = (patch: Record<string, string | undefined>) => {
    const p = new URLSearchParams(Object.entries({ ...sp, page: undefined, ...patch }).filter(([, v]) => v) as [string, string][]);
    return `/admin/inquiries${p.size ? `?${p}` : ""}`;
  };
  const exportHref = `/api/admin/inquiries/export?${new URLSearchParams(Object.entries(sp).filter(([k, v]) => v && k !== "page") as [string, string][])}`;
  return (
    <>
      <PageHeader title="Inquiries" description="Messages from the contact form, project requests and job applications." actions={<a href={exportHref} className="adm-btn-light"><Download className="h-4 w-4" />Export CSV</a>} />
      <div className="mb-5 flex flex-wrap items-center gap-2">
        {[{ k: undefined, l: "Active" }, ...STATUSES.map((s) => ({ k: s, l: s.replace("_", " ").toLowerCase() }))].map((s) => (
          <Link key={s.l} href={qs({ status: s.k })} className={cn("rounded-full border px-3 py-1.5 text-sm capitalize", sp.status === s.k ? "border-ink bg-ink text-ivory" : "border-stone bg-white hover:border-ink")}>{s.l}</Link>
        ))}
        <span className="mx-2 h-5 w-px bg-stone" />
        {[undefined, ...Object.keys(TYPE_LABELS)].map((t) => (
          <Link key={t ?? "all"} href={qs({ type: t })} className={cn("rounded-full border px-3 py-1.5 text-sm", sp.type === t ? "border-gold bg-gold/20" : "border-stone bg-white hover:border-ink")}>{t ? TYPE_LABELS[t] : "All types"}</Link>
        ))}
        <form className="ml-auto flex items-center gap-2" action="/admin/inquiries">
          {sp.status && <input type="hidden" name="status" value={sp.status} />}
          {sp.type && <input type="hidden" name="type" value={sp.type} />}
          <label className="relative">
            <span className="sr-only">Search</span>
            <Search className="absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-mist" />
            <input name="q" defaultValue={sp.q} placeholder="Search name, email, text…" className="adm-input w-64 py-2 pl-9" />
          </label>
        </form>
      </div>
      <div className="overflow-x-auto rounded-2xl border border-stone bg-white/70">
        <table className="w-full min-w-[760px] text-left text-sm">
          <thead className="border-b border-stone bg-sand/60 text-xs uppercase tracking-wide text-mute">
            <tr><th className="px-4 py-3">From</th><th className="px-4 py-3">Type</th><th className="px-4 py-3">About</th><th className="px-4 py-3">Status</th><th className="px-4 py-3">Received</th></tr>
          </thead>
          <tbody className="divide-y divide-stone">
            {rows.length === 0 && <tr><td colSpan={5} className="px-4 py-10 text-center text-mute">No inquiries match these filters.</td></tr>}
            {rows.map((i) => (
              <tr key={i.id} className={cn("hover:bg-sand/40", i.status === "NEW" && "bg-gold/5")}>
                <td className="px-4 py-3"><Link href={`/admin/inquiries/${i.id}`} className="font-semibold hover:underline">{i.name}</Link><span className="block text-xs text-mute">{i.email}</span></td>
                <td className="px-4 py-3"><TypeBadge type={i.type} /></td>
                <td className="max-w-xs px-4 py-3"><span className="block truncate">{i.service || i.subject || i.company || "—"}</span><span className="block truncate text-xs text-mute">{i.message}</span></td>
                <td className="px-4 py-3"><StatusBadge status={i.status} /></td>
                <td className="whitespace-nowrap px-4 py-3 text-mute">{formatDate(i.createdAt, { day: "numeric", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit" })}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      {total > PER && (
        <div className="mt-4 flex items-center justify-between text-sm text-mute">
          <span>Page {page} of {Math.ceil(total / PER)} · {total} results</span>
          <div className="flex gap-2">
            {page > 1 && <Link className="adm-btn-light" href={`${qs({})}${qs({}).includes("?") ? "&" : "?"}page=${page - 1}`}>Previous</Link>}
            {page * PER < total && <Link className="adm-btn-light" href={`${qs({})}${qs({}).includes("?") ? "&" : "?"}page=${page + 1}`}>Next</Link>}
          </div>
        </div>
      )}
    </>
  );
}
