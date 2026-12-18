import "server-only";
import { cache } from "react";
import { prisma } from "./db";
import { BLOCK_MAP } from "./content/blocks";

/* eslint-disable @typescript-eslint/no-explicit-any */
export type Blk = Record<string, any>;

/** MySQL stores list fields as JSON; hand pages plain string arrays. */
const toList = (v: unknown): string[] => (Array.isArray(v) ? v.map(String) : []);
function lists<T extends object, K extends keyof T>(row: T, keys: K[]) {
  const out = { ...row } as Omit<T, K> & Record<K, string[]>;
  for (const k of keys) (out as Record<K, string[]>)[k] = toList(row[k]);
  return out;
}

async function safe<T>(fn: () => Promise<T>, fallback: T): Promise<T> {
  try {
    return await fn();
  } catch (e) {
    console.error("[data] database query failed:", (e as Error).message);
    return fallback;
  }
}

const allBlocks = cache(async () => {
  const rows = await safe(() => prisma.contentBlock.findMany(), []);
  return new Map(rows.map((r) => [r.key, r.data as Blk]));
});

/** Content block = code defaults overlaid with whatever an admin saved. */
export async function getBlock(key: string): Promise<Blk> {
  const def = BLOCK_MAP[key];
  if (!def) throw new Error(`Unknown content block: ${key}`);
  const saved = (await allBlocks()).get(key) ?? {};
  return { ...def.defaults, ...saved };
}

export const getSettings = cache(() => getBlock("site.settings"));
export const getNavigation = cache(() => getBlock("site.navigation"));

export const getServices = cache(() =>
  safe(async () => (await prisma.service.findMany({ where: { published: true }, orderBy: [{ order: "asc" }, { title: "asc" }] })).map((r) => lists(r, ["capabilities", "technologies", "outcomes"])), []),
);
export const getService = cache((slug: string) =>
  safe(async () => { const r = await prisma.service.findFirst({ where: { slug, published: true } }); return r ? lists(r, ["capabilities", "technologies", "outcomes"]) : null; }, null),
);

export const getTeam = cache(() =>
  safe(() => prisma.teamMember.findMany({ where: { published: true }, orderBy: [{ order: "asc" }] }), []),
);

export const getPosts = cache((take?: number) =>
  safe(() => prisma.post.findMany({ where: { published: true, publishedAt: { lte: new Date() } }, orderBy: { publishedAt: "desc" }, take }), []),
);
export const getPost = cache((slug: string) =>
  safe(() => prisma.post.findFirst({ where: { slug, published: true, publishedAt: { lte: new Date() } } }), null),
);

export const getCaseStudies = cache(() =>
  safe(async () => (await prisma.caseStudy.findMany({ where: { published: true }, orderBy: [{ order: "asc" }, { createdAt: "desc" }] })).map((r) => lists(r, ["results", "stack"])), []),
);
export const getCaseStudy = cache((slug: string) =>
  safe(async () => { const r = await prisma.caseStudy.findFirst({ where: { slug, published: true } }); return r ? lists(r, ["results", "stack"]) : null; }, null),
);

export const getResources = cache(() =>
  safe(() => prisma.resource.findMany({ where: { published: true }, orderBy: { order: "asc" } }), []),
);

export const getJobs = cache(() => safe(async () => (await prisma.job.findMany({ where: { open: true }, orderBy: { order: "asc" } })).map((r) => lists(r, ["requirements"])), []));
export const getJob = cache((slug: string) => safe(async () => { const r = await prisma.job.findFirst({ where: { slug, open: true } }); return r ? lists(r, ["requirements"]) : null; }, null));

/** First item of a CMS "button" list, or undefined. */
export function firstLink(list: unknown): { label: string; href: string } | undefined {
  return Array.isArray(list) && list[0]?.label ? (list[0] as { label: string; href: string }) : undefined;
}
