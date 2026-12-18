import type { MetadataRoute } from "next";
import { prisma } from "@/lib/db";
import { SITE_URL } from "@/lib/utils";

export const dynamic = "force-dynamic";

const STATIC = ["", "/about", "/about/leadership", "/about/why-himilox", "/about/process", "/services", "/work", "/insights", "/resources", "/careers", "/contact", "/start-a-project", "/legal/privacy", "/legal/terms", "/legal/security"];

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const now = new Date();
  const base: MetadataRoute.Sitemap = STATIC.map((p) => ({ url: `${SITE_URL}${p}`, lastModified: now, changeFrequency: "monthly", priority: p === "" ? 1 : 0.7 }));
  try {
    const [services, posts, cases, jobs] = await Promise.all([
      prisma.service.findMany({ where: { published: true }, select: { slug: true, updatedAt: true } }),
      prisma.post.findMany({ where: { published: true, publishedAt: { lte: now } }, select: { slug: true, updatedAt: true } }),
      prisma.caseStudy.findMany({ where: { published: true }, select: { slug: true, updatedAt: true } }),
      prisma.job.findMany({ where: { open: true }, select: { slug: true, updatedAt: true } }),
    ]);
    return [
      ...base,
      ...services.map((s) => ({ url: `${SITE_URL}/services/${s.slug}`, lastModified: s.updatedAt, priority: 0.8 })),
      ...posts.map((s) => ({ url: `${SITE_URL}/insights/${s.slug}`, lastModified: s.updatedAt, priority: 0.6 })),
      ...cases.map((s) => ({ url: `${SITE_URL}/work/${s.slug}`, lastModified: s.updatedAt, priority: 0.6 })),
      ...jobs.map((s) => ({ url: `${SITE_URL}/careers/${s.slug}`, lastModified: s.updatedAt, priority: 0.5 })),
    ];
  } catch {
    return base;
  }
}
