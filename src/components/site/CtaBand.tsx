import { getBlock, firstLink } from "@/lib/data";
import { ButtonLink } from "./ui";
import { Emblem } from "./Emblem";
import { Reveal } from "./Reveal";

export async function CtaBand() {
  const b = await getBlock("home.cta");
  const p = firstLink(b.primary);
  const s = firstLink(b.secondary);
  return (
    <section className="bg-ivory py-16 md:py-20">
      <div className="wrap">
        <Reveal className="relative overflow-hidden rounded-[2rem] bg-ink px-8 py-16 text-ivory md:px-16 md:py-20">
          <Emblem className="pointer-events-none absolute -right-16 -top-10 h-[420px] w-[420px] opacity-[0.07] md:right-10" ink="#F7F4EC" knock="#0E0F0C" />
          <div className="pointer-events-none absolute -left-32 -bottom-32 h-80 w-80 rounded-full bg-gold/25 blur-[100px]" aria-hidden="true" />
          <div className="relative max-w-2xl">
            <h2 className="h-section">{b.title}</h2>
            {b.text && <p className="mt-5 text-lg leading-relaxed text-ivory/70">{b.text}</p>}
            <div className="mt-9 flex flex-wrap gap-3">
              {p && <ButtonLink href={p.href}>{p.label}</ButtonLink>}
              {s && <ButtonLink href={s.href} variant="ghost-dark">{s.label}</ButtonLink>}
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
