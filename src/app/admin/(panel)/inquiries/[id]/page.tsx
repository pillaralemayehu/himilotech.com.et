import { notFound } from "next/navigation";
import { Mail, Phone } from "lucide-react";
import { prisma } from "@/lib/db";
import { requireUser } from "@/lib/auth";
import { formatDate } from "@/lib/utils";
import { PageHeader } from "@/components/admin/PageHeader";
import { StatusBadge, TypeBadge } from "@/components/admin/badges";
import { InquiryEditor } from "@/components/admin/InquiryEditor";
import { DeleteButton } from "@/components/admin/DeleteButton";
import { deleteInquiry } from "../../../actions";

export default async function InquiryDetail({ params }: { params: Promise<{ id: string }> }) {
  const user = await requireUser();
  const { id } = await params;
  const i = await prisma.inquiry.findUnique({ where: { id } });
  if (!i) notFound();
  const facts = [
    ["Organisation", i.company], ["Service", i.service], ["Budget", i.budget], ["Timeline", i.timeline], ["Subject", i.subject], ["Submitted from", i.source],
  ].filter(([, v]) => v) as [string, string][];
  return (
    <>
      <PageHeader
        title={i.name}
        description={`Received ${formatDate(i.createdAt, { day: "numeric", month: "long", year: "numeric", hour: "2-digit", minute: "2-digit" })}`}
        back={{ href: "/admin/inquiries", label: "Inquiries" }}
        actions={user.role === "ADMIN" ? <DeleteButton action={deleteInquiry.bind(null, i.id)} label="Permanently delete this inquiry?" redirectTo="/admin/inquiries" text="Delete" /> : undefined}
      />
      <div className="grid gap-6 lg:grid-cols-[1.5fr_1fr]">
        <section className="rounded-2xl border border-stone bg-white/70 p-6">
          <div className="flex flex-wrap items-center gap-2"><TypeBadge type={i.type} /><StatusBadge status={i.status} /></div>
          <div className="mt-5 flex flex-wrap gap-3">
            <a href={`mailto:${i.email}?subject=${encodeURIComponent("Re: your inquiry to HimiloX")}`} className="adm-btn"><Mail className="h-4 w-4" />{i.email}</a>
            {i.phone && <a href={`tel:${i.phone}`} className="adm-btn-light"><Phone className="h-4 w-4" />{i.phone}</a>}
          </div>
          {facts.length > 0 && (
            <dl className="mt-6 grid gap-x-6 gap-y-3 sm:grid-cols-2">
              {facts.map(([k, v]) => <div key={k}><dt className="text-xs font-semibold uppercase tracking-wide text-mute">{k}</dt><dd className="mt-0.5">{v}</dd></div>)}
            </dl>
          )}
          <h2 className="mt-8 text-xs font-semibold uppercase tracking-wide text-mute">Message</h2>
          <p className="mt-2 whitespace-pre-wrap leading-relaxed">{i.message}</p>
        </section>
        <InquiryEditor id={i.id} status={i.status} notes={i.notes ?? ""} />
      </div>
    </>
  );
}
