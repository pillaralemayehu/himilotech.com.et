"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useId, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowRight, ArrowUpRight, ChevronDown, Mail, Menu, Phone, X } from "lucide-react";
import { Logo } from "./Logo";
import { Icon } from "@/lib/icons";
import { cn } from "@/lib/utils";

export type NavChild = { label: string; href: string; description?: string; icon?: string; group?: string };
export type NavFeature = { title: string; text?: string; image?: string; label?: string; href?: string };
export type NavItem = { label: string; href: string; children: NavChild[]; intro?: string; feature?: NavFeature };

type Props = {
  left: NavItem[];
  right: NavItem[];
  cta?: { label: string; href: string };
  email?: string;
  phone?: string;
  logo?: string;
  suffix: string;
  tagline?: string;
};

function isActive(pathname: string, href: string) {
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(href + "/");
}

/** Hexagonal line art used in the left panel of every mega menu. */
function HexLines({ className }: { className?: string }) {
  const hex = (x: number, y: number, r: number) =>
    Array.from({ length: 6 }, (_, i) => {
      const a = (Math.PI / 3) * i;
      return `${(x + r * Math.cos(a)).toFixed(1)},${(y + r * Math.sin(a)).toFixed(1)}`;
    }).join(" ");
  const cells: [number, number][] = [[60, 120], [105, 94], [105, 146], [150, 120], [150, 68], [195, 94]];
  return (
    <svg viewBox="0 0 240 180" className={className} aria-hidden="true">
      {cells.map(([x, y], i) => (
        <polygon key={i} points={hex(x, y, 30)} fill="none" stroke="currentColor" strokeWidth="1" strokeOpacity={0.35 - i * 0.03} />
      ))}
      <line x1="8" y1="120" x2="30" y2="120" stroke="currentColor" strokeOpacity=".3" />
      <circle cx="8" cy="120" r="2.5" fill="currentColor" fillOpacity=".45" />
      <line x1="150" y1="14" x2="150" y2="38" stroke="currentColor" strokeOpacity=".3" />
      <circle cx="150" cy="14" r="2.5" fill="currentColor" fillOpacity=".45" />
    </svg>
  );
}

function groupChildren(children: NavChild[]) {
  const groups: { title: string; items: NavChild[] }[] = [];
  for (const c of children) {
    const title = c.group?.trim() || "";
    let g = groups.find((x) => x.title === title);
    if (!g) groups.push((g = { title, items: [] }));
    g.items.push(c);
  }
  // A single long ungrouped list reads better as two columns.
  if (groups.length === 1 && groups[0].items.length > 4) {
    const half = Math.ceil(groups[0].items.length / 2);
    return [
      { title: groups[0].title, items: groups[0].items.slice(0, half) },
      { title: groups[0].title ? "\u00a0" : "", items: groups[0].items.slice(half) },
    ];
  }
  return groups;
}

function MegaPanel({ item, id, onNavigate }: { item: NavItem; id: string; onNavigate: () => void }) {
  const pathname = usePathname();
  const groups = groupChildren(item.children);
  const f = item.feature;
  return (
    <div id={id} className="grid overflow-hidden rounded-[1.6rem] border border-white/60 bg-white shadow-[0_40px_90px_-40px_rgba(14,15,12,.55)] lg:grid-cols-[250px_1fr] xl:grid-cols-[260px_1fr_330px]">
      {/* Intro */}
      <div className="relative overflow-hidden bg-white p-7 pb-32">
        <p className="font-display text-[1.7rem] font-bold tracking-tight text-ink">{item.label}</p>
        <p className="mt-4 text-[14.5px] leading-relaxed text-mute">{item.intro || `Everything about ${item.label.toLowerCase()} at HimiloX.`}</p>
        <Link href={item.href} onClick={onNavigate} className="group mt-6 inline-flex items-center gap-2 font-display text-[15px] font-semibold text-gold-deep hover:text-ink">
          {item.label} overview
          <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
        </Link>
        <HexLines className="absolute -bottom-3 left-4 h-32 w-44 text-gold-deep" />
      </div>

      {/* Link columns */}
      <div className="dot-grid relative bg-sand p-7">
        <div className={cn("grid gap-x-8 gap-y-6", groups.length > 1 && "md:grid-cols-2")}>
          {groups.map((g, gi) => (
            <div key={gi}>
              {g.title && <p className="mb-3 px-2.5 font-display text-[11.5px] font-bold uppercase tracking-[0.16em] text-mute">{g.title}</p>}
              <ul className="grid gap-1">
                {g.items.map((c) => (
                  <li key={c.href + c.label}>
                    <Link
                      href={c.href}
                      onClick={onNavigate}
                      className={cn(
                        "group/item flex items-start gap-3.5 rounded-2xl p-2.5 transition-colors hover:bg-white/85",
                        isActive(pathname, c.href) && "bg-white/85",
                      )}
                    >
                      <span className="hex grid h-10 w-11 shrink-0 place-items-center bg-white text-gold-deep shadow-sm transition-colors duration-300 group-hover/item:bg-gold group-hover/item:text-ink">
                        <Icon name={c.icon || "Sparkles"} className="h-[17px] w-[17px]" />
                      </span>
                      <span className="pt-0.5">
                        <span className="block font-display text-[15px] font-semibold text-ink">{c.label}</span>
                        {c.description && <span className="mt-0.5 block text-[13.5px] leading-snug text-mute line-clamp-2">{c.description}</span>}
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>

      {/* Feature card */}
      <div className="relative hidden min-h-[300px] overflow-hidden bg-ink text-ivory xl:block">
        {f?.image && <Image src={f.image} alt="" fill sizes="330px" className="object-cover opacity-85" />}
        <div className="absolute inset-0 bg-gradient-to-t from-ink via-ink/85 to-ink/10" aria-hidden="true" />
        <div className="absolute inset-x-0 bottom-0 p-7">
          <p className="font-display text-[1.45rem] font-bold leading-tight tracking-tight">{f?.title || item.label}</p>
          {f?.text && <p className="mt-3 text-[14px] leading-relaxed text-ivory/75">{f.text}</p>}
          <Link href={f?.href || item.href} onClick={onNavigate} className="group mt-5 inline-flex items-center gap-2 font-display text-[15px] font-semibold text-gold">
            {f?.label || "Learn more"}
            <ArrowUpRight className="h-4 w-4 transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" aria-hidden="true" />
          </Link>
        </div>
      </div>
    </div>
  );
}

function DesktopNav({ left, right, logo, onOpenChange }: { left: NavItem[]; right: NavItem[]; logo: React.ReactNode; onOpenChange: (open: boolean) => void }) {
  const pathname = usePathname();
  const [open, setOpen] = useState<number | null>(null);
  const navRef = useRef<HTMLDivElement>(null);
  const closeTimer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const reduce = useReducedMotion();
  const baseId = useId();

  useEffect(() => setOpen(null), [pathname]);
  useEffect(() => onOpenChange(open !== null), [open, onOpenChange]);
  useEffect(() => {
    if (open === null) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        navRef.current?.querySelector<HTMLButtonElement>(`[data-idx="${open}"]`)?.focus();
        setOpen(null);
      }
    };
    const onClick = (e: MouseEvent) => {
      if (!navRef.current?.contains(e.target as Node)) setOpen(null);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("mousedown", onClick);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("mousedown", onClick);
    };
  }, [open]);

  const enter = (i: number | null) => {
    clearTimeout(closeTimer.current);
    setOpen(i);
  };
  const leave = () => {
    clearTimeout(closeTimer.current);
    closeTimer.current = setTimeout(() => setOpen(null), 160);
  };

  const leftAll: NavItem[] = [{ label: "Home", href: "/", children: [] }, ...left];
  const all: NavItem[] = [...leftAll, ...right];

  const renderItem = (item: NavItem, i: number) => {
            const active = isActive(pathname, item.href) || item.children.some((c) => isActive(pathname, c.href));
            const isOpen = open === i;
            const cls = cn(
              "relative inline-flex items-center gap-1.5 rounded-full px-4 py-2 font-display text-[14.5px] font-semibold tracking-tight transition-colors",
              isOpen ? "bg-white text-ink shadow-sm" : active ? "text-ink" : "text-ink/70 hover:text-ink",
            );
            const bar = active && !isOpen && <span className="absolute inset-x-4 bottom-0.5 h-[2px] rounded-full bg-gold" aria-hidden="true" />;
            if (!item.children.length) {
              return (
                <li key={item.label} onMouseEnter={() => enter(null)}>
                  <Link href={item.href} className={cls} aria-current={isActive(pathname, item.href) ? "page" : undefined}>
                    {item.label}
                    {bar}
                  </Link>
                </li>
              );
            }
            return (
              <li key={item.label} onMouseEnter={() => enter(i)}>
                <button
                  type="button"
                  data-idx={i}
                  className={cls}
                  aria-expanded={isOpen}
                  aria-controls={`${baseId}-${i}`}
                  onClick={() => setOpen((o) => (o === i ? null : i))}
                >
                  {item.label}
                  <ChevronDown className={cn("h-3.5 w-3.5 opacity-60 transition-transform duration-300", isOpen && "rotate-180")} aria-hidden="true" />
                  {bar}
                </button>
              </li>
            );
  };

  return (
    <div ref={navRef} className="relative" onMouseLeave={leave} onMouseEnter={() => clearTimeout(closeTimer.current)}>
      <nav aria-label="Primary" className="grid grid-cols-[1fr_auto_1fr] items-center rounded-full border border-white/60 bg-white/85 p-1.5 shadow-[0_18px_40px_-28px_rgba(14,15,12,.6)] backdrop-blur-xl">
        <ul className="flex items-center justify-evenly gap-1">
          {leftAll.map((item, i) => renderItem(item, i))}
        </ul>
        <div className="mx-4 xl:mx-8">{logo}</div>
        <ul className="flex items-center justify-evenly gap-1">
          {right.map((item, j) => renderItem(item, leftAll.length + j))}
        </ul>
      </nav>
      <AnimatePresence>
        {open !== null && all[open]?.children.length > 0 && (
          <motion.div
            key={open}
            initial={reduce ? { opacity: 0 } : { opacity: 0, y: 10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={reduce ? { opacity: 0 } : { opacity: 0, y: 6 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            className="absolute inset-x-0 top-full z-50 pt-3"
          >
            <MegaPanel item={all[open]} id={`${baseId}-${open}`} onNavigate={() => setOpen(null)} />
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}

function MobileDrawer({ open, onClose, items, cta, email, phone }: { open: boolean; onClose: () => void; items: NavItem[]; cta?: Props["cta"]; email?: string; phone?: string }) {
  const [expanded, setExpanded] = useState<string | null>(null);
  const panel = useRef<HTMLDivElement>(null);
  const reduce = useReducedMotion();

  useEffect(() => {
    if (!open) return;
    document.body.style.overflow = "hidden";
    const first = panel.current?.querySelector<HTMLElement>("a,button");
    first?.focus();
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
      if (e.key === "Tab" && panel.current) {
        const f = panel.current.querySelectorAll<HTMLElement>("a,button");
        const a = f[0];
        const z = f[f.length - 1];
        if (e.shiftKey && document.activeElement === a) {
          e.preventDefault();
          z.focus();
        } else if (!e.shiftKey && document.activeElement === z) {
          e.preventDefault();
          a.focus();
        }
      }
    };
    document.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = "";
      document.removeEventListener("keydown", onKey);
    };
  }, [open, onClose]);

  return (
    <AnimatePresence>
      {open && (
        <motion.div
          ref={panel}
          role="dialog"
          aria-modal="true"
          aria-label="Site menu"
          className="dot-grid-dark fixed inset-0 z-[60] flex flex-col bg-ink text-ivory lg:hidden"
          initial={reduce ? { opacity: 0 } : { opacity: 0, y: -12 }}
          animate={{ opacity: 1, y: 0 }}
          exit={reduce ? { opacity: 0 } : { opacity: 0, y: -12 }}
          transition={{ duration: 0.35, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className="flex h-[72px] items-center justify-between px-5">
            <Link href="/" onClick={onClose} aria-label="HimiloX home" className="text-[13px]">
              <Logo tone="light" />
            </Link>
            <button type="button" onClick={onClose} className="grid h-11 w-11 place-items-center rounded-full border border-ivory/20" aria-label="Close menu">
              <X className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
          <nav className="flex-1 overflow-y-auto px-5 pb-8 pt-2" aria-label="Mobile">
            <ul className="grid gap-2">
              {[{ label: "Home", href: "/", children: [] } as NavItem, ...items].map((item, i) => (
                <motion.li
                  key={item.label}
                  className="rounded-2xl border border-ivory/10 bg-ivory/[0.03]"
                  initial={reduce ? false : { opacity: 0, y: 12 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.05 + i * 0.04, duration: 0.4, ease: [0.16, 1, 0.3, 1] }}
                >
                  {item.children.length ? (
                    <>
                      <button
                        type="button"
                        className="flex w-full items-center justify-between px-5 py-4 font-display text-xl font-semibold"
                        aria-expanded={expanded === item.label}
                        onClick={() => setExpanded((e) => (e === item.label ? null : item.label))}
                      >
                        {item.label}
                        <ChevronDown className={cn("h-5 w-5 text-gold transition-transform", expanded === item.label && "rotate-180")} aria-hidden="true" />
                      </button>
                      <AnimatePresence initial={false}>
                        {expanded === item.label && (
                          <motion.ul initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden px-3 pb-3">
                            {[{ label: `${item.label} overview`, href: item.href, icon: "Compass" } as NavChild, ...item.children].map((c) => (
                              <li key={c.href + c.label}>
                                <Link href={c.href} onClick={onClose} className="flex items-center gap-3 rounded-xl px-2 py-2.5 text-[15px] text-ivory/80 hover:bg-ivory/5 hover:text-gold">
                                  <span className="hex grid h-8 w-9 shrink-0 place-items-center bg-ivory/10 text-gold">
                                    <Icon name={c.icon || "Sparkles"} className="h-4 w-4" />
                                  </span>
                                  {c.label}
                                </Link>
                              </li>
                            ))}
                          </motion.ul>
                        )}
                      </AnimatePresence>
                    </>
                  ) : (
                    <Link href={item.href} onClick={onClose} className="flex items-center justify-between px-5 py-4 font-display text-xl font-semibold">
                      {item.label}
                      <ArrowUpRight className="h-5 w-5 text-ivory/40" aria-hidden="true" />
                    </Link>
                  )}
                </motion.li>
              ))}
            </ul>
            {cta && (
              <Link href={cta.href} onClick={onClose} className="btn-gold mt-6 w-full justify-between text-base">
                {cta.label}
                <span className="arrow-chip bg-ink text-gold" aria-hidden="true"><ArrowRight className="h-4 w-4" /></span>
              </Link>
            )}
            <div className="mt-8 grid gap-2 text-sm text-ivory/60">
              {email && <a href={`mailto:${email}`} className="flex items-center gap-2"><Mail className="h-4 w-4 text-gold" aria-hidden="true" />{email}</a>}
              {phone && <a href={`tel:${phone.replace(/\s/g, "")}`} className="flex items-center gap-2"><Phone className="h-4 w-4 text-gold" aria-hidden="true" />{phone}</a>}
            </div>
          </nav>
        </motion.div>
      )}
    </AnimatePresence>
  );
}

/**
 * Header in the style of the reference site, keeping the centred logo: a dark
 * utility bar with contact details and the call to action, then a floating
 * glass pill whose three-column grid keeps the logo at the exact centre, with
 * menu items on either side opening full-width mega menus.
 */
export function HeaderClient({ left, right, cta, email, phone, logo, suffix, tagline }: Props) {
  const items = [...left, ...right];
  const [scrolled, setScrolled] = useState(false);
  const [drawer, setDrawer] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);
  const pathname = usePathname();
  const close = useCallback(() => setDrawer(false), []);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 24);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);
  useEffect(() => setDrawer(false), [pathname]);

  return (
    <>
      <a href="#main" className="sr-only focus:not-sr-only focus:fixed focus:left-4 focus:top-4 focus:z-[70] focus:rounded-full focus:bg-gold focus:px-4 focus:py-2 focus:font-display focus:text-sm focus:font-semibold focus:text-ink">
        Skip to content
      </a>

      {/* Dims and blurs the page while a mega menu is open */}
      <div
        aria-hidden="true"
        className={cn(
          "pointer-events-none fixed inset-0 z-40 bg-ink/25 backdrop-blur-[3px] transition-opacity duration-300",
          menuOpen ? "opacity-100" : "opacity-0",
        )}
      />

      <header className="sticky top-0 z-50">
        {/* Utility bar */}
        <div className={cn("hidden overflow-hidden bg-ink text-ivory/75 transition-[max-height] duration-500 lg:block", scrolled ? "max-h-0" : "max-h-11")}>
          <div className="wrap flex h-11 items-center justify-between text-[12.5px] font-medium">
            <div className="flex items-center gap-6">
              <p className="flex items-center gap-2.5">
                <span className="hex h-3.5 w-4 bg-gold" aria-hidden="true" />
                {tagline || "Software engineering from Addis Ababa, Ethiopia"}
              </p>
              {email && <a href={`mailto:${email}`} className="flex items-center gap-2 hover:text-gold"><Mail className="h-3.5 w-3.5" aria-hidden="true" />{email}</a>}
              {phone && <a href={`tel:${phone.replace(/\s/g, "")}`} className="flex items-center gap-2 hover:text-gold"><Phone className="h-3.5 w-3.5" aria-hidden="true" />{phone}</a>}
            </div>
            <div className="flex items-center gap-5">
              <Link href="/resources" className="hover:text-gold">Resources</Link>
              {cta && (
                <Link href={cta.href} className="group flex items-center gap-2 rounded-full bg-gold py-1 pl-3.5 pr-1 font-display text-[12.5px] font-semibold text-ink transition-colors hover:bg-gold-soft">
                  {cta.label}
                  <span className="grid h-6 w-6 place-items-center rounded-full bg-ink text-gold transition-transform group-hover:rotate-45" aria-hidden="true"><ArrowUpRight className="h-3.5 w-3.5" /></span>
                </Link>
              )}
            </div>
          </div>
        </div>

        {/* Mobile bar: logo stays centred */}
        <div className="border-b border-line/70 bg-white/95 backdrop-blur-xl lg:hidden">
          <div className="wrap grid h-[68px] grid-cols-[1fr_auto_1fr] items-center">
            <div>
              {phone && (
                <a href={`tel:${phone.replace(/\s/g, "")}`} className="inline-grid h-10 w-10 place-items-center rounded-full border border-line" aria-label={`Call ${phone}`}>
                  <Phone className="h-4 w-4" aria-hidden="true" />
                </a>
              )}
            </div>
            <Link href="/" aria-label="HimiloX Technologies PLC, home" className="text-[12px]">
              <Logo customSrc={logo} suffix={suffix} />
            </Link>
            <button type="button" onClick={() => setDrawer(true)} className="inline-flex h-10 items-center gap-2 justify-self-end rounded-full bg-ink px-4 font-display text-sm font-semibold text-ivory" aria-expanded={drawer} aria-haspopup="dialog">
              <Menu className="h-4 w-4" aria-hidden="true" /> Menu
            </button>
          </div>
        </div>

        {/* Floating pill navigation with the logo at the exact centre */}
        <div className="pointer-events-none absolute inset-x-0 top-full hidden lg:block">
          <div className="wrap pointer-events-auto pt-3">
            <DesktopNav
              left={left}
              right={right}
              onOpenChange={setMenuOpen}
              logo={
                <Link href="/" aria-label="HimiloX Technologies PLC, home" className={cn("block transition-[font-size] duration-500", scrolled ? "text-[11px]" : "text-[12.5px]")}>
                  <Logo customSrc={logo} suffix={suffix} />
                </Link>
              }
            />
          </div>
        </div>
      </header>
      <MobileDrawer open={drawer} onClose={close} items={items} cta={cta} email={email} phone={phone} />
    </>
  );
}
