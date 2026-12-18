"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useCallback, useEffect, useId, useRef, useState } from "react";
import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import { ArrowRight, ArrowUpRight, ChevronDown, Mail, Menu, Phone, X } from "lucide-react";
import { Logo } from "./Logo";
import { Icon } from "@/lib/icons";
import { cn } from "@/lib/utils";

export type NavChild = { label: string; href: string; description?: string; icon?: string };
export type NavItem = { label: string; href: string; children: NavChild[] };

type Props = {
  left: NavItem[];
  right: NavItem[];
  cta?: { label: string; href: string };
  email?: string;
  phone?: string;
  logo?: string;
  suffix: string;
};

function isActive(pathname: string, href: string) {
  if (href === "/") return pathname === "/";
  return pathname === href || pathname.startsWith(href + "/");
}

function DesktopItem({ item, align }: { item: NavItem; align: "left" | "right" }) {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);
  const id = useId();
  const wrap = useRef<HTMLLIElement>(null);
  const closeTimer = useRef<ReturnType<typeof setTimeout>>(undefined);
  const reduce = useReducedMotion();
  const active = isActive(pathname, item.href) || item.children.some((c) => isActive(pathname, c.href));

  useEffect(() => setOpen(false), [pathname]);
  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setOpen(false);
        wrap.current?.querySelector<HTMLButtonElement>("button")?.focus();
      }
    };
    const onClick = (e: MouseEvent) => {
      if (!wrap.current?.contains(e.target as Node)) setOpen(false);
    };
    document.addEventListener("keydown", onKey);
    document.addEventListener("mousedown", onClick);
    return () => {
      document.removeEventListener("keydown", onKey);
      document.removeEventListener("mousedown", onClick);
    };
  }, [open]);

  const linkCls = cn(
    "group relative inline-flex items-center gap-1 rounded-full px-3.5 py-2 font-display text-[14.5px] font-medium tracking-tight transition-colors",
    active ? "text-ink" : "text-ink/65 hover:text-ink",
  );
  const underline = (
    <span
      aria-hidden="true"
      className={cn(
        "absolute inset-x-3.5 -bottom-0.5 h-[2px] origin-center rounded-full bg-gold transition-transform duration-300",
        active ? "scale-x-100" : "scale-x-0 group-hover:scale-x-100",
      )}
    />
  );

  if (!item.children.length) {
    return (
      <li>
        <Link href={item.href} className={linkCls} aria-current={isActive(pathname, item.href) ? "page" : undefined}>
          {item.label}
          {underline}
        </Link>
      </li>
    );
  }

  const wide = item.children.length > 4;
  return (
    <li
      ref={wrap}
      className="relative"
      onMouseEnter={() => {
        clearTimeout(closeTimer.current);
        setOpen(true);
      }}
      onMouseLeave={() => {
        closeTimer.current = setTimeout(() => setOpen(false), 140);
      }}
    >
      <button type="button" className={linkCls} aria-expanded={open} aria-controls={id} onClick={() => setOpen((o) => !o)}>
        {item.label}
        <ChevronDown className={cn("h-3.5 w-3.5 transition-transform duration-300", open && "rotate-180")} aria-hidden="true" />
        {underline}
      </button>
      <AnimatePresence>
        {open && (
          <motion.div
            id={id}
            initial={reduce ? { opacity: 0 } : { opacity: 0, y: 8, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={reduce ? { opacity: 0 } : { opacity: 0, y: 6, scale: 0.98 }}
            transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
            style={{ x: "-50%" }}
            className={cn("absolute left-1/2 top-full z-50 pt-3", wide ? "w-[min(640px,92vw)]" : "w-[340px]")}
            data-align={align}
          >
            <div className="overflow-hidden rounded-2xl border border-line bg-ivory/95 p-2 shadow-[0_30px_80px_-30px_rgba(14,15,12,.45)] backdrop-blur-xl">
              <ul className={cn("grid gap-1", wide && "grid-cols-2")}>
                {item.children.map((c) => (
                  <li key={c.href + c.label}>
                    <Link
                      href={c.href}
                      className={cn(
                        "group/item flex items-start gap-3 rounded-xl p-3 transition-colors hover:bg-sand",
                        isActive(pathname, c.href) && "bg-sand",
                      )}
                    >
                      {c.icon && (
                        <span className="mt-0.5 grid h-9 w-9 shrink-0 place-items-center rounded-lg border border-gold/30 bg-gold/10 text-gold-deep transition-colors group-hover/item:bg-gold group-hover/item:text-ink">
                          <Icon name={c.icon} className="h-[18px] w-[18px]" />
                        </span>
                      )}
                      <span>
                        <span className="block font-display text-[14.5px] font-semibold text-ink">{c.label}</span>
                        {c.description && <span className="mt-0.5 block text-[13px] leading-snug text-mute line-clamp-2">{c.description}</span>}
                      </span>
                    </Link>
                  </li>
                ))}
              </ul>
              <Link href={item.href} className="mt-1 flex items-center justify-between rounded-xl bg-ink px-4 py-3 font-display text-[13px] font-semibold text-ivory transition-colors hover:bg-char">
                {item.label} overview <ArrowRight className="h-4 w-4 text-gold" aria-hidden="true" />
              </Link>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </li>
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
          className="fixed inset-0 z-[60] flex flex-col bg-ink text-ivory lg:hidden"
          initial={reduce ? { opacity: 0 } : { opacity: 0, clipPath: "circle(0% at 50% 0%)" }}
          animate={{ opacity: 1, clipPath: "circle(150% at 50% 0%)" }}
          exit={reduce ? { opacity: 0 } : { opacity: 0, clipPath: "circle(0% at 50% 0%)" }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
        >
          <div className="grid h-20 grid-cols-[1fr_auto_1fr] items-center px-5">
            <span />
            <Link href="/" onClick={onClose} aria-label="HimiloX home" className="text-[15px]">
              <Logo tone="light" showSuffix={false} />
            </Link>
            <button type="button" onClick={onClose} className="justify-self-end rounded-full border border-ivory/20 p-2.5" aria-label="Close menu">
              <X className="h-5 w-5" aria-hidden="true" />
            </button>
          </div>
          <nav className="flex-1 overflow-y-auto px-6 pb-8 pt-4" aria-label="Mobile">
            <ul className="divide-y divide-ivory/10 border-y border-ivory/10">
              {items.map((item, i) => (
                <motion.li
                  key={item.label}
                  initial={reduce ? false : { opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.1 + i * 0.05, duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
                >
                  {item.children.length ? (
                    <>
                      <button
                        type="button"
                        className="flex w-full items-center justify-between py-4 font-display text-2xl font-medium"
                        aria-expanded={expanded === item.label}
                        onClick={() => setExpanded((e) => (e === item.label ? null : item.label))}
                      >
                        {item.label}
                        <ChevronDown className={cn("h-5 w-5 text-gold transition-transform", expanded === item.label && "rotate-180")} aria-hidden="true" />
                      </button>
                      <AnimatePresence initial={false}>
                        {expanded === item.label && (
                          <motion.ul initial={{ height: 0, opacity: 0 }} animate={{ height: "auto", opacity: 1 }} exit={{ height: 0, opacity: 0 }} className="overflow-hidden pb-3">
                            {[{ label: `${item.label} overview`, href: item.href } as NavChild, ...item.children].map((c) => (
                              <li key={c.href + c.label}>
                                <Link href={c.href} onClick={onClose} className="flex items-center gap-3 py-2.5 pl-1 text-[15px] text-ivory/75 hover:text-gold">
                                  <span className="h-px w-4 bg-gold/60" aria-hidden="true" />
                                  {c.label}
                                </Link>
                              </li>
                            ))}
                          </motion.ul>
                        )}
                      </AnimatePresence>
                    </>
                  ) : (
                    <Link href={item.href} onClick={onClose} className="flex items-center justify-between py-4 font-display text-2xl font-medium">
                      {item.label}
                      <ArrowUpRight className="h-5 w-5 text-ivory/40" aria-hidden="true" />
                    </Link>
                  )}
                </motion.li>
              ))}
            </ul>
            {cta && (
              <Link href={cta.href} onClick={onClose} className="btn-gold mt-8 w-full py-4 text-base">
                {cta.label} <ArrowRight className="h-4 w-4" aria-hidden="true" />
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
 * Centred-logo header. A three-column grid with equal 1fr side columns keeps
 * the logo at the exact horizontal centre regardless of menu widths.
 */
export function HeaderClient({ left, right, cta, email, phone, logo, suffix }: Props) {
  const [scrolled, setScrolled] = useState(false);
  const [drawer, setDrawer] = useState(false);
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
      <header className="sticky top-0 z-50">
        {/* Utility bar */}
        <div className={cn("hidden overflow-hidden bg-ink text-ivory/70 transition-[max-height] duration-500 lg:block", scrolled ? "max-h-0" : "max-h-10")}>
          <div className="wrap flex h-10 items-center justify-between text-[12.5px]">
            <div className="flex items-center gap-6">
              {email && <a href={`mailto:${email}`} className="flex items-center gap-2 hover:text-gold"><Mail className="h-3.5 w-3.5 text-gold" aria-hidden="true" />{email}</a>}
              {phone && <a href={`tel:${phone.replace(/\s/g, "")}`} className="flex items-center gap-2 hover:text-gold"><Phone className="h-3.5 w-3.5 text-gold" aria-hidden="true" />{phone}</a>}
            </div>
            {cta && (
              <Link href={cta.href} className="group flex items-center gap-2 font-display font-semibold text-gold">
                {cta.label}
                <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-1" aria-hidden="true" />
              </Link>
            )}
          </div>
        </div>

        {/* Main bar */}
        <div className={cn("border-b transition-all duration-500", scrolled ? "border-line bg-ivory/85 shadow-[0_10px_40px_-25px_rgba(14,15,12,.4)] backdrop-blur-xl" : "border-transparent bg-ivory")}>
          <div className={cn("wrap grid grid-cols-[1fr_auto_1fr] items-center transition-[height] duration-500", scrolled ? "h-[68px]" : "h-[84px]")}>
            {/* Left */}
            <nav aria-label="Primary left" className="hidden justify-self-end lg:block">
              <ul className="flex items-center gap-0.5 xl:gap-2">
                {left.map((i) => <DesktopItem key={i.label} item={i} align="left" />)}
              </ul>
            </nav>
            <div className="lg:hidden">
              {phone && (
                <a href={`tel:${phone.replace(/\s/g, "")}`} className="inline-grid h-10 w-10 place-items-center rounded-full border border-line" aria-label={`Call ${phone}`}>
                  <Phone className="h-4 w-4" aria-hidden="true" />
                </a>
              )}
            </div>

            {/* Centre: logo */}
            <Link href="/" aria-label="HimiloX Technologies PLC, home" className={cn("mx-6 block transition-[font-size] duration-500 xl:mx-12", scrolled ? "text-[15px]" : "text-[19px]")}>
              <Logo customSrc={logo} suffix={suffix} showSuffix={!scrolled} />
            </Link>

            {/* Right */}
            <nav aria-label="Primary right" className="hidden justify-self-start lg:block">
              <ul className="flex items-center gap-0.5 xl:gap-2">
                {right.map((i) => <DesktopItem key={i.label} item={i} align="right" />)}
              </ul>
            </nav>
            <div className="justify-self-end lg:hidden">
              <button type="button" onClick={() => setDrawer(true)} className="inline-flex h-10 items-center gap-2 rounded-full bg-ink px-4 font-display text-sm font-semibold text-ivory" aria-expanded={drawer} aria-haspopup="dialog">
                <Menu className="h-4 w-4" aria-hidden="true" /> Menu
              </button>
            </div>
          </div>
        </div>
      </header>
      <MobileDrawer open={drawer} onClose={close} items={[...left, ...right]} cta={cta} email={email} phone={phone} />
    </>
  );
}
