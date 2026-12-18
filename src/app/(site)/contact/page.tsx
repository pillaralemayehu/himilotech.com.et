import { Clock, Mail, MapPin, Phone } from "lucide-react";
import { getBlock, getSettings } from "@/lib/data";
import { pageMeta } from "@/lib/seo";
import { ButtonLink, PageHero } from "@/components/site/ui";
import { InquiryForm } from "@/components/site/InquiryForm";
import { Reveal } from "@/components/site/Reveal";
import { safeHref } from "@/lib/utils";

export async function generateMetadata() {
  const b = await getBlock("contact.page");
  return pageMeta({ title: "Contact", description: b.intro, path: "/contact" });
}

export default async function ContactPage({ searchParams }: { searchParams: Promise<{ subject?: string }> }) {
  const { subject } = await searchParams;
  const [b, s] = await Promise.all([getBlock("contact.page"), getSettings()]);
  const rows: { icon: typeof Mail; label: string; values: { t: string; href?: string }[] }[] = [
    { icon: Mail, label: "Email", values: (s.emails as string[]).map((e) => ({ t: e, href: `mailto:${e}` })) },
    { icon: Phone, label: "Phone", values: (s.phones as string[]).map((p) => ({ t: p, href: `tel:${p.replace(/\s/g, "")}` })) },
    { icon: MapPin, label: "Office", values: [{ t: s.address, href: safeHref(s.mapUrl, "") || undefined }] },
    { icon: Clock, label: "Hours", values: [{ t: s.hours }] },
  ];
  return (
    <>
      <PageHero eyebrow={b.eyebrow} title={b.title} intro={b.intro} crumbs={[{ label: "Contact" }]} />
      <section className="py-24">
        <div className="wrap grid gap-12 lg:grid-cols-[1fr_1.5fr] lg:gap-16">
          <Reveal className="grid content-start gap-4">
            {rows.map((r) => (
              <div key={r.label} className="flex gap-5 rounded-2xl border border-line bg-white/60 p-6">
                <span className="grid h-11 w-11 shrink-0 place-items-center rounded-xl bg-ink text-gold"><r.icon className="h-5 w-5" aria-hidden="true" /></span>
                <div>
                  <p className="font-display text-[12px] font-semibold uppercase tracking-[0.16em] text-mute">{r.label}</p>
                  {r.values.filter((v) => v.t).map((v) => (
                    <p key={v.t} className="mt-1 font-display text-lg font-medium">
                      {v.href ? <a href={v.href} className="hover:text-gold-deep" {...(v.href.startsWith("http") ? { target: "_blank", rel: "noopener noreferrer" } : {})}>{v.t}</a> : v.t}
                    </p>
                  ))}
                </div>
              </div>
            ))}
            {s.responseNote && <p className="px-1 text-sm text-mute">{s.responseNote}</p>}
            <div className="mt-4 rounded-2xl bg-ink p-7 text-ivory">
              <p className="font-display text-lg font-semibold">Planning a project?</p>
              <p className="mt-2 text-sm text-ivory/65">Use our project brief form so we can match you with the right architect.</p>
              <ButtonLink href="/start-a-project" className="mt-5">Start a project</ButtonLink>
            </div>
          </Reveal>
          <Reveal delay={0.08} className="rounded-3xl border border-line bg-white/70 p-8 md:p-10">
            <h2 className="font-display text-2xl font-semibold">{b.formTitle}</h2>
            <div className="mt-8"><InquiryForm variant="CONTACT" success={b.success} defaults={{ subject }} submitLabel="Send message" /></div>
          </Reveal>
        </div>
      </section>
    </>
  );
}
