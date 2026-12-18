import { notFound } from "next/navigation";
import { BLOCK_MAP } from "@/lib/content/blocks";
import { getBlock } from "@/lib/data";
import { PageHeader } from "@/components/admin/PageHeader";
import { FieldForm } from "@/components/admin/FieldForm";
import { resetBlock, saveBlock } from "../../../actions";

export default async function EditBlock({ params }: { params: Promise<{ key: string }> }) {
  const { key } = await params;
  const def = BLOCK_MAP[key];
  if (!def) notFound();
  const data = await getBlock(key);
  return (
    <>
      <PageHeader title={def.label} description={def.description} back={{ href: "/admin/content", label: "Page content" }} />
      <FieldForm fields={def.fields} initial={data} save={saveBlock.bind(null, key)} reset={resetBlock.bind(null, key)} viewHref={def.path} />
    </>
  );
}
