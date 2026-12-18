import Link from "next/link";
import { getBlock, getPosts } from "@/lib/data";
import { pageMeta } from "@/lib/seo";
import { PageHero } from "@/components/site/ui";
import { PostCard } from "@/components/site/cards";
import { CtaBand } from "@/components/site/CtaBand";
import { cn } from "@/lib/utils";

export async function generateMetadata() {
  const b = await getBlock("insights.index");
  return pageMeta({ title: "Insights", description: b.intro, path: "/insights" });
}

export default async function InsightsPage({ searchParams }: { searchParams: Promise<{ category?: string }> }) {
  const { category } = await searchParams;
  const [b, posts] = await Promise.all([getBlock("insights.index"), getPosts()]);
  const cats = Array.from(new Set(posts.map((p) => p.category)));
  const list = category ? posts.filter((p) => p.category === category) : posts;
  return (
    <>
      <PageHero eyebrow={b.eyebrow} title={b.title} intro={b.intro} crumbs={[{ label: "Insights" }]} />
      <section className="py-20">
        <div className="wrap">
          <nav aria-label="Filter by category" className="mb-12 flex flex-wrap gap-2">
            {[undefined, ...cats].map((c) => (
              <Link key={c ?? "all"} href={c ? `/insights?category=${encodeURIComponent(c)}` : "/insights"} aria-current={category === c ? "page" : undefined}
                className={cn("rounded-full border px-4 py-2 font-display text-sm font-medium transition-colors", category === c ? "border-ink bg-ink text-ivory" : "border-line hover:border-ink")}>
                {c ?? "All"}
              </Link>
            ))}
            <Link href="/resources" className="rounded-full border border-gold/50 bg-gold/10 px-4 py-2 font-display text-sm font-medium text-gold-deep hover:bg-gold hover:text-ink">Resources & downloads</Link>
          </nav>
          <div className="grid gap-x-8 gap-y-14 md:grid-cols-2 lg:grid-cols-3">
            {list.map((p, i) => <PostCard key={p.id} p={p} delay={(i % 3) * 0.06} />)}
          </div>
          {list.length === 0 && <p className="text-mute">No articles in this category yet.</p>}
        </div>
      </section>
      <CtaBand />
    </>
  );
}
