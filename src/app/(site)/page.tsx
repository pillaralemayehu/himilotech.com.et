import Link from "next/link";
import { ArrowUpRight, Quote } from "lucide-react";
import { getBlock, getCaseStudies, getPosts, getResources, getServices, getTeam, firstLink, type Blk } from "@/lib/data";
import { pageMeta } from "@/lib/seo";
import { Reveal } from "@/components/site/Reveal";
import { ArrowChip, ArtPanel, ButtonLink, HexIcon, Markdown, SectionHeading } from "@/components/site/ui";
import { TeamProfile } from "@/components/site/cards";
import { CtaBand } from "@/components/site/CtaBand";
import { HexCluster, HexField } from "@/components/site/HexArt";
import { ServiceRail } from "@/components/site/ServiceRail";
import { Icon } from "@/lib/icons";
import { BRAND_IMAGES, serviceImage } from "@/lib/images";
import { formatDate, safeHref } from "@/lib/utils";

export async function generateMetadata() {
  return pageMeta({ path: "/" });
}

const pad = (n: number) => String(n).padStart(2, "0");

/** Splits a title so its last few words can be highlighted. */
function splitTitle(t: string, words = 3) {
  const parts = String(t ?? "").trim().split(/\s+/);
  if (parts.length <= words + 1) return [t, ""];
  return [parts.slice(0, -words).join(" "), parts.slice(-words).join(" ")];
}

export default async function HomePage() {
  const [hero, quick, intro, prio, svcHead, workHead, procHead, process, teamHead, testi, insHead, services, cases, posts, resources, team] = await Promise.all([
    getBlock("home.hero"),
    getBlock("home.quick"),
    getBlock("home.intro"),
    getBlock("home.priorities"),
    getBlock("home.services"),
    getBlock("home.work"),
    getBlock("home.process"),
    getBlock("about.process"),
    getBlock("home.team"),
    getBlock("home.testimonials"),
    getBlock("home.insights"),
    getServices(),
    getCaseStudies(),
    getPosts(4),
    getResources(),
    getTeam(),
  ]);
  const p1 = firstLink(hero.primary);
  const p2 = firstLink(hero.secondary);
  const featuredCases = (cases.filter((c) => c.featured).length ? cases.filter((c) => c.featured) : cases).slice(0, 4);
  const [lead, ...rest] = posts;
  const svcImages = services.map((s, i) => serviceImage(s, i));
  const heroImages = [...svcImages, ...BRAND_IMAGES].filter((v, i, a) => a.indexOf(v) === i);
  const people = [...team.filter((m) => m.group === "leadership"), ...team.filter((m) => m.group !== "leadership")].slice(0, 6);
  const [introA, introB] = splitTitle(intro.title);
  const teamLink = firstLink(teamHead.link);
  const stats = (Array.isArray(hero.stats) ? hero.stats : []) as Blk[];

  return (
    <>
      {/* ───────────── Hero ───────────── */}
      <section className="relative isolate overflow-hidden bg-ink text-ivory">
        <div className="dot-grid-dark absolute inset-0 -z-10" aria-hidden="true" />
        <div className="pointer-events-none absolute inset-0 -z-10 bg-[radial-gradient(ellipse_at_78%_45%,rgba(211,160,42,.22),transparent_55%),radial-gradient(ellipse_at_10%_90%,rgba(211,160,42,.10),transparent_50%)]" aria-hidden="true" />
        <HexField images={heroImages} className="pointer-events-none absolute -right-[260px] top-[60px] -z-10 hidden opacity-90 md:block lg:-right-[140px] xl:-right-[40px]" />
        <div className="pointer-events-none absolute inset-y-0 left-0 -z-10 w-full bg-gradient-to-r from-ink via-ink/85 to-transparent md:w-[70%]" aria-hidden="true" />
        <div className="wrap relative flex min-h-[640px] flex-col justify-center pb-36 pt-32 lg:min-h-[calc(100svh-44px)] lg:pt-36">
          <div className="max-w-[640px]">
            {hero.eyebrow && (
              <Reveal>
                <p className="inline-flex items-center gap-2.5 rounded-full border border-ivory/15 bg-ivory/5 px-3.5 py-1.5 font-mono text-[11.5px] font-medium uppercase tracking-[0.14em] text-ivory/80 backdrop-blur-md">
                  <span className="h-1.5 w-1.5 rounded-full bg-gold" aria-hidden="true" />
                  {hero.eyebrow}
                </p>
              </Reveal>
            )}
            <Reveal delay={0.08}>
              <h1 className="h-display mt-7 text-ivory">
                {hero.titleBefore} {hero.titleHighlight && <span className="text-gold">{hero.titleHighlight}.</span>}
              </h1>
            </Reveal>
            <Reveal delay={0.16}>
              <p className="mt-7 max-w-xl text-lg leading-relaxed text-ivory/75">{hero.text}</p>
            </Reveal>
            <Reveal delay={0.24} className="mt-10 flex flex-wrap gap-3">
              {p1 && <ButtonLink href={p1.href}>{p1.label}</ButtonLink>}
              {p2 && <ButtonLink href={p2.href} variant="ghost-dark">{p2.label}</ButtonLink>}
            </Reveal>
          </div>

          {lead && (
            <Reveal delay={0.35} className="mt-12 lg:absolute lg:bottom-36 lg:right-8 lg:mt-0 xl:right-0">
              <Link href={`/insights/${lead.slug}`} className="group flex max-w-[400px] items-center gap-4 rounded-2xl border border-ivory/15 bg-ivory/[0.07] p-3.5 pr-4 backdrop-blur-xl transition-colors hover:bg-ivory/[0.12]">
                <span className="hex grid h-14 w-16 shrink-0 place-items-center bg-gold font-display text-[11px] font-bold uppercase tracking-wider text-ink">New</span>
                <span className="min-w-0">
                  <span className="flex items-center gap-2 font-mono text-[10.5px] uppercase tracking-[0.14em] text-gold">
                    <span className="h-1.5 w-1.5 rounded-full bg-gold" aria-hidden="true" />
                    {lead.category} · {formatDate(lead.publishedAt)}
                  </span>
                  <span className="mt-1 block truncate font-display text-[15px] font-semibold text-ivory">{lead.title}</span>
                </span>
                <span className="arrow-chip ml-auto border border-ivory/20 text-ivory group-hover:rotate-45" aria-hidden="true"><ArrowUpRight className="h-4 w-4" /></span>
              </Link>
            </Reveal>
          )}

          <p className="absolute bottom-24 left-5 hidden items-center gap-3 border-l border-gold pl-3 font-mono text-[10.5px] uppercase tracking-[0.2em] text-ivory/50 sm:left-8 lg:flex">Scroll to explore</p>
        </div>
      </section>

      {/* ───────────── Quick actions ───────────── */}
      {Array.isArray(quick.items) && quick.items.length > 0 && (
        <section className="relative z-10 -mt-16 pb-6" aria-label="Quick links">
          <div className="wrap">
            <Reveal className="panel grid overflow-hidden sm:grid-cols-2 lg:grid-cols-4">
              {(quick.items as Blk[]).map((q, i) => (
                <Link key={i} href={safeHref(q.href, "/")} className="group relative flex flex-col gap-2 border-line/80 p-6 transition-colors hover:bg-sand/60 sm:[&:nth-child(odd)]:border-r lg:border-r lg:last:border-r-0 [&:not(:last-child)]:border-b sm:[&:nth-child(-n+2)]:border-b lg:[&]:border-b-0">
                  <div className="flex items-center justify-between">
                    <span className="font-mono text-[12px] font-semibold text-gold-deep">{pad(i + 1)}</span>
                    <HexIcon name={q.icon} />
                  </div>
                  <h3 className="mt-2 font-display text-[1.1rem] font-bold tracking-tight text-ink">{q.title}</h3>
                  <p className="text-[14px] leading-snug text-mute">{q.text}</p>
                </Link>
              ))}
            </Reveal>
          </div>
        </section>
      )}

      {/* ───────────── Introduction ───────────── */}
      <section className="relative overflow-hidden py-20 md:py-28">
        <div className="pointer-events-none absolute -right-40 top-10 h-[480px] w-[480px] rounded-full bg-gold/10 blur-[120px]" aria-hidden="true" />
        <div className="wrap grid items-center gap-14 lg:grid-cols-[1fr_1fr] lg:gap-16">
          <Reveal>
            {intro.eyebrow && <p className="eyebrow-mono flex items-center gap-3"><span className="h-px w-8 bg-gold" aria-hidden="true" />{intro.eyebrow}</p>}
            <h2 className="h-section mt-5 text-ink">
              {introA} {introB && <span className="bg-gradient-to-r from-gold-deep via-gold to-gold-deep bg-clip-text text-transparent">{introB}</span>}
            </h2>
            <Markdown className="mt-6 prose-p:text-[1.1rem] prose-p:leading-relaxed prose-p:text-char prose-em:text-gold-deep prose-em:not-italic prose-em:font-semibold">{intro.body}</Markdown>
            <div className="mt-9 flex flex-wrap gap-3">
              {firstLink(intro.link) && <ButtonLink href={firstLink(intro.link)!.href}>{firstLink(intro.link)!.label}</ButtonLink>}
              <ButtonLink href="/about/process" variant="ghost">How we work</ButtonLink>
            </div>
          </Reveal>
          <Reveal delay={0.1}>
            <HexCluster images={[heroImages[0], heroImages[1], heroImages[2], heroImages[3]]} />
          </Reveal>
        </div>
        {Array.isArray(intro.sectors) && intro.sectors.length > 0 && (
          <div className="mt-20" aria-label="Sectors we serve">
            <div className="flex overflow-hidden [mask-image:linear-gradient(90deg,transparent,black_10%,black_90%,transparent)]">
              <ul className="flex shrink-0 animate-marquee items-center gap-3 pr-3 motion-reduce:animate-none">
                {[...intro.sectors, ...intro.sectors].map((s: string, i: number) => (
                  <li key={i} className="flex items-center gap-2.5 whitespace-nowrap rounded-full border border-line bg-white px-4 py-2 font-display text-[15px] font-semibold text-ink/75 shadow-[0_8px_24px_-20px_rgba(14,15,12,.5)]" aria-hidden={i >= intro.sectors.length}>
                    <span className="hex h-3 w-3.5 bg-gold" aria-hidden="true" />
                    {s}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        )}
      </section>

      {/* ───────────── Services rail ───────────── */}
      {services.length > 0 && (
        <section className="dot-grid relative overflow-hidden bg-gradient-to-b from-sand/80 to-ivory py-20 md:py-28" aria-labelledby="services-h">
          <div className="hex pointer-events-none absolute -right-24 top-24 h-64 w-72 bg-gold/10" aria-hidden="true" />
          <div className="wrap relative">
            <Reveal className="mb-10 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
              <div className="max-w-2xl">
                {svcHead.eyebrow && <p className="eyebrow-mono flex items-center gap-3"><span className="h-px w-8 bg-gold" aria-hidden="true" />{svcHead.eyebrow}</p>}
                <h2 id="services-h" className="h-section mt-4 text-ink">{svcHead.title}</h2>
                {svcHead.intro && <p className="mt-4 text-[1.05rem] leading-relaxed text-mute">{svcHead.intro}</p>}
              </div>
              <ButtonLink href="/services" variant="ghost">All services</ButtonLink>
            </Reveal>
            <ServiceRail
              items={services.map((s, i) => ({
                href: `/services/${s.slug}`,
                title: s.title,
                summary: s.summary,
                image: svcImages[i],
                meta: [s.capabilities.length && `${s.capabilities.length} capabilities`, s.technologies.length && `${s.technologies.length} technologies`].filter(Boolean).join(" · ") || s.tagline,
              }))}
            />
          </div>
        </section>
      )}

      {/* ───────────── Why HimiloX ───────────── */}
      <section className="dot-grid-dark relative overflow-hidden bg-ink py-20 text-ivory md:py-28">
        <div className="pointer-events-none absolute -left-40 top-0 h-[500px] w-[500px] rounded-full bg-gold/10 blur-[120px]" aria-hidden="true" />
        <div className="wrap relative">
          <SectionHeading dark eyebrow={prio.eyebrow} title={prio.title} intro={prio.intro} action={<ButtonLink href="/about/why-himilox" variant="ghost-dark">Why HimiloX</ButtonLink>} />
          <ol className="relative grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            <span className="absolute left-6 right-6 top-6 hidden border-t border-dashed border-ivory/20 lg:block" aria-hidden="true" />
            {(prio.items as Blk[]).map((it, i) => (
              <Reveal as="li" key={it.title} delay={i * 0.08} className="relative">
                <span className="hex relative z-10 grid h-12 w-14 place-items-center bg-ivory font-mono text-[13px] font-bold text-ink">{pad(i + 1)}</span>
                <div className="mt-6 rounded-2xl border border-ivory/10 bg-ivory/[0.04] p-6 backdrop-blur-sm transition-colors duration-500 hover:border-gold/40 hover:bg-ivory/[0.07]">
                  <div className="flex items-center gap-3">
                    <HexIcon name={it.icon} dark />
                    <h3 className="font-display text-lg font-bold leading-snug tracking-tight">{it.title}</h3>
                  </div>
                  <p className="mt-4 text-[15px] leading-relaxed text-ivory/65">{it.text}</p>
                  {it.metric && (
                    <p className="mt-5 inline-flex items-center gap-2 rounded-full bg-gold/15 px-3 py-1 font-mono text-[11px] font-semibold uppercase tracking-[0.1em] text-gold">
                      <span className="h-1.5 w-1.5 rounded-full bg-gold" aria-hidden="true" />
                      {it.metric}
                    </p>
                  )}
                </div>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* ───────────── Featured work ───────────── */}
      {featuredCases.length > 0 && (
        <section className="py-20 md:py-28">
          <div className="wrap grid gap-12 lg:grid-cols-[340px_1fr] lg:gap-14">
            <Reveal className="lg:sticky lg:top-40 lg:self-start">
              {workHead.eyebrow && <p className="eyebrow-mono flex items-center gap-3"><span className="h-px w-8 bg-gold" aria-hidden="true" />{workHead.eyebrow}</p>}
              <h2 className="h-section mt-4 text-ink">{workHead.title}</h2>
              {workHead.intro && <p className="mt-4 text-[1.05rem] leading-relaxed text-mute">{workHead.intro}</p>}
              {stats.length > 0 && (
                <dl className="mt-8 grid grid-cols-2 gap-3">
                  {stats.slice(0, 4).map((s) => (
                    <div key={s.label} className="rounded-2xl border border-line bg-white p-4">
                      <dd className="font-display text-[1.9rem] font-bold leading-none tracking-tight text-ink">{s.value}</dd>
                      <dt className="mt-2 text-[12.5px] leading-snug text-mute">{s.label}</dt>
                    </div>
                  ))}
                </dl>
              )}
              <div className="mt-8 flex flex-wrap gap-3">
                <ButtonLink href="/work" variant="ink">All case studies</ButtonLink>
              </div>
            </Reveal>
            <div className="grid gap-5 sm:grid-cols-2">
              {featuredCases.map((c, i) => {
                const first = c.results[0]?.split("|");
                return (
                  <Reveal key={c.id} delay={(i % 2) * 0.08} className="h-full">
                    <Link href={`/work/${c.slug}`} className="panel group flex h-full flex-col overflow-hidden p-2.5 transition-all duration-500 hover:-translate-y-1">
                      <div className="relative overflow-hidden rounded-[1.15rem]">
                        <ArtPanel seed={c.slug} image={c.cover} alt={c.cover ? c.title : ""} className="aspect-[16/10] transition-transform duration-[1.2s] group-hover:scale-105" />
                        <span className="absolute left-3 top-3 rounded-full bg-white/90 px-3 py-1 font-display text-[11.5px] font-semibold text-ink backdrop-blur">{c.sector}</span>
                      </div>
                      <div className="flex flex-1 flex-col p-4 pt-5">
                        <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-gold-deep">{c.service}</p>
                        <h3 className="mt-2 font-display text-[1.2rem] font-bold leading-snug tracking-tight text-ink">{c.title}</h3>
                        <p className="mt-2 flex-1 text-[14.5px] leading-relaxed text-mute line-clamp-3">{c.summary}</p>
                        <div className="mt-5 flex items-end justify-between gap-3 border-t border-line pt-4">
                          {first && first.length === 2 ? (
                            <p className="flex items-baseline gap-2">
                              <span className="font-display text-2xl font-bold text-ink">{first[0].trim()}</span>
                              <span className="text-[12.5px] text-mute">{first[1].trim()}</span>
                            </p>
                          ) : <span />}
                          <ArrowChip className="bg-ink text-gold" />
                        </div>
                      </div>
                    </Link>
                  </Reveal>
                );
              })}
            </div>
          </div>
        </section>
      )}

      {/* ───────────── Process ───────────── */}
      <section className="dot-grid relative overflow-hidden border-y border-line bg-sand py-20 md:py-28">
        <div className="wrap">
          <SectionHeading eyebrow={procHead.eyebrow} title={procHead.title} intro={procHead.intro} action={firstLink(procHead.link) && <ButtonLink href={firstLink(procHead.link)!.href} variant="ghost">{firstLink(procHead.link)!.label}</ButtonLink>} />
          <ol className="relative grid gap-4 md:grid-cols-3 lg:grid-cols-6">
            <span className="absolute left-7 right-7 top-7 hidden h-px bg-gradient-to-r from-gold via-gold-deep/50 to-gold/20 lg:block" aria-hidden="true" />
            {(process.steps as Blk[]).map((st, i) => (
              <Reveal as="li" key={st.title} delay={i * 0.07} className="relative">
                <span className="hex relative z-10 grid h-14 w-16 place-items-center bg-gradient-to-br from-gold to-gold-deep p-[2px]">
                  <span className="hex grid h-full w-full place-items-center bg-white text-gold-deep">
                    <Icon name={st.icon} className="h-5 w-5" />
                  </span>
                </span>
                <div className="mt-5 rounded-2xl border border-line/80 bg-white/80 p-5 backdrop-blur-sm">
                  <p className="font-mono text-[11px] font-semibold tracking-[0.14em] text-gold-deep">STEP {pad(i + 1)}</p>
                  <h3 className="mt-2 font-display text-[1.05rem] font-bold tracking-tight text-ink">{st.title}</h3>
                  <p className="mt-1.5 text-[14px] leading-relaxed text-mute">{st.sub}</p>
                </div>
              </Reveal>
            ))}
          </ol>
        </div>
      </section>

      {/* ───────────── Meet the team ───────────── */}
      {people.length > 0 && (
        <section className="relative overflow-hidden py-20 md:py-28" aria-labelledby="team-h">
          <div className="pointer-events-none absolute -left-32 bottom-0 h-[420px] w-[420px] rounded-full bg-gold/10 blur-[120px]" aria-hidden="true" />
          <div className="wrap relative">
            <Reveal className="mb-12 flex flex-col gap-6 md:flex-row md:items-end md:justify-between">
              <div className="max-w-2xl">
                {teamHead.eyebrow && <p className="eyebrow-mono flex items-center gap-3"><span className="h-px w-8 bg-gold" aria-hidden="true" />{teamHead.eyebrow}</p>}
                <h2 id="team-h" className="h-section mt-4 text-ink">{teamHead.title}</h2>
                {teamHead.intro && <p className="mt-4 text-[1.05rem] leading-relaxed text-mute">{teamHead.intro}</p>}
              </div>
              {teamLink && <ButtonLink href={teamLink.href} variant="ghost">{teamLink.label}</ButtonLink>}
            </Reveal>
            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
              {people.map((m, i) => <TeamProfile key={m.id} m={m} delay={(i % 3) * 0.07} />)}
            </div>
          </div>
        </section>
      )}

      {/* ───────────── Testimonials ───────────── */}
      {Array.isArray(testi.items) && testi.items.length > 0 && (
        <section className="dot-grid border-t border-line bg-gradient-to-b from-sand/70 to-ivory py-20 md:py-28">
          <div className="wrap">
            <SectionHeading eyebrow={testi.eyebrow} title={testi.title} intro={testi.intro} align="center" />
            <div className="grid gap-5 md:grid-cols-3">
              {(testi.items as Blk[]).map((t, i) => (
                <Reveal key={i} delay={i * 0.08} className="h-full">
                  <figure className="panel flex h-full flex-col p-7">
                    <span className="hex grid h-11 w-12 place-items-center bg-ink text-gold"><Quote className="h-4 w-4" aria-hidden="true" /></span>
                    <blockquote className="mt-6 flex-1 text-[1.02rem] leading-relaxed text-char">{t.quote}</blockquote>
                    <figcaption className="mt-7 border-t border-line pt-5">
                      <p className="font-display font-bold text-ink">{t.name}</p>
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
        <section className="py-20 md:py-28">
          <div className="wrap">
            <SectionHeading eyebrow={insHead.eyebrow} title={insHead.title} intro={insHead.intro} action={<ButtonLink href="/insights" variant="ghost">Go to the newsroom</ButtonLink>} />
            <div className="grid gap-5 lg:grid-cols-[1.6fr_1fr]">
              {lead && (
                <Reveal className="h-full">
                  <Link href={`/insights/${lead.slug}`} className="group relative flex h-full min-h-[380px] flex-col justify-end overflow-hidden rounded-[1.6rem] bg-ink p-7 text-ivory md:p-9">
                    <ArtPanel seed={lead.slug} image={lead.cover} className="absolute inset-0 transition-transform duration-[1.2s] group-hover:scale-105" />
                    <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/60 to-transparent" aria-hidden="true" />
                    <div className="relative">
                      <p className="flex flex-wrap items-center gap-3 text-[13px]">
                        <span className="rounded-full bg-gold px-3 py-1 font-display text-[11.5px] font-bold uppercase tracking-wide text-ink">{lead.category}</span>
                        <time dateTime={lead.publishedAt.toISOString()} className="text-ivory/70">{formatDate(lead.publishedAt)}</time>
                      </p>
                      <h3 className="mt-4 max-w-2xl font-display text-[clamp(1.6rem,3vw,2.4rem)] font-bold leading-[1.1] tracking-tight">{lead.title}</h3>
                      <p className="mt-3 max-w-xl text-[15px] leading-relaxed text-ivory/70 line-clamp-2">{lead.excerpt}</p>
                      <span className="btn-gold mt-6 w-fit">Read more <span className="arrow-chip bg-ink text-gold group-hover:rotate-45" aria-hidden="true"><ArrowUpRight className="h-4 w-4" /></span></span>
                    </div>
                  </Link>
                </Reveal>
              )}
              {resources.length > 0 && (
                <Reveal delay={0.08} className="dot-grid-dark relative overflow-hidden rounded-[1.6rem] bg-ink p-7 text-ivory">
                  <p className="font-mono text-[11.5px] font-semibold uppercase tracking-[0.14em] text-gold">Resources</p>
                  <p className="mt-2 font-display text-xl font-bold tracking-tight">Download and share</p>
                  <ul className="mt-5 grid gap-2.5">
                    {resources.slice(0, 4).map((r) => (
                      <li key={r.id}>
                        <Link href="/resources" className="group flex items-center justify-between gap-4 rounded-2xl border border-ivory/10 bg-ivory/[0.04] p-4 transition-colors hover:border-gold/40">
                          <span>
                            <span className="block font-display text-[15px] font-semibold group-hover:text-gold">{r.title}</span>
                            <span className="font-mono text-[11px] uppercase tracking-[0.1em] text-ivory/50">{r.kind}</span>
                          </span>
                          <ArrowUpRight className="h-4 w-4 shrink-0 text-gold" aria-hidden="true" />
                        </Link>
                      </li>
                    ))}
                  </ul>
                </Reveal>
              )}
            </div>
            {rest.length > 0 && (
              <div className="mt-5 grid gap-5 md:grid-cols-3">
                {rest.slice(0, 3).map((p, i) => (
                  <Reveal key={p.id} delay={0.06 * i}>
                    <Link href={`/insights/${p.slug}`} className="panel group flex h-full items-center gap-4 p-3 transition-all duration-500 hover:-translate-y-0.5">
                      <div className="relative h-24 w-28 shrink-0 overflow-hidden rounded-xl">
                        <ArtPanel seed={p.slug} image={p.cover} className="absolute inset-0" />
                      </div>
                      <div className="min-w-0 py-1 pr-2">
                        <p className="flex items-center gap-2 text-[12px] text-mute">
                          <span className="rounded-full bg-gold/15 px-2 py-0.5 font-display text-[11px] font-semibold text-gold-deep">{p.category}</span>
                          {formatDate(p.publishedAt)}
                        </p>
                        <h3 className="mt-2 font-display text-[15.5px] font-bold leading-snug tracking-tight text-ink line-clamp-2 group-hover:text-gold-deep">{p.title}</h3>
                      </div>
                    </Link>
                  </Reveal>
                ))}
              </div>
            )}
          </div>
        </section>
      )}

      <CtaBand />
    </>
  );
}
