"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import { ArrowUpRight } from "lucide-react";
import { cn } from "@/lib/utils";

export type RailItem = { href: string; title: string; summary: string; image: string; meta: string };

/**
 * Horizontally scrolling service cards with a step counter, progress line and
 * tab chips, modelled on the reference site's "four pillars" rail.
 */
export function ServiceRail({ items }: { items: RailItem[] }) {
  const rail = useRef<HTMLDivElement>(null);
  const [active, setActive] = useState(0);

  useEffect(() => {
    const el = rail.current;
    if (!el) return;
    const onScroll = () => {
      const cards = Array.from(el.children) as HTMLElement[];
      const x = el.scrollLeft + 24;
      let idx = 0;
      cards.forEach((c, i) => {
        if (c.offsetLeft - el.offsetLeft <= x) idx = i;
      });
      if (el.scrollLeft + el.clientWidth >= el.scrollWidth - 4) idx = cards.length - 1;
      setActive(idx);
    };
    el.addEventListener("scroll", onScroll, { passive: true });
    return () => el.removeEventListener("scroll", onScroll);
  }, []);

  const go = (i: number) => {
    const el = rail.current;
    const card = el?.children[i] as HTMLElement | undefined;
    if (el && card) el.scrollTo({ left: card.offsetLeft - el.offsetLeft, behavior: "smooth" });
  };
  const total = items.length;
  const pad = (n: number) => String(n).padStart(2, "0");

  return (
    <div>
      <div
        ref={rail}
        className="-mx-5 flex snap-x snap-mandatory gap-5 overflow-x-auto px-5 pb-6 pt-2 [scrollbar-width:none] sm:-mx-8 sm:px-8 [&::-webkit-scrollbar]:hidden"
        tabIndex={0}
        aria-label="Services"
      >
        {items.map((it, i) => (
          <article
            key={it.href}
            className={cn(
              "panel group relative grid w-[88%] shrink-0 snap-start overflow-hidden p-3 transition-opacity duration-500 md:w-[80%] md:grid-cols-[1fr_1.05fr] lg:w-[860px]",
              i === active ? "opacity-100" : "opacity-75",
            )}
          >
            <div className="relative flex flex-col p-6 md:p-8">
              <p className="flex items-center gap-2.5 font-mono text-[12px] font-semibold text-gold-deep">
                {pad(i + 1)} <span className="h-px w-6 bg-gold" aria-hidden="true" /> <span className="text-mist">{pad(total)}</span>
              </p>
              <h3 className="mt-5 font-display text-[1.9rem] font-bold leading-[1.08] tracking-tight text-ink">{it.title}</h3>
              <p className="mt-4 max-w-sm text-[15px] leading-relaxed text-mute line-clamp-4">{it.summary}</p>
              <p className="mt-5 font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-gold-deep">{it.meta}</p>
              <span className="pointer-events-none absolute bottom-0 left-4 font-display text-[7.5rem] font-bold leading-none tracking-tighter text-ink/[0.04]" aria-hidden="true">{pad(i + 1)}</span>
              <Link href={it.href} className="relative mt-auto inline-flex items-center gap-3 pt-10 font-display text-[15px] font-semibold text-ink">
                Explore this service
                <span className="arrow-chip bg-ink text-gold transition-transform group-hover:rotate-45" aria-hidden="true"><ArrowUpRight className="h-4 w-4" /></span>
                <span className="absolute inset-0" aria-hidden="true" />
              </Link>
            </div>
            <div className="relative min-h-[240px] overflow-hidden rounded-[1.15rem] bg-ink md:min-h-[340px]">
              <Image src={it.image} alt="" fill sizes="(min-width: 1024px) 440px, 90vw" className="object-cover transition-transform duration-[1.2s] group-hover:scale-105" />
            </div>
          </article>
        ))}
      </div>
      <div className="mt-4 flex flex-col gap-5 lg:flex-row lg:items-center">
        <p className="flex shrink-0 items-baseline gap-2 font-mono text-sm font-semibold text-gold-deep" aria-live="polite">
          <span className="text-lg">{pad(active + 1)}</span> <span className="text-mist">/ {pad(total)}</span>
        </p>
        <div className="relative h-px flex-1 bg-line" aria-hidden="true">
          <span className="absolute inset-y-[-1px] left-0 bg-gradient-to-r from-gold to-gold-deep transition-[width] duration-500" style={{ width: `${((active + 1) / total) * 100}%` }} />
        </div>
        <div className="flex flex-wrap gap-2">
          {items.map((it, i) => (
            <button
              key={it.href}
              type="button"
              onClick={() => go(i)}
              aria-pressed={i === active}
              className={cn(
                "rounded-full px-3.5 py-1.5 font-display text-[12.5px] font-semibold transition-colors",
                i === active ? "bg-ink text-ivory" : "bg-white text-ink/75 shadow-sm hover:text-ink",
              )}
            >
              {it.title.replace(/\s*\(.*\)$/, "")}
            </button>
          ))}
        </div>
      </div>
    </div>
  );
}
