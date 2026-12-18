import { notFound } from "next/navigation";
import { getBlock } from "@/lib/data";
import { pageMeta } from "@/lib/seo";
import { Markdown, PageHero } from "@/components/site/ui";

const KEYS: Record<string, string> = { privacy: "legal.privacy", terms: "legal.terms", security: "legal.security" };
type P = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: P) {
  const key = KEYS[(await params).slug];
  if (!key) return {};
  const b = await getBlock(key);
  return pageMeta({ title: b.title, path: `/legal/${(await params).slug}` });
}

export default async function LegalPage({ params }: P) {
  const { slug } = await params;
  const key = KEYS[slug];
  if (!key) notFound();
  const b = await getBlock(key);
  return (
    <>
      <PageHero title={b.title} intro={b.updated ? `Last updated ${b.updated}` : undefined} crumbs={[{ label: b.title }]} />
      <section className="py-20"><div className="wrap max-w-3xl"><Markdown>{b.body}</Markdown></div></section>
    </>
  );
}
