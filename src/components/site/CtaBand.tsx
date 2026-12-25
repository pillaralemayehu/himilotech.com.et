import Link from "next/link";
import { ArrowUpRight, Briefcase, MessageSquare, Rocket } from "lucide-react";
import { getBlock, firstLink } from "@/lib/data";
import { ButtonLink } from "./ui";
import { Reveal } from "./Reveal";

const ROUTES = [
  { icon: Rocket, title: "Start a project", text: "Share a brief, get a plan within a week", href: "/start-a-project" },
  { icon: MessageSquare, title: "Ask a question", text: "About a service, a partnership or support", href: "/contact" },
  { icon: Briefcase, title: "Join the team", text: "Open roles for engineers and designers", href: "/careers" },
];

export async function CtaBand() {
  const b = await getBlock("home.cta");
  const p = firstLink(b.primary);
  const s = firstLink(b.secondary);
  return (
    <section className="py-16 md:py-20">
      <div className="wrap">
        <Reveal className="dot-grid-dark relative grid gap-10 overflow-hidden rounded-[2rem] bg-ink px-7 py-12 text-ivory md:px-12 md:py-14 lg:grid-cols-[1.1fr_1fr] lg:items-center">
          <div className="pointer-events-none absolute -bottom-32 -left-32 h-80 w-80 rounded-full bg-gold/25 blur-[100px]" aria-hidden="true" />
          <svg className="pointer-events-none absolute right-0 top-0 h-full w-1/2 text-ivory opacity-[0.06]" viewBox="0 0 300 300" preserveAspectRatio="xMaxYMid slice" aria-hidden="true">
            {Array.from({ length: 30 }).map((_, i) => {
              const c = i % 6, r = Math.floor(i / 6);
              const x = c * 52 + (r % 2 ? 26 : 0), y = r * 45;
              return <polygon key={i} points={`${x + 15},${y} ${x + 45},${y} ${x + 60},${y + 26} ${x + 45},${y + 52} ${x + 15},${y + 52} ${x},${y + 26}`} fill="none" stroke="currentColor" strokeWidth="1.5" />;
            })}
          </svg>
          <div className="relative">
            <h2 className="h-section">{b.title}</h2>
            {b.text && <p className="mt-5 max-w-xl text-lg leading-relaxed text-ivory/70">{b.text}</p>}
            <div className="mt-9 flex flex-wrap gap-3">
              {p && <ButtonLink href={p.href}>{p.label}</ButtonLink>}
              {s && <ButtonLink href={s.href} variant="ghost-dark">{s.label}</ButtonLink>}
            </div>
          </div>
          <ul className="relative grid gap-3">
            {ROUTES.map((r) => (
              <li key={r.href}>
                <Link href={r.href} className="group flex items-center gap-4 rounded-2xl border border-ivory/10 bg-ivory/[0.06] p-4 backdrop-blur-md transition-colors hover:border-gold/40 hover:bg-ivory/[0.1]">
                  <span className="hex grid h-11 w-12 shrink-0 place-items-center bg-ivory/10 text-gold"><r.icon className="h-[18px] w-[18px]" aria-hidden="true" /></span>
                  <span className="flex-1">
                    <span className="block font-display font-bold">{r.title}</span>
                    <span className="text-[13.5px] text-ivory/60">{r.text}</span>
                  </span>
                  <span className="arrow-chip bg-ivory text-ink group-hover:rotate-45" aria-hidden="true"><ArrowUpRight className="h-4 w-4" /></span>
                </Link>
              </li>
            ))}
          </ul>
        </Reveal>
      </div>
    </section>
  );
}
