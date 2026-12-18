import Link from "next/link";
import { ArrowRight, ArrowUpRight, Quote } from "lucide-react";
import { getBlock, getCaseStudies, getPosts, getResources, getServices, firstLink, type Blk } from "@/lib/data";
import { pageMeta } from "@/lib/seo";
import { HeroEmblem } from "@/components/site/HeroEmblem";
import { Reveal } from "@/components/site/Reveal";
import { ButtonLink, IconBadge, Markdown, SectionHeading } from "@/components/site/ui";
import { CaseCard, PostCard, ServiceCard } from "@/components/site/cards";
import { CtaBand } from "@/components/site/CtaBand";
import { Icon } from "@/lib/icons";
import { safeHref } from "@/lib/utils";

export async function generateMetadata() {
  return pageMeta({ path: "/" });
}

export default async function HomePage() {
  const [hero, intro, prio, svcHead, workHead, procHead, process, testi, insHead, services, cases, posts, resources] = await Promise.all([
    getBlock("home.hero"),
    getBlock("home.intro"),
    getBlock("home.priorities"),
    getBlock("home.services"),
    getBlock("home.work"),
    getBlock("home.process"),
    getBlock("about.process"),
    getBlock("home.testimonials"),
    getBlock("home.insights"),
    getServices(),
    getCaseStudies(),
    getPosts(4),
    getResources(),
  ]);
  const p1 = firstLink(hero.primary);
  const p2 = firstLink(hero.secondary);
  const featuredCases = (cases.filter((c) => c.featured).length ? cases.filter((c) => c.featured) : cases).slice(0, 3);
  const [lead, ...rest] = posts;

  return (
    <>
      {/* ───────────── Hero ───────────── */}
      <section className="relative isolate overflow-hidden bg-ink text-ivory">
        <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_75%_40%,rgba(211,160,42,.16),transparent_55%)]" aria-hidden="true" />
        <div className="pointer-events-none absolute inset-0 -z-10 opacity-[0.07] [background-image:linear-gradient(rgba(247,244,236,.6)_1px,transparent_1px),linear-gradient(90deg,rgba(247,244,236,.6)_1px,transparent_1px)] [background-size:72px_72px] [mask-image:radial-gradient(ellipse_at_center,black,transparent_75%)]" aria-hidden="true" />
        <div className="grain absolute inset-0 -z-10" />
        <div className="wrap grid items-center gap-8 pb-16 pt-14 lg:min-h-[calc(100svh-124px)] lg:grid-cols-[1.08fr_1fr] lg:gap-4 lg:py-12">
          <div className="relative z-10 order-2 lg:order-1">
            <Reveal>
              <p className="eyebrow-dark flex items-center gap-3"><span className="h-px w-10 bg-gold" aria-hidden="true" />{hero.eyebrow}</p>
            </Reveal>
            <Reveal delay={0.08}>
              <h1 className="h-display mt-6 text-ivory">
                {hero.titleBefore}{" "}
                {hero.titleHighlight && <span className="bg-gradient-to-r from-gold via-gold-soft to-gold bg-clip-text text-transparent">{hero.titleHighlight}</span>}
              </h1>
            </Reveal>
            <Reveal delay={0.16}>
              <p className="mt-7 max-w-xl text-lg leading-relaxed text-ivory/70">{hero.text}</p>
            </Reveal>
            <Reveal delay={0.24} className="mt-10 flex flex-wrap gap-3">
              {p1 && <ButtonLink href={p1.href}>{p1.label}</ButtonLink>}
              {p2 && <ButtonLink href={p2.href} variant="ghost-dark">{p2.label}</ButtonLink>}
            </Reveal>
            {Array.isArray(hero.stats) && hero.stats.length > 0 && (
              <Reveal delay={0.32}>
                <dl className="mt-14 grid max-w-xl grid-cols-3 gap-6 border-t border-ivory/10 pt-8">
                  {(hero.stats as Blk[]).map((s) => (
                    <div key={s.label}>
                      <dt className="sr-only">{s.label}</dt>
                      <dd className="font-display text-3xl font-semibold tracking-tight text-ivory md:text-4xl">{s.value}</dd>
                      <dd className="mt-1.5 text-[13px] leading-snug text-ivory/55">{s.label}</dd>
                    </div>
                  ))}
                </dl>
              </Reveal>
            )}
          </div>
          <div className="relative order-1 py-6 lg:order-2">
            <HeroEmblem />
          </div>
        </div>
      </section>

      {/* ───────────── Introduction ───────────── */}
      <section className="relative overflow-hidden bg-ivory py-24 md:py-32">
        <div className="wrap grid gap-12 lg:grid-cols-[1fr_1.1fr] lg:gap-20">
          <Reveal>
            <p className="eyebrow flex items-center gap-3"><span className="h-px w-8 bg-gold" aria-hidden="true" />{intro.eyebrow}</p>
            <h2 className="h-section mt-5">{intro.title}</h2>
          </Reveal>
          <Reveal delay={0.1}>
            <Markdown className="prose-p:text-[1.1rem] prose-p:leading-relaxed prose-p:text-mute">{intro.body}</Markdown>
            {firstLink(intro.link) && (
              <Link href={safeHref(firstLink(intro.link)!.href)} className="link-arrow mt-8">{firstLink(intro.link)!.label} <ArrowRight className="h-4 w-4" aria-hidden="true" /></Link>
            )}
          </Reveal>
        </div>
        {Array.isArray(intro.sectors) && intro.sectors.length > 0 && (
          <div className="mt-20 border-y border-line bg-sand/60 py-5" aria-label="Sectors we serve">
            <div className="flex overflow-hidden [mask-image:linear-gradient(90deg,transparent,black_10%,black_90%,transparent)]">
              <ul className="flex shrink-0 animate-marquee items-center gap-12 pr-12 motion-reduce:animate-none">
                {[...intro.sectors, ...intro.sectors].map((s: string, i: number) => (
                  <li key={i} className="flex items-center gap-12 whitespace-nowrap font-display text-lg font-medium text-ink/70" aria-hidden={i >= intro.sectors.length}>
                    {s}
                    <svg viewBox="-10 -10 20 20" className="h-3 w-3" aria-hidden="true"><circle r="7" fill="none" stroke="#D3A02A" strokeWidth="2.5" /><circle r="2.5" fill="#D3A02A" /></svg>
                  </li>
                ))}
              </ul>
            </div>
          </div>
        )}
      </section>

      {/* ───────────── Services ───────────── */}
      <section className="bg-ivory pb-24 md:pb-32" aria-labelledby="services-h">
        <div className="wrap">
          <SectionHeading eyebrow={svcHead.eyebrow} title={svcHead.title} intro={svcHead.intro} action={<ButtonLink href="/services" variant="ghost">All services</ButtonLink>} />
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {services.map((s, i) => <ServiceCard key={s.id} s={s} index={i} delay={(i % 3) * 0.07} />)}
          </div>
        </div>
      </section>

      {/* ───────────── Priorities / Why ───────────── */}
      <section className="relative overflow-hidden bg-ink py-24 text-ivory md:py-32">
        <div className="pointer-events-none absolute -left-40 top-0 h-[500px] w-[500px] rounded-full bg-gold/10 blur-[120px]" aria-hidden="true" />
        <div className="wrap relative">
          <SectionHeading dark eyebrow={prio.eyebrow} title={prio.title} intro={prio.intro} action={<ButtonLink href="/about/why-himilox" variant="ghost-dark">Why HimiloX</ButtonLink>} />
          <div className="grid gap-px overflow-hidden rounded-3xl border border-ivory/10 bg-ivory/10 sm:grid-cols-2 lg:grid-cols-4">
            {(prio.items as Blk[]).map((it, i) => (
              <Reveal key={it.title} delay={i * 0.08} className="group flex flex-col bg-ink p-8 transition-colors duration-500 hover:bg-coal">
                <IconBadge name={it.icon} dark />
                <h3 className="mt-8 font-display text-xl font-semibold tracking-tight">{it.title}</h3>
                <p className="mt-3 flex-1 text-[15px] leading-relaxed text-ivory/60">{it.text}</p>
                {it.metric && <p className="mt-8 font-display text-[12px] font-semibold uppercase tracking-[0.16em] text-gold">{it.metric}</p>}
              </Reveal>
            ))}
          </div>
        </div>
      </section>

      {/* ───────────── Featured work ───────────── */}
      {featuredCases.length > 0 && (
        <section className="bg-ivory py-24 md:py-32">
          <div className="wrap">
            <SectionHeading eyebrow={workHead.eyebrow} title={workHead.title} intro={workHead.intro} action={<ButtonLink href="/work" variant="ghost">All case studies</ButtonLink>} />
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {featuredCases.map((c, i) => <CaseCard key={c.id} c={c} delay={i * 0.08} />)}
            </div>
          </div>
        </section>
      )}

      {/* ───────────── Process ───────────── */}
      <section className="border-y border-line bg-sand py-24 md:py-32">
        <div className="wrap">
          <SectionHeading eyebrow={procHead.eyebrow} title={procHead.title} intro={procHead.intro} action={firstLink(procHead.link) && <ButtonLink href={firstLink(procHead.link)!.href} variant="ghost">{firstLink(procHead.link)!.label}</ButtonLink>} />
          <ol className="relative grid gap-6 md:grid-cols-3 lg:grid-cols-6 lg:gap-4">
            <span className="absolute left-0 right-0 top-6 hidden h-px bg-gradient-to-r from-gold/0 via-gold to-gold/0 lg:block" aria-hidden="true" />
            {(process.steps as Blk[]).map((st, i) => (
              <Reveal as="li" key={st.title} delay={i * 0.07} className="relative">
                <span className="relative z-10 grid h-12 w-12 place-items-center rounded-full border border-gold bg-ivory text-gold-deep">
                  <Icon name={st.icon} className="h-5 w-5" />
                </span>
                <p className="mt-5 font-display text-[12px] font-semibold tracking-[0.18em] text-mute">STEP {String(i + 1).padStart(2, "0")}</p>
                <h3 className="mt-1 font-display text-lg font-semibold tracking-tight">{st.title}</h3>
                <p className="mt-2 text-[14.5px] leading-relaxed text-mute">{st.sub}</p>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* ───────────── Testimonials ───────────── */}
      {Array.isArray(testi.items) && testi.items.length > 0 && (
        <section className="bg-ivory py-24 md:py-32">
          <div className="wrap">
            <SectionHeading eyebrow={testi.eyebrow} title={testi.title} intro={testi.intro} align="center" />
            <div className="grid gap-6 md:grid-cols-3">
              {(testi.items as Blk[]).map((t, i) => (
                <Reveal key={i} delay={i * 0.08} className="h-full">
                  <figure className="card flex h-full flex-col">
                    <Quote className="h-8 w-8 text-gold" aria-hidden="true" />
                    <blockquote className="mt-5 flex-1 text-[1.05rem] leading-relaxed text-char">{t.quote}</blockquote>
                    <figcaption className="mt-8 border-t border-line pt-5">
                      <p className="font-display font-semibold">{t.name}</p>
                      <p className="text-sm text-mute">{t.role}</p>
                    </figcaption>
                  </figure>
                </Reveal>
              ))}
            </div>
          </div>
        </section>
      )}

      {/* ───────────── Insights & resources ───────────── */}
      {(lead || resources.length > 0) && (
        <section className="border-t border-line bg-ivory py-24 md:py-32">
          <div className="wrap">
            <SectionHeading eyebrow={insHead.eyebrow} title={insHead.title} intro={insHead.intro} action={<ButtonLink href="/insights" variant="ghost">All insights</ButtonLink>} />
            <div className="grid gap-12 lg:grid-cols-[1.25fr_1fr]">
              {lead && <PostCard p={lead} large />}
              <div className="grid content-start gap-10">
                {rest.slice(0, 2).map((p, i) => (
                  <Reveal key={p.id} delay={0.08 * (i + 1)}>
                    <Link href={`/insights/${p.slug}`} className="group grid gap-2 border-b border-line pb-8">
                      <span className="chip w-fit">{p.category}</span>
                      <h3 className="font-display text-xl font-semibold leading-snug tracking-tight group-hover:text-gold-deep">{p.title}</h3>
                      <p className="text-[15px] text-mute line-clamp-2">{p.excerpt}</p>
                    </Link>
                  </Reveal>
                ))}
                {resources.length > 0 && (
                  <Reveal delay={0.24} className="rounded-2xl bg-ink p-7 text-ivory">
                    <p className="eyebrow-dark">Resources</p>
                    <ul className="mt-4 divide-y divide-ivory/10">
                      {resources.slice(0, 3).map((r) => (
                        <li key={r.id}>
                          <Link href="/resources" className="group flex items-center justify-between gap-4 py-3.5">
                            <span>
                              <span className="block font-display font-semibold group-hover:text-gold">{r.title}</span>
                              <span className="text-[13px] text-ivory/50">{r.kind}</span>
                            </span>
                            <ArrowUpRight className="h-4 w-4 shrink-0 text-gold" aria-hidden="true" />
                          </Link>
                        </li>
                      ))}
                    </ul>
                  </Reveal>
                )}
              </div>
            </div>
          </div>
        </section>
      )}

      <CtaBand />
    </>
  );
}
