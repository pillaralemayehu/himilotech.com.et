import { getBlock, type Blk } from "@/lib/data";
import { pageMeta } from "@/lib/seo";
import { PageHero, Markdown, IconBadge, SectionHeading } from "@/components/site/ui";
import { Reveal } from "@/components/site/Reveal";
import { CtaBand } from "@/components/site/CtaBand";
import { Emblem } from "@/components/site/Emblem";
import Link from "next/link";
import { ArrowUpRight } from "lucide-react";

export async function generateMetadata() {
  const b = await getBlock("about.page");
  return pageMeta({ title: "About us", description: b.intro, path: "/about" });
}

const SUBPAGES = [
  { href: "/about/leadership", title: "Leadership", text: "Meet the executives and practice leads steering HimiloX." },
  { href: "/about/why-himilox", title: "Why HimiloX", text: "What makes us different to work with, and our commitments to you." },
  { href: "/about/process", title: "How we work", text: "Our six-step, human-centred delivery method and ways to engage." },
];

export default async function AboutPage() {
  const b = await getBlock("about.page");
  return (
    <>
      <PageHero eyebrow={b.eyebrow} title={b.title} intro={b.intro} crumbs={[{ label: "About" }]} />

      <section className="py-24 md:py-28">
        <div className="wrap grid gap-14 lg:grid-cols-[1.2fr_1fr] lg:gap-20">
          <Reveal>
            <p className="eyebrow">Our story</p>
            <Markdown className="mt-6">{b.story}</Markdown>
          </Reveal>
          <div className="grid content-start gap-5">
            <Reveal className="relative overflow-hidden rounded-3xl bg-ink p-9 text-ivory">
              <Emblem className="absolute -right-10 -top-10 h-48 w-48 opacity-10" ink="#F7F4EC" knock="#0E0F0C" />
              <p className="eyebrow-dark">Mission</p>
              <p className="relative mt-4 font-display text-xl leading-snug">{b.mission}</p>
            </Reveal>
            <Reveal delay={0.08} className="rounded-3xl border border-gold/40 bg-gold/10 p-9">
              <p className="eyebrow">Vision</p>
              <p className="mt-4 font-display text-xl leading-snug">{b.vision}</p>
            </Reveal>
          </div>
        </div>
      </section>

      <section className="border-y border-line bg-sand py-24 md:py-28">
        <div className="wrap">
          <SectionHeading eyebrow="Our values" title="What we stand for" />
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {(b.values as Blk[]).map((v, i) => (
              <Reveal key={v.title} delay={i * 0.07} className="card group">
                <IconBadge name={v.icon} />
                <h3 className="mt-6 font-display text-xl font-semibold">{v.title}</h3>
                <p className="mt-3 text-[15px] leading-relaxed text-mute">{v.text}</p>
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      <section className="py-24 md:py-28">
        <div className="wrap">
          <SectionHeading eyebrow="Milestones" title="Our journey so far" />
          <ol className="relative border-l border-line pl-8 md:ml-4">
            {(b.milestones as Blk[]).map((m, i) => (
              <Reveal as="li" key={m.year + m.title} delay={i * 0.06} className="relative pb-12 last:pb-0">
                <span className="absolute -left-[41px] top-1 grid h-5 w-5 place-items-center rounded-full border-2 border-gold bg-ivory" aria-hidden="true"><span className="h-1.5 w-1.5 rounded-full bg-gold" /></span>
                <p className="font-display text-sm font-semibold tracking-[0.15em] text-gold-deep">{m.year}</p>
                <h3 className="mt-1 font-display text-xl font-semibold">{m.title}</h3>
                <p className="mt-2 max-w-2xl text-mute">{m.text}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      <section className="border-t border-line py-20">
        <div className="wrap grid gap-5 md:grid-cols-3">
          {SUBPAGES.map((s, i) => (
            <Reveal key={s.href} delay={i * 0.07}>
              <Link href={s.href} className="card group flex h-full flex-col">
                <h2 className="font-display text-xl font-semibold">{s.title}</h2>
                <p className="mt-2 flex-1 text-mute">{s.text}</p>
                <ArrowUpRight className="mt-6 h-5 w-5 text-gold-deep transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
              </Link>
            </Reveal>
          ))}
        </div>
      </section>
      <CtaBand />
    </>
  );
}
