import { notFound } from "next/navigation";
import { COLLECTION_MAP } from "@/lib/content/collections";
import { PageHeader } from "@/components/admin/PageHeader";
import { FieldForm } from "@/components/admin/FieldForm";
import { saveRecord } from "../../../../actions";

export default async function NewRecord({ params }: { params: Promise<{ col: string }> }) {
  const { col } = await params;
  const def = COLLECTION_MAP[col];
  if (!def) notFound();
  const initial: Record<string, unknown> = {};
  for (const f of def.fields) initial[f.name] = f.type === "tags" ? [] : f.type === "boolean" ? ["published", "open"].includes(f.name) : f.type === "select" ? f.options[0] : f.type === "date" ? new Date().toISOString() : "";
  return (
    <>
      <PageHeader title={`New ${def.singular.toLowerCase()}`} back={{ href: `/admin/c/${col}`, label: def.label }} />
      <FieldForm fields={def.fields} initial={initial} save={saveRecord.bind(null, col, null)} afterCreate={`/admin/c/${col}`} />
    </>
  );
}
