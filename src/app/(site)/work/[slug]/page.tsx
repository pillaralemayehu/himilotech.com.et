import { notFound } from "next/navigation";
import Link from "next/link";
import { getCaseStudies, getCaseStudy, getServices } from "@/lib/data";
import { pageMeta } from "@/lib/seo";
import { ArtPanel, Markdown, PageHero, SectionHeading } from "@/components/site/ui";
import { CaseCard } from "@/components/site/cards";
import { Reveal } from "@/components/site/Reveal";
import { CtaBand } from "@/components/site/CtaBand";

type P = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: P) {
  const c = await getCaseStudy((await params).slug);
  if (!c) return {};
  return pageMeta({ title: c.title, description: c.summary, path: `/work/${c.slug}`, image: c.cover });
}

export default async function CasePage({ params }: P) {
  const { slug } = await params;
  const [c, all, services] = await Promise.all([getCaseStudy(slug), getCaseStudies(), getServices()]);
  if (!c) notFound();
  const svc = services.find((s) => c.service.toLowerCase().includes(s.title.split(" ")[0].toLowerCase()));
  const more = all.filter((x) => x.id !== c.id).slice(0, 2);
  const facts = [
    { k: "Client", v: c.client },
    { k: "Sector", v: c.sector },
    { k: "Service", v: c.service, href: svc ? `/services/${svc.slug}` : undefined },
    ...(c.year ? [{ k: "Year", v: String(c.year) }] : []),
  ];
  return (
    <>
      <PageHero eyebrow="Case study" title={c.title} intro={c.summary} crumbs={[{ label: "Work", href: "/work" }, { label: c.title }]} />
      <section className="py-16">
        <div className="wrap">
          <ArtPanel seed={c.slug} image={c.cover} alt={c.cover ? c.title : ""} className="aspect-[21/9] rounded-3xl" priority />
          <dl className="mt-10 grid grid-cols-2 gap-6 border-b border-line pb-10 md:grid-cols-4">
            {facts.map((f) => (
              <div key={f.k}>
                <dt className="font-display text-[12px] font-semibold uppercase tracking-[0.16em] text-mute">{f.k}</dt>
                <dd className="mt-1 font-display text-lg font-medium">{f.href ? <Link href={f.href} className="underline decoration-gold underline-offset-4">{f.v}</Link> : f.v}</dd>
              </div>
            ))}
          </dl>
        </div>
      </section>
      {c.results.length > 0 && (
        <section className="pb-8">
          <div className="wrap grid gap-5 md:grid-cols-3">
            {c.results.map((r, i) => {
              const [a, b] = r.split("|");
              return (
                <Reveal key={r} delay={i * 0.07} className="rounded-3xl bg-ink p-8 text-ivory">
                  <p className="font-display text-4xl font-semibold text-gold">{a.trim()}</p>
                  {b && <p className="mt-2 text-ivory/70">{b.trim()}</p>}
                </Reveal>
              );
            })}
          </div>
        </section>
      )}
      <section className="py-20">
        <div className="wrap grid gap-14 lg:grid-cols-2">
          <Reveal><p className="eyebrow">The challenge</p><Markdown className="mt-5">{c.challenge}</Markdown></Reveal>
          <Reveal delay={0.08}><p className="eyebrow">Our solution</p><Markdown className="mt-5">{c.solution}</Markdown></Reveal>
        </div>
        {c.stack.length > 0 && (
          <div className="wrap mt-14">
            <p className="eyebrow">Technology</p>
            <ul className="mt-4 flex flex-wrap gap-2">{c.stack.map((t) => <li key={t} className="rounded-full border border-line bg-white px-3 py-1 text-sm">{t}</li>)}</ul>
          </div>
        )}
      </section>
      {more.length > 0 && (
        <section className="border-t border-line py-24">
          <div className="wrap">
            <SectionHeading eyebrow="More work" title="Other case studies" />
            <div className="grid gap-6 md:grid-cols-2">{more.map((m, i) => <CaseCard key={m.id} c={m} delay={i * 0.08} />)}</div>
          </div>
        </section>
      )}
      <CtaBand />
    </>
  );
}
