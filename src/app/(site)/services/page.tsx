import { getBlock, getServices, type Blk } from "@/lib/data";
import { pageMeta } from "@/lib/seo";
import { PageHero, SectionHeading } from "@/components/site/ui";
import { ServiceCard } from "@/components/site/cards";
import { Reveal } from "@/components/site/Reveal";
import { CtaBand } from "@/components/site/CtaBand";

export async function generateMetadata() {
  const b = await getBlock("services.index");
  return pageMeta({ title: "Services", description: b.intro, path: "/services" });
}

export default async function ServicesPage() {
  const [b, services] = await Promise.all([getBlock("services.index"), getServices()]);
  const faq = (b.faq as Blk[]) ?? [];
  const faqLd = { "@context": "https://schema.org", "@type": "FAQPage", mainEntity: faq.map((f) => ({ "@type": "Question", name: f.q, acceptedAnswer: { "@type": "Answer", text: f.a } })) };
  return (
    <>
      <PageHero eyebrow={b.eyebrow} title={b.title} intro={b.intro} crumbs={[{ label: "Services" }]} />
      <section className="py-24">
        <div className="wrap grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {services.map((s, i) => <ServiceCard key={s.id} s={s} index={i} delay={(i % 3) * 0.07} />)}
        </div>
      </section>
      {faq.length > 0 && (
        <section className="border-t border-line bg-sand py-24">
          <div className="wrap grid gap-12 lg:grid-cols-[1fr_1.5fr]">
            <SectionHeading eyebrow="FAQ" title="Questions we hear often" className="!mb-0" />
            <div className="divide-y divide-line border-y border-line">
              {faq.map((f, i) => (
                <Reveal key={f.q} delay={i * 0.04}>
                  <details className="group py-6 [&_summary::-webkit-details-marker]:hidden">
                    <summary className="flex cursor-pointer items-center justify-between gap-6 font-display text-lg font-semibold">
                      {f.q}
                      <span className="grid h-8 w-8 shrink-0 place-items-center rounded-full border border-line text-gold-deep transition-transform group-open:rotate-45" aria-hidden="true">+</span>
                    </summary>
                    <p className="mt-4 max-w-2xl text-mute">{f.a}</p>
                  </details>
                </Reveal>
              ))}
            </div>
          </div>
          <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(faqLd).replace(/</g, "\\u003c") }} />
        </section>
      )}
      <CtaBand />
    </>
  );
}
