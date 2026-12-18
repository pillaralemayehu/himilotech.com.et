import Link from "next/link";
import { ArrowUpRight, Mail, MapPin, Phone } from "lucide-react";
import { getNavigation, getSettings, type Blk } from "@/lib/data";
import { safeHref } from "@/lib/utils";
import { SocialIcon } from "@/lib/social-icons";
import { Logo } from "./Logo";
import { Emblem } from "./Emblem";

export async function Footer() {
  const [nav, s] = await Promise.all([getNavigation(), getSettings()]);
  const year = new Date().getFullYear();
  return (
    <footer className="relative overflow-hidden bg-ink text-ivory/70">
      <Emblem className="pointer-events-none absolute -right-24 -bottom-32 h-[520px] w-[520px] opacity-[0.04]" ink="#F7F4EC" knock="#0E0F0C" gold="#F7F4EC" />
      <div className="wrap relative pt-20 pb-10">
        <div className="grid gap-14 lg:grid-cols-[1fr_2.4fr]">
          <div>
            <Link href="/" aria-label="HimiloX home" className="inline-block text-[17px]">
              <Logo tone="light" customSrc={s.logo || undefined} suffix={s.companySuffix} />
            </Link>
            <p className="mt-6 max-w-sm text-[15px] leading-relaxed">{s.tagline}</p>
            <ul className="mt-6 flex gap-2.5" aria-label="Social media">
              {(s.socials as Blk[] | undefined)?.filter((x) => x.url).map((x) => (
                <li key={x.platform + x.url}>
                  <a href={safeHref(x.url)} target="_blank" rel="noopener noreferrer" aria-label={x.platform} className="grid h-10 w-10 place-items-center rounded-full border border-ivory/15 text-ivory/70 transition-colors hover:border-gold hover:text-gold">
                    <SocialIcon platform={x.platform} />
                  </a>
                </li>
              ))}
            </ul>
          </div>
          <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-[1fr_1fr_1fr_1.6fr]">
            {(nav.footer as Blk[] | undefined)?.map((col) => (
              <div key={col.title}>
                <h2 className="font-display text-[12px] font-semibold uppercase tracking-[0.2em] text-gold">{col.title}</h2>
                <ul className="mt-5 grid gap-3 text-[15px]">
                  {(col.links as Blk[]).map((l) => (
                    <li key={l.href + l.label}>
                      <Link href={safeHref(l.href)} className="transition-colors hover:text-ivory">{l.label}</Link>
                    </li>
                  ))}
                </ul>
              </div>
            ))}
            <div>
              <h2 className="font-display text-[12px] font-semibold uppercase tracking-[0.2em] text-gold">Reach us</h2>
              <ul className="mt-5 grid gap-3 text-[15px]">
                {(s.emails as string[] | undefined)?.slice(0, 2).map((e) => (
                  <li key={e}><a href={`mailto:${e}`} className="flex items-start gap-2 hover:text-ivory"><Mail className="mt-1 h-4 w-4 shrink-0 text-gold" aria-hidden="true" />{e}</a></li>
                ))}
                {(s.phones as string[] | undefined)?.slice(0, 2).map((p) => (
                  <li key={p}><a href={`tel:${p.replace(/\s/g, "")}`} className="flex items-start gap-2 hover:text-ivory"><Phone className="mt-1 h-4 w-4 shrink-0 text-gold" aria-hidden="true" />{p}</a></li>
                ))}
                {s.address && (
                  <li>
                    <a href={safeHref(s.mapUrl, "/contact")} target="_blank" rel="noopener noreferrer" className="flex items-start gap-2 hover:text-ivory"><MapPin className="mt-1 h-4 w-4 shrink-0 text-gold" aria-hidden="true" />{s.address}</a>
                  </li>
                )}
              </ul>
            </div>
          </div>
        </div>
        <div className="mt-16 flex flex-col gap-4 border-t border-ivory/10 pt-8 text-[13px] sm:flex-row sm:items-center sm:justify-between">
          <p>© {year} {s.companyName} {s.companySuffix}. All rights reserved.</p>
          <ul className="flex flex-wrap gap-x-6 gap-y-2">
            <li><Link href="/legal/privacy" className="hover:text-ivory">Privacy</Link></li>
            <li><Link href="/legal/terms" className="hover:text-ivory">Terms</Link></li>
            <li><Link href="/legal/security" className="hover:text-ivory">Security</Link></li>
            <li><Link href="/sitemap.xml" className="inline-flex items-center gap-1 hover:text-ivory">Sitemap <ArrowUpRight className="h-3 w-3" aria-hidden="true" /></Link></li>
          </ul>
        </div>
      </div>
    </footer>
  );
}
