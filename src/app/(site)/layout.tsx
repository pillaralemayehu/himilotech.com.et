import { Header } from "@/components/site/Header";
import { Footer } from "@/components/site/Footer";
import { getSettings } from "@/lib/data";
import { SITE_URL } from "@/lib/utils";

export const dynamic = "force-dynamic";

export default async function SiteLayout({ children }: { children: React.ReactNode }) {
  const s = await getSettings();
  const org = {
    "@context": "https://schema.org",
    "@type": "Organization",
    name: `${s.companyName} ${s.companySuffix}`,
    url: SITE_URL,
    logo: `${SITE_URL}/brand/himilox-logo-official.png`,
    email: s.emails?.[0],
    telephone: s.phones?.[0],
    address: { "@type": "PostalAddress", streetAddress: s.address, addressLocality: "Addis Ababa", addressCountry: "ET" },
    sameAs: (s.socials ?? []).map((x: { url: string }) => x.url).filter(Boolean),
  };
  return (
    <>
      <Header />
      <main id="main">{children}</main>
      <Footer />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(org).replace(/</g, "\\u003c") }} />
    </>
  );
}
