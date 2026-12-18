import type { Metadata } from "next";
import { getSettings } from "./data";
import { SITE_URL } from "./utils";

export async function pageMeta({ title, description, path, image, type = "website" }: { title?: string; description?: string; path: string; image?: string | null; type?: "website" | "article" }): Promise<Metadata> {
  const s = await getSettings();
  const desc = description || s.seoDescription;
  const img = image || s.ogImage || "/opengraph-image";
  return {
    title: title ? { absolute: `${title} | ${s.companyName} ${s.companySuffix}` } : { absolute: s.seoTitle },
    description: desc,
    alternates: { canonical: `${SITE_URL}${path}` },
    openGraph: { title: title || s.seoTitle, description: desc, url: `${SITE_URL}${path}`, siteName: `${s.companyName} ${s.companySuffix}`, type, images: [img] },
    twitter: { card: "summary_large_image", title: title || s.seoTitle, description: desc, images: [img] },
  };
}
