import { Check } from "lucide-react";
import { getBlock, type Blk } from "@/lib/data";
import { pageMeta } from "@/lib/seo";
import { PageHero, SectionHeading } from "@/components/site/ui";
import { Reveal } from "@/components/site/Reveal";
import { CtaBand } from "@/components/site/CtaBand";
import { Icon } from "@/lib/icons";

export async function generateMetadata() {
  const b = await getBlock("about.process");
  return pageMeta({ title: "How we work", description: b.intro, path: "/about/process" });
}

export default async function ProcessPage() {
  const b = await getBlock("about.process");
  return (
    <>
      <PageHero eyebrow={b.eyebrow} title={b.title} intro={b.intro} crumbs={[{ label: "About", href: "/about" }, { label: "How we work" }]} />
      <section className="py-24">
        <div className="wrap">
          <ol className="grid gap-5">
            {(b.steps as Blk[]).map((s, i) => (
              <Reveal as="li" key={s.title} delay={0.04 * i} className="group grid gap-6 rounded-3xl border border-line bg-white/60 p-8 transition-colors hover:border-gold/60 md:grid-cols-[120px_1.2fr_1fr] md:items-center md:p-10">
                <div className="flex items-center gap-4 md:block">
                  <p className="font-display text-5xl font-semibold tracking-tight text-gold">{String(i + 1).padStart(2, "0")}</p>
                  <span className="grid h-11 w-11 place-items-center rounded-full bg-ink text-gold md:mt-4"><Icon name={s.icon} className="h-5 w-5" /></span>
                </div>
                <div>
                  <h2 className="font-display text-2xl font-semibold">{s.title}</h2>
                  <p className="mt-1 font-medium text-gold-deep">{s.sub}</p>
                  <p className="mt-3 text-mute">{s.text}</p>
                </div>
                {Array.isArray(s.outputs) && s.outputs.length > 0 && (
                  <div className="rounded-2xl bg-sand p-6">
                    <p className="font-display text-[12px] font-semibold uppercase tracking-[0.16em] text-mute">You receive</p>
                    <ul className="mt-3 grid gap-2">
                      {s.outputs.map((o: string) => <li key={o} className="flex items-start gap-2 text-[15px]"><Check className="mt-1 h-4 w-4 shrink-0 text-gold-deep" aria-hidden="true" />{o}</li>)}
                    </ul>
                  </div>
                )}
              </Reveal>
            ))}
          </ol>
        </div>
      </section>
      <section className="border-y border-line bg-sand py-24">
        <div className="wrap">
          <SectionHeading eyebrow="Engagement" title={b.modelsTitle} />
          <div className="grid gap-5 md:grid-cols-3">
            {(b.models as Blk[]).map((m, i) => (
              <Reveal key={m.title} delay={i * 0.07} className="card">
                <h3 className="font-display text-xl font-semibold">{m.title}</h3>
                <p className="mt-3 text-mute">{m.text}</p>
                {m.bestFor && <p className="mt-6 border-t border-line pt-4 text-sm"><span className="font-semibold">Best for:</span> <span className="text-mute">{m.bestFor}</span></p>}
              </Reveal>
            ))}
          </div>
        </div>
      </section>
      <CtaBand />
    </>
  );
}
