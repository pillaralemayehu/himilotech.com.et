import { getBlock, getCaseStudies } from "@/lib/data";
import { pageMeta } from "@/lib/seo";
import { PageHero } from "@/components/site/ui";
import { CaseCard } from "@/components/site/cards";
import { CtaBand } from "@/components/site/CtaBand";

export async function generateMetadata() {
  const b = await getBlock("work.index");
  return pageMeta({ title: "Our work", description: b.intro, path: "/work" });
}

export default async function WorkPage() {
  const [b, cases] = await Promise.all([getBlock("work.index"), getCaseStudies()]);
  return (
    <>
      <PageHero eyebrow={b.eyebrow} title={b.title} intro={b.intro} crumbs={[{ label: "Work" }]} />
      <section className="py-24">
        <div className="wrap grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {cases.map((c, i) => <CaseCard key={c.id} c={c} delay={(i % 3) * 0.07} />)}
          {cases.length === 0 && <p className="text-mute">Case studies are being prepared. Please check back soon.</p>}
        </div>
      </section>
      <CtaBand />
    </>
  );
}
