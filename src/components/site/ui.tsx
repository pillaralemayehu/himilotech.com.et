import Link from "next/link";
import Image from "next/image";
import ReactMarkdown from "react-markdown";
import remarkGfm from "remark-gfm";
import { ArrowUpRight, ChevronRight } from "lucide-react";
import { Icon } from "@/lib/icons";
import { cn, safeHref, SITE_URL } from "@/lib/utils";
import { Reveal } from "./Reveal";
import { Emblem } from "./Emblem";

export function SectionHeading({ eyebrow, title, intro, align = "left", dark = false, className, action }: {
  eyebrow?: string; title: string; intro?: string; align?: "left" | "center"; dark?: boolean; className?: string; action?: React.ReactNode;
}) {
  return (
    <Reveal className={cn("mb-12 flex flex-col gap-6 md:mb-16", align === "center" ? "items-center text-center" : "md:flex-row md:items-end md:justify-between", className)}>
      <div className={cn("max-w-2xl", align === "center" && "mx-auto")}>
        {eyebrow && (
          <p className={cn("eyebrow-mono flex items-center gap-3", dark && "text-gold", align === "center" && "justify-center")}>
            <span className="h-px w-8 bg-gold" aria-hidden="true" />
            {eyebrow}
          </p>
        )}
        <h2 className={cn("h-section mt-4", dark ? "text-ivory" : "text-ink")}>{title}</h2>
        {intro && <p className={cn("mt-5 text-lg leading-relaxed", dark ? "text-ivory/65" : "text-mute")}>{intro}</p>}
      </div>
      {action && <div className="shrink-0">{action}</div>}
    </Reveal>
  );
}

export type Crumb = { label: string; href?: string };

export function Breadcrumbs({ items, dark = false }: { items: Crumb[]; dark?: boolean }) {
  const all = [{ label: "Home", href: "/" }, ...items];
  const jsonLd = {
    "@context": "https://schema.org",
    "@type": "BreadcrumbList",
    itemListElement: all.map((c, i) => ({ "@type": "ListItem", position: i + 1, name: c.label, item: c.href ? `${SITE_URL}${c.href}` : undefined })),
  };
  return (
    <nav aria-label="Breadcrumb">
      <ol className={cn("flex flex-wrap items-center gap-1.5 font-display text-[12.5px] font-medium", dark ? "text-ivory/55" : "text-mute")}>
        {all.map((c, i) => (
          <li key={i} className="flex items-center gap-1.5">
            {i > 0 && <ChevronRight className="h-3.5 w-3.5 opacity-50" aria-hidden="true" />}
            {c.href && i < all.length - 1 ? (
              <Link href={c.href} className={cn("transition-colors", dark ? "hover:text-gold" : "hover:text-ink")}>{c.label}</Link>
            ) : (
              <span aria-current="page" className={dark ? "text-ivory" : "text-ink"}>{c.label}</span>
            )}
          </li>
        ))}
      </ol>
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c") }} />
    </nav>
  );
}

/** Hero used by every inner page. */
export function PageHero({ eyebrow, title, intro, crumbs, children, meta }: { eyebrow?: string; title: string; intro?: string; crumbs: Crumb[]; children?: React.ReactNode; meta?: React.ReactNode }) {
  return (
    <section className="dot-grid relative overflow-hidden border-b border-line bg-sand">
      <div className="pointer-events-none absolute -right-40 top-1/2 hidden h-[640px] w-[640px] -translate-y-1/2 md:block" aria-hidden="true">
        <svg viewBox="-320 -320 640 640" className="h-full w-full">
          {[300, 240, 180].map((r, i) => (
            <circle key={r} r={r} fill="none" stroke="#0E0F0C" strokeOpacity={0.06 + i * 0.02} strokeDasharray={i === 1 ? "2 8" : undefined} />
          ))}
          {Array.from({ length: 36 }).map((_, i) => (
            <line key={i} y1={-300} y2={i % 3 === 0 ? -284 : -292} stroke={i % 9 === 0 ? "#D3A02A" : "#0E0F0C"} strokeOpacity={i % 9 === 0 ? 0.9 : 0.15} strokeWidth={i % 9 === 0 ? 2 : 1} transform={`rotate(${i * 10})`} />
          ))}
        </svg>
        <Emblem className="absolute inset-[30%] opacity-[0.10]" ink="#0E0F0C" gold="#0E0F0C" knock="#EFE9DC" />
      </div>
      <div className="wrap relative pb-14 pt-24 md:pb-20 md:pt-28">
        <Breadcrumbs items={crumbs} />
        <Reveal className="mt-8 max-w-3xl">
          {eyebrow && (
            <p className="eyebrow flex items-center gap-3"><span className="h-px w-8 bg-gold" aria-hidden="true" />{eyebrow}</p>
          )}
          <h1 className="h-display mt-5 text-ink">{title}</h1>
          {intro && <p className="lead mt-6 max-w-2xl">{intro}</p>}
          {meta && <div className="mt-8">{meta}</div>}
          {children}
        </Reveal>
      </div>
    </section>
  );
}

export function Markdown({ children, className, dark }: { children?: string | null; className?: string; dark?: boolean }) {
  if (!children) return null;
  return (
    <div className={cn("prose-hx", dark && "prose-invert", className)}>
      <ReactMarkdown
        remarkPlugins={[remarkGfm]}
        components={{
          a: ({ href, children }) => {
            const h = safeHref(href);
            const ext = /^https?:/.test(h);
            return <a href={h} {...(ext ? { target: "_blank", rel: "noopener noreferrer" } : {})}>{children}</a>;
          },
          img: () => null,
        }}
      >
        {children}
      </ReactMarkdown>
    </div>
  );
}

const CHIP = {
  gold: "bg-ink text-gold",
  ink: "bg-gold text-ink",
  ghost: "bg-ink text-ivory",
  "ghost-dark": "bg-ivory text-ink",
} as const;

/** Pill button with a round arrow chip, in the style of the reference site. */
export function ButtonLink({ href, children, variant = "gold", className }: { href: string; children: React.ReactNode; variant?: "gold" | "ink" | "ghost" | "ghost-dark"; className?: string }) {
  const cls = { gold: "btn-gold", ink: "btn-ink", ghost: "btn-ghost", "ghost-dark": "btn-ghost-dark" }[variant];
  return (
    <Link href={safeHref(href)} className={cn(cls, "group", className)}>
      {children}
      <ArrowChip className={CHIP[variant]} />
    </Link>
  );
}

export function ArrowChip({ className }: { className?: string }) {
  return (
    <span className={cn("arrow-chip group-hover:rotate-45", className)} aria-hidden="true">
      <ArrowUpRight className="h-4 w-4" />
    </span>
  );
}

/** Hexagon badge holding an icon, used in menus and cards. */
export function HexIcon({ name, className, dark }: { name?: string | null; className?: string; dark?: boolean }) {
  return (
    <span className={cn("hex grid h-11 w-12 shrink-0 place-items-center transition-colors duration-300", dark ? "bg-ivory/10 text-gold" : "bg-sand text-gold-deep group-hover:bg-gold group-hover:text-ink", className)}>
      <Icon name={name} className="h-[18px] w-[18px]" />
    </span>
  );
}

/** Mono step counter such as 01 —— 04. */
export function StepCount({ n, total, dark }: { n: number; total: number; dark?: boolean }) {
  return (
    <p className={cn("flex items-center gap-2.5 font-mono text-[12px] font-semibold", dark ? "text-gold" : "text-gold-deep")}>
      {String(n).padStart(2, "0")}
      <span className="h-px w-6 bg-gold" aria-hidden="true" />
      <span className={dark ? "text-ivory/45" : "text-mist"}>{String(total).padStart(2, "0")}</span>
    </p>
  );
}

function hash(s: string) {
  let h = 2166136261;
  for (let i = 0; i < s.length; i++) h = Math.imul(h ^ s.charCodeAt(i), 16777619);
  return () => {
    h = Math.imul(h ^ (h >>> 15), 2246822507);
    h = Math.imul(h ^ (h >>> 13), 3266489909);
    return ((h ^= h >>> 16) >>> 0) / 4294967296;
  };
}

/**
 * Brand artwork used where no photograph has been uploaded yet: arcs and
 * tick marks taken from the shield, generated deterministically per item.
 */
export function ArtPanel({ seed, icon, image, alt = "", className, priority }: { seed: string; icon?: string | null; image?: string | null; alt?: string; className?: string; priority?: boolean }) {
  if (image) {
    return (
      <div className={cn("relative overflow-hidden bg-coal", className)}>
        <Image src={image} alt={alt} fill sizes="(min-width: 1024px) 50vw, 100vw" className="object-cover" priority={priority} />
      </div>
    );
  }
  const r = hash(seed);
  const cx = Math.round(r() * 200 + 100);
  const cy = Math.round(r() * 120 + 60);
  const rot = Math.round(r() * 360);
  const rings = [60, 100, 150, 210, 280].map((x) => x + Math.round(r() * 20));
  const arcStart = r() * Math.PI * 2;
  const arcLen = 0.6 + r() * 0.9;
  const R = rings[2];
  const arc = `M ${cx + R * Math.cos(arcStart)} ${cy + R * Math.sin(arcStart)} A ${R} ${R} 0 0 1 ${cx + R * Math.cos(arcStart + arcLen)} ${cy + R * Math.sin(arcStart + arcLen)}`;
  return (
    <div className={cn("relative overflow-hidden bg-ink", className)} role={alt ? "img" : undefined} aria-label={alt || undefined} aria-hidden={alt ? undefined : true}>
      <svg viewBox="0 0 400 260" preserveAspectRatio="xMidYMid slice" className="absolute inset-0 h-full w-full">
        <defs>
          <radialGradient id={`g-${seed.length}-${cx}`} cx={cx / 400} cy={cy / 260} r="0.8">
            <stop offset="0" stopColor="#2a2b23" />
            <stop offset="1" stopColor="#0E0F0C" />
          </radialGradient>
        </defs>
        <rect width="400" height="260" fill={`url(#g-${seed.length}-${cx})`} />
        <g transform={`rotate(${rot} ${cx} ${cy})`}>
          {rings.map((rr, i) => (
            <circle key={i} cx={cx} cy={cy} r={rr} fill="none" stroke="#F7F4EC" strokeOpacity={0.05 + (i % 2) * 0.05} strokeDasharray={i === 3 ? "2 6" : undefined} />
          ))}
          {Array.from({ length: 24 }).map((_, i) => (
            <line key={i} x1={cx} y1={cy - rings[1]} x2={cx} y2={cy - rings[1] + (i % 6 === 0 ? 14 : 7)} stroke="#F7F4EC" strokeOpacity={0.25} transform={`rotate(${i * 15} ${cx} ${cy})`} />
          ))}
          <line x1={cx - 400} y1={cy + 400} x2={cx + 400} y2={cy - 400} stroke="#F7F4EC" strokeOpacity="0.06" strokeWidth="6" />
        </g>
        <path d={arc} fill="none" stroke="#D3A02A" strokeWidth="3" strokeLinecap="round" />
        <circle cx={cx} cy={cy} r="5" fill="#D3A02A" />
      </svg>
      {icon && (
        <div className="absolute inset-0 grid place-items-center">
          <span className="grid h-16 w-16 place-items-center rounded-2xl border border-gold/40 bg-ink/60 text-gold backdrop-blur-sm">
            <Icon name={icon} className="h-7 w-7" />
          </span>
        </div>
      )}
      <div className="grain absolute inset-0" />
    </div>
  );
}

export function IconBadge({ name, dark }: { name?: string | null; dark?: boolean }) {
  return (
    <span className={cn("grid h-12 w-12 place-items-center rounded-xl border transition-colors duration-500", dark ? "border-gold/30 bg-gold/10 text-gold" : "border-gold/35 bg-gold/10 text-gold-deep group-hover:bg-gold group-hover:text-ink")}>
      <Icon name={name} className="h-[22px] w-[22px]" />
    </span>
  );
}
