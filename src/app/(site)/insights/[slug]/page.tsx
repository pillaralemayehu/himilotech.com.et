import { notFound } from "next/navigation";
import Link from "next/link";
import { ArrowLeft } from "lucide-react";
import { getPost, getPosts } from "@/lib/data";
import { pageMeta } from "@/lib/seo";
import { ArtPanel, Breadcrumbs, Markdown, SectionHeading } from "@/components/site/ui";
import { PostCard } from "@/components/site/cards";
import { CtaBand } from "@/components/site/CtaBand";
import { formatDate, readingTime, SITE_URL } from "@/lib/utils";

type P = { params: Promise<{ slug: string }> };

export async function generateMetadata({ params }: P) {
  const p = await getPost((await params).slug);
  if (!p) return {};
  return pageMeta({ title: p.seoTitle || p.title, description: p.seoDesc || p.excerpt, path: `/insights/${p.slug}`, image: p.cover, type: "article" });
}

export default async function PostPage({ params }: P) {
  const { slug } = await params;
  const [p, all] = await Promise.all([getPost(slug), getPosts()]);
  if (!p) notFound();
  const more = all.filter((x) => x.id !== p.id).slice(0, 3);
  const ld = { "@context": "https://schema.org", "@type": "Article", headline: p.title, description: p.excerpt, datePublished: p.publishedAt.toISOString(), dateModified: p.updatedAt.toISOString(), author: { "@type": "Organization", name: p.author }, mainEntityOfPage: `${SITE_URL}/insights/${p.slug}` };
  return (
    <>
      <article>
        <header className="border-b border-line bg-sand">
          <div className="wrap max-w-4xl pb-14 pt-24 md:pb-20 md:pt-28">
            <Breadcrumbs items={[{ label: "Insights", href: "/insights" }, { label: p.title }]} />
            <div className="mt-8 flex flex-wrap items-center gap-3 text-sm text-mute">
              <Link href={`/insights?category=${encodeURIComponent(p.category)}`} className="chip">{p.category}</Link>
              <time dateTime={p.publishedAt.toISOString()}>{formatDate(p.publishedAt)}</time>
              <span aria-hidden="true">·</span>
              <span>{readingTime(p.body)} min read</span>
            </div>
            <h1 className="mt-5 font-display text-[clamp(2rem,4.6vw,3.6rem)] font-semibold leading-[1.06] tracking-[-0.035em]">{p.title}</h1>
            <p className="lead mt-6">{p.excerpt}</p>
            <p className="mt-6 text-sm text-mute">By <span className="font-semibold text-ink">{p.author}</span></p>
          </div>
        </header>
        <div className="wrap max-w-4xl py-14">
          <ArtPanel seed={p.slug} image={p.cover} alt={p.cover ? p.title : ""} className="aspect-[2/1] rounded-3xl" priority />
          <Markdown className="mx-auto mt-14 max-w-2xl">{p.body}</Markdown>
          <div className="mx-auto mt-14 max-w-2xl border-t border-line pt-8">
            <Link href="/insights" className="link-arrow"><ArrowLeft className="h-4 w-4" aria-hidden="true" /> Back to insights</Link>
          </div>
        </div>
      </article>
      {more.length > 0 && (
        <section className="border-t border-line py-24">
          <div className="wrap">
            <SectionHeading eyebrow="Keep reading" title="More from HimiloX" />
            <div className="grid gap-8 md:grid-cols-3">{more.map((m, i) => <PostCard key={m.id} p={m} delay={i * 0.06} />)}</div>
          </div>
        </section>
      )}
      <CtaBand />
      <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(ld).replace(/</g, "\\u003c") }} />
    </>
  );
}
