import { prisma } from "@/lib/db";
import { requireAdmin } from "@/lib/auth";
import { formatDate } from "@/lib/utils";
import { PageHeader } from "@/components/admin/PageHeader";

export default async function Activity() {
  await requireAdmin();
  const logs = await prisma.auditLog.findMany({ orderBy: { createdAt: "desc" }, take: 300 });
  return (
    <>
      <PageHeader title="Activity log" description="The last 300 changes made in the CMS." />
      <div className="overflow-x-auto rounded-2xl border border-stone bg-white/70">
        <table className="w-full min-w-[560px] text-left text-sm">
          <thead className="border-b border-stone bg-sand/60 text-xs uppercase tracking-wide text-mute"><tr><th className="px-4 py-3">When</th><th className="px-4 py-3">Who</th><th className="px-4 py-3">Action</th><th className="px-4 py-3">Item</th></tr></thead>
          <tbody className="divide-y divide-stone">
            {logs.length === 0 && <tr><td colSpan={4} className="px-4 py-10 text-center text-mute">No activity yet.</td></tr>}
            {logs.map((l) => (
              <tr key={l.id}>
                <td className="whitespace-nowrap px-4 py-2.5 text-mute">{formatDate(l.createdAt, { day: "numeric", month: "short", year: "numeric", hour: "2-digit", minute: "2-digit" })}</td>
                <td className="px-4 py-2.5">{l.userEmail}</td>
                <td className="px-4 py-2.5 font-mono text-xs">{l.action}</td>
                <td className="px-4 py-2.5">{l.target}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </>
  );
}
