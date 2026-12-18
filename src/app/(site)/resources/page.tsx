import { getBlock, getResources } from "@/lib/data";
import { pageMeta } from "@/lib/seo";
import { PageHero } from "@/components/site/ui";
import { ResourceCard } from "@/components/site/cards";
import { CtaBand } from "@/components/site/CtaBand";

export async function generateMetadata() {
  const b = await getBlock("resources.index");
  return pageMeta({ title: "Resources", description: b.intro, path: "/resources" });
}

export default async function ResourcesPage() {
  const [b, items] = await Promise.all([getBlock("resources.index"), getResources()]);
  return (
    <>
      <PageHero eyebrow={b.eyebrow} title={b.title} intro={b.intro} crumbs={[{ label: "Insights", href: "/insights" }, { label: "Resources" }]} />
      <section className="py-24">
        <div className="wrap grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {items.map((r, i) => <ResourceCard key={r.id} r={r} delay={(i % 3) * 0.07} />)}
          {items.length === 0 && <p className="text-mute">Resources will be published here soon.</p>}
        </div>
      </section>
      <CtaBand />
    </>
  );
}
