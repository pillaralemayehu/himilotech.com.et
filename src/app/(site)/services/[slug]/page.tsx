import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowRight, Check } from "lucide-react";
import { getCaseStudies, getService, getServices } from "@/lib/data";
import { pageMeta } from "@/lib/seo";
import { ArtPanel, ButtonLink, Markdown, PageHero, SectionHeading } from "@/components/site/ui";
import { CaseCard, ServiceCard } from "@/components/site/cards";
import { Reveal } from "@/components/site/Reveal";
import { CtaBand } from "@/components/site/CtaBand";

type P = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: P) {
  const s = await getService((await params).slug);
  if (!s) return {};
  return pageMeta({ title: s.seoTitle || s.title, description: s.seoDesc || s.summary, path: `/services/${s.slug}`, image: s.image });
}

export default async function ServicePage({ params }: P) {
  const { slug } = await params;
  const [s, all, cases] = await Promise.all([getService(slug), getServices(), getCaseStudies()]);
  if (!s) notFound();
  const related = cases.filter((c) => c.service.toLowerCase().includes(s.title.split(" ")[0].toLowerCase())).slice(0, 2);
  const others = all.filter((x) => x.id !== s.id).slice(0, 3);
  const idx = all.findIndex((x) => x.id === s.id);
  const ld = { "@context": "https://schema.org", "@type": "Service", name: s.title, description: s.summary, provider: { "@type": "Organization", name: "HimiloX Technologies PLC" }, areaServed: "Ethiopia" };

  return (
    <>
      <PageHero
        eyebrow={`Service ${String(idx + 1).padStart(2, "0")}`}
        title={s.title}
        intro={s.tagline}
        crumbs={[{ label: "Services", href: "/services" }, { label: s.title }]}
        meta={
          <div className="flex flex-wrap gap-3">
            <ButtonLink href={`/start-a-project?service=${encodeURIComponent(s.title)}`}>Request this service</ButtonLink>
            <ButtonLink href="/contact" variant="ghost">Ask a question</ButtonLink>
          </div>
        }
      />
      <section className="py-24">
        <div className="wrap grid gap-14 lg:grid-cols-[1.4fr_1fr] lg:gap-20">
          <Reveal>
            <p className="text-xl leading-relaxed text-char">{s.summary}</p>
            <Markdown className="mt-8">{s.body}</Markdown>
          </Reveal>
          <aside className="grid content-start gap-5 lg:sticky lg:top-28">
            <ArtPanel seed={s.slug} icon={s.icon} image={s.image} alt={s.image ? s.title : ""} className="aspect-[4/3] rounded-3xl" />
            {s.outcomes.length > 0 && (
              <div className="rounded-3xl bg-ink p-8 text-ivory">
                <p className="eyebrow-dark">Typical outcomes</p>
                <ul className="mt-5 grid gap-3">
                  {s.outcomes.map((o) => <li key={o} className="flex items-start gap-3"><Check className="mt-1 h-4 w-4 shrink-0 text-gold" aria-hidden="true" />{o}</li>)}
                </ul>
              </div>
            )}
            {s.technologies.length > 0 && (
              <div className="rounded-3xl border border-line p-8">
                <p className="eyebrow">Technology</p>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {s.technologies.map((t) => <li key={t} className="rounded-full border border-line bg-white px-3 py-1 text-sm">{t}</li>)}
                </ul>
              </div>
            )}
          </aside>
        </div>
      </section>

      {s.capabilities.length > 0 && (
        <section className="border-y border-line bg-sand py-24">
          <div className="wrap">
            <SectionHeading eyebrow="Capabilities" title={`What ${s.title} includes`} />
            <ul className="grid gap-px overflow-hidden rounded-3xl border border-line bg-line sm:grid-cols-2 lg:grid-cols-3">
              {s.capabilities.map((c, i) => (
                <Reveal as="li" key={c} delay={(i % 3) * 0.05} className="flex items-start gap-4 bg-ivory p-7">
                  <span className="font-display text-sm font-semibold text-gold-deep">{String(i + 1).padStart(2, "0")}</span>
                  <span className="font-display text-lg font-medium leading-snug">{c}</span>
                </Reveal>
              ))}
            </ul>
          </div>
        </section>
      )}

      {related.length > 0 && (
        <section className="py-24">
          <div className="wrap">
            <SectionHeading eyebrow="In practice" title="Related case studies" />
            <div className="grid gap-6 md:grid-cols-2">{related.map((c, i) => <CaseCard key={c.id} c={c} delay={i * 0.08} />)}</div>
          </div>
        </section>
      )}

      <section className="border-t border-line py-24">
        <div className="wrap">
          <SectionHeading eyebrow="Explore more" title="Other services" action={<Link href="/services" className="link-arrow">All services <ArrowRight className="h-4 w-4" aria-hidden="true" /></Link>} />
          <div className="grid gap-5 md:grid-cols-3">{others.map((o) => <ServiceCard key={o.id} s={o} index={all.findIndex((x) => x.id === o.id)} />)}</div>
        </div>
      </section>
      <CtaBand />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld).replace(/</g, "\\u003c") }} />
    </>
  );
}
