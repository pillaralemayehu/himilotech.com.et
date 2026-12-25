import { getNavigation, getServices, getSettings, firstLink, type Blk } from "@/lib/data";
import { safeHref } from "@/lib/utils";
import { serviceImage } from "@/lib/images";
import { HeaderClient, type NavItem } from "./HeaderClient";

export async function Header() {
  const [nav, settings, services] = await Promise.all([getNavigation(), getSettings(), getServices()]);
  const build = (items: Blk[] = []): NavItem[] =>
    items.map((i) => {
      const isServices = i.dropdown === "services";
      const link = firstLink(i.featureLink);
      const featureImage = i.featureImage || (isServices && services[0] ? serviceImage(services[0]) : undefined);
      return {
        label: String(i.label ?? ""),
        href: safeHref(i.href, "/"),
        intro: i.intro ? String(i.intro) : undefined,
        feature:
          i.featureTitle || featureImage
            ? {
                title: String(i.featureTitle || i.label || ""),
                text: i.featureText ? String(i.featureText) : undefined,
                image: featureImage ? safeHref(featureImage) : undefined,
                label: link?.label,
                href: link ? safeHref(link.href) : undefined,
              }
            : undefined,
        children: isServices
          ? services.map((s) => ({ label: s.title, href: `/services/${s.slug}`, description: s.tagline, icon: s.icon ?? undefined, group: "What we do" }))
          : i.dropdown === "manual"
            ? ((i.children as Blk[]) ?? []).map((c) => ({
                label: String(c.label),
                href: safeHref(c.href),
                description: c.description,
                icon: c.icon || undefined,
                group: c.group || undefined,
              }))
            : [],
      };
    });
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
