import { Check, Minus } from "lucide-react";
import { getBlock, type Blk } from "@/lib/data";
import { pageMeta } from "@/lib/seo";
import { PageHero, SectionHeading, IconBadge } from "@/components/site/ui";
import { Reveal } from "@/components/site/Reveal";
import { CtaBand } from "@/components/site/CtaBand";

export async function generateMetadata() {
  const b = await getBlock("about.why");
  return pageMeta({ title: "Why HimiloX", description: b.intro, path: "/about/why-himilox" });
}

export default async function WhyPage() {
  const [b, prio] = await Promise.all([getBlock("about.why"), getBlock("home.priorities")]);
  return (
    <>
      <PageHero eyebrow={b.eyebrow} title={b.title} intro={b.intro} crumbs={[{ label: "About", href: "/about" }, { label: "Why HimiloX" }]} />
      <section className="py-24">
        <div className="wrap grid gap-5 sm:grid-cols-2">
          {(prio.items as Blk[]).map((it, i) => (
            <Reveal key={it.title} delay={i * 0.07} className="card group">
              <div className="flex items-start justify-between gap-4">
                <IconBadge name={it.icon} />
                {it.metric && <span className="chip">{it.metric}</span>}
              </div>
              <h2 className="mt-6 font-display text-2xl font-semibold">{it.title}</h2>
              <p className="mt-3 text-mute">{it.text}</p>
            </Reveal>
          ))}
        </div>
      </section>

      <section className="bg-ink py-24 text-ivory">
        <div className="wrap">
          <SectionHeading dark eyebrow="The difference" title="How we compare" />
          <Reveal className="overflow-x-auto rounded-3xl border border-ivory/10">
            <table className="w-full min-w-[640px] text-left">
              <caption className="sr-only">Typical vendor compared with HimiloX</caption>
              <thead>
                <tr className="border-b border-ivory/10 font-display text-sm">
                  <th scope="col" className="p-6 font-semibold text-ivory/60">Topic</th>
                  <th scope="col" className="p-6 font-semibold text-ivory/60">Typical vendor</th>
                  <th scope="col" className="bg-gold/10 p-6 font-semibold text-gold">HimiloX</th>
                </tr>
              </thead>
              <tbody>
                {(b.compare as Blk[]).map((r) => (
                  <tr key={r.topic} className="border-b border-ivory/10 last:border-0">
                    <th scope="row" className="p-6 font-display font-semibold">{r.topic}</th>
                    <td className="p-6 text-ivory/55"><span className="flex items-start gap-2"><Minus className="mt-1 h-4 w-4 shrink-0" aria-hidden="true" />{r.typical}</span></td>
                    <td className="bg-gold/5 p-6"><span className="flex items-start gap-2"><Check className="mt-1 h-4 w-4 shrink-0 text-gold" aria-hidden="true" />{r.himilox}</span></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </Reveal>
        </div>
      </section>

      <section className="py-24">
        <div className="wrap">
          <SectionHeading eyebrow="Our commitments" title="What you can hold us to" />
          <div className="grid gap-x-12 gap-y-10 md:grid-cols-2">
            {(b.commitments as Blk[]).map((c, i) => (
              <Reveal key={c.title} delay={i * 0.06} className="flex gap-5 border-t border-line pt-6">
                <span className="font-display text-sm font-semibold text-gold-deep">{String(i + 1).padStart(2, "0")}</span>
                <div>
                  <h3 className="font-display text-xl font-semibold">{c.title}</h3>
                  <p className="mt-2 text-mute">{c.text}</p>
                </div>
              </Reveal>
            ))}
          </div>
        </div>
      </section>
      <CtaBand />
    </>
  );
}
