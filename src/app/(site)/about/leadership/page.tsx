import { getBlock, getTeam } from "@/lib/data";
import { pageMeta } from "@/lib/seo";
import { PageHero, SectionHeading } from "@/components/site/ui";
import { TeamCard } from "@/components/site/cards";
import { CtaBand } from "@/components/site/CtaBand";

export async function generateMetadata() {
  const b = await getBlock("about.leadership");
  return pageMeta({ title: "Leadership", description: b.intro, path: "/about/leadership" });
}

export default async function LeadershipPage() {
  const [b, team] = await Promise.all([getBlock("about.leadership"), getTeam()]);
  const leaders = team.filter((m) => m.group === "leadership");
  const practice = team.filter((m) => m.group !== "leadership");
  return (
    <>
      <PageHero eyebrow={b.eyebrow} title={b.title} intro={b.intro} crumbs={[{ label: "About", href: "/about" }, { label: "Leadership" }]} />
      <section className="py-24">
        <div className="wrap grid gap-6 md:grid-cols-2 lg:grid-cols-3">
          {leaders.map((m, i) => <TeamCard key={m.id} m={m} delay={i * 0.07} />)}
        </div>
      </section>
      {practice.length > 0 && (
        <section className="border-t border-line bg-sand py-24">
          <div className="wrap">
            <SectionHeading eyebrow="Our team" title={b.teamTitle} intro={b.teamIntro} />
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {practice.map((m, i) => <TeamCard key={m.id} m={m} delay={i * 0.07} />)}
            </div>
          </div>
        </section>
      )}
      <CtaBand />
    </>
  );
}
