import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { prisma } from "@/lib/db";
import { BLOCKS } from "@/lib/content/blocks";
import { formatDate } from "@/lib/utils";
import { PageHeader } from "@/components/admin/PageHeader";

export default async function ContentIndex() {
  const saved = new Map((await prisma.contentBlock.findMany({ select: { key: true, updatedAt: true, updatedBy: true } })).map((r) => [r.key, r]));
  const groups = Array.from(new Set(BLOCKS.map((b) => b.group)));
  return (
    <>
      <PageHeader title="Page content" description="Edit the text, images and lists on every page. Lists such as services or articles are managed in their own sections in the menu." />
      <div className="grid gap-8">
        {groups.map((g) => (
          <section key={g}>
            <h2 className="mb-3 font-display text-sm font-semibold uppercase tracking-[0.14em] text-mute">{g}</h2>
            <ul className="grid gap-2 md:grid-cols-2">
              {BLOCKS.filter((b) => b.group === g).map((b) => {
                const s = saved.get(b.key);
                return (
                  <li key={b.key}>
                    <Link href={`/admin/content/${b.key}`} className="group flex h-full items-start gap-4 rounded-xl border border-stone bg-white/70 p-4 hover:border-ink">
                      <span className="min-w-0 flex-1">
                        <span className="block font-semibold">{b.label}</span>
                        <span className="mt-0.5 block text-sm text-mute">{b.description}</span>
                        <span className="mt-2 flex items-center gap-1.5 text-xs text-mute">
                          {s ? <><Check className="h-3.5 w-3.5 text-emerald-700" />Edited {formatDate(s.updatedAt, { day: "numeric", month: "short", year: "numeric" })}{s.updatedBy && ` by ${s.updatedBy}`}</> : "Showing default content"}
                          {b.path && <span className="ml-2 rounded bg-sand px-1.5 py-0.5 font-mono">{b.path}</span>}
                        </span>
                      </span>
                      <ArrowRight className="mt-1 h-4 w-4 text-gold-deep transition-transform group-hover:translate-x-0.5" />
                    </Link>
                  </li>
                );
              })}
            </ul>
          </section>
        ))}
      </div>
    </>
  );
}
