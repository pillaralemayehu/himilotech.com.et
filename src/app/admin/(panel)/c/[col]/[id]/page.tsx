import { notFound } from "next/navigation";
import { prisma } from "@/lib/db";
import { COLLECTION_MAP } from "@/lib/content/collections";
import { PageHeader } from "@/components/admin/PageHeader";
import { FieldForm } from "@/components/admin/FieldForm";
import { DeleteButton } from "@/components/admin/DeleteButton";
import { deleteRecord, saveRecord } from "../../../../actions";

/* eslint-disable @typescript-eslint/no-explicit-any */
export default async function EditRecord({ params, searchParams }: { params: Promise<{ col: string; id: string }>; searchParams: Promise<{ created?: string }> }) {
  const { col, id } = await params;
  const { created } = await searchParams;
  const def = COLLECTION_MAP[col];
  if (!def) notFound();
  const rec: any = await (prisma as any)[def.model].findUnique({ where: { id } });
  if (!rec) notFound();
  const initial: Record<string, unknown> = {};
  for (const f of def.fields) {
    const v = rec[f.name];
    initial[f.name] = v instanceof Date ? v.toISOString() : v ?? (f.type === "tags" ? [] : "");
  }
  return (
    <>
      <PageHeader
        title={String(rec[def.titleField])}
        description={`Editing ${def.singular.toLowerCase()}`}
        back={{ href: `/admin/c/${col}`, label: def.label }}
        actions={<DeleteButton action={deleteRecord.bind(null, col, id)} label="Delete this item? This cannot be undone." redirectTo={`/admin/c/${col}`} text="Delete" />}
      />
      {created && <p className="mb-6 rounded-lg bg-emerald-50 px-4 py-3 text-sm text-emerald-800">Created and published.</p>}
      <FieldForm fields={def.fields} initial={initial} save={saveRecord.bind(null, col, id)} viewHref={def.publicPath?.(rec)} />
    </>
  );
}
