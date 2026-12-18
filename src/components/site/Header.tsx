import { getNavigation, getServices, getSettings, firstLink, type Blk } from "@/lib/data";
import { safeHref } from "@/lib/utils";
import { HeaderClient, type NavItem } from "./HeaderClient";

export async function Header() {
  const [nav, settings, services] = await Promise.all([getNavigation(), getSettings(), getServices()]);
  const build = (items: Blk[] = []): NavItem[] =>
    items.map((i) => ({
      label: String(i.label ?? ""),
      href: safeHref(i.href, "/"),
      children:
        i.dropdown === "services"
          ? services.map((s) => ({ label: s.title, href: `/services/${s.slug}`, description: s.tagline, icon: s.icon }))
          : i.dropdown === "manual"
            ? ((i.children as Blk[]) ?? []).map((c) => ({ label: String(c.label), href: safeHref(c.href), description: c.description }))
            : [],
    }));
  const cta = firstLink(nav.cta);
  return (
    <HeaderClient
      left={build(nav.left)}
      right={build(nav.right)}
      cta={cta ? { label: cta.label, href: safeHref(cta.href) } : undefined}
      email={settings.emails?.[0]}
      phone={settings.phones?.[0]}
      logo={settings.logo || undefined}
      suffix={settings.companySuffix || "Technologies PLC"}
    />
  );
}
