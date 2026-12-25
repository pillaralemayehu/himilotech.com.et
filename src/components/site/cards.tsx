import Link from "next/link";
import { ArrowUpRight, Download, FileText } from "lucide-react";
import type { CaseStudy as DbCaseStudy, Post, Resource, Service as DbService, TeamMember, Job as DbJob } from "@prisma/client";

type Service = Omit<DbService, "capabilities" | "technologies" | "outcomes"> & { capabilities: string[]; technologies: string[]; outcomes: string[] };
type CaseStudy = Omit<DbCaseStudy, "results" | "stack"> & { results: string[]; stack: string[] };
type Job = Omit<DbJob, "requirements"> & { requirements: string[] };
import { cn, formatDate, readingTime, safeHref } from "@/lib/utils";
import { ArtPanel, IconBadge } from "./ui";
import { Reveal } from "./Reveal";
import { SocialIcon } from "@/lib/social-icons";

export function ServiceCard({ s, index, delay = 0 }: { s: Service; index: number; delay?: number }) {
  return (
    <Reveal delay={delay} className="h-full">
      <Link href={`/services/${s.slug}`} className="card group flex h-full flex-col">
        <div className="flex items-start justify-between">
          <IconBadge name={s.icon} />
          <span className="font-display text-xs font-semibold tracking-[0.18em] text-mist">{String(index + 1).padStart(2, "0")}</span>
        </div>
        <h3 className="mt-7 font-display text-[1.35rem] font-semibold leading-tight tracking-tight">{s.title}</h3>
        <p className="mt-3 flex-1 text-[15px] leading-relaxed text-mute">{s.summary}</p>
        {s.technologies.length > 0 && (
          <p className="mt-6 border-t border-line pt-4 font-display text-[12px] font-medium tracking-wide text-mute">{s.technologies.slice(0, 3).join(" · ")}</p>
        )}
        <span className="mt-5 inline-flex items-center gap-1.5 font-display text-sm font-semibold text-ink">
          Explore service
          <ArrowUpRight className="h-4 w-4 text-gold-deep transition-transform duration-300 group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
        </span>
      </Link>
    </Reveal>
  );
}

export function PostCard({ p, delay = 0, large = false }: { p: Post; delay?: number; large?: boolean }) {
  return (
    <Reveal delay={delay} className="h-full">
      <Link href={`/insights/${p.slug}`} className="group flex h-full flex-col">
        <ArtPanel seed={p.slug} image={p.cover} alt={p.cover ? p.title : ""} className={cn("rounded-2xl transition-transform duration-700 group-hover:scale-[0.985]", large ? "aspect-[16/10]" : "aspect-[16/10]")} />
        <div className="mt-5 flex items-center gap-3 text-[13px] text-mute">
          <span className="chip">{p.category}</span>
          <time dateTime={p.publishedAt.toISOString()}>{formatDate(p.publishedAt)}</time>
          <span aria-hidden="true">·</span>
          <span>{readingTime(p.body)} min read</span>
        </div>
        <h3 className={cn("mt-3 font-display font-semibold leading-snug tracking-tight transition-colors group-hover:text-gold-deep", large ? "text-2xl md:text-[1.75rem]" : "text-xl")}>{p.title}</h3>
        <p className="mt-2 text-[15px] leading-relaxed text-mute line-clamp-3">{p.excerpt}</p>
      </Link>
    </Reveal>
  );
}

export function CaseCard({ c, delay = 0 }: { c: CaseStudy; delay?: number }) {
  const first = c.results[0]?.split("|");
  return (
    <Reveal delay={delay} className="h-full">
      <Link href={`/work/${c.slug}`} className="group relative flex h-full flex-col overflow-hidden rounded-3xl bg-ink text-ivory">
        <ArtPanel seed={c.slug} image={c.cover} alt={c.cover ? c.title : ""} className="aspect-[16/10] transition-transform duration-[1.2s] ease-out group-hover:scale-105" />
        <div className="flex flex-1 flex-col p-7">
          <p className="font-display text-[12px] font-semibold uppercase tracking-[0.18em] text-gold">{c.sector} · {c.service}</p>
          <h3 className="mt-3 font-display text-[1.45rem] font-semibold leading-snug tracking-tight">{c.title}</h3>
          <p className="mt-3 flex-1 text-[15px] leading-relaxed text-ivory/65">{c.summary}</p>
          {first && first.length === 2 && (
            <p className="mt-6 flex items-baseline gap-3 border-t border-ivory/10 pt-5">
              <span className="whitespace-nowrap font-display text-3xl font-semibold text-gold">{first[0].trim()}</span>
              <span className="text-sm text-ivory/60">{first[1].trim()}</span>
            </p>
          )}
        </div>
        <ArrowUpRight className="absolute right-6 top-6 h-6 w-6 text-ivory/0 transition-all duration-500 group-hover:text-gold" aria-hidden="true" />
      </Link>
    </Reveal>
  );
}

export function ResourceCard({ r, delay = 0 }: { r: Resource; delay?: number }) {
  const href = r.fileUrl ? safeHref(r.fileUrl) : `/contact?subject=${encodeURIComponent(`Request: ${r.title}`)}`;
  return (
    <Reveal delay={delay} className="h-full">
      <div className="card group flex h-full flex-col">
        <div className="flex items-center justify-between">
          <span className="grid h-12 w-12 place-items-center rounded-xl bg-ink text-gold"><FileText className="h-5 w-5" aria-hidden="true" /></span>
          <span className="chip">{r.kind}</span>
        </div>
        <h3 className="mt-6 font-display text-xl font-semibold leading-snug tracking-tight">{r.title}</h3>
        <p className="mt-3 flex-1 text-[15px] leading-relaxed text-mute">{r.description}</p>
        <a href={href} {...(r.fileUrl ? { download: "", target: "_blank", rel: "noopener noreferrer" } : {})} className="link-arrow mt-6 self-start">
          {r.fileUrl ? <>Download <Download className="h-4 w-4" aria-hidden="true" /></> : <>Request a copy <ArrowUpRight className="h-4 w-4" aria-hidden="true" /></>}
        </a>
      </div>
    </Reveal>
  );
}

export function TeamCard({ m, delay = 0 }: { m: TeamMember; delay?: number }) {
  const initials = m.name.replace(/^(Dr\.?|Eng\.?)\s+/i, "").split(/\s+/).map((x) => x[0]).slice(0, 2).join("");
  return (
    <Reveal delay={delay} className="h-full">
      <article className="card group flex h-full flex-col">
        <div className="flex items-center gap-4">
          {m.photo ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={m.photo} alt={m.name} className="h-20 w-20 rounded-2xl object-cover grayscale transition duration-500 group-hover:grayscale-0" />
          ) : (
            <span className="relative grid h-20 w-20 place-items-center overflow-hidden rounded-2xl bg-ink font-display text-2xl font-semibold text-gold" aria-hidden="true">
              {initials}
              <span className="absolute inset-2 rounded-full border border-ivory/10" />
            </span>
          )}
          <div>
            <h3 className="font-display text-xl font-semibold tracking-tight">{m.name}</h3>
            <p className="mt-1 text-sm font-medium text-gold-deep">{m.role}</p>
          </div>
        </div>
        <p className="mt-6 flex-1 text-[15px] leading-relaxed text-mute">{m.bio}</p>
        {m.quote && <blockquote className="mt-6 border-l-2 border-gold pl-4 text-[15px] italic leading-relaxed text-char">“{m.quote}”</blockquote>}
        {m.linkedin && (
          <a href={safeHref(m.linkedin)} target="_blank" rel="noopener noreferrer" className="mt-6 inline-flex items-center gap-2 text-sm font-semibold text-mute hover:text-ink">
            <SocialIcon platform="linkedin" /> LinkedIn
          </a>
        )}
      </article>
    </Reveal>
  );
}

export function JobRow({ j }: { j: Job }) {
  return (
    <Link href={`/careers/${j.slug}`} className="group grid gap-3 border-b border-line py-7 transition-colors hover:bg-sand/60 md:grid-cols-[2fr_1fr_1fr_auto] md:items-center md:px-4">
      <div>
        <h3 className="font-display text-xl font-semibold tracking-tight group-hover:text-gold-deep">{j.title}</h3>
        <p className="mt-1 text-[15px] text-mute line-clamp-1">{j.summary}</p>
      </div>
      <p className="text-sm text-mute"><span className="font-semibold text-ink">{j.team}</span></p>
      <p className="text-sm text-mute">{j.location} · {j.type}</p>
      <ArrowUpRight className="hidden h-5 w-5 text-gold-deep transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5 md:block" aria-hidden="true" />
    </Link>
  );
}

/**
 * Profile card for the home page "Meet the team" section: a large portrait
 * (or a monogram when no photo is uploaded), the role, and a short
 * professional background.
 */
export function TeamProfile({ m, delay = 0 }: { m: TeamMember; delay?: number }) {
  const initials = m.name.replace(/^(Dr\.?|Eng\.?)\s+/i, "").split(/\s+/).map((x) => x[0]).slice(0, 2).join("");
  return (
    <Reveal delay={delay} className="h-full">
      <article className="panel group flex h-full flex-col overflow-hidden p-2.5 transition-all duration-500 hover:-translate-y-1 hover:shadow-[0_40px_80px_-45px_rgba(14,15,12,.55)]">
        <div className="relative aspect-[4/4.2] overflow-hidden rounded-[1.15rem] bg-ink">
          {m.photo ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img src={m.photo} alt={`Portrait of ${m.name}`} className="h-full w-full object-cover transition duration-700 group-hover:scale-[1.04]" loading="lazy" />
          ) : (
            <div className="dot-grid-dark relative grid h-full w-full place-items-center bg-[radial-gradient(circle_at_50%_35%,#2f2a1c,#0e0f0c_70%)]" aria-hidden="true">
              <span className="hex grid h-32 w-36 place-items-center bg-gradient-to-br from-gold to-gold-deep p-[3px]">
                <span className="hex grid h-full w-full place-items-center bg-ink font-display text-4xl font-bold tracking-tight text-gold">{initials}</span>
              </span>
            </div>
          )}
          <div className="absolute inset-x-0 bottom-0 h-1/2 bg-gradient-to-t from-ink/80 to-transparent" aria-hidden="true" />
          <p className="absolute bottom-3 left-3 right-3 truncate rounded-full border border-white/20 bg-ink/50 px-3 py-1.5 text-center font-display text-[12px] font-semibold text-ivory backdrop-blur-md">
            {m.group === "leadership" ? "Leadership" : "Practice lead"}
          </p>
        </div>
        <div className="flex flex-1 flex-col px-4 pb-4 pt-5">
          <h3 className="font-display text-[1.25rem] font-bold tracking-tight text-ink">{m.name}</h3>
          <p className="mt-1 text-[14px] font-semibold text-gold-deep">{m.role}</p>
          <p className="mt-5 font-mono text-[10.5px] font-semibold uppercase tracking-[0.16em] text-mist">Background</p>
          <p className="mt-2 flex-1 text-[14.5px] leading-relaxed text-mute line-clamp-4">{m.bio}</p>
          {m.linkedin && (
            <a href={safeHref(m.linkedin)} target="_blank" rel="noopener noreferrer" className="mt-5 inline-flex w-fit items-center gap-2 rounded-full border border-line px-3 py-1.5 text-[13px] font-semibold text-mute transition-colors hover:border-ink hover:text-ink">
              <SocialIcon platform="linkedin" /> LinkedIn
            </a>
          )}
        </div>
      </article>
    </Reveal>
  );
}
